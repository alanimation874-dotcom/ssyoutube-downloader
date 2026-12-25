import os
import re
import shutil
import tempfile
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from starlette.background import BackgroundTask
import yt_dlp

app = FastAPI(title="SSYouTube Downloader API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "OPTIONS"],
    allow_headers=["*"],
)

YOUTUBE_URL_RE = re.compile(
    r"^(https?://)?(www\.|m\.)?(youtube\.com|youtu\.be)/.+$", re.IGNORECASE
)

# Optional proxy URL (e.g. India HTTP/SOCKS5 proxy) set via environment variable on Render/VPS
YTDLP_PROXY = os.getenv("YTDLP_PROXY", "").strip()


def apply_proxy(opts: dict) -> dict:
    if YTDLP_PROXY:
        opts["proxy"] = YTDLP_PROXY
    return opts


# YouTube often blocks datacenter IPs on the default 'web' client; try alternate clients.
CLIENT_FALLBACKS = [
    {"player_client": ["android_vr"]},
    {"player_client": ["ios", "android"]},
    {"player_client": ["tv", "mweb"]},
    None,
]


def extract_with_fallbacks(yt_url: str, base_opts: dict, download: bool):
    last_exc = None
    for yt_args in CLIENT_FALLBACKS:
        opts = dict(base_opts)
        opts["geo_bypass"] = True
        if yt_args:
            opts["extractor_args"] = {"youtube": yt_args}
        try:
            with yt_dlp.YoutubeDL(opts) as ydl:
                return ydl.extract_info(yt_url, download=download)
        except Exception as exc:
            last_exc = exc
            msg = str(exc)
            # Country blocks won't be solved by switching player client on the same IP
            if "not made this video available in your country" in msg.lower():
                raise exc
    raise last_exc


def validate_youtube_url(url: str) -> str:
    cleaned = url.strip()
    if not cleaned or not YOUTUBE_URL_RE.match(cleaned):
        raise HTTPException(status_code=400, detail="Invalid YouTube URL")
    if not cleaned.startswith(("http://", "https://")):
        cleaned = "https://" + cleaned
    return cleaned


def format_duration(seconds: Optional[int]) -> str:
    if not seconds or seconds <= 0:
        return ""
    hrs, rem = divmod(int(seconds), 3600)
    mins, secs = divmod(rem, 60)
    if hrs:
        return f"{hrs}:{mins:02d}:{secs:02d}"
    return f"{mins:02d}:{secs:02d}"


def sanitize_filename(name: str) -> str:
    cleaned = re.sub(r'[\\/*?:"<>|]+', "", name).strip()
    return (cleaned[:90] or "SSYouTube_media").strip()


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.get("/api/info")
def get_video_info(url: str = Query(..., description="YouTube video or Shorts URL")):
    yt_url = validate_youtube_url(url)
    ydl_opts = apply_proxy({
        "quiet": True,
        "no_warnings": True,
        "skip_download": True,
        "noplaylist": True,
    })
    try:
        info = extract_with_fallbacks(yt_url, ydl_opts, download=False)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Could not fetch video info: {exc}")

    formats = info.get("formats") or []
    heights = sorted(
        {
            int(f["height"])
            for f in formats
            if f.get("vcodec") not in (None, "none") and f.get("height")
        },
        reverse=True,
    )

    standard_heights = [2160, 1440, 1080, 720, 480, 360]
    available_mp4 = [h for h in standard_heights if any(vh >= h for vh in heights)]
    if not available_mp4:
        available_mp4 = [720, 480, 360]

    return {
        "id": info.get("id"),
        "title": info.get("title") or "YouTube Video",
        "channel": info.get("uploader") or info.get("channel") or "YouTube",
        "duration": format_duration(info.get("duration")),
        "thumbnail": info.get("thumbnail")
        or f"https://img.youtube.com/vi/{info.get('id')}/hqdefault.jpg",
        "mp4_qualities": available_mp4,
        "mp3_bitrates": [320, 256, 192, 128],
    }


@app.get("/api/download")
def download_media(
    url: str = Query(..., description="YouTube video or Shorts URL"),
    media_type: str = Query("mp4", alias="type", pattern="^(mp4|mp3)$"),
    quality: int = Query(720, ge=128, le=2160),
):
    yt_url = validate_youtube_url(url)
    tmp_dir = tempfile.mkdtemp(prefix="ssyt_")
    out_tmpl = os.path.join(tmp_dir, "%(title).80s.%(ext)s")

    if media_type == "mp3":
        bitrate = str(quality if quality in (128, 192, 256, 320) else 320)
        ydl_opts = apply_proxy({
            "quiet": True,
            "no_warnings": True,
            "noplaylist": True,
            "format": "bestaudio/best",
            "outtmpl": out_tmpl,
            "postprocessors": [
                {
                    "key": "FFmpegExtractAudio",
                    "preferredcodec": "mp3",
                    "preferredquality": bitrate,
                }
            ],
        })
        mime_type = "audio/mpeg"
        ext = "mp3"
    else:
        height = quality if quality in (360, 480, 720, 1080, 1440, 2160) else 720
        # Prefer H.264 + AAC in MP4 so downloaded files play natively everywhere
        fmt = (
            f"bestvideo[height<={height}][ext=mp4]+bestaudio[ext=m4a]/"
            f"bestvideo[height<={height}]+bestaudio/"
            f"best[height<={height}][ext=mp4]/best[height<={height}]/best"
        )
        ydl_opts = apply_proxy({
            "quiet": True,
            "no_warnings": True,
            "noplaylist": True,
            "format": fmt,
            "merge_output_format": "mp4",
            "outtmpl": out_tmpl,
            "postprocessors": [
                {
                    "key": "FFmpegVideoConvertor",
                    "preferedformat": "mp4",
                }
            ],
        })
        mime_type = "video/mp4"
        ext = "mp4"

    try:
        info = extract_with_fallbacks(yt_url, ydl_opts, download=True)
    except Exception as exc:
        shutil.rmtree(tmp_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail=f"Download failed: {exc}")

    files = list(Path(tmp_dir).glob(f"*.{ext}"))
    if not files:
        files = [p for p in Path(tmp_dir).iterdir() if p.is_file()]
    if not files:
        shutil.rmtree(tmp_dir, ignore_errors=True)
        raise HTTPException(status_code=500, detail="Processed output file not found")

    output_file = files[0]
    safe_title = sanitize_filename(info.get("title") or output_file.stem)
    download_name = f"{safe_title}.{ext}"

    return FileResponse(
        path=str(output_file),
        media_type=mime_type,
        filename=download_name,
        background=BackgroundTask(shutil.rmtree, tmp_dir, True),
    )
