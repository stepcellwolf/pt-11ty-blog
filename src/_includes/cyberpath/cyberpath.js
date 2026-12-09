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
