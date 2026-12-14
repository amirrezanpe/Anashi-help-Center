// Anashi Help Center: filters the sidebar's topics as you type. Every word
// must appear in a topic's title, summary or keywords. No network.
(function () {
  function words(value) {
    return String(value || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  }
  function setup() {
    var input = document.getElementById('doc-search-input');
    var sidebar = document.querySelector('.doc-sidebar');
    if (!input || !sidebar) return;
    var items = Array.prototype.slice.call(sidebar.querySelectorAll('.doc-nav-item[data-q]'));
    var sections = Array.prototype.slice.call(sidebar.querySelectorAll('.doc-nav-section'));
    input.addEventListener('input', function () {
      var query = words(input.value);
      var shown = 0;
      items.forEach(function (item) {
        var text = item.getAttribute('data-q');
        var match = query.every(function (w) { return text.indexOf(w) !== -1; });
        item.style.display = match ? '' : 'none';
        if (match) shown += 1;
      });
      sections.forEach(function (section) {
        var next = section.nextElementSibling;
        var any = false;
        while (next && !next.classList.contains('doc-nav-section')) {
          if (next.style.display !== 'none' && next.classList.contains('doc-nav-item')) any = true;
          next = next.nextElementSibling;
        }
        section.style.display = any ? '' : 'none';
      });
      sidebar.classList.toggle('searching', query.length > 0);
      sidebar.classList.toggle('no-results', query.length > 0 && shown === 0);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();
