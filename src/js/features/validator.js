window.CadFor = window.CadFor || {};

window.CadFor.Validator = (function () {
  function apenasDigitos(valor) {
    return String(valor).replace(/\D/g, '');
  }

  function todosDigitosIguais(digitos) {
    return digitos.split('').every(function (d) { return d === digitos[0]; });
  }

  function validarCNPJ(valor) {
    var digitos = apenasDigitos(valor);
    if (digitos.length !== 14) return false;
    if (todosDigitosIguais(digitos)) return false;

    var pesos1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    var pesos2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

    var soma = 0;
    for (var i = 0; i < 12; i++) {
      soma += parseInt(digitos.charAt(i), 10) * pesos1[i];
    }
    var resto = soma % 11;
    var digito1 = resto < 2 ? 0 : 11 - resto;
    if (parseInt(digitos.charAt(12), 10) !== digito1) return false;

    soma = 0;
    for (var j = 0; j < 13; j++) {
      soma += parseInt(digitos.charAt(j), 10) * pesos2[j];
    }
    resto = soma % 11;
    var digito2 = resto < 2 ? 0 : 11 - resto;
    if (parseInt(digitos.charAt(13), 10) !== digito2) return false;

    return true;
  }

  function validarCPF(valor) {
    var digitos = apenasDigitos(valor);
    if (digitos.length !== 11) return false;
    if (todosDigitosIguais(digitos)) return false;

    var soma = 0;
    for (var i = 0; i < 9; i++) {
      soma += parseInt(digitos.charAt(i), 10) * (10 - i);
    }
    var resto = soma % 11;
    var digito1 = resto < 2 ? 0 : 11 - resto;
    if (parseInt(digitos.charAt(9), 10) !== digito1) return false;

    soma = 0;
    for (var j = 0; j < 10; j++) {
      soma += parseInt(digitos.charAt(j), 10) * (11 - j);
    }
    resto = soma % 11;
    var digito2 = resto < 2 ? 0 : 11 - resto;
    if (parseInt(digitos.charAt(10), 10) !== digito2) return false;

    return true;
  }

  function detectarDocumento(valor) {
    var digitos = apenasDigitos(valor);
    if (digitos.length === 11) return 'CPF';
    if (digitos.length === 14) return 'CNPJ';
    return null;
  }

  function validarDocumento(valor) {
    var tipo = detectarDocumento(valor);
    if (tipo === 'CPF') return validarCPF(valor);
    if (tipo === 'CNPJ') return validarCNPJ(valor);
    return false;
  }

  function validarEmail(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(valor));
  }

  function validarTelefone(valor) {
    var digitos = apenasDigitos(valor);
    return digitos.length === 10 || digitos.length === 11;
  }

  function validarCEP(valor) {
    var digitos = apenasDigitos(valor);
    return digitos.length === 8;
  }

  function validarCampoObrigatorio(valor) {
    return String(valor).trim().length > 0;
  }

  function validarFormulario(dados) {
    var erros = {};
    var required = [
      'companyName', 'document', 'email', 'phone',
      'address.street', 'address.number', 'address.neighborhood',
      'address.city', 'address.state', 'address.zipCode'
    ];

    required.forEach(function (campo) {
      var partes = campo.split('.');
      var valor;
      if (partes.length === 2) {
        valor = dados[partes[0]] ? dados[partes[0]][partes[1]] : undefined;
      } else {
        valor = dados[campo];
      }

      if (!validarCampoObrigatorio(valor)) {
        erros[campo] = 'Campo obrigatório';
      }
    });

    if (!erros.document && !validarDocumento(dados.document)) {
      erros.document = 'Documento inválido';
    }

    if (!erros.email && !validarEmail(dados.email)) {
      erros.email = 'Email inválido';
    }

    if (!erros.phone && !validarTelefone(dados.phone)) {
      erros.phone = 'Telefone inválido';
    }

    if (!erros['address.zipCode'] && !validarCEP(dados.address.zipCode)) {
      erros['address.zipCode'] = 'CEP inválido';
    }

    return {
      valido: Object.keys(erros).length === 0,
      erros: erros
    };
  }

  return {
    validarCNPJ: validarCNPJ,
    validarCPF: validarCPF,
    detectarDocumento: detectarDocumento,
    validarDocumento: validarDocumento,
    validarEmail: validarEmail,
    validarTelefone: validarTelefone,
    validarCEP: validarCEP,
    validarCampoObrigatorio: validarCampoObrigatorio,
    validarFormulario: validarFormulario
  };
})();
