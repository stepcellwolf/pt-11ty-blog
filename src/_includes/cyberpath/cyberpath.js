(function () {
  // Progressive enhancement: without JavaScript every role is shown and the filters stay hidden.
  var bar = document.querySelector('.cp-filters');
  if (!bar) return;
  var cards = document.querySelectorAll('.cp-grid--roles .cp-role[data-category]');
  var status = document.querySelector('.cp-filter-status');
  var rows = bar.querySelectorAll('.cp-filter-row');
  var state = { area: 'all', origin: 'all', fw: 'all' };
  var hashKey = { area: 'area', origin: 'source', fw: 'fw' };

  // Only accept values that exist as buttons, so a mistyped link can never hide every role.
  function isValid(group, value) {
    var row = bar.querySelector('.cp-filter-row[data-group="' + group + '"]');
    return !!row && !!(row.querySelector('button[data-filter="' + value + '"]') || row.querySelector('option[value="' + value + '"]'));
  }

  function render() {
    rows.forEach(function (row) {
      var g = row.dataset.group;
      row.querySelectorAll('button[data-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.filter === state[g]));
      });
      var sel = row.querySelector('select[data-filter-select]');
      if (sel) sel.value = state[g];
    });
    var shown = 0;
    cards.forEach(function (c) {
      var ok = (state.area === 'all' || c.dataset.category === state.area) &&
               (state.origin === 'all' || c.dataset.origin === state.origin) &&
               (state.fw === 'all' || (' ' + c.dataset.fw + ' ').indexOf(' ' + state.fw + ' ') > -1);
      c.hidden = !ok;
      if (ok) shown++;
    });
    // Each area section follows its cards: hide it when empty, and keep its count right.
    document.querySelectorAll('.cp-role-group').forEach(function (group) {
      var n = group.querySelectorAll('.cp-role:not([hidden])').length;
      group.hidden = n === 0;
      group.querySelector('.cp-role-group-count').textContent = n + (n === 1 ? ' role' : ' roles');
    });
    if (status) {
      status.textContent = shown === 0
        ? 'No roles match these filters. Set one of the rows back to "All".'
        : shown + ' of ' + cards.length + ' roles shown';
    }
  }

  // Update the address only after the visitor clicks a filter, so links like #global keep working.
  function updateHash() {
    var parts = [];
    Object.keys(state).forEach(function (g) { if (state[g] !== 'all') parts.push(hashKey[g] + '-' + state[g]); });
    try { history.replaceState(null, '', parts.length ? '#roles-' + parts.join('-') : '#roles'); } catch (err) {}
  }

  bar.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-filter]');
    if (!btn) return;
    state[btn.closest('.cp-filter-row').dataset.group] = btn.dataset.filter;
    render();
    updateHash();
  });

  bar.addEventListener('change', function (e) {
    var sel = e.target.closest('select[data-filter-select]');
    if (!sel) return;
    state[sel.closest('.cp-filter-row').dataset.group] = sel.value;
    render();
    updateHash();
  });

  // Read a shared link such as #roles-area-govern-source-regulation-fw-nice
  if (location.hash.indexOf('#roles-') === 0) {
    Object.keys(hashKey).forEach(function (g) {
      var m = location.hash.match(new RegExp('(?:^#roles-|-)' + hashKey[g] + '-([a-z0-9]+)'));
      if (m && isValid(g, m[1])) state[g] = m[1];
    });
  }

  bar.hidden = false;
  render();
})();

// Mentoring waitlist: the form is visible without JavaScript; with it, a button opens the form.
(function () {
  var form = document.getElementById('cp-wl-form'), open = document.querySelector('.cp-wl-open');
  if (!form || !open) return;
  var status = form.querySelector('.cp-wl-status'), name = form.elements.name, email = form.elements.email;

  function say(text, kind) {
    status.textContent = text;
    status.className = 'cp-wl-status' + (kind ? ' is-' + kind : '');
    status.focus();
  }

  form.hidden = true;
  open.hidden = false;
  open.addEventListener('click', function () {
    form.hidden = !form.hidden;
    open.setAttribute('aria-expanded', String(!form.hidden));
    if (!form.hidden) name.focus();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    [name, email].forEach(function (f) { f.removeAttribute('aria-invalid'); });
    var bad = [name, email].filter(function (f) { return !f.value.trim() || !f.checkValidity(); });
    if (bad.length) {
      bad.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
      say('Please enter your name and a valid email address.', 'error');
      bad[0].focus();
      return;
    }
    // No server: open the visitor's email app with the message already filled in.
    var to = (form.getAttribute('action') || '').split('?')[0].replace(/^mailto:/, '');
    var lines = ['Please add me to the mentoring waitlist.', '', 'Name: ' + name.value.trim(), 'Email: ' + email.value.trim(), 'Current or target role: ' + (form.elements.role.value.trim() || '(not given)')];
    window.location.href = 'mailto:' + to + '?subject=' + encodeURIComponent('Mentoring waitlist') + '&body=' + encodeURIComponent(lines.join('\r\n'));
    say('Your email app should open with your details filled in. Press send there to join the waitlist. Nothing is sent until you do. If nothing opened, write to ' + to + ' with your name, email and role.', 'ok');
  });
})();
