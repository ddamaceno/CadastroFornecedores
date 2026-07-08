window.CadFor = window.CadFor || {};

(function () {
  'use strict';

  var STORAGE_KEY = 'cadFornecedores';

  function generateId() {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      return crypto.randomUUID();
    }
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  function _getData() {
    try {
      var raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      return [];
    }
  }

  function _saveData(data) {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function getAll() {
    var data = _getData();
    data.sort(function (a, b) {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
    return data;
  }

  function getById(id) {
    var data = _getData();
    for (var i = 0; i < data.length; i++) {
      if (data[i].id === id) return data[i];
    }
    return null;
  }

  function create(dados) {
    var data = _getData();
    var now = new Date().toISOString();
    var item = {
      id: generateId(),
      createdAt: now,
      updatedAt: now,
      status: 'ativo'
    };
    Object.assign(item, dados);
    data.push(item);
    _saveData(data);
    return item;
  }

  function update(id, novosDados) {
    var data = _getData();
    for (var i = 0; i < data.length; i++) {
      if (data[i].id === id) {
        var now = new Date().toISOString();
        data[i].updatedAt = now;
        Object.assign(data[i], novosDados);
        data[i].createdAt = data[i].createdAt || now;
        _saveData(data);
        return data[i];
      }
    }
    return null;
  }

  function delete_(id) {
    var data = _getData();
    for (var i = 0; i < data.length; i++) {
      if (data[i].id === id) {
        data.splice(i, 1);
        _saveData(data);
        return true;
      }
    }
    return false;
  }

  function findByDocument(document) {
    var data = _getData();
    for (var i = 0; i < data.length; i++) {
      if (data[i].document === document) return data[i];
    }
    return null;
  }

  function getAllByFilter(filters) {
    var data = getAll();
    if (!filters) return data;
    if (filters.status) {
      data = data.filter(function (item) {
        return item.status === filters.status;
      });
    }
    if (filters.category) {
      data = data.filter(function (item) {
        return item.category === filters.category;
      });
    }
    if (filters.search) {
      var term = filters.search.toLowerCase();
      data = data.filter(function (item) {
        return (
          (item.companyName && item.companyName.toLowerCase().indexOf(term) !== -1) ||
          (item.tradeName && item.tradeName.toLowerCase().indexOf(term) !== -1) ||
          (item.document && item.document.toLowerCase().indexOf(term) !== -1) ||
          (item.email && item.email.toLowerCase().indexOf(term) !== -1) ||
          (item.city && item.city.toLowerCase().indexOf(term) !== -1)
        );
      });
    }
    return data;
  }

  window.CadFor.Storage = {
    getAll: getAll,
    getById: getById,
    create: create,
    update: update,
    delete: delete_,
    findByDocument: findByDocument,
    getAllByFilter: getAllByFilter
  };
})();
