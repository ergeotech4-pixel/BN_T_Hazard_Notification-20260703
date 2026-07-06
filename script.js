(() => {
  'use strict';

  const TARP_LEVELS = {
    'Level-normal': {
      text: 'TARP Normal Level - Ногоон',
      color: '#16a34a',
      textColor: '#ffffff'
    },
    'Level-1': {
      text: 'TARP 1 Level - Шар',
      color: '#facc15',
      textColor: '#111827'
    },
    'Level-2': {
      text: 'TARP 2 Level - Улбар шар',
      color: '#f97316',
      textColor: '#ffffff'
    },
    'Level-3': {
      text: 'TARP 3 Level - Улаан',
      color: '#dc2626',
      textColor: '#ffffff'
    }
  };

  function normalizeLevel(level) {
    if (!level) return 'Level-2';
    const value = String(level).trim();
    if (TARP_LEVELS[value]) return value;
    if (/normal/i.test(value)) return 'Level-normal';

    const match = value.match(/(?:Level|TARP\s*Level|TARP)[\s-]*(\d)/i);
    if (match) {
      if (match[1] === '1') return 'Level-1';
      if (match[1] === '2') return 'Level-2';
      if (match[1] === '3') return 'Level-3';
      if (match[1] === '4') return 'Level-3'; // хуучин Level 4-г одоогийн улаан түвшин рүү хөрвүүлнэ.
    }
    return 'Level-2';
  }

  function applyTarpLevel(level) {
    const normalizedLevel = normalizeLevel(level);
    const config = TARP_LEVELS[normalizedLevel];
    const riskStrip = document.getElementById('riskStrip');
    const riskBadge = document.getElementById('riskBadge');
    const riskSelect = document.getElementById('riskSelect');

    if (riskStrip) {
      riskStrip.dataset.level = normalizedLevel;
      riskStrip.style.borderColor = config.color;
    }

    if (riskBadge) {
      riskBadge.dataset.level = normalizedLevel;
      riskBadge.textContent = config.text;
      riskBadge.style.backgroundColor = config.color;
      riskBadge.style.color = config.textColor;
    }

    if (riskSelect) {
      riskSelect.value = normalizedLevel;
      riskSelect.dataset.level = normalizedLevel;
    }
  }

  function setupTarpControls() {
    const riskBadge = document.getElementById('riskBadge');
    const riskStrip = document.getElementById('riskStrip');
    const riskSelect = document.getElementById('riskSelect');

    const initialLevel =
      (riskSelect && riskSelect.value) ||
      (riskBadge && riskBadge.dataset.level) ||
      (riskStrip && riskStrip.dataset.level) ||
      'Level-2';

    applyTarpLevel(initialLevel);

    if (riskSelect) {
      riskSelect.addEventListener('change', event => {
        applyTarpLevel(event.target.value);
      });
    }
  }

  function setupPrintButton() {
    const printBtn = document.getElementById('printBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => window.print());
    }
  }

  function setupEditMode() {
    const editToggle = document.getElementById('editToggle');
    if (!editToggle) return;

    const editableNodes = [...document.querySelectorAll('[contenteditable]')];
    let editMode = false;

    editToggle.addEventListener('click', () => {
      editMode = !editMode;
      editableNodes.forEach(node => node.setAttribute('contenteditable', String(editMode)));
      editToggle.textContent = editMode ? 'Засвар дуусгах' : 'Засварлах горим';
      document.body.classList.toggle('is-editing', editMode);
    });
  }

  function setupPrintedDate() {
    const printedDate = document.getElementById('printedDate');
    if (!printedDate) return;

    const now = new Date();
    printedDate.textContent = now.toLocaleDateString('mn-MN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  function setupLightbox() {
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightboxImage');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');

    if (!lightbox || !lightboxImage || !lightboxCaption) return;

    function openLightbox(frame) {
      const img = frame.querySelector('img');
      if (!img) return;
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt || '';
      lightboxCaption.textContent = frame.dataset.caption || img.alt || '';
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      lightboxImage.src = '';
      lightboxImage.alt = '';
    }

    document.querySelectorAll('.clickable').forEach(frame => {
      frame.addEventListener('click', () => openLightbox(frame));
    });

    if (lightboxClose) {
      lightboxClose.addEventListener('click', closeLightbox);
    }

    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeLightbox();
    });
  }

  function init() {
    setupTarpControls();
    setupPrintButton();
    setupEditMode();
    setupPrintedDate();
    setupLightbox();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.applyTarpLevel = applyTarpLevel;
})();
