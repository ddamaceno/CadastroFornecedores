window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  var ICONS = {
    empty: '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="8" width="32" height="26" rx="3" stroke="currentColor" stroke-width="2" fill="none"/><path d="M4 14h32" stroke="currentColor" stroke-width="2"/><rect x="10" y="20" width="8" height="2" rx="1" fill="currentColor"/><rect x="10" y="25" width="12" height="2" rx="1" fill="currentColor"/><rect x="22" y="20" width="8" height="2" rx="1" fill="currentColor"/><rect x="22" y="25" width="8" height="2" rx="1" fill="currentColor"/></svg>',
    'no-results': '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="10" stroke="currentColor" stroke-width="2" fill="none"/><path d="M24 24l10 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    'not-found': '<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="16" r="8" stroke="currentColor" stroke-width="2" fill="none"/><path d="M20 24v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="20" cy="16" r="1" fill="currentColor"/><path d="M12 32h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  var DEFAULTS = {
    empty: {
      title: 'Nenhum fornecedor cadastrado',
      text: 'Clique no botão abaixo para cadastrar o primeiro fornecedor.',
      actionText: 'Cadastrar Primeiro Fornecedor',
      actionLink: '#form'
    },
    'no-results': {
      title: 'Nenhum resultado encontrado',
      text: 'Tente ajustar os filtros ou buscar por outro termo.',
      actionText: 'Limpar Filtros',
      actionLink: '#list'
    },
    'not-found': {
      title: 'Fornecedor não encontrado',
      text: 'O fornecedor que você está procurando não existe ou foi removido.',
      actionText: 'Voltar para Listagem',
      actionLink: '#list'
    }
  };

  function renderEmptyState(type, options) {
    type = type || 'empty';
    options = options || {};

    var config = DEFAULTS[type] || DEFAULTS.empty;
    var icon = ICONS[type] || ICONS.empty;

    var title = options.title || config.title;
    var text = options.text || config.text;
    var actionText = options.actionText || config.actionText;
    var actionLink = options.actionLink || config.actionLink;

    if (type === 'no-results' && options.searchTerm) {
      text = 'Nenhum resultado encontrado para <strong>"' + options.searchTerm + '"</strong>.';
    }

    return ''
      + '<div class="empty-state">'
      + '<div class="empty-state__icon">' + icon + '</div>'
      + '<h3 class="empty-state__title">' + title + '</h3>'
      + '<p class="empty-state__text">' + text + '</p>'
      + '<a href="' + actionLink + '" class="btn btn-primary">' + actionText + '</a>'
      + '</div>';
  }

  window.CadFor.EmptyState = {
    renderEmptyState: renderEmptyState
  };
})();
