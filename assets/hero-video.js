/* Hero film (criterion 4): the poster key art paints first and stays the LCP element.
   The film sources are attached only after window load, on idle, and never when the
   visitor prefers reduced motion or data saver. A visible toggle is the pause path;
   pausing fades back to the poster. The film also pauses when the hero leaves the
   viewport or the tab hides. If the film cannot load, the poster simply remains. */
(function () {
  var video = document.querySelector(".hero-video");
  if (!video) return;
  var toggle = document.querySelector(".hero-toggle");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (navigator.connection && navigator.connection.saveData) return;

  var started = false;
  var userPaused = false;
  var inView = true;

  function tryPlay() {
    if (inView && !userPaused && !document.hidden) {
      var p = video.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  function start() {
    if (started) return;
    started = true;
    var sources = video.querySelectorAll("source[data-src]");
    for (var i = 0; i < sources.length; i++) {
      sources[i].src = sources[i].getAttribute("data-src");
    }
    video.addEventListener("canplay", function () {
      video.classList.add("on");
      if (toggle) toggle.hidden = false;
      tryPlay();
    }, { once: true });
    video.load();
  }

  function arm() {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(start, { timeout: 2500 });
    } else {
      setTimeout(start, 900);
    }
  }
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm);

  if (toggle) {
    toggle.addEventListener("click", function () {
      if (video.paused) {
        userPaused = false;
        video.classList.add("on");
        tryPlay();
        toggle.textContent = "Pause the film";
        toggle.setAttribute("aria-pressed", "false");
      } else {
        userPaused = true;
        video.pause();
        video.classList.remove("on");
        toggle.textContent = "Play the film";
        toggle.setAttribute("aria-pressed", "true");
      }
    });
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      if (!started) return;
      if (inView) tryPlay();
      else video.pause();
    }, { threshold: 0.08 }).observe(video);
  }

  document.addEventListener("visibilitychange", function () {
    if (!started) return;
    if (document.hidden) video.pause();
    else tryPlay();
  });
})();
