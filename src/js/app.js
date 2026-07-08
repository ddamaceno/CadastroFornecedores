window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  function inicializar() {
    popularDadosIniciais();
    CadFor.Router.init();

    document.addEventListener('route-change', function (e) {
      var route = e.detail;
      limparPaginas();
      var activePage = document.querySelector('.page[data-page="' + route.page + '"]');
      if (activePage) {
        activePage.classList.add('page--active');
      }
      atualizarNavAtivo(route.page);
      rotear(route);
    });

    configurarMenuMobile();
    configurarErrorHandlers();
  }

  function popularDadosIniciais() {
    try {
      var raw = sessionStorage.getItem('cadFornecedores');
      if (!raw || JSON.parse(raw).length === 0) {
        var seedData = CadFor.Seed.dados;
        for (var i = 0; i < seedData.length; i++) {
          CadFor.Storage.create(seedData[i]);
        }
      }
    } catch (e) {
      // silent
    }
  }

  function limparPaginas() {
    var pages = document.querySelectorAll('.page');
    for (var i = 0; i < pages.length; i++) {
      pages[i].classList.remove('page--active');
      pages[i].innerHTML = '';
    }
  }

  function atualizarNavAtivo(page) {
    var links = document.querySelectorAll('[data-nav]');
    for (var i = 0; i < links.length; i++) {
      links[i].classList.remove('app-header__nav-link--active');
      var navPage = links[i].getAttribute('data-nav');
      if (navPage === page) {
        links[i].classList.add('app-header__nav-link--active');
      }
    }
  }

  function rotear(route) {
    switch (route.page) {
      case 'list':
        CadFor.ListPage.inicializar();
        break;
      case 'form':
        CadFor.FormPage.inicializar();
        break;
      case 'detail':
        CadFor.DetailPage.inicializar();
        break;
    }
  }

  function configurarMenuMobile() {
    var toggle = document.getElementById('menu-toggle');
    var nav = document.getElementById('main-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        nav.classList.toggle('app-header__nav--open');
        var expanded = toggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true';
        toggle.setAttribute('aria-expanded', expanded);
      });
    }
  }

  function configurarErrorHandlers() {
    window.onerror = function () {
      CadFor.Toast.mostrarToast({ message: 'Ocorreu um erro inesperado.', type: 'error', duration: 5000 });
    };

    window.addEventListener('unhandledrejection', function () {
      CadFor.Toast.mostrarToast({ message: 'Ocorreu um erro inesperado.', type: 'error', duration: 5000 });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    CadFor.App.inicializar();
  });

  window.CadFor.App = {
    inicializar: inicializar
  };
})();
