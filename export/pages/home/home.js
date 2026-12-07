/*!
 * WebAmp — website builder JavaScript · Home page
 * No libraries, no build step. Everything is scoped to the `.webamp-site` element.
 * Safe to run once per page: it waits for its HTML if Go High Level inserts the code late,
 * and each feature is isolated so one problem can't stop the others.
 */
(function () {
  "use strict";

  /* Settings come from window.WEBAMP_CONFIG (the editable block at the top of the code element). */
  var USER = window.WEBAMP_CONFIG || {};
  var CONFIG = {
    formEndpoint: USER.formEndpoint || "",
    sendAs: USER.sendAs === "form" ? "form" : "json",
    bookingUrl: USER.bookingUrl || "",
    pages: USER.pages || {},
  };

  var DATA = {
    "menuIcons": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu size-5\" aria-hidden=\"true\"><path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path></svg>",
    "closeIcon": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x size-5\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>",
    "steps": [
      {
        "n": "01",
        "title": "ATTRACT",
        "summary": "Get found by people searching for your high-value services.",
        "details": [
          "Website",
          "Local SEO",
          "Google Business Profile"
        ]
      },
      {
        "n": "02",
        "title": "CAPTURE",
        "summary": "Turn every call, form and message into a tracked lead.",
        "details": [
          "Missed-call text-back",
          "AI chat",
          "CRM pipeline"
        ]
      },
      {
        "n": "03",
        "title": "CONVERT",
        "summary": "Respond instantly and book the appointment.",
        "details": [
          "Instant replies",
          "Online booking",
          "Estimate follow-up"
        ]
      },
      {
        "n": "04",
        "title": "AUTOMATE",
        "summary": "Let automation handle reminders and follow-ups.",
        "details": [
          "AI receptionist",
          "Reminders",
          "SMS and email workflows"
        ]
      },
      {
        "n": "05",
        "title": "RETAIN",
        "summary": "Earn reviews, referrals and repeat business.",
        "details": [
          "Review requests",
          "Reactivation campaigns",
          "Recall reminders"
        ]
      }
    ]
  };

  function boot() {
    var el = document.querySelector(".webamp-site");
    if (!el) return false;
    if (el.getAttribute("data-wa-ready") === "1") return true;
    el.setAttribute("data-wa-ready", "1");
    init(el);
    return true;
  }
  if (!boot()) {
    var tries = 0;
    var timer = setInterval(function () { if (boot() || ++tries > 150) clearInterval(timer); }, 100);
    document.addEventListener("DOMContentLoaded", boot);
  }

  function init(root) {
  root.classList.add("wa-js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (sel, ctx) { return (ctx || root).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || root).querySelectorAll(sel)); };
  var restartAnimation = function (el) {
    if (!el) return;
    el.classList.remove("animate-fade-in");
    void el.offsetWidth;
    el.classList.add("animate-fade-in");
  };

  /* ── Scroll reveal ── */
  var revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
    setTimeout(function () { revealEls.forEach(function (el) { el.classList.add("is-visible"); }); }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ── Top row: shadow on scroll + mobile menu ── */
  var header = $('[data-wa="header"]');
  var SCROLLED = "shadow-[0_8px_30px_-12px_rgb(10_20_40/0.45)]";
  var onScroll = function () { header && header.classList.toggle(SCROLLED, window.scrollY > 12); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var menuBtn = $('[aria-controls="mobile-menu"]');
  var menu = $("#mobile-menu");
  function setMenu(open) {
    if (!menuBtn || !menu) return;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = open ? DATA.closeIcon : DATA.menuIcons;
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { setMenu(menu.hidden); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });

  /* ── Same-page "#section" links scroll smoothly below the sticky top row ── */
  root.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !root.contains(a)) return;
    var href = a.getAttribute("href");
    if (href.charAt(0) !== "#" || href.length < 2) return;
    var target = root.querySelector(href);
    if (!target) return;
    e.preventDefault();
    setMenu(false);
    var headerH = header ? header.getBoundingClientRect().height : 0;
    var y = target.getBoundingClientRect().top + window.scrollY - headerH - 8;
    window.scrollTo({ top: Math.max(0, y), behavior: reduceMotion ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", href);
  });

  /* ── Page addresses: point every internal link at the URLs set in WEBAMP_CONFIG.pages ── */
  try {
    var PAGE_KEYS = { "/": "home", "/services": "services", "/about": "about", "/pricing": "pricing", "/contact": "contact", "/privacy": "privacy", "/terms": "terms" };
    $$('a[href^="/"]').forEach(function (a) {
      var m = a.getAttribute("href").match(/^(\/[^?#]*)(.*)$/);
      if (!m) return;
      var key = PAGE_KEYS[m[1].replace(/\/+$/, "") || "/"];
      var target = key && CONFIG.pages[key];
      if (target) a.setAttribute("href", String(target) + m[2]);
    });
  } catch (err) { if (window.console) console.warn("[WebAmp] page links", err); }

  /* ── Booking link on the "Book a Consultation" buttons ── */
  if (CONFIG.bookingUrl) {
    $$('a[data-intent="consultation"]').forEach(function (a) {
      a.setAttribute("href", CONFIG.bookingUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

  try {
  /* ── Hero: rotating sample lead notification ── */
  var leads = [
    { name: "Jordan M.", source: "Website form", need: "AC not cooling — needs quote" },
    { name: "Priya S.", source: "Google Business Profile", need: "Booked: Consultation · Thu 10:30" },
    { name: "Marcus T.", source: "AI chat", need: "Qualified: kitchen remodel, 4–6 wks" },
    { name: "Elena R.", source: "Missed call → SMS", need: "Replied: “Tomorrow works!”" },
  ];
  var leadBox = $('[data-wa="lead"]');
  if (leadBox && !reduceMotion) {
    var li = 0;
    setInterval(function () {
      li = (li + 1) % leads.length;
      $('[data-wa="lead-name"]').textContent = leads[li].name;
      $('[data-wa="lead-need"]').textContent = leads[li].need;
      $('[data-wa="lead-source"]').textContent = leads[li].source;
      restartAnimation(leadBox);
    }, 3200);
  }
  } catch (err) { if (window.console) console.warn("[WebAmp] lead", err); }

  try {
  /* ── "How it works" step tabs ── */
  var stepTabs = $$("[data-wa-step]");
  var detailTpl = $('[data-wa="step-details"] li');
  detailTpl = detailTpl && detailTpl.cloneNode(true);
  function selectStep(i, focus) {
    var s = DATA.steps[i];
    stepTabs.forEach(function (t, j) {
      t.setAttribute("aria-selected", String(i === j));
      t.setAttribute("data-done", String(j <= i));
      t.tabIndex = i === j ? 0 : -1;
    });
    if (focus) stepTabs[i].focus();
    var bar = $('[data-wa="step-progress"]');
    if (bar) bar.style.width = (i / (stepTabs.length - 1)) * 100 + "%";
    $("#step-panel").setAttribute("aria-labelledby", "step-tab-" + i);
    $('[data-wa="step-n"]').textContent = s.n;
    $('[data-wa="step-title"]').textContent = s.title;
    $('[data-wa="step-summary"]').textContent = s.summary;
    var ul = $('[data-wa="step-details"]');
    ul.innerHTML = "";
    s.details.forEach(function (d) {
      var item = detailTpl.cloneNode(true);
      item.lastElementChild.textContent = d;
      ul.appendChild(item);
    });
    restartAnimation($('[data-wa="step-text"]'));
    restartAnimation(ul);
  }
  stepTabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectStep(i); });
    t.addEventListener("keydown", function (e) {
      var n = stepTabs.length;
      if (e.key === "ArrowRight") selectStep((i + 1) % n, true);
      if (e.key === "ArrowLeft") selectStep((i - 1 + n) % n, true);
    });
  });
  } catch (err) { if (window.console) console.warn("[WebAmp] process", err); }



  /* ── Footer year ── */
  $$("footer p").forEach(function (p) {
    if (/^©\s*\d{4}/.test(p.textContent.trim())) p.textContent = p.textContent.replace(/\d{4}/, String(new Date().getFullYear()));
  });
  }
})();
