/**
 * SSYouTube - Interactive Engine, Downloader Simulator & Multilingual Translation
 */

// 1. Client-Side Multilingual Dictionary for Instant Translation
const TRANSLATIONS = {
  en: {
    navDownloader: "YouTube Downloader",
    navMp4: "YouTube to MP4",
    navMp3: "YouTube to MP3",
    inputPlaceholder: "Search or paste YouTube link here",
    btnDownload: "Download",
    btnPaste: "Paste",
    overviewTitle: "Overview :",
    devicesTitle: "Devices or System Supported :",
    faqTitle: "FAQ",
    footerAbout: "About Us",
    footerTerms: "Terms of Service",
    footerPrivacy: "Privacy Policy",
    footerContact: "Contact Us",
    footerDisclaimer: "Disclaimer",
    footerNotice: "SSYouTube is an independent conversion tool and is not affiliated with YouTube or Google LLC."
  },
  es: {
    navDownloader: "Descargador de YouTube",
    navMp4: "YouTube a MP4",
    navMp3: "YouTube a MP3",
    inputPlaceholder: "Buscar o pegar enlace de YouTube aquí",
    btnDownload: "Descargar",
    btnPaste: "Pegar",
    overviewTitle: "Descripción general :",
    devicesTitle: "Dispositivos o sistemas compatibles :",
    faqTitle: "Preguntas Frecuentes",
    footerAbout: "Sobre nosotros",
    footerTerms: "Términos de servicio",
    footerPrivacy: "Política de privacidad",
    footerContact: "Contacto",
    footerDisclaimer: "Descargo de responsabilidad",
    footerNotice: "SSYouTube es una herramienta de conversión independiente y no está afiliada con YouTube ni Google LLC."
  },
  fr: {
    navDownloader: "Téléchargeur YouTube",
    navMp4: "YouTube en MP4",
    navMp3: "YouTube en MP3",
    inputPlaceholder: "Rechercher ou coller le lien YouTube ici",
    btnDownload: "Télécharger",
    btnPaste: "Coller",
    overviewTitle: "Aperçu :",
    devicesTitle: "Appareils ou systèmes pris en charge :",
    faqTitle: "Foire Aux Questions",
    footerAbout: "À propos",
    footerTerms: "Conditions d'utilisation",
    footerPrivacy: "Politique de confidentialité",
    footerContact: "Contactez-nous",
    footerDisclaimer: "Avertissement",
    footerNotice: "SSYouTube est un outil de conversion indépendant et n'est pas affilié à YouTube ou Google LLC."
  },
  de: {
    navDownloader: "YouTube Downloader",
    navMp4: "YouTube zu MP4",
    navMp3: "YouTube zu MP3",
    inputPlaceholder: "YouTube-Link hier suchen oder einfügen",
    btnDownload: "Herunterladen",
    btnPaste: "Einfügen",
    overviewTitle: "Überblick :",
    devicesTitle: "Unterstützte Geräte und Systeme :",
    faqTitle: "Häufig gestellte Fragen",
    footerAbout: "Über uns",
    footerTerms: "Nutzungsbedingungen",
    footerPrivacy: "Datenschutzrichtlinie",
    footerContact: "Kontakt",
    footerDisclaimer: "Haftungsausschluss",
    footerNotice: "SSYouTube ist ein unabhängiges Konvertierungstool und steht in keiner Verbindung zu YouTube oder Google LLC."
  },
  pt: {
    navDownloader: "Baixador do YouTube",
    navMp4: "YouTube para MP4",
    navMp3: "YouTube para MP3",
    inputPlaceholder: "Pesquisar ou colar link do YouTube aqui",
    btnDownload: "Baixar",
    btnPaste: "Colar",
    overviewTitle: "Visão geral :",
    devicesTitle: "Dispositivos ou sistemas suportados :",
    faqTitle: "Perguntas Frequentes",
    footerAbout: "Sobre nós",
    footerTerms: "Termos de serviço",
    footerPrivacy: "Política de privacidade",
    footerContact: "Fale conosco",
    footerDisclaimer: "Aviso legal",
    footerNotice: "SSYouTube é uma ferramenta independente e não é afiliada ao YouTube ou Google LLC."
  },
  id: {
    navDownloader: "Pengunduh YouTube",
    navMp4: "YouTube ke MP4",
    navMp3: "YouTube ke MP3",
    inputPlaceholder: "Cari atau tempel tautan YouTube di sini",
    btnDownload: "Unduh",
    btnPaste: "Tempel",
    overviewTitle: "Ringkasan :",
    devicesTitle: "Perangkat atau Sistem yang Didukung :",
    faqTitle: "Pertanyaan Umum",
    footerAbout: "Tentang Kami",
    footerTerms: "Ketentuan Layanan",
    footerPrivacy: "Kebijakan Privasi",
    footerContact: "Hubungi Kami",
    footerDisclaimer: "Penafian",
    footerNotice: "SSYouTube adalah alat konversi independen dan tidak berafiliasi dengan YouTube atau Google LLC."
  },
  ru: {
    navDownloader: "Скачать с YouTube",
    navMp4: "YouTube в MP4",
    navMp3: "YouTube в MP3",
    inputPlaceholder: "Искать или вставить ссылку на YouTube",
    btnDownload: "Скачать",
    btnPaste: "Вставить",
    overviewTitle: "Обзор :",
    devicesTitle: "Поддерживаемые устройства и системы :",
    faqTitle: "Часто задаваемые вопросы",
    footerAbout: "О нас",
    footerTerms: "Условия использования",
    footerPrivacy: "Политика конфиденциальности",
    footerContact: "Связаться с нами",
    footerDisclaimer: "Отказ от ответственности",
    footerNotice: "SSYouTube — независимый инструмент и не связан с YouTube или Google LLC."
  }
};

