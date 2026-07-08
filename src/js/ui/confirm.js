window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  function confirmar(opcoes) {
    var message = opcoes.message || '';
    var title = opcoes.title || 'Confirmação';
    var confirmText = opcoes.confirmText || 'Confirmar';
    var cancelText = opcoes.cancelText || 'Cancelar';
    var variant = opcoes.variant || 'primary';

    return new Promise(function (resolve) {
      var resolved = false;

      function resolver(valor) {
        if (resolved) return;
        resolved = true;
        resolve(valor);
      }

      var confirmBtnHtml = ''
        + '<button type="button" class="btn btn-' + variant + '" id="confirm-btn">'
        + confirmText
        + '</button>';

      var cancelBtnHtml = ''
        + '<button type="button" class="btn btn-secondary" id="cancel-btn">'
        + cancelText
        + '</button>';

      var modal = CadFor.Modal.abrirModal({
        title: title,
        body: '<p>' + message + '</p>',
        footer: cancelBtnHtml + confirmBtnHtml,
        onClose: function () {
          resolver(false);
        }
      });

      var container = document.getElementById('modal-container');

      setTimeout(function () {
        var confirmBtn = container.querySelector('#confirm-btn');
        var cancelBtn = container.querySelector('#cancel-btn');

        if (confirmBtn) {
          confirmBtn.addEventListener('click', function () {
            confirmBtn.disabled = true;
            setTimeout(function () {
              modal.fechar();
              resolver(true);
            }, 200);
          });
        }

        if (cancelBtn) {
          cancelBtn.addEventListener('click', function () {
            modal.fechar();
            resolver(false);
          });
        }
      }, 0);
    });
  }

  window.CadFor.Confirm = {
    confirmar: confirmar
  };
})();
