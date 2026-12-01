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
    /** Optional scheduling link (Calendly, Cal.com…). If set, "Book a Strategy Call" buttons open it. */
    bookingUrl: "",
  };
  /* ═════════════════════════════════════════════════════════════════════════ */

  var DATA = {
    "menuIcons": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-menu size-5\" aria-hidden=\"true\"><path d=\"M4 5h16\"></path><path d=\"M4 12h16\"></path><path d=\"M4 19h16\"></path></svg>",
    "closeIcon": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-x size-5\" aria-hidden=\"true\"><path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path></svg>",
    "eco": [
      {
        "title": "Website",
        "text": "Your always-on storefront. Every page is built to guide visitors toward a call, booking or quote request."
      },
      {
        "title": "Leads",
        "text": "Form fills, chats, calls and messages are captured automatically and routed into one place."
      },
      {
        "title": "AI assistant",
        "text": "Answers common questions instantly, qualifies inquiries and hands warm leads to you or your calendar."
      },
      {
        "title": "Booking",
        "text": "Customers pick a time that works — reminders go out automatically to reduce no-shows."
      },
      {
        "title": "CRM",
        "text": "Every contact, conversation and deal stage in one pipeline, so you always know who to follow up with."
      },
      {
        "title": "Email & SMS",
        "text": "Timely follow-ups, confirmations and nurture messages — SMS only to customers who've opted in."
      },
      {
        "title": "Automations",
        "text": "The connective tissue: triggers and workflows that move information between tools without manual work."
      },
      {
        "title": "Reviews",
        "text": "Happy customers get a friendly review request after each job; feedback is monitored for you."
      },
      {
        "title": "Campaigns",
        "text": "Email campaigns and funnels that bring past customers back and convert new prospects."
      },
      {
        "title": "Analytics",
        "text": "Dashboards that connect traffic and marketing to real leads, bookings and revenue."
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

  /* ── Booking link on the "Book a Strategy Call" buttons ── */
  if (CONFIG.bookingUrl) {
    $$('a[data-intent="strategy-call"]').forEach(function (a) {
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


  /* ── Growth-system diagram ── */
  var ecoBtns = $$("[data-wa-eco]");
  function selectEco(i) {
    ecoBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(+b.getAttribute("data-wa-eco") === i)); });
    $$("[data-wa-eco-line]").forEach(function (l) { l.setAttribute("data-on", String(+l.getAttribute("data-wa-eco-line") === i)); });
    $$("[data-wa-eco-bar]").forEach(function (b) { b.setAttribute("data-on", String(+b.getAttribute("data-wa-eco-bar") === i)); });
    $('[data-wa="eco-title"]').textContent = DATA.eco[i].title;
    $('[data-wa="eco-text"]').textContent = DATA.eco[i].text;
    var srcIcon = $('[data-wa-eco="' + i + '"] svg');
    var icon = $('[data-wa="eco-icon"]');
    if (srcIcon && icon) {
      var svg = srcIcon.cloneNode(true);
      svg.setAttribute("class", "size-5");
      icon.innerHTML = "";
      icon.appendChild(svg);
    }
    restartAnimation($('[data-wa="eco-detail"]'));
  }
  var ecoActive = 0;
  ecoBtns.forEach(function (b) {
    var i = +b.getAttribute("data-wa-eco");
    var go = function () { if (ecoActive !== i) { ecoActive = i; selectEco(i); } };
    b.addEventListener("click", go);
    b.addEventListener("mouseenter", go);
    b.addEventListener("focus", go);
  });


  /* ── Footer year ── */
  $$("footer p").forEach(function (p) {
    if (/^©\s*\d{4}/.test(p.textContent.trim())) p.textContent = p.textContent.replace(/\d{4}/, String(new Date().getFullYear()));
  });
})();
