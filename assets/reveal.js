/* Scroll reveal: motion grammar behaviour 2. Elements with .reveal enter once
   when they reach the viewport. Respects reduced motion by doing nothing:
   the stylesheet already renders .reveal fully visible under
   prefers-reduced-motion, so no JavaScript gate is needed here. */
(function(){
  var els = document.querySelectorAll('.reveal');
  if(!els.length) return;
  if(!('IntersectionObserver' in window)){
    els.forEach(function(el){ el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, {rootMargin:'0px 0px -8% 0px', threshold:0.12});
  els.forEach(function(el){ io.observe(el); });
})();
