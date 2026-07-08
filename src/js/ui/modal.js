window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  var currentModal = null;
  var previousActiveElement = null;

  function handleKeyDown(e) {
    if (e.key === 'Escape' && currentModal) {
      fecharModal();
    }
    if (e.key === 'Tab' && currentModal) {
      trapFocus(e);
    }
  }

  function trapFocus(e) {
    var overlay = currentModal;
    if (!overlay) return;
    var focusable = overlay.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function fecharModal() {
    if (!currentModal) return;

    var overlay = currentModal;
    overlay.classList.remove('active');

    document.body.classList.remove('modal-open');

    var transitionEnd = function () {
      if (overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      overlay.removeEventListener('transitionend', transitionEnd);
    };
    overlay.addEventListener('transitionend', transitionEnd);

    document.removeEventListener('keydown', handleKeyDown);

    currentModal = null;

    if (previousActiveElement) {
      previousActiveElement.focus();
      previousActiveElement = null;
    }
  }

  function abrirModal(opcoes) {
    fecharModal();

    previousActiveElement = document.activeElement;

    var title = opcoes.title || '';
    var bodyHTML = opcoes.body || '';
    var footerHTML = opcoes.footer || '';
    var size = opcoes.size || 'md';
    var onClose = opcoes.onClose;
    var onOpen = opcoes.onOpen;

    var overlay = document.createElement('div');
    overlay.className = 'modal-overlay';

    var content = document.createElement('div');
    content.className = 'modal-content modal-' + size;

    var header = document.createElement('div');
    header.className = 'modal-header';

    var titleEl = document.createElement('h2');
    titleEl.className = 'modal-header__title';
    titleEl.textContent = title;

    var closeBtn = document.createElement('button');
    closeBtn.className = 'modal-close';
    closeBtn.setAttribute('aria-label', 'Fechar');
    closeBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

    header.appendChild(titleEl);
    header.appendChild(closeBtn);

    var body = document.createElement('div');
    body.className = 'modal-body';
    body.innerHTML = bodyHTML;

    content.appendChild(header);
    content.appendChild(body);

    if (footerHTML) {
      var footer = document.createElement('div');
      footer.className = 'modal-footer';
      footer.innerHTML = footerHTML;
      content.appendChild(footer);
    }

    overlay.appendChild(content);

    var container = document.getElementById('modal-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'modal-container';
      document.body.appendChild(container);
    }
    container.appendChild(overlay);

    document.body.classList.add('modal-open');

    var reflow = overlay.offsetHeight;
    overlay.classList.add('active');

    currentModal = overlay;

    document.addEventListener('keydown', handleKeyDown);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        fecharModal();
      }
    });

    closeBtn.addEventListener('click', fecharModal);

    if (typeof onOpen === 'function') {
      onOpen();
    }

    return {
      fechar: fecharModal
    };
  }

  window.CadFor.Modal = {
    abrirModal: abrirModal,
    fecharModal: fecharModal
  };
})();
