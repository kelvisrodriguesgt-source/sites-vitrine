(function () {
  var d = document;
  d.documentElement.classList.add('js');

  function init() {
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

    var form = d.getElementById('form-agenda');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (!form.reportValidity()) return;
        var f = form.elements;
        var msg = 'Olá, estou testando o site de exemplo Studio Lótus. Meu nome é ' + f.nome.value.trim() +
          ', telefone ' + f.tel.value.trim() + '. Melhor dia: ' + f.dia.value + '. Procedimento: ' + f.proc.value + '.';
        window.open('https://wa.me/5565999034981?text=' + encodeURIComponent(msg), '_blank', 'noopener');
      });
    }
  }

  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', init); else init();
})();
