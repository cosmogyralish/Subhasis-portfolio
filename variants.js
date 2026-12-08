/* PREVIEW ONLY (staging): ?pill=1..8 swaps the open-to-work pill style. Add &pick=1 for a switcher. Delete after choosing. */
(function () {
  var q = new URLSearchParams(location.search), N = parseInt(q.get('pill'), 10);
  if (!(N >= 1 && N <= 8)) N = 1;
  var DOT = '<span class="owDot"></span>', MAIL = 'subhasisrb@gmail.com';
  var css = [
    '.owPill{transition:none}',
    '.owPill.pv2{padding:0;background:#fff;border:1px solid var(--line);color:var(--ink);overflow:hidden;gap:0}',
    '.pv2 .a{display:inline-flex;align-items:center;gap:8px;background:#3aa045;color:#fff;font-weight:600;padding:10px 14px}.pv2 .a .owDot{background:#fff;animation:none}',
    '.pv2 .b{padding:10px 16px 10px 12px;color:var(--ink)}',
    '.owPill.pv3{background:#fff;border:1.5px solid #bfe3a4;color:var(--ink);padding:8px 8px 8px 14px;text-decoration:none;gap:10px}',
    '.pv3 .go{background:#2a86e8;color:#fff;border-radius:99px;padding:6px 12px;font:600 12px var(--sans)}',
    '.owPill.pv4{background:#e8f1fd;border-color:#bcd2ee;color:#1e56a8}',
    '.owPill.pv5{background:#2b2b29;border-color:#2b2b29;color:#fff}.pv5 .owDot{background:#8ee85f}.pv5 .m{color:#c9c9c3;font-weight:400}',
    '.owPill.pv6{background:transparent;border:0;padding:0;gap:8px;flex-wrap:wrap}',
    '.pv6 .c{display:inline-flex;align-items:center;gap:8px;border-radius:99px;padding:9px 14px;font:500 13.5px var(--sans)}',
    '.pv6 .c1{background:#eaf6e1;border:1px solid #bfe3a4;color:#2b6d33}.pv6 .c2{background:#fff;border:1px solid var(--line);color:var(--ink)}',
    '.pv6 .c2 svg{width:14px;height:14px}',
    '.owPill.pv7{border:1.5px solid transparent;background:linear-gradient(#fbfbf8,#fbfbf8) padding-box,linear-gradient(120deg,#2a86e8,#7ccb4a) border-box;color:var(--ink);box-shadow:0 8px 24px rgba(42,134,232,.16);padding:10px 18px 10px 14px}',
    '.owPill.pv8{background:#fbfbf8;border:1px solid var(--line);color:var(--ink)}',
    '.pv8 mark{background:linear-gradient(transparent 58%,#ffe27a 58%);color:inherit;padding:0 .1em}',
    '.vpick{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:150;display:flex;gap:10px;align-items:center;background:#1f1f1e;color:#fff;padding:8px 12px;border-radius:14px;font:500 12px var(--sans)}',
    '.vpick select{background:#333;color:#fff;border:0;border-radius:8px;padding:6px 8px;font:500 12px var(--sans)}'
  ].join('\n');
  var H = {
    1: function () { return DOT + '<span><b>Open to work</b> &middot; Immediate joiner</span>'; },
    2: function () { return '<span class="a">' + DOT + 'Open to work</span><span class="b">Immediate joiner</span>'; },
    3: function () { return DOT + '<span><b>Open to work</b> &middot; Immediate joiner</span><span class="go">Email me &rarr;</span>'; },
    4: function () { return DOT + '<span><b>Open to work</b> &middot; Immediate joiner</span>'; },
    5: function () { return DOT + '<span><b>Open to work</b> <span class="m">&middot; Immediate joiner</span></span>'; },
    6: function () { return '<span class="c c1">' + DOT + 'Open to work</span><span class="c c2"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#3aa045"/><path d="M5.6 10.4l3 3 5.8-6.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Immediate joiner</span>'; },
    7: function () { return DOT + '<span><b>Open to work</b> &middot; Immediate joiner</span>'; },
    8: function () { return DOT + '<span><b>Open to work</b> &middot; <mark>Immediate joiner</mark></span>'; }
  };
  function go() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var el = document.querySelector('.owPill'); if (!el) return;
    el.classList.add('pv' + N); el.innerHTML = H[N]();
    if (N === 3) { var a = document.createElement('a'); a.className = el.className; a.href = 'mailto:' + MAIL; a.innerHTML = el.innerHTML; el.replaceWith(a); }
    if (q.has('pick')) {
      var b = document.createElement('div'); b.className = 'vpick';
      var o = ''; for (var i = 1; i <= 8; i++) o += '<option' + (i === N ? ' selected' : '') + '>' + i + '</option>';
      b.innerHTML = '<label>Pill <select>' + o + '</select></label>';
      b.querySelector('select').onchange = function (e) { var u = new URL(location.href); u.searchParams.set('pill', e.target.value); u.searchParams.set('pick', '1'); location.href = u; };
      document.body.appendChild(b);
    }
  }
  if (document.readyState !== 'loading') go(); else document.addEventListener('DOMContentLoaded', go);
})();
