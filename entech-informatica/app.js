/* Entech Informática | prévia do site
 * Sem cookies e sem scripts de terceiros. Funções: menu mobile, animação de entrada e formulário que abre o WhatsApp.
 */
(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');

  /* menu mobile */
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

  /* revelar seções ao rolar */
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

  /* formulário -> WhatsApp (nada é gravado no site) */
  var form = d.getElementById('form-contato');
  if (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = function (id) { var el = d.getElementById(id); return el ? el.value.trim() : ''; };
      var nome = v('f-nome'), tel = v('f-tel'), assunto = v('f-assunto'), msg = v('f-msg');
      var texto = 'Olá! Vim pelo site da Entech Informática.\n' +
        (nome ? 'Nome: ' + nome + '\n' : '') +
        (tel ? 'Telefone: ' + tel + '\n' : '') +
        (assunto ? 'Assunto: ' + assunto + '\n' : '') +
        (msg ? '\n' + msg : '');
      var url = 'https://wa.me/5565992548571?text=' + encodeURIComponent(texto);
      window.open(url, '_blank', 'noopener');
    });
  }
})();
