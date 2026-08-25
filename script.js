(function(){
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
    });
  },{threshold:.12});
  document.querySelectorAll(".reveal").forEach(function(el){ io.observe(el); });

  var nav = document.getElementById("nav");
  window.addEventListener("scroll", function(){
    if(nav) nav.classList.toggle("s", window.scrollY > 20);
  }, {passive:true});

  function animate(el){
    var target = parseFloat(el.getAttribute("data-count"));
    var dur = 1500, start = null;
    function step(ts){
      if(!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      p = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * p).toLocaleString("pt-BR");
      if(p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var cio = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ animate(e.target); cio.unobserve(e.target); }
    });
  },{threshold:.4});
  document.querySelectorAll("[data-count]").forEach(function(el){ cio.observe(el); });

  var form = document.getElementById("lead-form");
  if(form){
    form.addEventListener("submit", function(ev){
      ev.preventDefault();
      var n = (form.querySelector("[name=nome]")||{}).value || "";
      var w = (form.querySelector("[name=whats]")||{}).value || "";
      var s = (form.querySelector("[name=servico]")||{}).value || "";
      var msg = "Olá! Meu nome é " + (n.trim() || "...") + ". Tenho interesse em: " + (s.trim() || "orçamento") + "." + (w.trim() ? " (Meu WhatsApp: " + w.trim() + ")" : "");
      window.open("https://wa.me/555432207878?text=" + encodeURIComponent(msg), "_blank");
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener("click", function(ev){
      var id = a.getAttribute("href");
      if(id.length > 1){
        var t = document.querySelector(id);
        if(t){ ev.preventDefault(); t.scrollIntoView({behavior:"smooth"}); }
      }
    });
  });
})();
