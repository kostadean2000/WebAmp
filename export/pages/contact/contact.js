/*!
 * WebAmp — website builder JavaScript · Contact page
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
    "fieldError": "<p id=\"name-error\" role=\"alert\" class=\"mt-1.5 flex items-center gap-1.5 text-xs text-danger\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-exclamation-point lucide-alert-circle lucide-circle-alert size-3.5 shrink-0\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"></line><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"></line></svg> Please enter your full name.</p>",
    "serverError": "<div role=\"alert\" class=\"rounded-xl border border-rose-400/40 bg-rose-400/[0.07] p-4 text-sm text-danger\"><p class=\"flex items-center gap-2 font-semibold\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-exclamation-point lucide-alert-circle lucide-circle-alert size-4 shrink-0\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"></line><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"></line></svg> </p><p class=\"mt-1\">Please try again, or email us directly at <span class=\"font-medium\">hello@[your-domain].com</span>.</p></div>",
    "success": "<div role=\"status\" class=\"flex flex-col items-center px-4 py-16 text-center\"><span class=\"flex size-16 items-center justify-center rounded-full bg-signal/15\"><svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"lucide lucide-circle-check lucide-check-circle-2 size-8 text-signal\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16 9-5.5 5.5L8 12\"></path></svg></span><h3 class=\"mt-6 text-2xl font-semibold text-fg\">Thanks, Jordan. Your message was sent.</h3><p class=\"mt-3 max-w-md text-fg-muted\">The WebAmp team received your inquiry and will reply to <span class=\"font-medium text-fg\">jordan@example.com</span> [within 1 business day].</p></div>",
    "submitBusy": "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" class=\"size-4 animate-spin\" aria-hidden=\"true\"><path d=\"M21 12a9 9 0 1 1-6.219-8.56\"></path></svg> Sending…"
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
  /* ── Contact form ── */
  var form = $("#contact form");
  if (form) {
    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var PHONE = /^[+()\d\s.-]{7,20}$/;
    var INVALID = "border-rose-400/70", VALID = "border-line";
    var FIELDS = ["name", "business", "email", "phone", "website", "industry", "services", "message", "consent"];
    var sending = false;

    var el = function (name) { return form.elements[name]; };
    var val = function (name) { var e = el(name); return e && e.value != null ? String(e.value) : ""; };
    var normalizeWebsite = function (v) { v = v.trim(); return !v ? "" : /^https?:\/\//i.test(v) ? v : "https://" + v; };
    var optionLabel = function (select, value) {
      var o = select && Array.prototype.find.call(select.options, function (x) { return x.value === value; });
      return o ? o.textContent.trim() : value;
    };
    var serviceLabel = function (value) {
      var input = form.querySelector('input[name="services"][value="' + value + '"]');
      return input ? input.parentElement.textContent.trim() : value;
    };

    // Preselect from links such as contact?package=growth, ?service=seo or ?intent=consultation.
    try {
      var q = new URLSearchParams(window.location.search);
      var pkg = q.get("package"), svc = q.get("service"), intent = q.get("intent");
      if (pkg && el("package") && Array.prototype.some.call(el("package").options, function (o) { return o.value === pkg; })) el("package").value = pkg;
      if (svc) { var chip = form.querySelector('input[name="services"][value="' + svc + '"]'); if (chip) chip.checked = true; }
      if (intent === "consultation" && el("consultation")) el("consultation").checked = true;
    } catch (_) {}

    function collect() {
      var services = $$('input[name="services"]:checked', form).map(function (c) { return c.value; });
      return {
        name: val("name").trim(),
        business: val("business").trim(),
        email: val("email").trim(),
        phone: val("phone").trim(),
        website: normalizeWebsite(val("website")),
        industry: val("industry"),
        services: services,
        package: val("package"),
        message: val("message").trim(),
        consultation: !!(el("consultation") && el("consultation").checked),
        consent: !!(el("consent") && el("consent").checked),
        company_url: val("company_url"),
      };
    }

    function validate(d) {
      var e = {};
      if (d.name.length < 2) e.name = "Please enter your full name.";
      else if (d.name.length > 100) e.name = "That name is a little long.";
      if (!d.business) e.business = "Please enter your business name.";
      if (!d.email) e.email = "Please enter your email address.";
      else if (!EMAIL.test(d.email) || d.email.length > 200) e.email = "Please enter a valid email address, like name@business.com.";
      if (!d.phone) e.phone = "Please enter a phone number we can reach you on.";
      else if (!PHONE.test(d.phone)) e.phone = "Please enter a valid phone number.";
      if (d.website) {
        try { if (new URL(d.website).hostname.indexOf(".") < 0) throw 0; }
        catch (_) { e.website = "Please enter a valid web address, like yourbusiness.com."; }
      }
      if (!d.industry) e.industry = "Please choose your industry or business type.";
      if (!d.services.length) e.services = "Please choose at least one service (or “Not sure yet”).";
      if (d.message.length < 10) e.message = "Please tell us a little about your business and goals (at least 10 characters).";
      else if (d.message.length > 3000) e.message = "Please keep this under 3,000 characters.";
      if (!d.consent) e.consent = "Please confirm we can contact you about your inquiry.";
      return e;
    }

    function container(name) {
      if (name === "services") return form.querySelector("fieldset");
      if (name === "consent") return el("consent").closest("label").parentElement;
      return el(name) ? el(name).parentElement : null;
    }
    function control(name) {
      return name === "services" ? null : el(name);
    }
    function clearError(name) {
      var old = form.querySelector("#" + name + "-error");
      if (old) old.remove();
      var c = control(name);
      if (c && c.classList && name !== "consent") { c.classList.remove(INVALID); c.classList.add(VALID); }
      if (c) c.setAttribute("aria-invalid", "false");
      var hint = form.querySelector("#" + name + "-hint");
      if (hint) hint.hidden = false;
    }
    function showError(name, msg) {
      clearError(name);
      var box = container(name);
      if (!box) return;
      var tpl = document.createElement("div");
      tpl.innerHTML = DATA.fieldError;
      var p = tpl.firstElementChild;
      p.id = name + "-error";
      p.lastChild.textContent = " " + msg;
      box.appendChild(p);
      var c = control(name);
      if (c) {
        if (name !== "consent") { c.classList.remove(VALID); c.classList.add(INVALID); }
        c.setAttribute("aria-invalid", "true");
        c.setAttribute("aria-describedby", p.id);
      }
      var hint = form.querySelector("#" + name + "-hint");
      if (hint) hint.hidden = true;
    }
    FIELDS.forEach(function (n) {
      var handler = function () { clearError(n); };
      if (n === "services") $$('input[name="services"]', form).forEach(function (c) { c.addEventListener("change", handler); });
      else if (el(n)) el(n).addEventListener(n === "consent" || n === "industry" ? "change" : "input", handler);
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
      if (keys.length) {
        var first = keys[0] === "services" ? form.querySelector('input[name="services"]') : el(keys[0]);
        if (first) first.focus();
        return;
      }
      if (d.company_url) return; // honeypot: silently ignore bots
      var old = form.querySelector("[data-wa='server-error']");
      if (old) old.remove();

      if (!CONFIG.formEndpoint) {
        showServerError("Our contact form isn't connected yet, so your message was not sent.");
        return;
      }
      sending = true;
      submitBtn.disabled = true;
      submitBtn.innerHTML = DATA.submitBusy;
      var lead = {
        name: d.name, business: d.business, email: d.email, phone: d.phone, website: d.website, industry: d.industry,
        services: d.services.map(serviceLabel),
        package: d.package ? optionLabel(el("package"), d.package) : "",
        message: d.message, consultationRequested: d.consultation,
        submittedAt: new Date().toISOString(), source: "webamp-website",
      };
      var request = CONFIG.sendAs === "form"
        ? {
            method: "POST",
            headers: { Accept: "application/json" },
            body: new URLSearchParams(Object.keys(lead).map(function (k) {
              var v = lead[k];
              return [k, Array.isArray(v) ? v.join(", ") : String(v)];
            })),
          }
        : { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(lead) };
      fetch(CONFIG.formEndpoint, request)
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          var tpl = document.createElement("div");
          tpl.innerHTML = DATA.success;
          var ok = tpl.firstElementChild;
          ok.querySelector("h3").textContent = "Thanks, " + d.name.split(" ")[0] + ". Your message was sent.";
          var emailSpan = ok.querySelector("p span");
          if (emailSpan) emailSpan.textContent = d.email;
          form.replaceWith(ok);
        })
        .catch(function () {
          showServerError("We couldn't deliver your message just now.");
          sending = false;
          submitBtn.disabled = false;
          submitBtn.innerHTML = submitHTML;
        });
    });
  }
  } catch (err) { if (window.console) console.warn("[WebAmp] form", err); }

  /* ── Footer year ── */
  $$("footer p").forEach(function (p) {
    if (/^©\s*\d{4}/.test(p.textContent.trim())) p.textContent = p.textContent.replace(/\d{4}/, String(new Date().getFullYear()));
  });
  }
})();
