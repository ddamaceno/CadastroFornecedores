window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  var ESTADOS = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];

  var CATEGORIAS = ['Alimentação', 'Comércio', 'Indústria', 'Logística', 'Serviços', 'Tecnologia', 'Outros'];

  var editId = null;

  function getFieldId(errorKey) {
    var parts = errorKey.split('.');
    return parts.length === 2 ? parts[1] : parts[0];
  }

  function clearErrors() {
    var form = document.getElementById('supplier-form');
    if (!form) return;
    var errorFields = form.querySelectorAll('.form-control--error');
    for (var i = 0; i < errorFields.length; i++) {
      errorFields[i].classList.remove('form-control--error');
    }
    var errorMsgs = form.querySelectorAll('.form-error');
    for (var j = 0; j < errorMsgs.length; j++) {
      errorMsgs[j].textContent = '';
    }
  }

  function showErrors(erros) {
    clearErrors();
    var errorKeys = Object.keys(erros);
    for (var i = 0; i < errorKeys.length; i++) {
      var key = errorKeys[i];
      var fieldId = getFieldId(key);
      var input = document.getElementById(fieldId);
      if (input) {
        input.classList.add('form-control--error');
      }
      var errorEl = document.getElementById('error-' + fieldId);
      if (errorEl) {
        errorEl.textContent = erros[key];
      }
    }
  }

  function collectFormData() {
    var dados = {
      companyName: document.getElementById('companyName').value.trim(),
      tradeName: document.getElementById('tradeName').value.trim(),
      document: document.getElementById('document').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      address: {
        zipCode: document.getElementById('zipCode').value.trim(),
        street: document.getElementById('street').value.trim(),
        number: document.getElementById('number').value.trim(),
        complement: document.getElementById('complement').value.trim(),
        neighborhood: document.getElementById('neighborhood').value.trim(),
        city: document.getElementById('city').value.trim(),
        state: document.getElementById('state').value
      },
      category: document.getElementById('category').value,
      notes: document.getElementById('notes').value.trim()
    };

    var statusRadios = document.getElementsByName('status');
    for (var i = 0; i < statusRadios.length; i++) {
      if (statusRadios[i].checked) {
        dados.status = statusRadios[i].value;
        break;
      }
    }

    if (!dados.documentType) {
      dados.documentType = CadFor.Validator.detectarDocumento(dados.document);
    }

    return dados;
  }

  function handleDocumentInput(e) {
    var input = e.target;
    var raw = input.value.replace(/\D/g, '');
    var tipo = null;
    if (raw.length === 11) {
      tipo = 'CPF';
    } else if (raw.length === 14) {
      tipo = 'CNPJ';
    }
    var hint = document.getElementById('document-hint');
    if (hint) {
      hint.textContent = tipo ? tipo + ' detectado' : '';
    }
  }

  function handleDocumentBlur(e) {
    var input = e.target;
    var raw = input.value.replace(/\D/g, '');
    if (raw.length < 11) return;
    var existing = CadFor.Storage.findByDocument(raw);
    if (existing) {
      var route = CadFor.Router.getCurrentRoute();
      if (route.params && route.params.id !== existing.id) {
        var alertEl = document.getElementById('document-duplicidade');
        if (alertEl) {
          alertEl.innerHTML = 'Este CNPJ/CPF já está cadastrado para <strong>' + escapeHtml(existing.companyName) + '</strong>.';
        }
      }
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderForm(titulo, buttonText, isEdit) {
    editId = isEdit ? CadFor.Router.getCurrentRoute().params.id : null;

    var container = document.getElementById('page-form');
    container.innerHTML = '';

    var html = '';
    html += '<div class="page-header">';
    html += '  <h1 class="page-title">' + titulo + '</h1>';
    html += '</div>';

    html += '<form id="supplier-form" class="card" novalidate>';

    html += '  <h2 class="form-section-title">Dados Principais</h2>';
    html += '  <div class="form-row">';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="companyName">Razão Social</label>';
    html += '      <input type="text" id="companyName" class="form-control" required>';
    html += '      <span class="form-error" id="error-companyName"></span>';
    html += '    </div>';
    html += '    <div class="form-group">';
    html += '      <label class="form-label" for="tradeName">Nome Fantasia</label>';
    html += '      <input type="text" id="tradeName" class="form-control">';
    html += '    </div>';
    html += '  </div>';

    html += '  <div class="form-row">';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="document">CNPJ/CPF</label>';
    html += '      <input type="text" id="document" class="form-control" required' + (isEdit ? ' readonly' : '') + '>';
    html += '      <small id="document-hint" style="display:block;font-size:0.75rem;color:var(--color-gray-500);margin-top:0.25rem"></small>';
    html += '      <div id="document-duplicidade" style="font-size:0.75rem;color:var(--color-warning);margin-top:0.25rem"></div>';
    html += '      <span class="form-error" id="error-document"></span>';
    html += '    </div>';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="email">E-mail</label>';
    html += '      <input type="email" id="email" class="form-control" required>';
    html += '      <span class="form-error" id="error-email"></span>';
    html += '    </div>';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="phone">Telefone</label>';
    html += '      <input type="text" id="phone" class="form-control" required>';
    html += '      <span class="form-error" id="error-phone"></span>';
    html += '    </div>';
    html += '  </div>';

    html += '  <h2 class="form-section-title">Endereço</h2>';
    html += '  <div class="form-row">';
    html += '    <div class="form-group" style="flex:0 0 180px">';
    html += '      <label class="form-label form-label--required" for="zipCode">CEP</label>';
    html += '      <input type="text" id="zipCode" class="form-control" required>';
    html += '      <span class="form-error" id="error-zipCode"></span>';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="form-row">';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="street">Logradouro</label>';
    html += '      <input type="text" id="street" class="form-control" required>';
    html += '      <span class="form-error" id="error-street"></span>';
    html += '    </div>';
    html += '    <div class="form-group" style="flex:0 0 120px">';
    html += '      <label class="form-label form-label--required" for="number">Número</label>';
    html += '      <input type="text" id="number" class="form-control" required>';
    html += '      <span class="form-error" id="error-number"></span>';
    html += '    </div>';
    html += '    <div class="form-group">';
    html += '      <label class="form-label" for="complement">Complemento</label>';
    html += '      <input type="text" id="complement" class="form-control">';
    html += '    </div>';
    html += '  </div>';
    html += '  <div class="form-row">';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="neighborhood">Bairro</label>';
    html += '      <input type="text" id="neighborhood" class="form-control" required>';
    html += '      <span class="form-error" id="error-neighborhood"></span>';
    html += '    </div>';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="city">Cidade</label>';
    html += '      <input type="text" id="city" class="form-control" required>';
    html += '      <span class="form-error" id="error-city"></span>';
    html += '    </div>';
    html += '    <div class="form-group">';
    html += '      <label class="form-label form-label--required" for="state">Estado</label>';
    html += '      <select id="state" class="form-control" required>';
    html += '        <option value="">Selecione...</option>';
    for (var i = 0; i < ESTADOS.length; i++) {
      html += '        <option value="' + ESTADOS[i] + '">' + ESTADOS[i] + '</option>';
    }
    html += '      </select>';
    html += '      <span class="form-error" id="error-state"></span>';
    html += '    </div>';
    html += '  </div>';

    html += '  <h2 class="form-section-title">Classificação</h2>';
    html += '  <div class="form-row">';
    html += '    <div class="form-group">';
    html += '      <label class="form-label" for="category">Categoria</label>';
    html += '      <select id="category" class="form-control">';
    html += '        <option value="">Selecione...</option>';
    for (var j = 0; j < CATEGORIAS.length; j++) {
      html += '        <option value="' + CATEGORIAS[j] + '">' + CATEGORIAS[j] + '</option>';
    }
    html += '      </select>';
    html += '    </div>';
    html += '    <div class="form-group">';
    html += '      <label class="form-label">Status</label>';
    html += '      <div style="display:flex;gap:1rem;padding-top:0.5rem">';
    html += '        <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer">';
    html += '          <input type="radio" name="status" value="ativo" checked> Ativo';
    html += '        </label>';
    html += '        <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer">';
    html += '          <input type="radio" name="status" value="inativo"> Inativo';
    html += '        </label>';
    html += '      </div>';
    html += '    </div>';
    html += '  </div>';

    html += '  <h2 class="form-section-title">Observações</h2>';
    html += '  <div class="form-group">';
    html += '    <label class="form-label" for="notes">Observações</label>';
    html += '    <textarea id="notes" class="form-control" rows="4"></textarea>';
    html += '  </div>';

    html += '  <div class="form-actions">';
    html += '    <button type="button" class="btn btn-secondary" id="btn-cancel">Cancelar</button>';
    html += '    <button type="submit" class="btn btn-primary" id="btn-submit">' + buttonText + '</button>';
    html += '  </div>';

    html += '</form>';

    container.innerHTML = html;

    applyDocumentMask();
    CadFor.Formatter.aplicarMascara(document.getElementById('phone'), 'phone');
    CadFor.Formatter.aplicarMascara(document.getElementById('zipCode'), 'cep');

    document.getElementById('document').addEventListener('input', handleDocumentInput);
    document.getElementById('document').addEventListener('blur', handleDocumentBlur);

    document.getElementById('btn-cancel').addEventListener('click', function () {
      CadFor.Router.navigate('#list');
    });

    document.getElementById('supplier-form').addEventListener('submit', function (e) {
      e.preventDefault();
      handleSubmit(function () {
        document.getElementById('btn-cancel').click();
      });
    });

    document.getElementById('companyName').focus();
  }

  function applyDocumentMask() {
    var input = document.getElementById('document');
    input.addEventListener('input', function () {
      var start = this.selectionStart;
      var end = this.selectionEnd;
      var lenBefore = this.value.length;
      var raw = this.value.replace(/\D/g, '');
      var formatted = raw;
      if (raw.length <= 11) {
        formatted = CadFor.Formatter.formatarCPF(raw);
      } else {
        formatted = CadFor.Formatter.formatarCNPJ(raw);
      }
      this.value = formatted;
      var lenAfter = this.value.length;
      var adjusted = start + (lenAfter - lenBefore);
      if (this === document.activeElement) {
        this.setSelectionRange(adjusted, adjusted);
      }
    });
  }

  function handleSubmit(onSuccess) {
    clearErrors();

    var duplicidadeEl = document.getElementById('document-duplicidade');
    if (duplicidadeEl) duplicidadeEl.innerHTML = '';

    var dados = collectFormData();
    dados.document = dados.document.replace(/\D/g, '');
    dados.phone = dados.phone.replace(/\D/g, '');
    dados.address.zipCode = dados.address.zipCode.replace(/\D/g, '');
    dados.documentType = CadFor.Validator.detectarDocumento(dados.document);

    var validacao = CadFor.Validator.validarFormulario(dados);

    if (!validacao.valido) {
      showErrors(validacao.erros);
      return;
    }

    if (!dados.address.complement) delete dados.address.complement;

    var submitBtn = document.getElementById('btn-submit');
    submitBtn.disabled = true;

    if (editId) {
      var updated = CadFor.Storage.update(editId, dados);
      if (updated) {
        CadFor.Toast.mostrarToast({ message: 'Fornecedor atualizado com sucesso!', type: 'success' });
      } else {
        CadFor.Toast.mostrarToast({ message: 'Fornecedor não encontrado.', type: 'error' });
      }
    } else {
      CadFor.Storage.create(dados);
      CadFor.Toast.mostrarToast({ message: 'Fornecedor cadastrado com sucesso!', type: 'success' });
    }

    if (onSuccess) onSuccess();
  }

  function carregarDados(fornecedor) {
    if (!fornecedor) return;
    document.getElementById('companyName').value = fornecedor.companyName || '';
    document.getElementById('tradeName').value = fornecedor.tradeName || '';
    document.getElementById('document').value = fornecedor.document || '';
    document.getElementById('email').value = fornecedor.email || '';
    document.getElementById('phone').value = fornecedor.phone || '';
    document.getElementById('zipCode').value = fornecedor.address.zipCode || '';
    document.getElementById('street').value = fornecedor.address.street || '';
    document.getElementById('number').value = fornecedor.address.number || '';
    document.getElementById('complement').value = fornecedor.address.complement || '';
    document.getElementById('neighborhood').value = fornecedor.address.neighborhood || '';
    document.getElementById('city').value = fornecedor.address.city || '';
    document.getElementById('state').value = fornecedor.address.state || '';
    document.getElementById('category').value = fornecedor.category || '';
    document.getElementById('notes').value = fornecedor.notes || '';

    var statusRadios = document.getElementsByName('status');
    for (var i = 0; i < statusRadios.length; i++) {
      if (statusRadios[i].value === fornecedor.status) {
        statusRadios[i].checked = true;
        break;
      }
    }
  }

  function inicializar() {
    var route = CadFor.Router.getCurrentRoute();
    var id = route.params ? route.params.id : null;

    var container = document.getElementById('page-form');
    container.innerHTML = '';

    if (id) {
      var fornecedor = CadFor.Storage.getById(id);
      if (!fornecedor) {
        CadFor.Toast.mostrarToast({ message: 'Fornecedor não encontrado.', type: 'error' });
        CadFor.Router.navigate('#list');
        return;
      }
      renderForm('Editar Fornecedor', 'Atualizar', true);
      carregarDados(fornecedor);
    } else {
      renderForm('Novo Fornecedor', 'Salvar', false);
    }
  }

  window.CadFor.FormPage = {
    inicializar: inicializar,
    carregarDados: carregarDados
  };
})();
