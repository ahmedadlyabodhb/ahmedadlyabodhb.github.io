/* Loads AdSense only when PUB_ID is set. Each .ad box keeps its reserved height, so layout never jumps. */
(function () {
  var c = window.AD_CONFIG || {};
  if (!c.PUB_ID) return;
  var s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(c.PUB_ID);
  document.head.appendChild(s);
  document.querySelectorAll('.ad[data-ad-slot]').forEach(function (box) {
    var slot = (c.SLOTS || {})[box.getAttribute('data-ad-slot')];
    if (!slot) return;
    box.textContent = ''; box.classList.add('is-live');
    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle'; ins.style.display = 'block'; ins.style.width = '100%'; ins.style.height = '100%';
    ins.setAttribute('data-ad-client', c.PUB_ID);
    ins.setAttribute('data-ad-slot', slot);
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    box.appendChild(ins);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  });
})();
