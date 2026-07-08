window.CadFor = window.CadFor || {};

window.CadFor.Formatter = (function () {
  function apenasDigitos(valor) {
    return String(valor).replace(/\D/g, '');
  }

  function formatarCNPJ(valor) {
    var digitos = apenasDigitos(valor);
    if (digitos.length !== 14) return String(valor);
    return digitos.substr(0, 2) + '.' +
      digitos.substr(2, 3) + '.' +
      digitos.substr(5, 3) + '/' +
      digitos.substr(8, 4) + '-' +
      digitos.substr(12, 2);
  }

  function formatarCPF(valor) {
    var digitos = apenasDigitos(valor);
    if (digitos.length !== 11) return String(valor);
    return digitos.substr(0, 3) + '.' +
      digitos.substr(3, 3) + '.' +
      digitos.substr(6, 3) + '-' +
      digitos.substr(9, 2);
  }

  function formatarTelefone(valor) {
    var digitos = apenasDigitos(valor);
    if (digitos.length === 11) {
      return '(' + digitos.substr(0, 2) + ') ' +
        digitos.substr(2, 5) + '-' +
        digitos.substr(7, 4);
    }
    if (digitos.length === 10) {
      return '(' + digitos.substr(0, 2) + ') ' +
        digitos.substr(2, 4) + '-' +
        digitos.substr(6, 4);
    }
    return String(valor);
  }

  function formatarCEP(valor) {
    var digitos = apenasDigitos(valor);
    if (digitos.length !== 8) return String(valor);
    return digitos.substr(0, 5) + '-' + digitos.substr(5, 3);
  }

  function formatar(valor, tipo) {
    switch (tipo) {
      case 'cpf':
        return formatarCPF(valor);
      case 'cnpj':
        return formatarCNPJ(valor);
      case 'phone':
        return formatarTelefone(valor);
      case 'cep':
        return formatarCEP(valor);
      default:
        return String(valor);
    }
  }

  function aplicarMascara(inputElement, tipo) {
    inputElement.addEventListener('input', function () {
      var start = this.selectionStart;
      var end = this.selectionEnd;
      var lenBefore = this.value.length;
      var raw = apenasDigitos(this.value);

      this.value = formatar(raw, tipo);

      var lenAfter = this.value.length;
      var adjusted = start + (lenAfter - lenBefore);

      if (this === document.activeElement) {
        this.setSelectionRange(adjusted, adjusted);
      }
    });
  }

  return {
    formatarCNPJ: formatarCNPJ,
    formatarCPF: formatarCPF,
    formatarTelefone: formatarTelefone,
    formatarCEP: formatarCEP,
    formatar: formatar,
    aplicarMascara: aplicarMascara
  };
})();
