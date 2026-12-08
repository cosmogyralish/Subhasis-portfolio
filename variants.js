/* PREVIEW ONLY (staging). Lets you flip between design options with ?ow=1..10&ft=1..5&tl=1..4 (add &pick=1 for the switcher bar).
   Once an option is chosen it gets baked into index.html and this file is deleted. Never merge this file to main. */
(function () {
  var q = new URLSearchParams(location.search);
  var num = function (k, max) { var v = parseInt(q.get(k), 10); return v >= 1 && v <= max ? v : 1; };
  var OW = num('ow', 10), FT = num('ft', 5), TL = num('tl', 4);
  var MAIL = 'subhasisrb@gmail.com';

  var css = [
    /* ---------- open to work: shared ---------- */
    '.ow{position:relative}',
    '.ow .owDot{display:inline-block;width:9px;height:9px;border-radius:50%;background:#3aa045;box-shadow:0 0 0 0 rgba(58,160,69,.55);animation:owPulse 2s infinite;flex:none}',
    '@keyframes owPulse{70%{box-shadow:0 0 0 9px rgba(58,160,69,0)}100%{box-shadow:0 0 0 0 rgba(58,160,69,0)}}',
    '.ow .owLab{display:inline-flex;align-items:center;gap:8px;font:500 11.5px var(--mono);letter-spacing:.09em;text-transform:uppercase;color:#2f7d38}',
    '.ow .owH{font:400 26px/1.1 var(--serif);margin:12px 0 8px;color:var(--ink)}',
    '.ow p{font-size:13.5px;line-height:1.5;color:var(--ink2);margin:0 0 14px}',
    '.ow .owBtn{display:inline-flex;align-items:center;gap:6px;font:500 13px var(--sans);color:var(--ink);border-bottom:1.5px solid currentColor;padding-bottom:1px;text-decoration:none}',
    '.ow mark{background:linear-gradient(transparent 56%,#ffe27a 56%);color:inherit;padding:0 .1em}',
    /* 2 blue */
    '.ow2{background:linear-gradient(155deg,#0a4ab0,#2a86e8 70%,#6db6f1);border:0;color:#fff;box-shadow:0 18px 40px rgba(20,90,200,.28)}',
    '.ow2 .owLab{color:#fff;background:rgba(255,255,255,.2);padding:5px 10px;border-radius:99px}',
    '.ow2 .owDot{background:#9bf07a}.ow2 .owH,.ow2 p{color:#fff}.ow2 p{opacity:.9}.ow2 .owBtn{color:#fff}',
    /* 3 green */
    '.ow3{background:#eaf6e1;border-color:#bfe3a4}',
    '.ow3 .owLab{background:#3aa045;color:#fff;padding:5px 11px;border-radius:99px}.ow3 .owDot{background:#fff;animation:none}',
    /* 4 highlighter */
    '.ow4 .owH{font-size:32px;line-height:1.08;margin-top:0}',
    '.ow4 .owLab{margin-bottom:12px}',
    /* 5 boarding pass */
    '.ow5{border:1.5px dashed #9fb7d4;background:#f7fbff;padding:0}',
    '.ow5 .bpTop{padding:16px 18px 14px;display:flex;align-items:center;justify-content:space-between}',
    '.ow5 .bpRows{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px;padding:14px 18px;border-top:1.5px dashed #9fb7d4}',
    '.ow5 .bpRows small{display:block;font:400 10px var(--mono);letter-spacing:.1em;color:var(--mute);text-transform:uppercase}',
    '.ow5 .bpRows b{display:block;font:500 14px/1.25 var(--sans);color:var(--ink);margin-top:2px}',
    '.ow5 .bpRows .full{grid-column:1/-1}',
    '.ow5 .bpBtm{padding:0 18px 16px}.ow5 .bpBtm p{margin:0}',
    '.ow5::before,.ow5::after{content:"";position:absolute;top:35px;width:16px;height:16px;border-radius:50%;background:var(--bg);border:1.5px dashed #9fb7d4}',
    '.ow5::before{left:-9px;clip-path:inset(0 0 0 50%)}.ow5::after{right:-9px;clip-path:inset(0 50% 0 0)}',
    /* 6 terminal */
    '.ow6{background:#14171f;border-color:#14171f;color:#cfe9d4;font-family:var(--mono)}',
    '.ow6 .dots6{display:flex;gap:6px;margin-bottom:12px}.ow6 .dots6 i{width:9px;height:9px;border-radius:50%;background:#3a4050}',
    '.ow6 .t6l{font:400 12.5px/1.8 var(--mono);color:#9fb0a4}.ow6 .t6l b{color:#7ee787;font-weight:500}.ow6 .t6l em{color:#79c0ff;font-style:normal}',
    '.ow6 .cur{display:inline-block;width:7px;height:14px;background:#7ee787;vertical-align:-2px;animation:owBlink 1s steps(1) infinite}',
    '@keyframes owBlink{50%{opacity:0}}',
    '.ow6 .owBtn{color:#7ee787;margin-top:12px;font-family:var(--mono);font-size:12px}',
    /* 7 dark */
    '.ow7{background:#2b2b29;border-color:#2b2b29}',
    '.ow7 .owLab{color:#b8f09a}.ow7 .owDot{background:#8ee85f}.ow7 .owH{color:#fff}.ow7 p{color:#c9c9c3}',
    '.ow7 .owBtn{background:#fff;color:#1f1f1e;border:0;border-radius:9px;padding:9px 14px}',
    '.ow7 .pillBig{display:inline-block;background:#8ee85f;color:#173b0a;font:600 12px var(--sans);padding:5px 11px;border-radius:99px;margin-bottom:12px}',
    /* 8 glow border */
    '.ow8{border:1.5px solid transparent;background:linear-gradient(#fbfbf8,#fbfbf8) padding-box,linear-gradient(135deg,#2a86e8,#7ccb4a,#2a86e8) border-box;box-shadow:0 14px 40px rgba(42,134,232,.18),0 0 0 6px rgba(124,203,74,.08)}',
    /* 9 checklist */
    '.ow9 ul{list-style:none;margin:12px 0 4px;padding:0;display:grid;gap:9px}',
    '.ow9 li{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;line-height:1.35;color:var(--ink)}',
    '.ow9 li svg{flex:none;width:18px;height:18px;margin-top:1px}',
    '.ow9 .owH{margin-top:10px}',
    /* 10 stamp */
    '.ow10{overflow:visible}',
    '.ow10 .stamp{display:inline-block;transform:rotate(-3.5deg);border:2.5px solid #3aa045;color:#2f7d38;border-radius:10px;padding:8px 14px;font:700 15px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;box-shadow:inset 0 0 0 3px #fbfbf8,inset 0 0 0 4.5px rgba(58,160,69,.55);margin:2px 0 14px;background:rgba(58,160,69,.06)}',
    '.ow10 .stamp small{display:block;font:600 10.5px var(--mono);letter-spacing:.2em;margin-top:6px;opacity:.85}',

    /* ---------- footer variants ---------- */
    '.ftPill{display:inline-flex;align-items:center;gap:9px;background:#eaf6e1;border:1px solid #bfe3a4;color:#2b6d33;font:500 12.5px var(--sans);padding:7px 14px;border-radius:99px;margin-bottom:20px}',
    '.ftPill .owDot{width:9px;height:9px;border-radius:50%;background:#3aa045;animation:owPulse 2s infinite}',
    '.ftBand{background:linear-gradient(90deg,#0a4ab0,#2a86e8);color:#fff;text-align:center;padding:13px 16px;font:500 14px var(--sans);display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;position:relative;z-index:3}',
    '.ftBand .owDot{width:9px;height:9px;border-radius:50%;background:#9bf07a;animation:owPulse 2s infinite}',
    '.ftBand a{color:#fff;text-decoration:underline;text-underline-offset:3px}',
    '.ftMark{margin-top:22px;font:400 20px/1.35 var(--serif);color:var(--ink);max-width:26em}',
    '.ftMark mark{background:linear-gradient(transparent 58%,#ffe27a 58%);color:inherit;padding:0 .12em}',
    '.ftCta{margin-top:18px;display:inline-flex}',
    '.ftSmall .owOn{color:#2b6d33;font-weight:500;display:inline-flex;align-items:center;gap:6px}',
    '.ftSmall .owDot{width:8px;height:8px;border-radius:50%;background:#3aa045;animation:owPulse 2s infinite}',

    /* ---------- tools: merged, no categories, bigger ---------- */
    '.tools .tgrid{display:grid;gap:12px}',
    '.tools .tool{align-items:flex-start}',
    '.tools .tool .tn{font-weight:500;color:var(--ink)}',
    /* T1 big grid */
    '.tools.t1{max-width:1100px;padding:28px}',
    '.tools.t1 .tgrid{grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:14px}',
    '.tools.t1 .tool{padding:18px 18px;gap:14px;font-size:16px;align-items:center}',
    '.tools.t1 .tool i{width:50px;height:50px;border-radius:12px}.tools.t1 .tool i.tl img{width:32px;height:32px}',
    '.tools.t1 .tool small{font-size:13.5px;line-height:1.4;margin-top:3px}',
    /* T2 rows */
    '.tools.t2{max-width:1100px;padding:14px 30px}',
    '.tools.t2 .tgrid{grid-template-columns:1fr 1fr;column-gap:56px;gap:0 56px}',
    '.tools.t2 .tool{background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:18px 4px;gap:16px;font-size:17px;align-items:center;box-shadow:none}',
    '.tools.t2 .tool:hover{transform:none;background:#f1f1ec}',
    '.tools.t2 .tool i{width:46px;height:46px;border-radius:11px}.tools.t2 .tool i.tl img{width:30px;height:30px}',
    '.tools.t2 .tool small{font-size:14px;line-height:1.4;margin-top:3px}',
    /* T3 bento */
    '.tools.t3{max-width:1120px;padding:22px;background:#f1f1ec}',
    '.tools.t3 .tgrid{grid-template-columns:repeat(4,1fr);grid-auto-flow:dense;gap:12px}',
    '.tools.t3 .tool{flex-direction:column;align-items:flex-start;gap:12px;padding:18px;font-size:16px;min-height:150px}',
    '.tools.t3 .tool i{width:48px;height:48px;border-radius:12px}.tools.t3 .tool i.tl img{width:30px;height:30px}',
    '.tools.t3 .tool small{font-size:13px;line-height:1.4}',
    '.tools.t3 .tool.big{grid-column:span 2;grid-row:span 2;background:linear-gradient(160deg,#eaf3fe,#fff);border-color:#bcd2ee;justify-content:flex-end;font-size:26px;padding:26px}',
    '.tools.t3 .tool.big i{width:72px;height:72px;border-radius:18px;margin-bottom:auto}.tools.t3 .tool.big i.tl img{width:46px;height:46px}',
    '.tools.t3 .tool.big small{font-size:15px;line-height:1.45}',
    '.tools.t3 .tool.wide{grid-column:span 2}',
    /* T4 editorial list */
    '.tools.t4{max-width:960px;padding:10px 34px}',
    '.tools.t4 .tgrid{grid-template-columns:1fr;gap:0}',
    '.tools.t4 .tool{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr);gap:24px;align-items:center;background:transparent;border:0;border-bottom:1px solid var(--line);border-radius:0;padding:18px 0;box-shadow:none}',
    '.tools.t4 .tool:last-child{border-bottom:0}',
    '.tools.t4 .tool:hover{transform:none}',
    '.tools.t4 .tool .who{display:flex;align-items:center;gap:16px}',
    '.tools.t4 .tool .tn{font:400 30px/1 var(--serif);color:var(--ink)}',
    '.tools.t4 .tool i{width:44px;height:44px;border-radius:11px}.tools.t4 .tool i.tl img{width:28px;height:28px}',
    '.tools.t4 .tool small{font-size:15px;line-height:1.45;margin:0;color:var(--ink2)}',
    '@media (max-width:900px){.tools.t2 .tgrid{grid-template-columns:1fr}.tools.t3 .tgrid{grid-template-columns:repeat(2,1fr)}.tools.t3 .tool.big{grid-row:auto}.tools.t4 .tool{grid-template-columns:1fr;gap:8px}.tools.t4 .tool .tn{font-size:26px}.tools.t1,.tools.t2,.tools.t3,.tools.t4{padding-left:16px;padding-right:16px}}',
    '@media (max-width:520px){.tools.t1 .tgrid{grid-template-columns:1fr}.tools.t3 .tgrid{grid-template-columns:1fr}.tools.t3 .tool.big,.tools.t3 .tool.wide{grid-column:auto}}',

    /* ---------- switcher ---------- */
    '.vpick{position:fixed;left:50%;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:150;display:flex;gap:10px;align-items:center;background:#1f1f1e;color:#fff;padding:8px 12px;border-radius:14px;font:500 12px var(--sans);box-shadow:0 10px 30px rgba(0,0,0,.3);flex-wrap:wrap;justify-content:center;max-width:calc(100vw - 24px)}',
    '.vpick select{background:#333;color:#fff;border:0;border-radius:8px;padding:6px 8px;font:500 12px var(--sans)}'
  ].join('\n');

  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  var CHECK = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="10" fill="#3aa045"/><path d="M5.6 10.4l3 3 5.8-6.4" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var DOT = '<span class="owDot"></span>';
  var BTN = '<a class="owBtn" href="mailto:' + MAIL + '">Email me &rarr;</a>';

  var OWH = {
    1: function () { return '<span class="owLab">' + DOT + 'Open to work</span><div class="owH">Available to join immediately</div><p>Looking for my next design role. Immediate joiner, based in Hyderabad.</p>' + BTN; },
    2: function () { return '<span class="owLab">' + DOT + 'Open to work</span><div class="owH">Immediate joiner, ready for the next role</div><p>If you are hiring a designer who works close to marketing and sales, let&rsquo;s talk.</p>' + BTN; },
    3: function () { return '<span class="owLab">' + DOT + 'Open to work</span><div class="owH">Looking for new opportunities</div><p>I can join immediately. Based in Hyderabad.</p>' + BTN; },
    4: function () { return '<span class="owLab">' + DOT + 'Open to work</span><div class="owH">Looking for my next role. <mark>Immediate joiner.</mark></div><p>Marketing, sales and brand design, close to the teams that sell.</p>' + BTN; },
    5: function () { return '<div class="bpTop"><span class="owLab">' + DOT + 'Open to work</span><span class="owLab" style="color:var(--mute)">Boarding now</span></div><div class="bpRows"><div><small>Status</small><b>Open to work</b></div><div><small>Joining</small><b>Immediately</b></div><div><small>Base</small><b>Hyderabad, India</b></div><div><small>Experience</small><b>5+ years</b></div><div class="full"><small>Role</small><b>Creative Graphic Designer (FDD)</b></div></div><div class="bpBtm">' + BTN + '</div>'; },
    6: function () { return '<div class="dots6"><i></i><i></i><i></i></div><div class="t6l"><b>$</b> subhasis --status</div><div class="t6l"><em>open_to_work</em>: <b>true</b></div><div class="t6l"><em>joining</em>: <b>immediate</b></div><div class="t6l"><em>role</em>: Creative Graphic Designer (FDD)</div><div class="t6l"><em>base</em>: Hyderabad, India <span class="cur"></span></div>' + BTN; },
    7: function () { return '<span class="pillBig">Immediate joiner</span><br><span class="owLab">' + DOT + 'Open to work</span><div class="owH">Looking for my next design role</div><p>Let&rsquo;s talk if you need a designer who ships for marketing and sales.</p>' + BTN; },
    8: function () { return '<span class="owLab">' + DOT + 'Open to work</span><div class="owH">Hire a designer who can start now</div><p>Immediate joiner, looking for opportunities in marketing, sales and brand design.</p>' + BTN; },
    9: function () { return '<span class="owLab">' + DOT + 'Open to work</span><div class="owH">What I am looking for</div><ul><li>' + CHECK + '<span>New design opportunities</span></li><li>' + CHECK + '<span>Joining immediately, no notice period</span></li><li>' + CHECK + '<span>Marketing, sales and brand design</span></li></ul><p style="margin:14px 0 12px"></p>' + BTN; },
    10: function () { return '<div class="stamp">Open to work<small>Immediate joiner</small></div><p>Looking for my next design role. I can join immediately.</p>' + BTN; }
  };

  function ready(f) { if (document.readyState !== 'loading') f(); else document.addEventListener('DOMContentLoaded', f); }

  function buildOW() {
    var side = document.querySelector('#experience .side');
    if (!side) return;
    var c = document.createElement('div');
    c.className = 'job plain ow ow' + OW;
    c.innerHTML = OWH[OW]();
    side.appendChild(c);
  }

  function buildFT() {
    var f = document.getElementById('contact');
    if (!f) return;
    var col = f.querySelector('.foot > div');
    var h2 = col.querySelector('h2');
    if (FT === 1) {
      col.insertAdjacentHTML('afterbegin', '<div class="ftPill">' + DOT + 'Open to work &middot; Immediate joiner</div>');
    } else if (FT === 2) {
      h2.innerHTML = 'Open to work. <span class="g">Let&rsquo;s build something together</span>';
      h2.insertAdjacentHTML('beforebegin', '<div class="ftPill">' + DOT + 'Immediate joiner</div>');
    } else if (FT === 3) {
      f.insertAdjacentHTML('afterbegin', '<div class="ftBand">' + DOT + '<span>Open to work &middot; Available to join immediately &middot; <a href="mailto:' + MAIL + '">' + MAIL + '</a></span></div>');
    } else if (FT === 4) {
      h2.insertAdjacentHTML('afterend', '<p class="ftMark"><mark>Open to work and an immediate joiner.</mark> If you are hiring a designer, write to me.</p>');
    } else if (FT === 5) {
      var sm = col.querySelector('.small');
      sm.classList.add('ftSmall');
      sm.innerHTML = 'Based in Hyderabad, India &middot; <span class="owOn">' + DOT + 'Open to work, immediate joiner</span> &middot; &copy; 2026 Subhasis Behera.';
    }
  }

  var DESC = {
    'Figma': 'Landing pages, app UI, newsletter layouts and case-study flows.',
    'Illustrator': 'Logos, icons and vector brand assets.',
    'Photoshop': 'Ad creatives, retouching and social posts.',
    'Premiere Pro': 'Short product videos and social reels for LinkedIn and Instagram.',
    'PowerPoint': 'Sales and pitch decks my team presents.',
    'Google Slides': 'Shared decks the whole team edits.',
    'WordPress': 'Landing page visuals and updates, with layouts handed over to developers.',
    'Adobe XD': 'Early prototypes and wireframes.',
    'Word': 'Proposals and one-pagers.',
    'Behance': 'Where my case studies live.',
    'Claude': 'Concepts, creative briefs, slide storylines, scripts and page copy.',
    'ChatGPT': 'Copy, hooks, talking points and SEO or blog drafts.',
    'Gemini': 'Reference, research summaries and image generation.'
  };
  var ORDER = ['Figma', 'Illustrator', 'Photoshop', 'Premiere Pro', 'PowerPoint', 'Google Slides', 'WordPress', 'Adobe XD', 'Word', 'Behance', 'Claude', 'ChatGPT', 'Gemini'];

  function buildTools() {
    var box = document.querySelector('#tools .tools');
    if (!box) return;
    var icons = {};
    [].forEach.call(box.querySelectorAll('.tool'), function (t) {
      var n = t.querySelector('span').firstChild.textContent.trim();
      var i = t.querySelector('i.tl img');
      if (i && !icons[n]) icons[n] = t.querySelector('i.tl').outerHTML;
    });
    var cards = ORDER.filter(function (n) { return icons[n]; }).map(function (n, k) {
      var cls = 'tool';
      if (TL === 3) { if (n === 'Figma') cls += ' big'; else if (n === 'Photoshop' || n === 'WordPress' || n === 'ChatGPT' || n === 'Gemini') cls += ' wide'; }
      var inner = TL === 4
        ? '<div class="who">' + icons[n] + '<span class="tn">' + n + '</span></div><small>' + DESC[n] + '</small>'
        : icons[n] + '<span><span class="tn">' + n + '</span><small>' + DESC[n] + '</small></span>';
      return '<div class="' + cls + '">' + inner + '</div>';
    });
    box.className = box.className.replace(/\bt\d\b/g, '') + ' t' + TL;
    box.innerHTML = '<div class="tgrid">' + cards.join('') + '</div>';
  }

  function picker() {
    if (!q.has('pick')) return;
    var b = document.createElement('div');
    b.className = 'vpick';
    function sel(label, key, n, cur) {
      var o = '';
      for (var i = 1; i <= n; i++) o += '<option value="' + i + '"' + (i === cur ? ' selected' : '') + '>' + i + '</option>';
      return '<label>' + label + ' <select data-k="' + key + '">' + o + '</select></label>';
    }
    b.innerHTML = sel('Open to work', 'ow', 10, OW) + sel('Footer', 'ft', 5, FT) + sel('Tools', 'tl', 4, TL);
    b.addEventListener('change', function (e) {
      var u = new URL(location.href);
      u.searchParams.set(e.target.getAttribute('data-k'), e.target.value);
      u.searchParams.set('pick', '1');
      location.href = u.toString();
    });
    document.body.appendChild(b);
  }

  ready(function () { buildOW(); buildFT(); buildTools(); picker(); });
})();
