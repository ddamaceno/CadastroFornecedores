window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  var searchTerm = '';
  var currentPage = 1;
  var perPage = 10;
  var sortColumn = 'companyName';
  var sortDirection = 'asc';
  var searchTimeout = null;
  var allData = [];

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
    return day + '/' + month + '/' + year;
  }

  function getStatusHtml(status) {
    if (status === 'ativo') {
      return '<span class="status status--ativo">Ativo</span>';
    }
    return '<span class="status status--inativo">Inativo</span>';
  }

  function formatDocument(item) {
    if (!item.document || !item.documentType) return '';
    if (item.documentType === 'CPF') {
      return CadFor.Formatter.formatarCPF(item.document);
    }
    return CadFor.Formatter.formatarCNPJ(item.document);
  }

  function sortData(data, column, direction) {
    var sorted = data.slice();
    sorted.sort(function (a, b) {
      var valA, valB;
      if (column === 'createdAt') {
        valA = new Date(a.createdAt).getTime();
        valB = new Date(b.createdAt).getTime();
      } else {
        valA = (a[column] || '').toLowerCase();
        valB = (b[column] || '').toLowerCase();
      }
      if (valA < valB) return direction === 'asc' ? -1 : 1;
      if (valA > valB) return direction === 'asc' ? 1 : -1;
      return 0;
    });
    return sorted;
  }

  function renderEmptyStateHtml(message, buttonText, buttonAction) {
    var html = '<div class="empty-state">'
      + '<div class="empty-state__icon">'
      + '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'
      + '<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>'
      + '<polyline points="13 2 13 9 20 9"/>'
      + '</svg>'
      + '</div>'
      + '<h3 class="empty-state__title">' + escapeHtml(message) + '</h3>';
    if (buttonText) {
      html += '<button class="btn btn-primary empty-state__btn">' + escapeHtml(buttonText) + '</button>';
    }
    html += '</div>';
    return html;
  }

  function handleDelete(id, name) {
    CadFor.Confirm.confirmar({
      message: 'Tem certeza que deseja excluir o fornecedor "' + name + '"? Esta ação não pode ser desfeita.',
      title: 'Excluir Fornecedor',
      confirmText: 'Excluir',
      cancelText: 'Cancelar',
      variant: 'danger'
    }).then(function (confirmed) {
      if (confirmed) {
        CadFor.Storage.delete(id);
        CadFor.Toast.mostrarToast({ message: 'Fornecedor excluído com sucesso!', type: 'success' });
        renderizarLista();
      }
    });
  }

  function renderizarLista() {
    var container = document.getElementById('page-list');
    container.innerHTML = '';

    var filters = {};
    if (searchTerm) {
      filters.search = searchTerm;
    }
    allData = CadFor.Storage.getAllByFilter(filters);

    if (allData.length === 0) {
      if (searchTerm) {
        container.innerHTML = renderEmptyStateHtml(
          'Nenhum resultado encontrado para "' + searchTerm + '"',
          'Limpar Filtros'
        );
        var btn = container.querySelector('.empty-state__btn');
        if (btn) {
          btn.addEventListener('click', function () {
            searchTerm = '';
            currentPage = 1;
            renderizarLista();
          });
        }
      } else {
        container.innerHTML = renderEmptyStateHtml(
          'Nenhum fornecedor cadastrado',
          'Cadastrar Primeiro Fornecedor'
        );
        var btn2 = container.querySelector('.empty-state__btn');
        if (btn2) {
          btn2.addEventListener('click', function () {
            CadFor.Router.navigate('#form');
          });
        }
      }
      return;
    }

    var sortedData = sortData(allData, sortColumn, sortDirection);
    var totalPages = Math.ceil(sortedData.length / perPage) || 1;
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    var start = (currentPage - 1) * perPage;
    var end = Math.min(start + perPage, sortedData.length);
    var pageData = sortedData.slice(start, end);

    var html = '';

    html += '<div class="page-header">';
    html += '  <h1 class="page-title">Fornecedores</h1>';
    html += '  <button class="btn btn-primary" id="btn-new-supplier">+ Novo Fornecedor</button>';
    html += '</div>';

    html += '<div class="filter-bar">';
    html += '  <div class="filter-group filter-search">';
    html += '    <label>Buscar</label>';
    html += '    <input type="text" class="form-control" id="search-input" placeholder="Buscar por nome, documento ou email..." value="' + escapeHtml(searchTerm) + '">';
    html += '  </div>';
    html += '  <div class="filter-actions">';
    html += '    <button class="btn btn-secondary" id="btn-export">Exportar CSV</button>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="table">';
    html += '  <table aria-label="Lista de fornecedores">';
    html += '    <thead>';
    html += '      <tr>';
    html += '        <th class="sortable' + (sortColumn === 'companyName' ? ' ' + sortDirection : '') + '" data-sort="companyName">Razão Social</th>';
    html += '        <th class="sortable' + (sortColumn === 'document' ? ' ' + sortDirection : '') + '" data-sort="document">CNPJ/CPF</th>';
    html += '        <th class="sortable' + (sortColumn === 'email' ? ' ' + sortDirection : '') + '" data-sort="email">E-mail</th>';
    html += '        <th class="sortable' + (sortColumn === 'category' ? ' ' + sortDirection : '') + '" data-sort="category">Categoria</th>';
    html += '        <th class="sortable' + (sortColumn === 'status' ? ' ' + sortDirection : '') + '" data-sort="status">Status</th>';
    html += '        <th class="sortable' + (sortColumn === 'createdAt' ? ' ' + sortDirection : '') + '" data-sort="createdAt">Criado em</th>';
    html += '        <th class="table__actions">Ações</th>';
    html += '      </tr>';
    html += '    </thead>';
    html += '    <tbody>';

    for (var i = 0; i < pageData.length; i++) {
      var item = pageData[i];
      html += '      <tr>';
      html += '        <td data-label="Razão Social">' + escapeHtml(item.companyName) + '</td>';
      html += '        <td data-label="CNPJ/CPF">' + formatDocument(item) + '</td>';
      html += '        <td data-label="E-mail">' + escapeHtml(item.email) + '</td>';
      html += '        <td data-label="Categoria">' + escapeHtml(item.category) + '</td>';
      html += '        <td data-label="Status">' + getStatusHtml(item.status) + '</td>';
      html += '        <td data-label="Criado em">' + formatDate(item.createdAt) + '</td>';
      html += '        <td class="table__actions" data-label="Ações">';
      html += '          <button class="btn btn-ghost btn-sm action-view" data-id="' + item.id + '">👁 Visualizar</button>';
      html += '          <button class="btn btn-ghost btn-sm action-edit" data-id="' + item.id + '">✏️ Editar</button>';
      html += '          <button class="btn btn-ghost btn-sm action-delete" data-id="' + item.id + '" data-name="' + escapeHtml(item.companyName) + '">🗑 Excluir</button>';
      html += '        </td>';
      html += '      </tr>';
    }

    html += '    </tbody>';
    html += '  </table>';
    html += '</div>';

    html += '<div class="pagination" style="display:flex;align-items:center;justify-content:space-between;margin-top:1rem">';
    html += '  <button class="btn btn-secondary btn-sm" id="prev-page"' + (currentPage <= 1 ? ' disabled' : '') + '>Anterior</button>';
    html += '  <span>Página ' + currentPage + ' de ' + totalPages + ' (' + sortedData.length + ' fornecedor' + (sortedData.length !== 1 ? 'es' : '') + ')</span>';
    html += '  <button class="btn btn-secondary btn-sm" id="next-page"' + (currentPage >= totalPages ? ' disabled' : '') + '>Próximo</button>';
    html += '</div>';

    container.innerHTML = html;

    document.getElementById('btn-new-supplier').addEventListener('click', function () {
      CadFor.Router.navigate('#form');
    });

    var searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', function () {
      var input = this;
      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(function () {
        searchTerm = input.value;
        currentPage = 1;
        renderizarLista();
      }, 300);
    });

    var headers = container.querySelectorAll('.sortable');
    for (var j = 0; j < headers.length; j++) {
      headers[j].addEventListener('click', function () {
        var col = this.getAttribute('data-sort');
        if (col === sortColumn) {
          sortDirection = sortDirection === 'asc' ? 'desc' : 'asc';
        } else {
          sortColumn = col;
          sortDirection = 'asc';
        }
        currentPage = 1;
        renderizarLista();
      });
    }

    var prevBtn = document.getElementById('prev-page');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        if (currentPage > 1) {
          currentPage--;
          renderizarLista();
        }
      });
    }

    var nextBtn = document.getElementById('next-page');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        if (currentPage < totalPages) {
          currentPage++;
          renderizarLista();
        }
      });
    }

    var viewBtns = container.querySelectorAll('.action-view');
    for (var k = 0; k < viewBtns.length; k++) {
      viewBtns[k].addEventListener('click', function () {
        CadFor.Router.navigate('#detail/' + this.getAttribute('data-id'));
      });
    }

    var editBtns = container.querySelectorAll('.action-edit');
    for (var l = 0; l < editBtns.length; l++) {
      editBtns[l].addEventListener('click', function () {
        CadFor.Router.navigate('#form/' + this.getAttribute('data-id'));
      });
    }

    var deleteBtns = container.querySelectorAll('.action-delete');
    for (var m = 0; m < deleteBtns.length; m++) {
      deleteBtns[m].addEventListener('click', function () {
        var id = this.getAttribute('data-id');
        var name = this.getAttribute('data-name');
        handleDelete(id, name);
      });
    }

    var exportBtn = document.getElementById('btn-export');
    if (exportBtn) {
      if (CadFor.Export && CadFor.Export.exportarCSV) {
        exportBtn.addEventListener('click', function () {
          CadFor.Export.exportarCSV(allData);
        });
      } else {
        exportBtn.addEventListener('click', function () {
          CadFor.Toast.mostrarToast({ message: 'Exportação CSV em breve.', type: 'info' });
        });
      }
    }
  }

  function inicializar() {
    searchTerm = '';
    currentPage = 1;
    sortColumn = 'companyName';
    sortDirection = 'asc';
    var container = document.getElementById('page-list');
    container.innerHTML = '';
    renderizarLista();
  }

  window.CadFor.ListPage = {
    renderizarLista: renderizarLista,
    inicializar: inicializar
  };
})();
