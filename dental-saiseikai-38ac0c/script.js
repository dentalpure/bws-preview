(function() {
  "use strict";
  var root = document.documentElement;
  root.classList.add("js");
  function setSbw() {
    root.style.setProperty("--sbw", window.innerWidth - root.clientWidth + "px");
  }
  setSbw();
  window.addEventListener("resize", setSbw);
  document.addEventListener("DOMContentLoaded", setSbw);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.addEventListener("load", function() {
    setTimeout(function() {
      document.querySelectorAll(".js-in").forEach(function(el) {
        el.classList.add("is-in");
      });
    }, 150);
  });
  var hdr = document.querySelector(".hdr");
  var pagetop = document.querySelector(".pagetop");
  function onScroll() {
    var y = window.scrollY;
    hdr.classList.toggle("is-scroll", y > 10);
    pagetop.classList.toggle("is-show", y > 400);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".hero-ctrl__dot");
  var toggle = document.querySelector(".hero-ctrl__toggle");
  var current = 0, timer = null, paused = reduce;
  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function(s, n) {
      s.classList.toggle("is-active", n === current);
    });
    dots.forEach(function(d, n) {
      d.classList.toggle("is-active", n === current);
      d.setAttribute("aria-current", n === current ? "true" : "false");
    });
  }
  function start() {
    stop();
    if (!paused) timer = setInterval(function() {
      show(current + 1);
    }, 5e3);
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  function syncToggle() {
    toggle.classList.toggle("is-paused", paused);
    toggle.setAttribute("aria-label", paused ? "自動再生を始める" : "自動再生を止める");
  }
  dots.forEach(function(d, n) {
    d.addEventListener("click", function() {
      show(n);
      start();
    });
  });
  toggle.addEventListener("click", function() {
    paused = !paused;
    syncToggle();
    start();
  });
  syncToggle();
  start();
  var tabs = document.querySelectorAll(".news-tab");
  var items = document.querySelectorAll(".news-item");
  function filter(cat) {
    var shown = 0;
    items.forEach(function(it) {
      var hit = cat === "all" || (it.dataset.cat || "").split(" ").indexOf(cat) > -1;
      var on = hit && shown < 5;
      it.hidden = !on;
      if (on) shown++;
    });
  }
  tabs.forEach(function(t) {
    t.addEventListener("click", function() {
      tabs.forEach(function(x) {
        x.classList.remove("is-current");
        x.setAttribute("aria-selected", "false");
      });
      t.classList.add("is-current");
      t.setAttribute("aria-selected", "true");
      filter(t.dataset.tab);
    });
  });
  filter("all");
  function openLayer(el) {
    el.hidden = false;
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        el.classList.add("is-open");
      });
    });
  }
  function closeLayer(el) {
    el.classList.remove("is-open");
    setTimeout(function() {
      if (!el.classList.contains("is-open")) el.hidden = true;
    }, 320);
  }
  var drawer = document.getElementById("drawer");
  var menuBtn = document.querySelector(".js-menu");
  function setMenu(open) {
    menuBtn.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
    root.style.overflow = open ? "hidden" : "";
    if (open) openLayer(drawer);
    else closeLayer(drawer);
  }
  menuBtn.addEventListener("click", function() {
    setMenu(!menuBtn.classList.contains("is-open"));
  });
  document.querySelector(".js-menu-close").addEventListener("click", function() {
    setMenu(false);
    menuBtn.focus();
  });
  drawer.addEventListener("click", function(e) {
    if (e.target.closest("a")) setMenu(false);
  });
  var search = document.getElementById("search-layer");
  document.querySelector(".js-search-open").addEventListener("click", function() {
    openLayer(search);
    setTimeout(function() {
      var i = search.querySelector("input");
      if (i) i.focus();
    }, 50);
  });
  document.querySelector(".js-search-close").addEventListener("click", function() {
    closeLayer(search);
  });
  search.addEventListener("click", function(e) {
    if (e.target === search) closeLayer(search);
  });
  document.addEventListener("keydown", function(e) {
    if (e.key !== "Escape") return;
    if (!search.hidden) closeLayer(search);
    if (menuBtn.classList.contains("is-open")) {
      setMenu(false);
      menuBtn.focus();
    }
  });
})();
