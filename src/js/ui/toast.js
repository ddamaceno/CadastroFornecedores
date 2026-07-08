window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  var MAX_TOASTS = 5;
  var DEFAULT_DURATION = 3000;

  var ICONS = {
    success: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="2"/><path d="M6 10l2.5 2.5L14 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    error: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="2"/><path d="M7 7l6 6M13 7l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    warning: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 2L2 18h16L10 2z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M10 8v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14.5" r="0.5" fill="currentColor"/></svg>',
    info: '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="10" r="9" stroke="currentColor" stroke-width="2"/><path d="M10 9v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="6.5" r="0.5" fill="currentColor"/></svg>'
  };

  function getContainer() {
    var container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }

  function mostrarToast(opcoes) {
    var message = opcoes.message;
    var type = opcoes.type || 'info';
    var duration = opcoes.duration != null ? opcoes.duration : DEFAULT_DURATION;

    var container = getContainer();

    var currentToasts = container.querySelectorAll('.toast');
    while (currentToasts.length >= MAX_TOASTS) {
      container.removeChild(currentToasts[0]);
      currentToasts = container.querySelectorAll('.toast');
    }

    var toast = document.createElement('div');
    toast.className = 'toast toast--' + type;

    var iconDiv = document.createElement('div');
    iconDiv.className = 'toast__icon';
    iconDiv.innerHTML = ICONS[type] || ICONS.info;

    var msgDiv = document.createElement('div');
    msgDiv.className = 'toast__message';
    msgDiv.textContent = message;

    var closeBtn = document.createElement('button');
    closeBtn.className = 'toast__close';
    closeBtn.setAttribute('aria-label', 'Fechar');
    closeBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 2l10 10M12 2L2 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';

    toast.appendChild(iconDiv);
    toast.appendChild(msgDiv);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    var autoDismissTimeout = setTimeout(function () {
      removerToast(toast);
    }, duration);

    closeBtn.addEventListener('click', function () {
      clearTimeout(autoDismissTimeout);
      removerToast(toast);
    });

    requestAnimationFrame(function () {
      toast.classList.add('toast--visible');
    });

    return toast;
  }

  function removerToast(toastElement) {
    if (!toastElement || !toastElement.parentNode) return;
    toastElement.classList.remove('toast--visible');
    toastElement.classList.add('toast--removing');
    setTimeout(function () {
      if (toastElement.parentNode) {
        toastElement.parentNode.removeChild(toastElement);
      }
    }, 200);
  }

  window.CadFor.Toast = {
    mostrarToast: mostrarToast,
    removerToast: removerToast
  };
})();
