// TUNSAN İnşaat — etkileşimler
(function () {
  'use strict';

  // Menü gölgesi
  var ust = document.getElementById('ust');
  var kaydir = function () { ust.classList.toggle('kaydi', window.scrollY > 10); };
  window.addEventListener('scroll', kaydir, { passive: true });
  kaydir();

  // Mobil menü
  var menu = document.getElementById('menu');
  var menuAc = document.getElementById('menuAc');
  menuAc.addEventListener('click', function () {
    var acik = menu.classList.toggle('acik');
    menuAc.setAttribute('aria-expanded', acik ? 'true' : 'false');
    menuAc.setAttribute('aria-label', acik ? 'Menüyü kapat' : 'Menüyü aç');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) {
      menu.classList.remove('acik');
      menuAc.setAttribute('aria-expanded', 'false');
    }
  });

  // Görünme animasyonu ve sayaçlar
  var say = function (el) {
    var hedef = parseInt(el.getAttribute('data-say'), 10);
    var bas = null;
    var adim = function (t) {
      if (!bas) bas = t;
      var o = Math.min((t - bas) / 1400, 1);
      el.textContent = Math.round(hedef * (1 - Math.pow(1 - o, 3))).toLocaleString('tr-TR');
      if (o < 1) requestAnimationFrame(adim);
    };
    requestAnimationFrame(adim);
  };

  if ('IntersectionObserver' in window) {
    var gozcu = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (!g.isIntersecting) return;
        g.target.classList.add('gorundu');
        if (g.target.hasAttribute('data-say')) say(g.target);
        gozcu.unobserve(g.target);
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('.gorun, [data-say]').forEach(function (el) { gozcu.observe(el); });
  } else {
    document.querySelectorAll('.gorun').forEach(function (el) { el.classList.add('gorundu'); });
    document.querySelectorAll('[data-say]').forEach(function (el) { el.textContent = el.getAttribute('data-say'); });
  }

  // Proje filtresi
  var filtreler = document.querySelectorAll('.filtre button');
  filtreler.forEach(function (b) {
    b.addEventListener('click', function () {
      filtreler.forEach(function (x) { x.classList.remove('aktif'); });
      b.classList.add('aktif');
      var f = b.getAttribute('data-filtre');
      document.querySelectorAll('.proje').forEach(function (p) {
        p.classList.toggle('gizli', f !== 'hepsi' && p.getAttribute('data-tur') !== f);
      });
    });
  });

  // Teklif formu: sunucu gerekmeden WhatsApp veya e-posta ile iletir
  var form = document.getElementById('teklifFormu');
  var not = document.getElementById('formNot');
  var kanal = 'wa';
  form.querySelectorAll('button[type="submit"]').forEach(function (b) {
    b.addEventListener('click', function () { kanal = b.getAttribute('data-kanal'); });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var eksik = [];
    ['ad', 'tel', 'hizmet'].forEach(function (ad) {
      var alan = form.elements[ad];
      var bos = !alan.value.trim();
      alan.classList.toggle('hata', bos);
      if (bos) eksik.push(alan);
    });
    if (eksik.length) {
      not.textContent = 'Lütfen ad, telefon ve hizmet alanlarını doldurun.';
      eksik[0].focus();
      return;
    }
    not.textContent = '';
    var v = function (ad) { return form.elements[ad].value.trim(); };
    var metin = 'Merhaba, web sitenizden teklif talebi:\n' +
      'Ad / Firma: ' + v('ad') + '\n' +
      'Telefon: ' + v('tel') + '\n' +
      'Hizmet: ' + v('hizmet') + '\n' +
      (v('konum') ? 'İş yeri: ' + v('konum') + '\n' : '') +
      (v('mesaj') ? 'Açıklama: ' + v('mesaj') : '');
    if (kanal === 'mail') {
      window.location.href = 'mailto:info@tunsan.com.tr?subject=' +
        encodeURIComponent('Teklif talebi - ' + v('hizmet')) + '&body=' + encodeURIComponent(metin);
    } else {
      window.open('https://wa.me/905336017868?text=' + encodeURIComponent(metin), '_blank', 'noopener');
    }
  });

  document.getElementById('yil').textContent = new Date().getFullYear();
})();
