window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  function parseRoute(hash) {
    var match = hash.match(/^#(\w+)(?:\/(.+))?$/);
    if (!match) {
      return { page: 'list', params: {} };
    }
    var page = match[1];
    var params = {};
    if (match[2]) {
      params.id = match[2];
    }
    return { page: page, params: params };
  }

  function handleRouteChange() {
    var hash = window.location.hash;
    var route = parseRoute(hash);
    route.hash = hash;
    var event = new CustomEvent('route-change', { detail: route });
    document.dispatchEvent(event);
  }

  function init() {
    window.addEventListener('hashchange', handleRouteChange);
    handleRouteChange();
  }

  function navigate(hash) {
    window.location.hash = hash;
  }

  function getCurrentRoute() {
    var hash = window.location.hash;
    var route = parseRoute(hash);
    route.hash = hash;
    return route;
  }

  window.CadFor.Router = {
    init: init,
    navigate: navigate,
    getCurrentRoute: getCurrentRoute
  };
})();
