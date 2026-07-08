window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatDate(isoString) {
    if (!isoString) return '';
    var d = new Date(isoString);
    var day = ('0' + d.getDate()).slice(-2);
    var month = ('0' + (d.getMonth() + 1)).slice(-2);
    var year = d.getFullYear();
    var hour = ('0' + d.getHours()).slice(-2);
    var min = ('0' + d.getMinutes()).slice(-2);
    return day + '/' + month + '/' + year + ' ' + hour + ':' + min;
  }

  function formatDocument(item) {
    if (!item.document || !item.documentType) return '';
    if (item.documentType === 'CPF') {
      return CadFor.Formatter.formatarCPF(item.document);
    }
    return CadFor.Formatter.formatarCNPJ(item.document);
  }

  function getStatusBadge(status) {
    if (status === 'ativo') {
      return '<span class="badge badge-success">Ativo</span>';
    }
    return '<span class="badge badge-gray">Inativo</span>';
  }

  function getCategoryBadge(category) {
    return '<span class="badge badge-info">' + escapeHtml(category) + '</span>';
  }

  function formatAddress(fornecedor) {
    if (!fornecedor.address) return '';
    var addr = fornecedor.address;
    var parts = [];
    var line = (addr.street || '') + ', ' + (addr.number || 's/n');
    if (addr.complement) {
      line += ', ' + addr.complement;
    }
    parts.push(line);
    parts.push((addr.neighborhood || ''));
    parts.push((addr.city || '') + '/' + (addr.state || ''));
    if (addr.zipCode) {
      parts.push(CadFor.Formatter.formatarCEP(addr.zipCode));
    }
    return parts.join(' - ');
  }

  function inicializar() {
    var route = CadFor.Router.getCurrentRoute();
    var id = route.params ? route.params.id : null;

    var container = document.getElementById('page-detail');
    container.innerHTML = '';

    if (!id) {
      renderNotFound(container);
      return;
    }

    var fornecedor = CadFor.Storage.getById(id);
    if (!fornecedor) {
      renderNotFound(container);
      return;
    }

    renderDetail(container, fornecedor);
  }

  function renderNotFound(container) {
    var html = '<div class="empty-state">'
      + '<div class="empty-state__icon">'
      + '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'
      + '<circle cx="11" cy="11" r="8"/>'
      + '<path d="M21 21l-4.35-4.35"/>'
      + '<line x1="8" y1="11" x2="14" y2="11"/>'
      + '</svg>'
      + '</div>'
      + '<h3 class="empty-state__title">Fornecedor não encontrado</h3>'
      + '<p style="color:var(--color-gray-500);margin-bottom:1rem">O fornecedor solicitado não existe ou foi removido.</p>'
      + '<button class="btn btn-primary" id="btn-back-empty">Voltar</button>'
      + '</div>';

    container.innerHTML = html;

    var btn = document.getElementById('btn-back-empty');
    if (btn) {
      btn.addEventListener('click', function () {
        CadFor.Router.navigate('#list');
      });
    }
  }

  function renderDetail(container, fornecedor) {
    var html = '';

    html += '<div class="page-header">';
    html += '  <h1 class="page-title">' + escapeHtml(fornecedor.companyName) + '</h1>';
    html += '  <div style="display:flex;gap:0.5rem;flex-wrap:wrap">';
    html += '    <button class="btn btn-secondary" id="btn-back">Voltar</button>';
    html += '    <button class="btn btn-primary" id="btn-edit">Editar</button>';
    html += '    <button class="btn btn-danger" id="btn-delete">Excluir</button>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="card" style="margin-bottom:1.5rem">';
    html += '  <h2 style="font-size:1.125rem;font-weight:600;margin-bottom:1rem;color:var(--color-gray-900)">Dados Principais</h2>';
    html += '  <div class="grid-2">';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Razão Social</strong>';
    html += '      <span>' + escapeHtml(fornecedor.companyName) + '</span>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Nome Fantasia</strong>';
    html += '      <span>' + (fornecedor.tradeName ? escapeHtml(fornecedor.tradeName) : '<span style="color:var(--color-gray-400);font-style:italic">—</span>') + '</span>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">CNPJ/CPF</strong>';
    html += '      <span>' + formatDocument(fornecedor) + '</span>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">E-mail</strong>';
    html += '      <span>' + escapeHtml(fornecedor.email) + '</span>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Telefone</strong>';
    html += '      <span>' + CadFor.Formatter.formatarTelefone(fornecedor.phone) + '</span>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Status</strong>';
    html += '      <span>' + getStatusBadge(fornecedor.status) + '</span>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="card" style="margin-bottom:1.5rem">';
    html += '  <h2 style="font-size:1.125rem;font-weight:600;margin-bottom:1rem;color:var(--color-gray-900)">Endereço</h2>';
    html += '  <p>' + escapeHtml(formatAddress(fornecedor)) + '</p>';
    html += '</div>';

    html += '<div class="card">';
    html += '  <h2 style="font-size:1.125rem;font-weight:600;margin-bottom:1rem;color:var(--color-gray-900)">Informações Adicionais</h2>';
    html += '  <div class="grid-2">';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Categoria</strong>';
    html += '      <span>' + (fornecedor.category ? getCategoryBadge(fornecedor.category) : '<span style="color:var(--color-gray-400);font-style:italic">—</span>') + '</span>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Observações</strong>';
    html += '      <p>' + (fornecedor.notes ? escapeHtml(fornecedor.notes) : '<span style="color:var(--color-gray-400);font-style:italic">Sem observações</span>') + '</p>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Criado em</strong>';
    html += '      <span>' + formatDate(fornecedor.createdAt) + '</span>';
    html += '    </div>';
    html += '    <div>';
    html += '      <strong style="display:block;font-size:0.75rem;text-transform:uppercase;color:var(--color-gray-500);margin-bottom:0.25rem">Atualizado em</strong>';
    html += '      <span>' + formatDate(fornecedor.updatedAt) + '</span>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';

    container.innerHTML = html;

    document.getElementById('btn-back').addEventListener('click', function () {
      CadFor.Router.navigate('#list');
    });

    document.getElementById('btn-edit').addEventListener('click', function () {
      CadFor.Router.navigate('#form/' + fornecedor.id);
    });

    document.getElementById('btn-delete').addEventListener('click', function () {
      handleDelete(fornecedor);
    });
  }

  function handleDelete(fornecedor) {
    CadFor.Confirm.confirmar({
      message: 'Tem certeza que deseja excluir o fornecedor "' + fornecedor.companyName + '"? Esta ação não pode ser desfeita.',
      title: 'Excluir Fornecedor',
      confirmText: 'Excluir',
      cancelText: 'Cancelar',
      variant: 'danger'
    }).then(function (confirmed) {
      if (confirmed) {
        CadFor.Storage.delete(fornecedor.id);
        CadFor.Toast.mostrarToast({ message: 'Fornecedor excluído com sucesso!', type: 'success' });
        CadFor.Router.navigate('#list');
      }
    });
  }

  window.CadFor.DetailPage = {
    inicializar: inicializar
  };
})();
