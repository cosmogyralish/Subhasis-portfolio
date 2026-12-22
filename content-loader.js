/* Fills the page text from /content/*.json so it can be edited in /admin.
   If a file fails to load, the text already written in index.html stays as it is. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function text(el, v) { if (el && typeof v === 'string') el.textContent = v; }
  function lines(el, v) {                       // "Case 1\nPerformance ads" -> two lines
    if (!el || typeof v !== 'string') return;
    el.textContent = '';
    v.split('\n').forEach(function (part, i) {
      if (i) el.appendChild(document.createElement('br'));
      el.appendChild(document.createTextNode(part));
    });
  }
  function list(ul, items, tag) {               // rebuild a <ul>/<div> of simple items
    if (!ul || !Array.isArray(items)) return;
    ul.textContent = '';
    items.forEach(function (t) { var n = document.createElement(tag); n.textContent = t; ul.appendChild(n); });
  }
  function get(name) {
    return fetch('content/' + name + '.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .catch(function () { return null; });
  }

  function about(d) {
    if (!d) return;
    text($('#me .kicker'), d.kicker);
    text($('#me h2'), d.headline);
    text($('#me .meText p'), d.body);
  }

  function projects(d) {
    if (!d) return;
    text($('#work .kicker'), d.kicker);
    text($('#work > h2'), d.headline);
    text($('#work .sub'), d.intro);
    var cards = $$('#work .case');
    (d.cases || []).slice(0, cards.length).forEach(function (c, i) {
      var el = cards[i];
      lines($('h3', el), c.title);
      text($('small', el), c.tag);
      text($('p.t', el), c.description);
      if (c.link) el.setAttribute('href', c.link);
      var m = $$('.m span', el);
      text(m[0], c.by); text(m[1], c.cta);
    });
    var apps = $$('#work .oap .k');               // Case 5 and Case 6
    (d.apps || []).slice(0, apps.length).forEach(function (a, i) {
      var el = apps[i];
      lines($('.cl .h3', el), a.title); lines($('.ol h3', el), a.title);
      text($('.cl .sm', el), a.tag); text($('.ol small', el), a.tag);
      text($('.cl .t', el), a.short); text($('.ol .top p', el), a.description);
      if (a.link) $('.ol .top a', el).setAttribute('href', a.link);
    });
  }

  function experience(d) {
    if (!d) return;
    text($('#experience .kicker'), d.kicker);
    text($('#experience > h2'), d.headline);
    text($('#experience .sub'), d.intro);

    var wrap = $('#experience .jobs');
    var jobs = d.jobs || [];
    var arts = $$('article.job', wrap);
    while (arts.length > jobs.length && arts.length) { arts.pop().remove(); }   // job removed in admin
    while (arts.length < jobs.length && arts.length) {                          // job added in admin
      var copy = arts[arts.length - 1].cloneNode(true);
      var logo = $('.lg', copy); if (logo) logo.remove();
      wrap.appendChild(copy); arts.push(copy);
    }
    jobs.forEach(function (j, i) {
      var a = arts[i]; if (!a) return;
      text($('h3', a), j.role);
      text($('.co', a), j.company);
      text($('.yrs', a), j.duration);
      text($('.dt', a), j.dates);
      text($('.gt', a), j.summary);
      list($('.tags', a), j.tags, 'span');
      list($('.jb', a), j.bullets, 'li');
    });

    var edu = $('.edu');
    if (edu && Array.isArray(d.education)) {
      edu.textContent = '';
      d.education.forEach(function (e) {
        var li = document.createElement('li'), b = document.createElement('b');
        b.textContent = e.name; li.appendChild(b);
        li.appendChild(document.createTextNode(e.detail || ''));
        edu.appendChild(li);
      });
    }
  }

  Promise.all([get('about'), get('projects'), get('experience')]).then(function (r) {
    try { about(r[0]); projects(r[1]); experience(r[2]); } catch (e) { /* keep the page as written */ }
  });
})();
