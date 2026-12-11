// Certification index: search + "tick what you hold" matcher. Progressive enhancement:
// without JavaScript the page is a plain list of links.
(function () {
  var dataEl = document.getElementById('cp-matcher-data');
  var box = document.querySelector('.cp-certsearch');
  var panel = document.querySelector('.cp-matcher');
  if (!dataEl || !box || !panel) return;
  var D = JSON.parse(dataEl.textContent);
  var base = location.pathname.replace(/certifications\/(index\.html)?$/, '');
  var certHref = function (slug) { return /index\.html$/.test(location.pathname) ? slug + '/index.html' : slug + '/'; };
  var roleHref = function (slug) { return /index\.html$/.test(location.pathname) ? '../' + slug + '/index.html' : base + slug + '/'; };
  var STORE = 'cp-held-certs';
  var LIMIT = 8;
  var held = {}, showAll = false;

  var items = Array.prototype.slice.call(document.querySelectorAll('.cp-certindex li'));
  var groups = Array.prototype.slice.call(document.querySelectorAll('.cp-issuer-group'));
  var q = box.querySelector('input'), searchStatus = box.querySelector('.cp-filter-status');
  var status = panel.querySelector('.cp-matcher-status'), list = panel.querySelector('.cp-matches');
  var more = panel.querySelector('.cp-more'), clear = panel.querySelector('.cp-clear');

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    return e;
  }
  function certLink(slug) { return el('a', { href: certHref(slug) }, D.certs[slug].n); }
  function appendList(parent, nodes) {
    nodes.forEach(function (n, i) { if (i) parent.appendChild(document.createTextNode(', ')); parent.appendChild(n); });
  }

  // Add a checkbox to every certification
  items.forEach(function (li) {
    var slug = li.getAttribute('data-slug');
    var cb = el('input', { type: 'checkbox', 'aria-label': 'I hold ' + D.certs[slug].n });
    cb.className = 'cp-hold';
    cb.addEventListener('change', function () {
      if (cb.checked) held[slug] = true; else delete held[slug];
      showAll = false; save(); render();
    });
    li.insertBefore(cb, li.firstChild);
    li._cb = cb;
  });

  function selected() { return Object.keys(held).filter(function (s) { return D.certs[s]; }); }

  function save() {
    var s = selected().sort();
    try { if (s.length) localStorage.setItem(STORE, s.join(' ')); else localStorage.removeItem(STORE); } catch (e) {}
    var hash = s.length ? '#have=' + s.join('+') : '';
    if (location.hash !== hash) history.replaceState(null, '', location.pathname + location.search + hash);
  }
  function load() {
    // #have=a+b  → exactly this list (shared link); #add=a → add to what this browser remembers
    var src = '', m = location.hash.match(/^#(have|add)=([a-z0-9+\-]*)$/);
    if (!m || m[1] === 'add') { try { src = localStorage.getItem(STORE) || ''; } catch (e) {} }
    if (m) src += ' ' + m[2].replace(/\+/g, ' ');
    held = {};
    src.split(' ').forEach(function (s) { if (D.certs[s]) held[s] = true; });
    if (m || selected().length) save();
  }
  window.addEventListener('hashchange', function () {
    if (/^#(have|add)=/.test(location.hash)) { showAll = false; load(); render(); }
  });

  function rank() {
    var out = [];
    D.roles.forEach(function (r) {
      var have = [], reached = -1;
      r.l.forEach(function (stage, i) {
        stage.forEach(function (c) { if (typeof c === 'string' && held[c]) { have.push({ s: c, st: i }); reached = i; } });
      });
      if (!have.length) return;
      var total = r.l.reduce(function (a, st) { return a + st.filter(function (c) { return typeof c === 'string'; }).length; }, 0);
      out.push({ r: r, have: have, reached: reached, total: total });
    });
    out.sort(function (a, b) {
      // Most of your certifications first, then the furthest stage, then the most complete ladder
      return b.have.length - a.have.length || b.reached - a.reached || b.have.length / b.total - a.have.length / a.total || a.r.n.localeCompare(b.r.n);
    });
    return out;
  }

  function render() {
    var s = selected();
    items.forEach(function (li) { li._cb.checked = !!held[li.getAttribute('data-slug')]; li.classList.toggle('cp-held', !!held[li.getAttribute('data-slug')]); });
    clear.hidden = !s.length;
    list.textContent = '';
    if (!s.length) {
      status.textContent = 'Tick the certifications you hold in the list below. Matching roles appear here, best match first.';
      more.hidden = true;
      return;
    }
    var res = rank();
    var foundationOnly = s.every(function (x) { return D.certs[x].f; }) && !res.length;
    if (!res.length) {
      status.textContent = foundationOnly
        ? 'You hold ' + s.length + ' foundation certification' + (s.length > 1 ? 's' : '') + '. They are shared by every role, so pick a target role on the overview page.'
        : 'None of the roles lists these certifications yet.';
      more.hidden = true;
      return;
    }
    status.textContent = res.length + ' role' + (res.length > 1 ? 's' : '') + ' match your ' + s.length + ' certification' + (s.length > 1 ? 's' : '') + '. Best match first.';
    var shown = showAll ? res : res.slice(0, LIMIT);
    shown.forEach(function (m) {
      var li = el('li', { 'class': 'cp-card cp-match' });
      var head = el('p', { 'class': 'cp-certrole-head' });
      head.appendChild(el('span', { 'class': 'cp-badge cp-origin cp-origin--' + m.r.o }, D.origins[m.r.o]));
      head.appendChild(el('span', { 'class': 'cp-count' }, m.have.length + ' of ' + m.total + ' certifications on its ladder'));
      li.appendChild(head);
      var h = el('h3'); h.appendChild(el('a', { href: roleHref(m.r.s) }, m.r.n)); li.appendChild(h);
      var meter = el('meter', { min: '0', max: String(m.total), value: String(m.have.length), 'aria-label': m.r.n + ': ' + m.have.length + ' of ' + m.total + ' certifications' });
      li.appendChild(meter);
      var p1 = el('p'); p1.appendChild(el('strong', {}, 'You have: '));
      appendList(p1, m.have.map(function (h) {
        var span = el('span'); span.appendChild(certLink(h.s)); span.appendChild(document.createTextNode(' (' + D.stages[h.st].name + ')')); return span;
      }));
      li.appendChild(p1);
      var p2 = el('p'); p2.appendChild(el('strong', {}, 'Furthest stage: ')); p2.appendChild(document.createTextNode(D.stages[m.reached].name));
      li.appendChild(p2);
      var p3 = el('p'); p3.appendChild(el('strong', {}, 'Next step: '));
      var next = m.r.l[m.reached + 1];
      if (next) {
        p3.appendChild(document.createTextNode(D.stages[m.reached + 1].name + ' — '));
        appendList(p3, next.map(function (c) { return typeof c === 'string' ? certLink(c) : el('span', {}, c.n); }));
      } else {
        var gaps = [];
        m.r.l.forEach(function (st) { st.forEach(function (c) { if (typeof c === 'string' && !held[c]) gaps.push(c); }); });
        if (gaps.length) {
          p3.appendChild(document.createTextNode('you are at the top stage. To round out this role, consider: '));
          appendList(p3, gaps.map(certLink));
        } else {
          p3.appendChild(document.createTextNode('you hold every certification on this ladder — see the role page for practice and portfolio ideas.'));
        }
      }
      li.appendChild(p3);
      list.appendChild(li);
    });
    more.hidden = res.length <= LIMIT;
    more.textContent = showAll ? 'Show the top ' + LIMIT + ' only' : 'Show all ' + res.length + ' matching roles';
  }

  more.addEventListener('click', function () { showAll = !showAll; render(); });
  clear.addEventListener('click', function () { held = {}; showAll = false; save(); render(); });

  // Search
  // "(ISC)²", "isc2" and "Hack The Box" or "hackthebox" should all find the same thing
  function plain(s) { return s.toLowerCase().normalize('NFKD').replace(/[()\-,.]/g, ''); }
  items.forEach(function (li) {
    var text = plain(li.getAttribute('data-search'));
    li._text = text + ' ' + text.replace(/\s+/g, '');
  });
  function search() {
    var terms = plain(q.value).trim().split(/\s+/).filter(Boolean), shown = 0;
    items.forEach(function (li) {
      var hit = terms.every(function (t) { return li._text.indexOf(t) !== -1; });
      li.hidden = !hit; if (hit) shown++;
    });
    groups.forEach(function (g) { g.hidden = !g.querySelector('li:not([hidden])'); });
    searchStatus.textContent = terms.length ? (shown ? shown + ' of ' + items.length + ' certifications shown' : 'No certification matches. Try the short name, e.g. "CISM", or the issuer.') : '';
  }
  q.addEventListener('input', search);

  load();
  panel.hidden = false;
  box.hidden = false;
  render();
  search();
})();
