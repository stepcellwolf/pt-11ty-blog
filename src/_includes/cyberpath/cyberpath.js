(function () {
  // Progressive enhancement: without JavaScript every role is shown and the filters stay hidden.
  var bar = document.querySelector('.cp-filters');
  if (!bar) return;
  var cards = document.querySelectorAll('.cp-grid--roles .cp-role[data-category]');
  var status = bar.querySelector('.cp-filter-status');
  var rows = bar.querySelectorAll('.cp-filter-row');
  var state = { area: 'all', origin: 'all', fw: 'all' };
  var hashKey = { area: 'area', origin: 'source', fw: 'fw' };

  // Only accept values that exist as buttons, so a mistyped link can never hide every role.
  function isValid(group, value) {
    return !!bar.querySelector('.cp-filter-row[data-group="' + group + '"] button[data-filter="' + value + '"]');
  }

  function render() {
    rows.forEach(function (row) {
      var g = row.dataset.group;
      row.querySelectorAll('button[data-filter]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b.dataset.filter === state[g]));
      });
    });
    var shown = 0;
    cards.forEach(function (c) {
      var ok = (state.area === 'all' || c.dataset.category === state.area) &&
               (state.origin === 'all' || c.dataset.origin === state.origin) &&
               (state.fw === 'all' || (' ' + c.dataset.fw + ' ').indexOf(' ' + state.fw + ' ') > -1);
      c.hidden = !ok;
      if (ok) shown++;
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
    if (form.elements.website.value) return; // spam trap
    [name, email].forEach(function (f) { f.removeAttribute('aria-invalid'); });
    var bad = [name, email].filter(function (f) { return !f.value.trim() || !f.checkValidity(); });
    if (bad.length) {
      bad.forEach(function (f) { f.setAttribute('aria-invalid', 'true'); });
      say('Please enter your name and a valid email address.', 'error');
      bad[0].focus();
      return;
    }
    var action = form.getAttribute('action');
    if (!action || action === 'FORM_ENDPOINT') { say('The waitlist is not connected yet. Please email me instead.', 'error'); return; }
    var button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    say('Sending…', '');
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error(String(r.status));
        form.reset();
        say('Thank you. Check your inbox for a confirmation email and click the link in it to join the waitlist.', 'ok');
      })
      .catch(function () { say('Something went wrong and your details were not sent. Please try again later or email me.', 'error'); })
      .then(function () { button.disabled = false; });
  });
})();
