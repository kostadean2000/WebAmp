/*!
 * WebAmp — website builder JavaScript · __PAGE__ page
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

  var DATA = /*__DATA__*/ null;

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
    var PAGE_KEYS = { "/": "home", "/services": "services", "/about": "about", "/pricing": "pricing", "/contact": "contact", "/privacy": "privacy", "/terms": "terms", "/book": "book" };
    $$('a[href^="/"]').forEach(function (a) {
      var m = a.getAttribute("href").match(/^(\/[^?#]*)(.*)$/);
      if (!m) return;
      var key = PAGE_KEYS[m[1].replace(/\/+$/, "") || "/"];
      var target = key && CONFIG.pages[key];
      if (target) a.setAttribute("href", String(target) + m[2]);
    });
  } catch (err) { if (window.console) console.warn("[WebAmp] page links", err); }

  /* ── Optional booking link for "Get Started" buttons ── */
  if (CONFIG.bookingUrl) {
    $$('a[data-intent="booking"]').forEach(function (a) {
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
  if (form) {
    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE = /^[+()\d\s.-]{7,20}$/;
    var INVALID = "border-rose-400/70", VALID = "border-line";
    var FIELDS = ["name", "business", "email", "phone", "website", "businessType", "service", "package", "message"];
    var sending = false;

    var el = function (name) { return form.elements[name]; };
    var val = function (name) { var e = el(name); return e && e.value != null ? String(e.value) : ""; };
    var normalizeWebsite = function (v) { v = v.trim(); return !v ? "" : /^https?:\/\//i.test(v) ? v : "https://" + v; };
    var optionLabel = function (name, value) {
      var s = el(name);
      var o = s && Array.prototype.find.call(s.options, function (x) { return x.value === value; });
      return o ? o.textContent.trim() : value;
    };
    var hasOption = function (name, value) {
      var s = el(name);
      return !!(s && value && Array.prototype.some.call(s.options, function (o) { return o.value === value; }));
    };

    // Preselect from links such as contact?package=growth or contact?service=seo.
    try {
      var q = new URLSearchParams(window.location.search);
      var pkg = q.get("package"), svc = q.get("service");
      if (hasOption("package", pkg)) { el("package").value = pkg; if (!svc) el("service").value = "google-business-profile"; }
      if (hasOption("service", svc)) el("service").value = svc;
    } catch (_) {}

    function collect() {
      return {
        name: val("name").trim(),
        business: val("business").trim(),
        email: val("email").trim(),
        phone: val("phone").trim(),
        website: normalizeWebsite(val("website")),
        businessType: val("businessType"),
        service: val("service"),
        package: val("package"),
        message: val("message").trim(),
        company_url: val("company_url"),
      };
    }

    function validate(d) {
      var e = {};
      if (d.name.length < 2) e.name = "Please enter your full name.";
      else if (d.name.length > 100) e.name = "That name is a little long.";
      if (!d.business) e.business = "Please enter your business name.";
      if (!d.email) e.email = "Please enter your email address.";
      else if (!EMAIL.test(d.email) || d.email.length > 200) e.email = "Please enter a valid email, like name@business.com.";
      if (!d.phone) e.phone = "Please enter your phone number.";
      else if (!PHONE.test(d.phone)) e.phone = "Please enter a valid phone number.";
      if (d.website) {
        try { if (new URL(d.website).hostname.indexOf(".") < 0) throw 0; }
        catch (_) { e.website = "Please enter a valid web address, like yourbusiness.com."; }
      }
      if (!d.businessType) e.businessType = "Please choose your business type.";
      if (!d.service) e.service = "Please choose a service.";
      if (d.message.length > 3000) e.message = "Please keep this under 3,000 characters.";
      return e;
    }

    function clearError(name) {
      var old = form.querySelector("#" + name + "-error");
      if (old) old.remove();
      var c = el(name);
      if (c && c.classList) { c.classList.remove(INVALID); c.classList.add(VALID); c.setAttribute("aria-invalid", "false"); }
    }
    function showError(name, msg) {
      clearError(name);
      var c = el(name);
      if (!c) return;
      var tpl = document.createElement("div");
      tpl.innerHTML = DATA.fieldError;
      var p = tpl.firstElementChild;
      p.id = name + "-error";
      p.lastChild.textContent = " " + msg;
      c.parentElement.appendChild(p);
      c.classList.remove(VALID); c.classList.add(INVALID);
      c.setAttribute("aria-invalid", "true");
      c.setAttribute("aria-describedby", p.id);
    }
    FIELDS.forEach(function (n) {
      var c = el(n);
      if (c) c.addEventListener(c.tagName === "SELECT" ? "change" : "input", function () { clearError(n); });
    });

    var submitBtn = form.querySelector('button[type="submit"]');
    var submitHTML = submitBtn.innerHTML;
    function showServerError(message) {
      var old = form.querySelector("[data-wa='server-error']");
      if (old) old.remove();
      var tpl = document.createElement("div");
      tpl.innerHTML = DATA.serverError;
      var box = tpl.firstElementChild;
      box.setAttribute("data-wa", "server-error");
      box.querySelector("p").lastChild.textContent = " " + message;
      form.insertBefore(box, submitBtn);
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (sending) return; // prevent duplicate submissions
      var d = collect();
      var errors = validate(d);
      FIELDS.forEach(clearError);
      var keys = Object.keys(errors);
      keys.forEach(function (k) { showError(k, errors[k]); });
      if (keys.length) { if (el(keys[0])) el(keys[0]).focus(); return; }
      if (d.company_url) return; // honeypot: silently ignore bots
      var old = form.querySelector("[data-wa='server-error']");
      if (old) old.remove();

      if (!CONFIG.formEndpoint) {
        showServerError("Our contact form isn't connected yet, so your inquiry was not sent.");
        return;
      }
      sending = true;
      submitBtn.disabled = true;
      submitBtn.innerHTML = DATA.submitBusy;
      var lead = {
        name: d.name, business: d.business, email: d.email, phone: d.phone, website: d.website,
        businessType: d.businessType,
        service: optionLabel("service", d.service),
        package: d.package ? optionLabel("package", d.package) : "",
        message: d.message,
        submittedAt: new Date().toISOString(), source: "webamp-website",
      };
      var request = CONFIG.sendAs === "form"
        ? { method: "POST", headers: { Accept: "application/json" }, body: new URLSearchParams(Object.keys(lead).map(function (k) { return [k, String(lead[k])]; })) }
        : { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(lead) };
      fetch(CONFIG.formEndpoint, request)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          var tpl = document.createElement("div");
          tpl.innerHTML = DATA.success;
          var ok = tpl.firstElementChild;
          ok.querySelector("h3").textContent = "Thanks, " + d.name.split(" ")[0] + ". Your inquiry was sent.";
          var emailSpan = ok.querySelector("p span");
          if (emailSpan) emailSpan.textContent = d.email;
          form.replaceWith(ok);
        })
        .catch(function () {
          showServerError("We couldn't deliver your inquiry just now.");
          sending = false;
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
  }
})();
