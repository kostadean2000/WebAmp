/*!
 * WebAmp — website builder JavaScript · __PAGE__ page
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

  var DATA = /*__DATA__*/ null;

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

  /*<module:lead>*/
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
  /*</module:lead>*/

  /*<module:process>*/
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
  /*</module:process>*/

  /*<module:eco>*/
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
  /*</module:eco>*/

  /*<module:form>*/
  /* ── Contact form ── */
  var form = $("#contact form");
  var REQUEST_LABELS = {
    "strategy-call": "Book a free strategy call", "website-audit": "Free website audit", "growth-assessment": "Free business growth assessment",
    "plan-launch": "Launch plan", "plan-growth": "Growth plan", "plan-scale": "Scale plan", general: "General question",
  };
  var requestType = "strategy-call";

  function setRequestType(value) {
    if (!form || !REQUEST_LABELS[value]) return;
    requestType = value;
    var radio = form.querySelector('input[name="requestType"][value="' + value + '"]');
    form.querySelectorAll('input[name="requestType"]').forEach(function (r) { r.checked = r === radio; });
    var note = form.querySelector('[data-wa="plan-note"]');
    if (note) {
      note.hidden = !!radio;
      form.querySelector('[data-wa="plan-note-label"]').textContent = REQUEST_LABELS[value];
    }
  }

  if (form) {
    form.querySelectorAll('input[name="requestType"]').forEach(function (r) {
      r.addEventListener("change", function () { if (r.checked) setRequestType(r.value); });
    });
    // Buttons on other pages link to /contact?intent=… — preselect that option.
    try {
      var urlIntent = new URLSearchParams(window.location.search).get("intent");
      if (urlIntent) setRequestType(urlIntent);
    } catch (_) {}

    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE = /^[+()\d\s.-]{7,20}$/;
    var INVALID = "border-rose-400/60", VALID = "border-line";

    var normalizeWebsite = function (v) { v = v.trim(); return !v ? "" : /^https?:\/\//i.test(v) ? v : "https://" + v; };
    var val = function (name) { var el = form.elements[name]; return el ? String(el.value || "") : ""; };

    function collect() {
      return {
        requestType: requestType,
        requestLabel: REQUEST_LABELS[requestType],
        name: val("name").trim(),
        business: val("business").trim(),
        email: val("email").trim(),
        phone: val("phone").trim(),
        website: normalizeWebsite(val("website")),
        industry: val("industry"),
        services: $$('input[name="services"]:checked', form).map(function (c) { return c.value; }),
        challenge: val("challenge"),
        message: val("message").trim(),
        consent: form.elements.consent.checked,
        company_url: val("company_url"),
        submittedAt: new Date().toISOString(),
        source: "webamp-website",
      };
    }

    function validate(d) {
      var e = {};
      if (d.name.length < 2) e.name = "Please enter your name.";
      else if (d.name.length > 100) e.name = "That name is a little long.";
      if (!d.business) e.business = "Please enter your business name.";
      if (!d.email) e.email = "Please enter your email address.";
      else if (!EMAIL.test(d.email) || d.email.length > 200) e.email = "Please enter a valid email address.";
      if (d.phone && !PHONE.test(d.phone)) e.phone = "Please enter a valid phone number.";
      if (d.website) {
        try { if (new URL(d.website).hostname.indexOf(".") < 0) throw 0; }
        catch (_) { e.website = "Please enter a valid web address (e.g. yourbusiness.com)."; }
      }
      if (d.message.length > 3000) e.message = "Please keep additional information under 3,000 characters.";
      if (!d.consent) e.consent = "Please confirm we can contact you about your request.";
      return e;
    }

    function fieldContainer(name) {
      var el = form.elements[name];
      if (!el) return null;
      if (name === "consent") return el.closest("label").parentElement;
      return el.parentElement;
    }
    function clearError(name) {
      var old = form.querySelector("#" + name + "-error");
      if (old) old.remove();
      var el = form.elements[name];
      if (el && el.classList) { el.classList.remove(INVALID); if (name !== "consent") el.classList.add(VALID); el.setAttribute("aria-invalid", "false"); }
      var hint = form.querySelector("#" + name + "-hint");
      if (hint) hint.hidden = false;
    }
    function showError(name, msg) {
      clearError(name);
      var box = fieldContainer(name);
      if (!box) return;
      var tpl = document.createElement("div");
      tpl.innerHTML = DATA.fieldError;
      var p = tpl.firstElementChild;
      p.id = name + "-error";
      p.lastChild.textContent = " " + msg;
      box.appendChild(p);
      var el = form.elements[name];
      if (name !== "consent") { el.classList.remove(VALID); el.classList.add(INVALID); }
      el.setAttribute("aria-invalid", "true");
      el.setAttribute("aria-describedby", p.id);
      var hint = form.querySelector("#" + name + "-hint");
      if (hint) hint.hidden = true;
    }
    ["name", "business", "email", "phone", "website", "message", "consent"].forEach(function (n) {
      var el = form.elements[n];
      if (el) el.addEventListener(n === "consent" ? "change" : "input", function () { clearError(n); });
    });

    var submitBtn = form.querySelector('button[type="submit"]');
    var submitHTML = submitBtn.innerHTML;
    function showServerError(message) {
      var old = form.querySelector(":scope > [data-wa='server-error']");
      if (old) old.remove();
      var tpl = document.createElement("div");
      tpl.innerHTML = DATA.serverError;
      var box = tpl.firstElementChild;
      box.setAttribute("data-wa", "server-error");
      var msgEl = box.querySelector("p");
      msgEl.lastChild.textContent = " " + message;
      form.insertBefore(box, submitBtn);
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var d = collect();
      var errors = validate(d);
      ["name", "business", "email", "phone", "website", "message", "consent"].forEach(clearError);
      var keys = Object.keys(errors);
      keys.forEach(function (k) { showError(k, errors[k]); });
      if (keys.length) { form.elements[keys[0]].focus(); return; }
      if (d.company_url) return; // honeypot: silently ignore bots

      if (!CONFIG.formEndpoint) {
        showServerError("Our contact form isn't connected yet, so your message was not sent.");
        return;
      }
      submitBtn.disabled = true;
      submitBtn.innerHTML = DATA.submitBusy;
      delete d.company_url;
      fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(d),
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          var tpl = document.createElement("div");
          tpl.innerHTML = DATA.success;
          var ok = tpl.firstElementChild;
          var first = d.name.split(" ")[0];
          ok.querySelector("h3").textContent = "Thanks, " + first + " — we’ve got it.";
          var emailSpan = ok.querySelector("p span");
          if (emailSpan) emailSpan.textContent = d.email;
          form.replaceWith(ok);
        })
        .catch(function () {
          showServerError("We couldn't deliver your message just now.");
          submitBtn.disabled = false;
          submitBtn.innerHTML = submitHTML;
        });
    });
  }

  /*</module:form>*/

  /* ── Footer year ── */
  $$("footer p").forEach(function (p) {
    if (/^©\s*\d{4}/.test(p.textContent.trim())) p.textContent = p.textContent.replace(/\d{4}/, String(new Date().getFullYear()));
  });
})();
