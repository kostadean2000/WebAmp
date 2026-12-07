/*!
 * WebAmp — website builder JavaScript · Home page
 * Paste this AFTER the WebAmp HTML block, in this page's footer / "before </body>" code area.
 * No libraries, no build step. Everything is scoped to the `.webamp-site` element.
 */
(function () {
  "use strict";

  /* ═════════════════════════ SETTINGS — EDIT THESE ═════════════════════════ */
  var CONFIG = {
    /**
     * Where contact-form submissions are POSTed as JSON. Paste ONE of:
     *  - a Formspree endpoint ............ https://formspree.io/f/xxxxxxx
     *  - a Zapier / Make / n8n webhook ... https://hooks.zapier.com/hooks/catch/...
     *  - your CRM's inbound webhook (HubSpot, GoHighLevel, etc.)
     * While this is empty, the form shows an honest "not connected yet" message
     * and NOTHING is sent — it never pretends a lead was received.
     */
    formEndpoint: "",
    /** Optional scheduling link (Calendly, Cal.com…). If set, "Book a Consultation" buttons open it. */
    bookingUrl: "",
  };
  /* ═════════════════════════════════════════════════════════════════════════ */

  var DATA = {
    "menuIcons": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu size-5\" aria-hidden=\"true\"><path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path></svg>",
    "closeIcon": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x size-5\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>",
    "steps": [
      {
        "n": "01",
        "title": "ATTRACT",
        "summary": "Bring potential customers to your business with a strong website, local SEO and a well-managed Google Business Profile.",
        "details": [
          "Conversion-focused website",
          "Local SEO",
          "Google Business Profile support",
          "More visibility in local search"
        ]
      },
      {
        "n": "02",
        "title": "CAPTURE",
        "summary": "Make sure every call, form and message becomes a tracked lead instead of a missed opportunity.",
        "details": [
          "Lead capture forms",
          "Missed-call text-back",
          "AI website chat",
          "Every lead logged in your CRM"
        ]
      },
      {
        "n": "03",
        "title": "CONVERT",
        "summary": "Turn inquiries into booked appointments and paying customers with fast replies and easy scheduling.",
        "details": [
          "Instant lead response",
          "Online appointment booking",
          "Estimate follow-up",
          "Organized sales pipeline"
        ]
      },
      {
        "n": "04",
        "title": "AUTOMATE",
        "summary": "Hand repetitive tasks to automation so your team spends time on customers, not admin.",
        "details": [
          "Appointment reminders",
          "Automated follow-ups",
          "AI receptionist",
          "SMS and email workflows"
        ]
      },
      {
        "n": "05",
        "title": "RETAIN",
        "summary": "Keep customers coming back and turn great service into reviews and referrals.",
        "details": [
          "Automated review requests",
          "Customer feedback workflows",
          "Reactivation campaigns",
          "Repeat-business reminders"
        ]
      }
    ]
  };

  var root = document.querySelector(".webamp-site");
  if (!root) return;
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

  /* ── Booking link on the "Book a Consultation" buttons ── */
  if (CONFIG.bookingUrl) {
    $$('a[data-intent="consultation"]').forEach(function (a) {
      a.setAttribute("href", CONFIG.bookingUrl);
      a.setAttribute("target", "_blank");
      a.setAttribute("rel", "noopener noreferrer");
    });
  }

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



  /* ── Footer year ── */
  $$("footer p").forEach(function (p) {
    if (/^©\s*\d{4}/.test(p.textContent.trim())) p.textContent = p.textContent.replace(/\d{4}/, String(new Date().getFullYear()));
  });
})();
