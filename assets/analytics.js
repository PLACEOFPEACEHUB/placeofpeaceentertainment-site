/* First-party analytics beacon — Place of Peace Entertainment's own system.
   Built under the owner directive of 2026-12-13 ("We have our own ecosystem
   and need no one we can create our own system"), replacing the retired
   GoatCounter loader design. The script tag's data-pop-analytics attribute
   carries the base URL of the owner's own collector service; with no
   attribute set, this file loads nothing and records nothing.
   Privacy posture: no cookies, no visitor IDs, no fingerprinting, no
   cross-site tracking. It sends a pageview (path + referrer hostname only)
   and named clicks on elements carrying data-pop-event. The Privacy page
   describes this in the same change that activates it. */
(function () {
  var s = document.currentScript;
  var base = s && s.getAttribute("data-pop-analytics");
  if (!base) return;
  var endpoint = base.replace(/\/+$/, "") + "/collect";

  function send(payload) {
    var body = JSON.stringify(payload);
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon(endpoint, new Blob([body], { type: "text/plain" }));
      } else if (window.fetch) {
        fetch(endpoint, {
          method: "POST",
          body: body,
          headers: { "Content-Type": "text/plain" },
          keepalive: true,
        }).catch(function () {});
      }
    } catch (e) {
      /* analytics must never break the page */
    }
  }

  var refHost = "";
  try {
    if (document.referrer) refHost = new URL(document.referrer).hostname;
  } catch (e) {}

  send({
    site: "entertainment",
    type: "pageview",
    path: window.location.pathname,
    ref: refHost,
  });

  document.addEventListener(
    "click",
    function (e) {
      var el =
        e.target && e.target.closest
          ? e.target.closest("[data-pop-event]")
          : null;
      if (!el) return;
      send({
        site: "entertainment",
        type: "event",
        name: el.getAttribute("data-pop-event"),
        path: window.location.pathname,
      });
    },
    true
  );
})();
