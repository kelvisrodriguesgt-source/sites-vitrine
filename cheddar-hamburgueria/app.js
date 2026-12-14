/* Cheddar Hamburgueria | prévia do site
 * Sem cookies e sem scripts de terceiros. Funções: menu mobile, animação de entrada e formulário de pedido que abre o WhatsApp.
 */
(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');

  var btn = d.querySelector('.nav-toggle');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = d.body.classList.toggle('nav-open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && d.body.classList.contains('nav-open')) { btn.click(); btn.focus(); }
    });
    d.querySelectorAll('.top nav a').forEach(function (a) {
      a.addEventListener('click', function () { if (d.body.classList.contains('nav-open')) btn.click(); });
    });
  }

  var els = d.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (e) { io.observe(e); });
  }

  /* formulário de pedido -> WhatsApp (nada é gravado no site) */
  var form = d.getElementById('form-pedido');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = function (id) { var el = d.getElementById(id); return el ? el.value.trim() : ''; };
      var nome = v('f-nome'), tipo = v('f-tipo'), pedido = v('f-pedido'), end = v('f-end');
      var texto = 'Olá! Vim pelo site da Cheddar Hamburgueria e quero fazer um pedido.\n' +
        (nome ? 'Nome: ' + nome + '\n' : '') +
        (tipo ? 'Como prefiro receber: ' + tipo + '\n' : '') +
        (pedido ? 'Pedido: ' + pedido + '\n' : '') +
        (end ? 'Endereço / referência: ' + end + '\n' : '');
      window.open('https://wa.me/5565996076110?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
  }
})();
