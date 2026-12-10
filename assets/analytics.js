/* Analytics tag, ready state.
   No analytics account exists for this domain yet, so no ID is configured
   and this file loads nothing and records nothing. When the owner approves
   a privacy respecting analytics account (GoatCounter is the prepared
   choice, $0 tier), set data-pop-analytics on the script tag in each page
   head to the account code and this loader activates the tag. The Privacy
   page must be updated in the same change. */
(function () {
  var s = document.currentScript;
  var code = s && s.getAttribute("data-pop-analytics");
  if (!code) return;
  var t = document.createElement("script");
  t.async = true;
  t.src = "https://gc.zgo.at/count.js";
  t.setAttribute("data-goatcounter", "https://" + code + ".goatcounter.com/count");
  document.head.appendChild(t);
})();
