/* Place of Peace Entertainment — form handling.
   Forms post to the FormSubmit AJAX endpoint for the company inbox.
   Submissions are delivered to the company inbox and handled by hand.
   No list software is in use; the Privacy page says exactly that. */
(function () {
  var ENDPOINT = "https://formsubmit.co/ajax/placeofpeacellc56@gmail.com";
  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var status = form.querySelector(".formstatus");
      status.classList.remove("err");
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (el) {
        var bad = false;
        if (el.type === "checkbox") bad = !el.checked;
        else if (el.type === "email") bad = !validEmail(el.value.trim());
        else bad = !el.value.trim();
        el.setAttribute("aria-invalid", bad ? "true" : "false");
        if (bad) ok = false;
      });
      if (!ok) {
        status.textContent = "Please complete the highlighted fields with a valid email address.";
        status.classList.add("err");
        return;
      }
      var data = { _subject: "Website form: " + form.getAttribute("data-form"), _template: "table" };
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      status.textContent = "Sending…";
      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(function (r) {
        if (!r.ok) throw new Error("send failed");
        return r.json();
      }).then(function () {
        form.reset();
        status.textContent = form.getAttribute("data-success") || "Thank you. Your message has been sent to the company inbox.";
      }).catch(function () {
        status.textContent = "Sending did not go through. Please try again in a moment, or use the contact routes on the About page.";
        status.classList.add("err");
      });
    });
  });
})();