const LANG_MAP = {
  "English": "en",
  "Español": "es",
  "Français": "fr",
  "Deutsch": "de",
  "Português": "pt",
  "Bahasa Indonesia": "id",
  "Русский": "ru"
};

// 2. Google Translate Seamless Integration
function initGoogleTranslate() {
  if (!document.getElementById('google_translate_element')) {
    const el = document.createElement('div');
    el.id = 'google_translate_element';
    el.style.display = 'none';
    document.body.appendChild(el);
  }

  window.googleTranslateElementInit = function() {
    new google.translate.TranslateElement({
      pageLanguage: 'en',
      includedLanguages: 'en,es,fr,de,pt,id,ru',
      autoDisplay: false
    }, 'google_translate_element');
  };

  if (!document.getElementById('google-translate-script')) {
    const script = document.createElement('script');
    script.id = 'google-translate-script';
    script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.head.appendChild(script);
  }
}

// Trigger Google Translate engine programmatically
function triggerGoogleTranslate(langCode) {
  // Set cookie for Google Translate
  const domain = window.location.hostname;
  document.cookie = `googtrans=/en/${langCode}; path=/; domain=${domain}`;
  document.cookie = `googtrans=/en/${langCode}; path=/`;

  const select = document.querySelector('.goog-te-combo');
  if (select) {
    select.value = langCode;
    select.dispatchEvent(new Event('change'));
  }
}

