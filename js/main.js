/**
 * Cpujorgel Informática — scripts do site (v2)
 *
 * 1. Banner: os 3 destaques se dissolvem um no outro (crossfade). Troca
 *    sozinha, pelas setas, pelas bolinhas ou arrastando para o lado.
 * 2. Menu: ganha sombra ao rolar; a troca automática pausa fora do topo.
 * 3. Entradas ao rolar: blocos ".reveal", títulos ".split" (palavra por
 *    palavra) e imagens ".reveal-img" aparecem quando chegam na tela e
 *    somem de novo quando você volta para cima (reverse on scroll).
 * 4. Encaixe: cada tópico do menu cabe inteiro na tela (computador e celular).
 * 5. Menu do celular: botão de três barrinhas que abre as opções.
 */
(function () {
  'use strict';

  var INTERVALO_MS = 6500;

  var body = document.body;
  var hero = document.querySelector('.hero');
  var track = document.querySelector('.hero__track');
  var slides = document.querySelectorAll('.hero__slide');
  var dots = document.querySelectorAll('.dot');
  var total = slides.length;
  var atual = -1;
  var timer = null;
  var pausado = false;

  document.documentElement.style.setProperty('--interval', INTERVALO_MS + 'ms');

  /* ---------- 1. Banner ---------- */

  // Marca qual destaque está na tela (cores, bolinhas, foco do teclado)
  function marcar(indice) {
    if (indice === atual) return;
    atual = indice;
    body.setAttribute('data-slide', String(atual));

    slides.forEach(function (el, i) {
      var ativo = i === atual;
      el.classList.toggle('is-current', ativo);
      el.setAttribute('aria-hidden', ativo ? 'false' : 'true');
      el.querySelectorAll('a').forEach(function (a) { a.tabIndex = ativo ? 0 : -1; });
    });

    dots.forEach(function (dot, i) {
      var ativo = i === atual;
      dot.classList.remove('is-active');
      if (ativo) {
        void dot.offsetWidth;                 // reinicia a barra de progresso
        dot.classList.add('is-active');
      }
      dot.setAttribute('aria-current', ativo ? 'true' : 'false');
    });
  }

  // Troca para o destaque pedido (o CSS faz o crossfade)
  function irPara(indice) {
    marcar((indice + total) % total);
    iniciarTimer();
  }

  function iniciarTimer() {
    clearInterval(timer);
    timer = setInterval(function () {
      if (!pausado) irPara(atual + 1);
    }, INTERVALO_MS);
  }

  var prev = document.querySelector('.arrow--prev');
  var next = document.querySelector('.arrow--next');
  if (prev) prev.addEventListener('click', function () { irPara(atual - 1); });
  if (next) next.addEventListener('click', function () { irPara(atual + 1); });
  dots.forEach(function (dot, i) { dot.addEventListener('click', function () { irPara(i); }); });

  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); irPara(atual - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); irPara(atual + 1); }
  });

  // Arrastar para o lado com o dedo ou com o mouse troca o destaque
  var inicioX = null, inicioY = 0;
  track.addEventListener('pointerdown', function (e) {
    if (e.target.closest('a, button')) return;
    inicioX = e.clientX; inicioY = e.clientY;
  });
  track.addEventListener('pointerup', function (e) {
    if (inicioX === null) return;
    var dx = e.clientX - inicioX, dy = e.clientY - inicioY;
    inicioX = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) irPara(dx < 0 ? atual + 1 : atual - 1);
  });
  track.addEventListener('pointercancel', function () { inicioX = null; });

  /* ---------- 2. Menu e pausa ao rolar ---------- */
  function aoRolar() {
    body.classList.toggle('is-scrolled', window.scrollY > 40);
    pausado = window.scrollY > hero.offsetHeight * 0.6;
    body.classList.toggle('is-paused', pausado);
  }
  var quadroPedido = false;
  window.addEventListener('scroll', function () {
    if (quadroPedido) return;
    quadroPedido = true;
    requestAnimationFrame(function () { quadroPedido = false; aoRolar(); });
  }, { passive: true });

  /* ---------- 3. Entradas ao rolar ---------- */

  // Títulos: envolve cada palavra para aparecer uma de cada vez
  document.querySelectorAll('.split').forEach(function (titulo) {
    var i = 0;
    (function envolver(no) {
      Array.prototype.slice.call(no.childNodes).forEach(function (filho) {
        if (filho.nodeType === 3) {
          var partes = filho.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          partes.forEach(function (p) {
            if (!p) return;
            if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
            var s = document.createElement('span');
            s.className = 'w';
            s.style.setProperty('--i', String(i++));
            s.textContent = p;
            frag.appendChild(s);
          });
          no.replaceChild(frag, filho);
        } else if (filho.nodeType === 1) {
          envolver(filho);
        }
      });
    })(titulo);
    titulo.setAttribute('aria-label', titulo.textContent.replace(/\s+/g, ' ').trim());
  });

  var itens = document.querySelectorAll('.reveal, .split, .reveal-img');
  if ('IntersectionObserver' in window) {
    // Reverse on scroll: ao voltar para cima, o que sai pela parte de baixo
    // da tela desaparece de novo, e reaparece quando você desce outra vez.
    var observador = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-in');
        } else if (entrada.boundingClientRect.top > 0) {
          entrada.target.classList.remove('is-in');
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -10px 0px' });
    itens.forEach(function (el) { observador.observe(el); });
  } else {
    itens.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- 4. Cada tópico cabe numa tela (computador e celular) ---------- */
  var header = document.querySelector('.site-header');
  var caixas = document.querySelectorAll('.services > .wrap, .ml > .wrap, .counter > .wrap, .visit > .wrap, .ml-band > .wrap');
  var ZOOM_MINIMO = 0.55;      // no computador
  var ZOOM_MINIMO_CELULAR = 0.62;

  function encaixar() {
    var barra = header ? header.querySelector('.nav') : null;   // só a barra, sem o menu do celular aberto
    var alturaMenu = barra ? barra.offsetHeight : 72;
    document.documentElement.style.setProperty('--header-h', alturaMenu + 'px');
    var computador = window.innerWidth > 1000;
    var folga = computador ? 40 : 36;                        // espaço livre em cima e embaixo
    var disponivel = window.innerHeight - alturaMenu - folga;
    var minimo = computador ? ZOOM_MINIMO : ZOOM_MINIMO_CELULAR;

    caixas.forEach(function (caixa) {
      caixa.style.zoom = '';
      var altura = caixa.offsetHeight;
      if (altura > disponivel) {
        caixa.style.zoom = String(Math.max(minimo, disponivel / altura));
      }
    });
  }
  var esperaEncaixe = null;
  window.addEventListener('resize', function () {
    clearTimeout(esperaEncaixe);
    esperaEncaixe = setTimeout(encaixar, 120);
  });
  window.addEventListener('load', encaixar);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(encaixar);
  encaixar();

  /* ---------- 5. Menu do celular (três barrinhas) ---------- */
  var botaoMenu = document.querySelector('.menu-toggle');
  var menuCelular = document.getElementById('menu-celular');
  function abrirMenu(abrir) {
    menuCelular.hidden = !abrir;
    botaoMenu.setAttribute('aria-expanded', abrir ? 'true' : 'false');
    botaoMenu.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  }
  if (botaoMenu && menuCelular) {
    botaoMenu.addEventListener('click', function () { abrirMenu(menuCelular.hidden); });
    menuCelular.addEventListener('click', function (e) { if (e.target.closest('a')) abrirMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') abrirMenu(false); });
    document.addEventListener('click', function (e) {
      if (!menuCelular.hidden && !e.target.closest('.site-header')) abrirMenu(false);
    });
  }

  aoRolar();
  marcar(0);
  iniciarTimer();
})();
