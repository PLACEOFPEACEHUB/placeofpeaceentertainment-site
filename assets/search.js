/* Place of Peace Entertainment — site search over the static index in
   search-index.js, which is generated from the site's own pages. */
(function () {
  var box = document.getElementById("q");
  var out = document.getElementById("results");
  var form = document.getElementById("searchform");
  if (!box || !out || !window.POP_SEARCH_INDEX) return;
  function esc(s) { return s.replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function run(q) {
    q = (q || "").trim().toLowerCase();
    if (!q) { out.innerHTML = ""; return; }
    var terms = q.split(/\s+/);
    var hits = [];
    window.POP_SEARCH_INDEX.forEach(function (e) {
      var hay = (e.title + " " + e.text).toLowerCase();
      var score = 0, all = true;
      terms.forEach(function (t) {
        if (hay.indexOf(t) === -1) all = false;
        if (e.title.toLowerCase().indexOf(t) !== -1) score += 3;
        score += hay.split(t).length - 1;
      });
      if (all) hits.push({ e: e, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    if (!hits.length) {
      out.innerHTML = "<p class=\"prose\">Nothing on this site matches that search yet. Try a book title, a franchise name, or a page name.</p>";
      return;
    }
    out.innerHTML = hits.map(function (h) {
      return "<article><h3><a href=\"" + h.e.url + "\">" + esc(h.e.title) + "</a></h3><p>" + esc(h.e.snippet) + "</p></article>";
    }).join("");
  }
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    run(box.value);
    if (history.replaceState) history.replaceState(null, "", "search.html?q=" + encodeURIComponent(box.value));
  });
  box.addEventListener("input", function () { run(box.value); });
  var initial = new URLSearchParams(location.search).get("q");
  if (initial) { box.value = initial; run(initial); }
})();