// Apply Instant Translation to UI
function applyTranslation(langCode, langName) {
  const dict = TRANSLATIONS[langCode] || TRANSLATIONS['en'];

  // Update Navigation (Desktop & Mobile)
  const navLinks = document.querySelectorAll('.site-header .nav-links a');
  if (navLinks.length >= 3) {
    navLinks[0].textContent = dict.navDownloader;
    navLinks[1].textContent = dict.navMp4;
    navLinks[2].textContent = dict.navMp3;
  }

  const mobileNavLinks = document.querySelectorAll('.mobile-nav-links a');
  if (mobileNavLinks.length >= 3) {
    mobileNavLinks[0].textContent = dict.navDownloader;
    mobileNavLinks[1].textContent = dict.navMp4;
    mobileNavLinks[2].textContent = dict.navMp3;
  }

  // Update Input & Buttons
  const urlInput = document.getElementById('urlInput');
  if (urlInput) urlInput.placeholder = dict.inputPlaceholder;

  const btnDownload = document.getElementById('downloadBtn');
  if (btnDownload) {
    const span = btnDownload.querySelector('span');
    if (span) span.textContent = dict.btnDownload;
  }

  const btnPaste = document.getElementById('pasteBtn');
  if (btnPaste) {
    const span = btnPaste.querySelector('span');
    if (span) span.textContent = dict.btnPaste;
  }

  // Update Section Titles
  const overviewTitle = document.querySelector('.overview-section .section-title');
  if (overviewTitle) overviewTitle.textContent = dict.overviewTitle;

  const devicesTitle = document.querySelector('.devices-section .section-title');
  if (devicesTitle) devicesTitle.textContent = dict.devicesTitle;

  const faqTitle = document.querySelector('.faq-section .section-title');
  if (faqTitle) faqTitle.textContent = dict.faqTitle;

  // Update Footer
  const footerLinks = document.querySelectorAll('.footer-links a');
  if (footerLinks.length >= 5) {
    footerLinks[0].textContent = dict.footerAbout;
    footerLinks[1].textContent = dict.footerTerms;
    footerLinks[2].textContent = dict.footerPrivacy;
    footerLinks[3].textContent = dict.footerContact;
    footerLinks[4].textContent = dict.footerDisclaimer;
  }

  const footerNotice = document.querySelector('.footer-disclaimer');
  if (footerNotice) footerNotice.textContent = dict.footerNotice;

  // Update Header Button Display
  const langBtnSpan = document.querySelector('#langBtn span');
  if (langBtnSpan) langBtnSpan.textContent = langName;

  // Update Active Class in Dropdown
  document.querySelectorAll('.lang-option').forEach(el => {
    if (el.textContent.trim() === langName) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });

  // Persist language choice
  localStorage.setItem('ssyoutube_lang', langCode);
  localStorage.setItem('ssyoutube_lang_name', langName);

  // Also trigger deep Google Translate for full article paragraphs and FAQ bodies
  triggerGoogleTranslate(langCode);
}

