/* ============================================================
   DISCOUNT MOVERS & PACKERS — interactions
   No frameworks, no dependencies.
   ============================================================ */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     ANALYTICS — dataLayer events (works with GTM placeholder)
     ============================================================ */
  function track(eventName, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: eventName }, params || {}));
  }

  /* One delegated click listener for tel: / wa.me / mailto: links */
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var label = (a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
    if (href.indexOf("tel:") === 0) {
      track("click_call", { link_text: label });
    } else if (/(?:^|\/\/)(?:wa\.me|api\.whatsapp\.com)\//.test(href)) {
      track("click_whatsapp", { link_text: label });
    } else if (href.indexOf("mailto:") === 0) {
      track("click_email", { link_text: label });
    }
  });

  /* ============================================================
     QUOTE FORM — build once, encode once (fixes the "&" bug)
     ============================================================ */
  /* Pure functions — covered by tools/test-quote-form.js */
  /* QUOTE-BUILDERS:START */
  function buildQuoteMessage(d) {
    var lines = ["Hello Discount Movers & Packers!"];
    if (d.name) lines.push("Name: " + d.name);
    if (d.phone) lines.push("Phone: " + d.phone);
    if (d.from) lines.push("Moving from: " + d.from);
    if (d.to) lines.push("Moving to: " + d.to);
    if (d.service) lines.push("Service: " + d.service);
    if (d.message) lines.push("Details: " + d.message);
    return lines.join("\n");
  }
  function buildWhatsAppUrl(text) {
    return "https://wa.me/971505091592?text=" + encodeURIComponent(text);
  }
  function buildMailtoUrl(text, subject) {
    return (
      "mailto:info@discountmovers.ae" +
      "?subject=" + encodeURIComponent(subject || "Moving quote request") +
      "&body=" + encodeURIComponent(text)
    );
  }
  /* QUOTE-BUILDERS:END */

  /* UAE mobile formats: 05XXXXXXXX, 5XXXXXXXX, +9715XXXXXXXX, 9715XXXXXXXX */
  function isValidUaePhone(value) {
    var digits = String(value || "").replace(/[^0-9]/g, "");
    return /^(971|0)?5\d{8}$/.test(digits);
  }

  function setError(input, message) {
    if (!input) return;
    var errId = input.id + "Error";
    var el = document.getElementById(errId);
    if (!el) {
      el = document.createElement("p");
      el.id = errId;
      el.className = "form-error";
      el.setAttribute("aria-live", "polite");
      input.insertAdjacentElement("afterend", el);
    }
    if (message) {
      el.textContent = message;
      el.classList.add("is-visible");
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", errId);
    } else {
      el.textContent = "";
      el.classList.remove("is-visible");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
    }
  }

  function validateQuoteForm(form) {
    var valid = true;
    var firstInvalid = null;
    form.querySelectorAll("[required]").forEach(function (input) {
      var value = (input.value || "").trim();
      var msg = "";
      if (!value) {
        msg = "This field is required.";
      } else if (input.type === "tel" && !isValidUaePhone(value)) {
        msg = "Please enter a valid UAE phone number, e.g. 050 123 4567 or +971 50 123 4567.";
      }
      setError(input, msg);
      if (msg) {
        valid = false;
        if (!firstInvalid) firstInvalid = input;
      }
    });
    if (firstInvalid) firstInvalid.focus();
    return valid;
  }

  function collectFormData(form) {
    function val(name) {
      var el = form.elements[name];
      return el ? String(el.value || "").trim() : "";
    }
    return {
      name: val("name"),
      phone: val("phone"),
      from: val("from"),
      to: val("to"),
      service: val("service"),
      message: val("message")
    };
  }

  function bindQuoteForm(form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!validateQuoteForm(form)) return;

      var data = collectFormData(form);
      var text = buildQuoteMessage(data);
      var url = buildWhatsAppUrl(text);

      /* Debug aid — verify every field survives in the decoded text param. */
      if (window.console && console.debug) {
        console.debug("[quote] WhatsApp URL:", url);
        console.debug("[quote] Decoded text param:\n" + decodeURIComponent(url.split("?text=")[1]));
      }

      var win = window.open(url, "_blank");
      if (!win) window.location.href = url; /* popup blocked → navigate instead */

      track("form_submit_quote", { service: data.service || "(none)" });

      var note = form.querySelector(".form-note");
      if (note) {
        note.textContent = "Opening WhatsApp with your details — press send and we'll reply shortly. You can also call 0505091592.";
        note.classList.add("form-note-ok");
      }
      form.reset(); /* only after a successful open/navigation */
    });

    /* Secondary path: "Email us this request" with the same details */
    var emailLink = form.querySelector(".js-email-quote");
    if (emailLink) {
      emailLink.addEventListener("click", function (e) {
        e.preventDefault();
        if (!validateQuoteForm(form)) return;
        var data = collectFormData(form);
        var text = buildQuoteMessage(data);
        track("click_email", { link_text: "Email us this request" });
        window.location.href = buildMailtoUrl(text, "Moving quote request — " + (data.service || "Discount Movers & Packers"));
      });
    }

    /* Clear an error as soon as the field is fixed */
    form.addEventListener("input", function (e) {
      if (e.target && e.target.getAttribute && e.target.getAttribute("aria-invalid") === "true" && e.target.value.trim()) {
        setError(e.target, "");
      }
    });
  }
  document.querySelectorAll("form.js-quote-form").forEach(bindQuoteForm);

  /* ============================================================
     STICKY HEADER
     ============================================================ */
  var header = document.getElementById("header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ============================================================
     OVERLAY MENU — focus management + focus trap
     ============================================================ */
  var overlay = document.getElementById("navOverlay");
  var openBtn = document.getElementById("menuOpen");
  var closeBtn = document.getElementById("menuClose");
  if (overlay && openBtn && closeBtn) {
    /* inert keeps the hidden links out of the tab order (visibility:hidden also helps) */
    overlay.inert = true;

    function openMenu() {
      overlay.classList.add("open");
      overlay.inert = false; /* removes it from the a11y tree while closed */
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }
    function closeMenu() {
      overlay.classList.remove("open");
      overlay.inert = true;
      document.body.style.overflow = "";
      openBtn.focus(); /* restore focus to the button that opened the menu */
    }

    openBtn.addEventListener("click", openMenu);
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

    /* Trap Tab inside the overlay while it is open */
    overlay.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") return;
      var focusables = Array.prototype.slice.call(overlay.querySelectorAll("a[href], button:not([disabled])"));
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  /* ============================================================
     HERO SLIDER — autoplay with pause/play, pauses on hover/focus
     ============================================================ */
  var hero = document.getElementById("hero");
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var dotsWrap = document.getElementById("heroDots");
  var heroPauseBtn = document.getElementById("heroPause");
  var current = 0;
  var heroTimer = null;
  var heroPausedByUser = false;
  var heroHoverPause = false;

  function heroFormHasData() {
    var f = hero ? hero.querySelector("form") : null;
    if (!f) return false;
    return Array.prototype.some.call(f.elements, function (el) {
      return el.value && String(el.value).trim() !== "";
    });
  }

  function startHeroTimer() {
    stopHeroTimer();
    if (prefersReduced || heroPausedByUser || heroHoverPause) return;
    /* never slide away from a half-filled form */
    heroTimer = setInterval(function () {
      if (heroFormHasData()) return;
      goToSlide(current + 1);
    }, 5500);
  }
  function stopHeroTimer() {
    if (heroTimer) {
      clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  function goToSlide(i) {
    slides[current].classList.remove("active");
    if (dotsWrap && dotsWrap.children[current]) dotsWrap.children[current].classList.remove("active");
    current = (i + slides.length) % slides.length;
    slides[current].classList.add("active");
    if (dotsWrap && dotsWrap.children[current]) dotsWrap.children[current].classList.add("active");
  }

  if (slides.length && dotsWrap) {
    slides.forEach(function (_, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "hero-dot" + (i === 0 ? " active" : "");
      d.setAttribute("aria-label", "Go to slide " + (i + 1));
      d.addEventListener("click", function () {
        goToSlide(i);
        startHeroTimer();
      });
      dotsWrap.appendChild(d);
    });

    var prevBtn = document.getElementById("heroPrev");
    var nextBtn = document.getElementById("heroNext");
    if (prevBtn) prevBtn.addEventListener("click", function () { goToSlide(current - 1); startHeroTimer(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goToSlide(current + 1); startHeroTimer(); });

    startHeroTimer();
  }

  if (hero) {
    /* pause on hover and on focus (keyboard users tabbing through) */
    hero.addEventListener("mouseenter", function () { heroHoverPause = true; stopHeroTimer(); });
    hero.addEventListener("mouseleave", function () { heroHoverPause = false; startHeroTimer(); });
    hero.addEventListener("focusin", function () { heroHoverPause = true; stopHeroTimer(); });
    hero.addEventListener("focusout", function (e) {
      if (!hero.contains(e.relatedTarget)) {
        heroHoverPause = false;
        startHeroTimer();
      }
    });
  }

  if (heroPauseBtn) {
    heroPauseBtn.addEventListener("click", function () {
      heroPausedByUser = !heroPausedByUser;
      heroPauseBtn.setAttribute("aria-pressed", String(heroPausedByUser));
      heroPauseBtn.textContent = heroPausedByUser ? "Play" : "Pause";
      heroPauseBtn.setAttribute("aria-label", (heroPausedByUser ? "Play" : "Pause") + " slideshow");
      if (heroPausedByUser) stopHeroTimer();
      else startHeroTimer();
    });
  }

  /* ============================================================
     TESTIMONIALS — scroll-snap carousel with controls + autoplay
     ============================================================ */
  var testiViewport = document.querySelector(".testi-viewport");
  if (testiViewport) {
    var track = testiViewport.querySelector(".testi-track");
    var cards = track ? Array.prototype.slice.call(track.children) : [];
    var testiPausedByUser = false;
    var testiHoverPause = false;
    var testiTimer = null;

    function step() {
      var card = cards[0];
      return card ? card.getBoundingClientRect().width + 20 : 320;
    }
    function scrollByCard(dir) {
      testiViewport.scrollBy({ left: dir * step(), behavior: prefersReduced ? "auto" : "smooth" });
    }
    function atEnd() {
      return testiViewport.scrollLeft + testiViewport.clientWidth >= testiViewport.scrollWidth - 10;
    }
    function startTestiTimer() {
      stopTestiTimer();
      if (prefersReduced || testiPausedByUser || testiHoverPause) return;
      testiTimer = setInterval(function () {
        if (atEnd()) {
          testiViewport.scrollTo({ left: 0, behavior: prefersReduced ? "auto" : "smooth" });
        } else {
          scrollByCard(1);
        }
      }, 6000);
    }
    function stopTestiTimer() {
      if (testiTimer) {
        clearInterval(testiTimer);
        testiTimer = null;
      }
    }

    var tPrev = document.getElementById("testiPrev");
    var tNext = document.getElementById("testiNext");
    var tPause = document.getElementById("testiPause");
    if (tPrev) tPrev.addEventListener("click", function () { scrollByCard(-1); startTestiTimer(); });
    if (tNext) tNext.addEventListener("click", function () { scrollByCard(1); startTestiTimer(); });
    if (tPause) {
      tPause.addEventListener("click", function () {
        testiPausedByUser = !testiPausedByUser;
        tPause.setAttribute("aria-pressed", String(testiPausedByUser));
        tPause.textContent = testiPausedByUser ? "Play" : "Pause";
        tPause.setAttribute("aria-label", (testiPausedByUser ? "Play" : "Pause") + " testimonials");
        if (testiPausedByUser) stopTestiTimer();
        else startTestiTimer();
      });
    }

    var testiWrap = testiViewport.closest(".testi-wrap");
    if (testiWrap) {
      testiWrap.addEventListener("mouseenter", function () { testiHoverPause = true; stopTestiTimer(); });
      testiWrap.addEventListener("mouseleave", function () { testiHoverPause = false; startTestiTimer(); });
      testiWrap.addEventListener("focusin", function () { testiHoverPause = true; stopTestiTimer(); });
      testiWrap.addEventListener("focusout", function (e) {
        if (!testiWrap.contains(e.relatedTarget)) {
          testiHoverPause = false;
          startTestiTimer();
        }
      });
    }

    startTestiTimer();
  }

  /* ============================================================
     COUNTERS — real numbers live in the HTML; JS animates them.
     ============================================================ */
  var counters = document.querySelectorAll(".counter");
  if (counters.length) {
    if (prefersReduced) {
      counters.forEach(function (c) {
        c.textContent = c.getAttribute("data-target") || c.textContent;
      });
    } else {
      var animate = function (el) {
        var target = parseInt(el.getAttribute("data-target"), 10) || 0;
        var duration = 1600;
        var start = null;
        function stepFrame(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(eased * target);
          if (p < 1) requestAnimationFrame(stepFrame);
        }
        requestAnimationFrame(stepFrame);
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
  }

  /* ============================================================
     REVEAL ON SCROLL (only applied when html.js is set)
     ============================================================ */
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

  /* ============================================================
     FLIP CARDS: tap support on touch devices
     ============================================================ */
  document.querySelectorAll(".flip-card").forEach(function (card) {
    card.addEventListener("click", function (e) {
      if (e.target.closest("a")) return; /* let links work */
      if (window.matchMedia("(hover: none)").matches) {
        card.classList.toggle("flipped");
      }
    });
  });

  /* ============================================================
     FOOTER YEAR
     ============================================================ */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
