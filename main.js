(function(){
  "use strict";
  // Mobile menu — instant toggle
  var btn=document.querySelector("[data-menu-toggle]");
  var menu=document.querySelector("[data-mobile-menu]");
  if(btn&&menu){
    btn.addEventListener("click",function(){
      var open=menu.hasAttribute("hidden");
      if(open){menu.removeAttribute("hidden");}else{menu.setAttribute("hidden","");}
      btn.setAttribute("aria-expanded",String(open));
      btn.setAttribute("aria-label",open?"Close menu":"Open menu");
      btn.innerHTML=open?'<i class="bi bi-x-lg" aria-hidden="true"></i>':'<i class="bi bi-list" aria-hidden="true"></i>';
    });
    menu.querySelectorAll("a").forEach(function(a){
      a.addEventListener("click",function(){
        menu.setAttribute("hidden","");
        btn.setAttribute("aria-expanded","false");
        btn.innerHTML='<i class="bi bi-list" aria-hidden="true"></i>';
      });
    });
  }
  // Scroll-spy
  var links=document.querySelectorAll(".main-nav a[href^='#']");
  var map={};
  links.forEach(function(a){map[a.getAttribute("href").slice(1)]=a;});
  var spy=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting&&map[e.target.id]){
        links.forEach(function(a){a.classList.remove("active");});
        map[e.target.id].classList.add("active");
      }
    });
  },{rootMargin:"-40% 0px -55% 0px"});
  ["crispy","grill","sandwiches","gallery","visit"].forEach(function(id){
    var el=document.getElementById(id); if(el) spy.observe(el);
  });
  // Reveal on scroll
  var rev=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){e.target.classList.add("in");rev.unobserve(e.target);}
    });
  },{threshold:0.08});
  document.querySelectorAll(".section .wrap > *, .hero-copy, .hero-fig").forEach(function(el){
    el.classList.add("reveal"); rev.observe(el);
  });
  // FAQ accordion
  document.querySelectorAll(".faq-item").forEach(function(item){
    var q=item.querySelector(".faq-q"), a=item.querySelector(".faq-a");
    q.addEventListener("click",function(){
      var open=a.hasAttribute("hidden");
      document.querySelectorAll(".faq-a").forEach(function(x){x.setAttribute("hidden","");});
      document.querySelectorAll(".faq-q").forEach(function(x){
        x.setAttribute("aria-expanded","false");
        x.querySelector("i").className="bi bi-plus-lg";
      });
      if(open){
        a.removeAttribute("hidden");
        q.setAttribute("aria-expanded","true");
        q.querySelector("i").className="bi bi-dash-lg";
      }
    });
  });
  // Lightbox
  var items=Array.prototype.slice.call(document.querySelectorAll("[data-lightbox] img"));
  var lb=document.getElementById("lightbox");
  if(lb&&items.length){
    var img=lb.querySelector(".lb-img"), idx=0, lastFocus=null;
    function show(i){
      idx=(i+items.length)%items.length;
      img.src=items[idx].src.replace("-800.webp","-1600.webp");
      img.alt=items[idx].alt;
    }
    function open(i){
      lastFocus=document.activeElement;
      show(i); lb.removeAttribute("hidden");
      lb.querySelector(".lb-close").focus();
      document.body.style.overflow="hidden";
    }
    function close(){
      lb.setAttribute("hidden",""); img.src="";
      document.body.style.overflow="";
      if(lastFocus) lastFocus.focus();
    }
    items.forEach(function(im,i){
      im.closest("[data-lightbox]").addEventListener("click",function(){open(i);});
    });
    lb.querySelector(".lb-close").addEventListener("click",close);
    lb.querySelector(".lb-prev").addEventListener("click",function(){show(idx-1);});
    lb.querySelector(".lb-next").addEventListener("click",function(){show(idx+1);});
    lb.addEventListener("click",function(e){if(e.target===lb) close();});
    document.addEventListener("keydown",function(e){
      if(lb.hasAttribute("hidden")) return;
      if(e.key==="Escape") close();
      if(e.key==="ArrowLeft") show(idx-1);
      if(e.key==="ArrowRight") show(idx+1);
    });
  }
})();
