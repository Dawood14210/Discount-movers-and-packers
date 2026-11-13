/* ============================================================
   DISCOUNT MOVERS & PACKERS — interactions
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Sticky header shadow ---------- */
  var header = document.getElementById("header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Overlay menu ---------- */
  var overlay = document.getElementById("navOverlay");
  var openBtn = document.getElementById("menuOpen");
  var closeBtn = document.getElementById("menuClose");
  if (overlay && openBtn && closeBtn) {
    openBtn.addEventListener("click", function () {
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
    function closeMenu() {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }
    closeBtn.addEventListener("click", closeMenu);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeMenu();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });
    overlay.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* ---------- Hero slider ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var dotsWrap = document.getElementById("heroDots");
  var current = 0;
  var timer = null;

  if (slides.length && dotsWrap) {
    slides.forEach(function (_, i) {
      var d = document.createElement("button");
      d.className = "hero-dot" + (i === 0 ? " active" : "");
      d.setAttribute("aria-label", "Go to slide " + (i + 1));
      d.addEventListener("click", function () { goTo(i); restart(); });
      dotsWrap.appendChild(d);
    });

    var dots = Array.prototype.slice.call(dotsWrap.children);

    function goTo(i) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (i + slides.length) % slides.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }
    function next() { goTo(current + 1); }
    function restart() {
      if (timer) clearInterval(timer);
      timer = setInterval(next, 5500);
    }

    var prevBtn = document.getElementById("heroPrev");
    var nextBtn = document.getElementById("heroNext");
    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(current - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { next(); restart(); });
    restart();
  }

  /* ---------- Testimonials carousel ---------- */
  var track = document.getElementById("testiTrack");
  if (track) {
    var cards = track.children;
    var idx = 0;

    function perView() {
      if (window.innerWidth <= 767) return 1;
      if (window.innerWidth <= 1024) return 2;
      return 3;
    }
    function maxIdx() { return Math.max(0, cards.length - perView()); }
    function render() {
      if (idx > maxIdx()) idx = maxIdx();
      var cardW = cards[0].getBoundingClientRect().width + 20; /* + margins */
      track.style.transform = "translateX(" + (-idx * cardW) + "px)";
    }
    var tPrev = document.getElementById("testiPrev");
    var tNext = document.getElementById("testiNext");
    if (tPrev) tPrev.addEventListener("click", function () { idx = Math.max(0, idx - 1); render(); });
    if (tNext) tNext.addEventListener("click", function () { idx = Math.min(maxIdx(), idx + 1); render(); });
    window.addEventListener("resize", render);

    /* autoplay */
    setInterval(function () {
      idx = idx >= maxIdx() ? 0 : idx + 1;
      render();
    }, 6000);
    render();
  }

  /* ---------- Counters ---------- */
  var counters = document.querySelectorAll(".counter");
  if (counters.length) {
    var animate = function (el) {
      var target = parseInt(el.getAttribute("data-target"), 10) || 0;
      var duration = 1600;
      var start = null;
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(eased * target);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };
    var cObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          animate(e.target);
          cObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cObs.observe(c); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    var rObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          rObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (r) { rObs.observe(r); });
  }

  /* ---------- Flip cards: tap support on touch devices ---------- */
  document.querySelectorAll(".flip-card").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return; /* let links work */
      if (window.matchMedia("(hover: none)").matches) {
        card.classList.toggle("flipped");
      }
    });
  });

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Contact form (demo submit) ---------- */
  var form = document.getElementById("quoteForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (form.querySelector("#qName") || {}).value || "";
      var phone = (form.querySelector("#qPhone") || {}).value || "";
      var from = (form.querySelector("#qFrom") || {}).value || "";
      var to = (form.querySelector("#qTo") || {}).value || "";
      var svc = (form.querySelector("#qService") || {}).value || "Moving";
      var msg = (form.querySelector("#qMsg") || {}).value || "";
      var text =
        "Hello Discount Movers & Packers!%0A" +
        "Name: " + encodeURIComponent(name) + "%0A" +
        "Phone: " + encodeURIComponent(phone) + "%0A" +
        "From: " + encodeURIComponent(from) + "%0A" +
        "To: " + encodeURIComponent(to) + "%0A" +
        "Service: " + encodeURIComponent(svc) + "%0A" +
        "Details: " + encodeURIComponent(msg);
      window.open("https://wa.me/971505091592?text=" + text, "_blank");
      var note = document.getElementById("formNote");
      if (note) {
        note.textContent = "Opening WhatsApp with your details — press send and we'll reply shortly. You can also call 0505091592.";
        note.style.color = "#067F3B";
      }
      form.reset();
    });
  }
})();