// 3. Apply Saved Theme Before Paint (or on load)
(function initThemeImmediate() {
  const savedTheme = localStorage.getItem('ssyoutube_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }
})();

// Main DOM Content Initialization
document.addEventListener('DOMContentLoaded', () => {
  initGoogleTranslate();

  const siteHeader = document.querySelector('.site-header');
  const themeToggle = document.getElementById('themeToggle');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  // 0a. Dark / Light Theme Toggle
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('ssyoutube_theme', next);
      themeToggle.setAttribute('aria-label', next === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    });
  }

  // 0b. Mobile Menu Drawer Toggle
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!mobileDrawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mobileDrawer.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // 0c. Sticky Header Scroll Shadow
  if (siteHeader) {
    window.addEventListener('scroll', () => {
      siteHeader.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // 0d. Interactive FAQ Accordion (first item expanded by default)
  const faqCards = document.querySelectorAll('.faq-card');
  faqCards.forEach((card, index) => {
    const question = card.querySelector('.faq-question');
    if (index === 0) card.classList.add('open');
    if (question) {
      question.setAttribute('role', 'button');
      question.setAttribute('tabindex', '0');
      question.setAttribute('aria-expanded', index === 0 ? 'true' : 'false');

      const toggleFaq = () => {
        const isOpen = card.classList.toggle('open');
        question.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      };

      question.addEventListener('click', toggleFaq);
      question.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleFaq();
        }
      });
    }
  });

  const urlInput = document.getElementById('urlInput');
  const btnClear = document.getElementById('btnClear');
  const pasteBtn = document.getElementById('pasteBtn');
  const resultCard = document.getElementById('resultCard');
  const resultThumb = document.getElementById('resultThumb');
  const resultTitle = document.getElementById('resultTitle');
  const resultChannel = document.getElementById('resultChannel');
  const resultDuration = document.getElementById('resultDuration');
  const formatSelect = document.getElementById('formatSelect');
  const closeStickyAd = document.getElementById('closeStickyAd');
  const stickyBottomAd = document.getElementById('stickyBottomAd');
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');

  // Load Saved Language or Default
  const savedLang = localStorage.getItem('ssyoutube_lang') || 'en';
  const savedLangName = localStorage.getItem('ssyoutube_lang_name') || 'English';
  if (savedLang !== 'en') {
    applyTranslation(savedLang, savedLangName);
  }

  // 1. Language Dropdown Toggle & Selection
  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = langDropdown.classList.toggle('show');
      langBtn.setAttribute('aria-expanded', isExpanded);
    });

    document.addEventListener('click', (e) => {
      if (!langDropdown.contains(e.target) && !langBtn.contains(e.target)) {
        langDropdown.classList.remove('show');
        langBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.querySelectorAll('.lang-option').forEach(option => {
      option.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedName = option.textContent.trim();
        const langCode = LANG_MAP[selectedName] || 'en';

        applyTranslation(langCode, selectedName);
        langDropdown.classList.remove('show');
      });
    });
  }

  // 2. Input Clear Button Behavior
  if (urlInput && btnClear) {
    urlInput.addEventListener('input', () => {
      btnClear.style.display = urlInput.value.trim() ? 'flex' : 'none';
    });

    btnClear.addEventListener('click', () => {
      urlInput.value = '';
      btnClear.style.display = 'none';
      urlInput.focus();
    });
  }

  // 3. Clipboard Paste Action
  if (pasteBtn && urlInput) {
    pasteBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard && navigator.clipboard.readText) {
          const text = await navigator.clipboard.readText();
          if (text) {
            urlInput.value = text.trim();
            if (btnClear) btnClear.style.display = 'flex';
            handleProcess();
          } else {
            alert('Clipboard is empty. Please copy a YouTube video URL first.');
          }
        } else {
          urlInput.focus();
          alert('Please press Ctrl+V / Cmd+V to paste your link.');
        }
      } catch (err) {
        console.warn('Clipboard permission error:', err);
        urlInput.focus();
        alert('Clipboard permission denied. Please paste manually into the input box.');
      }
    });
  }

  // 4. Close Sticky Ad
  if (closeStickyAd && stickyBottomAd) {
    closeStickyAd.addEventListener('click', () => {
      stickyBottomAd.style.display = 'none';
      document.body.classList.add('no-sticky-ad');
    });
  }

  // 5. Backend API Configuration (connected to Render deployment)
  const IS_LOCAL = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  const DEFAULT_PROD_API = 'https://ssyoutube-api-g700.onrender.com';
  const API_BASE = (window.SSYOUTUBE_API_URL || (IS_LOCAL ? 'http://localhost:8000' : DEFAULT_PROD_API)).replace(/\/+$/, '');

  const btnFinalDownload = document.getElementById('btnFinalDownload');
  const btnFinalDownloadText = document.getElementById('btnFinalDownloadText');
  const downloadStatus = document.getElementById('downloadStatus');
  const backupServerWrapper = document.getElementById('backupServerWrapper');
  const backupIframeBox = document.getElementById('backupIframeBox');
  let activeVideoId = null;
  let lastInfoError = '';
  let isGeoBlocked = false;

  function hideBackupServer() {
    isGeoBlocked = false;
    if (backupServerWrapper) backupServerWrapper.style.display = 'none';
    if (backupIframeBox) backupIframeBox.innerHTML = '';
  }

  function showBackupServer(videoId) {
    if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return;
    if (!backupServerWrapper || !backupIframeBox) return;
    isGeoBlocked = true;

    const path = window.location.pathname.toLowerCase();
    const isMp3 = path.includes('youtube-to-mp3') || (!path.includes('youtube-to-mp4') && formatSelect && formatSelect.value.startsWith('mp3:'));

    const src = isMp3
      ? `https://mp3api.ytjar.info/?id=${videoId}&c=FFFFFF&b=2563EB`
      : `https://mp4api.ytjar.info/?id=${videoId}&c=FFFFFF&b=2563EB`;
    const height = isMp3 ? 70 : 155;

    backupIframeBox.innerHTML = `
      <iframe
        src="${src}"
        style="width:100%;height:${height}px;border:0;border-radius:10px;display:block;overflow:hidden;"
        scrolling="no"
        title="Backup ${isMp3 ? 'MP3' : 'MP4'} Download Server">
      </iframe>
    `;
    backupServerWrapper.style.display = 'block';
  }

  function setStatus(message, kind = 'info') {
    if (!downloadStatus) return;
    if (!message) {
      downloadStatus.style.display = 'none';
      downloadStatus.textContent = '';
      downloadStatus.className = 'download-status';
      return;
    }
    downloadStatus.textContent = message;
    downloadStatus.className = `download-status${kind === 'success' ? ' is-success' : kind === 'error' ? ' is-error' : ''}`;
    downloadStatus.style.display = 'block';
  }

  function updateDownloadButtonLabel() {
    if (!btnFinalDownloadText || !formatSelect) return;
    const isMp3 = formatSelect.value.startsWith('mp3:');
    btnFinalDownloadText.textContent = isMp3 ? 'Download MP3' : 'Download MP4';
  }

  function populateFormatOptions(mp4Qualities, mp3Bitrates) {
    if (!formatSelect) return;
    const path = window.location.pathname.toLowerCase();
    const isMp4Page = path.includes('youtube-to-mp4');
    const isMp3Page = path.includes('youtube-to-mp3');

    const mp4Labels = {
      2160: 'MP4 - 4K UHD (2160p)',
      1440: 'MP4 - 2K QHD (1440p)',
      1080: 'MP4 - 1080p Full HD',
      720: 'MP4 - 720p HD',
      480: 'MP4 - 480p SD',
      360: 'MP4 - 360p',
    };
    const mp3Labels = {
      320: 'MP3 - 320 kbps Studio Quality',
      256: 'MP3 - 256 kbps High Quality',
      192: 'MP3 - 192 kbps Standard Quality',
      128: 'MP3 - 128 kbps Compact',
    };

    const options = [];
    if (!isMp3Page) {
      (mp4Qualities || [1080, 720, 480, 360]).forEach((q) => {
        options.push(`<option value="mp4:${q}">${mp4Labels[q] || `MP4 - ${q}p`}</option>`);
      });
    }
    if (!isMp4Page) {
      (mp3Bitrates || [320, 256, 192, 128]).forEach((b) => {
        options.push(`<option value="mp3:${b}">${mp3Labels[b] || `MP3 - ${b} kbps`}</option>`);
      });
    }

    formatSelect.innerHTML = options.join('');
    // Default to 720p (or highest available MP4) on video pages, 320 kbps on MP3 page
    if (isMp3Page) {
      formatSelect.value = `mp3:${(mp3Bitrates && mp3Bitrates[0]) || 320}`;
    } else if (formatSelect.querySelector('option[value="mp4:720"]')) {
      formatSelect.value = 'mp4:720';
    }
    updateDownloadButtonLabel();
  }

  // 6. YouTube URL Parsing & Real Metadata Loading
  window.handleProcess = function() {
    if (!urlInput) return;
    const rawVal = urlInput.value.trim();
    if (!rawVal) {
      alert('Please enter or paste a valid YouTube video link.');
      return;
    }

    const videoId = extractYouTubeID(rawVal);
    activeVideoId = videoId;
    lastInfoError = '';
    hideBackupServer();
    setStatus('');

    if (resultCard) {
      resultCard.style.display = 'block';
      resultCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    if (!videoId) {
      if (resultThumb) resultThumb.src = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop';
      if (resultTitle) resultTitle.textContent = rawVal.length > 50 ? rawVal.substring(0, 50) + '...' : rawVal;
      if (resultChannel) resultChannel.textContent = 'Invalid link';
      if (resultDuration) resultDuration.style.display = 'none';
      if (btnFinalDownload) btnFinalDownload.disabled = true;
      setStatus('Please paste a valid YouTube video or Shorts URL.', 'error');
      return;
    }

    if (btnFinalDownload) btnFinalDownload.disabled = false;
    if (resultThumb) resultThumb.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
    if (resultTitle) resultTitle.textContent = `YouTube Video (${videoId})`;
    if (resultChannel) resultChannel.textContent = 'Loading...';
    if (resultDuration) resultDuration.style.display = 'none';

    const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

    // Always try fast public oEmbed for instant title & channel display
    fetch(`https://noembed.com/embed?url=${encodeURIComponent(watchUrl)}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (activeVideoId !== videoId) return;
        if (data && data.title && resultTitle) resultTitle.textContent = data.title;
        if (data && data.author_name && resultChannel) resultChannel.textContent = data.author_name;
      })
      .catch(() => {});

    // If backend API is configured, fetch real duration & exact available qualities
    if (API_BASE) {
      fetch(`${API_BASE}/api/info?url=${encodeURIComponent(watchUrl)}`)
        .then(async (res) => {
          const data = await res.json().catch(() => null);
          if (!res.ok) {
            const detail = (data && data.detail) ? String(data.detail) : 'This video could not be processed.';
            if (activeVideoId !== videoId) return;
            lastInfoError = detail;
            const isServerBlock = /not made this video available in your country|geo|content isn['’]t available|sign in to confirm|bot/i.test(detail);
            if (isServerBlock) {
              setStatus('This video is restricted on the primary USA server. Use the Backup Server below to download it.', 'error');
              showBackupServer(videoId);
            } else {
              setStatus(detail, 'error');
            }
            if (btnFinalDownload) btnFinalDownload.disabled = true;
            return;
          }
          if (!data || activeVideoId !== videoId) return;
          if (data.title && resultTitle) resultTitle.textContent = data.title;
          if (data.channel && resultChannel) resultChannel.textContent = data.channel;
          if (data.thumbnail && resultThumb) resultThumb.src = data.thumbnail;
          if (data.duration && resultDuration) {
            resultDuration.textContent = data.duration;
            resultDuration.style.display = 'block';
          }
          populateFormatOptions(data.mp4_qualities, data.mp3_bitrates);
        })
        .catch(() => {});
    }
  };

  function extractYouTubeID(url) {
    const regExp = /(?:youtu\.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|&v=)([A-Za-z0-9_-]{11})/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  }

  // Update button label when user switches MP4 / MP3 quality
  if (formatSelect) {
    formatSelect.addEventListener('change', () => {
      updateDownloadButtonLabel();
      if (isGeoBlocked && activeVideoId) {
        showBackupServer(activeVideoId);
      }
    });
    updateDownloadButtonLabel();
  }

  // 7. One-Click Direct Playable Download (NO popups, NO second click)
  if (btnFinalDownload) {
    btnFinalDownload.addEventListener('click', async () => {
      if (!activeVideoId || !/^[A-Za-z0-9_-]{11}$/.test(activeVideoId)) {
        setStatus('Please paste a valid YouTube link first.', 'error');
        return;
      }

      if (!API_BASE) {
        setStatus(
          'Backend API URL is not connected yet. Deploy the backend/ folder (Render, Railway, or VPS) and set window.SSYOUTUBE_API_URL in script.js to enable 1-click playable MP4/MP3 downloads with no popups.',
          'error'
        );
        return;
      }

      if (lastInfoError) {
        setStatus(lastInfoError, 'error');
        return;
      }

      const [mediaType = 'mp4', quality = '720'] = (formatSelect ? formatSelect.value : 'mp4:720').split(':');
      const watchUrl = `https://www.youtube.com/watch?v=${activeVideoId}`;
      const downloadUrl = `${API_BASE}/api/download?url=${encodeURIComponent(watchUrl)}&type=${encodeURIComponent(mediaType)}&quality=${encodeURIComponent(quality)}`;

      btnFinalDownload.disabled = true;
      setStatus(`Preparing playable ${mediaType.toUpperCase()} (${mediaType === 'mp3' ? quality + ' kbps' : quality + 'p'}) — download will start automatically...`);

      try {
        // Verify video is accessible before navigating to /api/download (prevents raw JSON page)
        const infoRes = await fetch(`${API_BASE}/api/info?url=${encodeURIComponent(watchUrl)}`);
        if (!infoRes.ok) {
          const errData = await infoRes.json().catch(() => null);
          const detail = (errData && errData.detail) ? String(errData.detail) : 'Video unavailable on server.';
          if (/not made this video available in your country|geo|content isn['’]t available|sign in to confirm|bot/i.test(detail)) {
            showBackupServer(activeVideoId);
            throw new Error('This video is restricted on the primary USA server. Use the Backup Server below to download it.');
          }
          throw new Error(detail);
        }

        // Single-click direct file download (same tab, zero popups)
        const a = document.createElement('a');
        a.href = downloadUrl;
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        setStatus(`Download started! Your playable ${mediaType.toUpperCase()} file is saving to Downloads.`, 'success');
      } catch (err) {
        setStatus(
          err && err.message ? err.message : 'Download server is offline or unreachable.',
          'error'
        );
      } finally {
        setTimeout(() => {
          btnFinalDownload.disabled = false;
        }, 2500);
      }
    });
  }
});
