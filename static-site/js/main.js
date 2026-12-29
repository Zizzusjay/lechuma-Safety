/* ==========================================================================
   Lechuma Safety Consulting — static site behaviour
   No dependencies. Everything degrades gracefully if this file fails to load.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. CONFIG — edit these three values, nothing else.
     ------------------------------------------------------------------ */
  var CONFIG = {
    // Base URL of your Payhip storefront. Sign-up, dashboard and course links
    // are derived from this single value.
    payhipBaseUrl: "https://payhip.com/LechumaSafetyConsulting",

    // Direct URL for the Payhip customer account / log-in page.
    payhipLoginUrl: "https://payhip.com/LechumaSafetyConsulting/users/login",

    // Direct URL for the Payhip customer registration / sign-up page.
    payhipSignupUrl: "https://payhip.com/LechumaSafetyConsulting/users/register",

    // Direct URL for the Payhip student account dashboard.
    payhipDashboardUrl: "https://payhip.com/LechumaSafetyConsulting/b-account",

    // EmailJS configuration for direct contact form delivery.
    emailjs: {
      publicKey: "sekTusRkurEJwcUsN",
      serviceId: "service_2ahgvx4",
      templateId: "template_ds1xopf"
    },

    // Optional JSON POST endpoint fallback if EmailJS is not loaded.
    formEndpoint: "",

    // Shown to visitors if a message can't be delivered through the form.
    contactEmail: "info@lechumasafety.com"
  };

  var PAYHIP = CONFIG.payhipBaseUrl.trim().replace(/\/+$/, "");
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_PATTERN = /^[+()\-\s\d.]{7,20}$/;
  var LIMITS = { name: 120, email: 200, phone: 30, organisation: 120, title: 200, message: 4000 };

  var SUCCESS_MESSAGE =
    "Thank you — your message has reached us. We reply to every enquiry within one business day.";
  var FAILURE_MESSAGE =
    "We could not send your message just now. Please check your connection and press Send Message again.";

  function ready(fn) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn);
    } else {
      fn();
    }
  }

  /* ------------------------------------------------------------------
     2. Payhip links
     Points are rebuilt from CONFIG so there is a single place to edit.
     ------------------------------------------------------------------ */
  function applyPayhipLinks() {
    var links = document.querySelectorAll("[data-payhip]");

    for (var i = 0; i < links.length; i += 1) {
      var link = links[i];
      var kind = link.getAttribute("data-payhip");
      var slug = link.getAttribute("data-payhip-slug");
      var target;

      if ((kind === "course" || kind === "product") && slug) {
        target = PAYHIP + "/b-account/course/" + slug;
      } else if (kind === "login") {
        target = CONFIG.payhipLoginUrl;
      } else if (kind === "dashboard") {
        target = CONFIG.payhipDashboardUrl;
      } else {
        target = CONFIG.payhipSignupUrl;
      }

      link.setAttribute("href", target);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  }

  /* ------------------------------------------------------------------
     3. Header: shadow on scroll
     ------------------------------------------------------------------ */
  function initHeader() {
    var header = document.querySelector("[data-site-header]");
    if (!header) return;

    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ------------------------------------------------------------------
     4. Mobile navigation
     ------------------------------------------------------------------ */
  function initMobileNav() {
    var toggle = document.querySelector("[data-nav-toggle]");
    var panel = document.getElementById("mobile-navigation");
    if (!toggle || !panel) return;

    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      panel.hidden = !open;

      var label = toggle.querySelector("[data-nav-toggle-label]");
      if (label) label.textContent = open ? "Close menu" : "Open menu";

      var iconOpen = toggle.querySelector("[data-icon-menu]");
      var iconClose = toggle.querySelector("[data-icon-close]");
      if (iconOpen && iconClose) {
        iconOpen.hidden = open;
        iconClose.hidden = !open;
      }
    };

    setOpen(false);

    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------
     5. Reveal on scroll
     ------------------------------------------------------------------ */
  function initReveal() {
    var targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      for (var i = 0; i < targets.length; i += 1) targets[i].classList.add("is-visible");
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i += 1) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add("is-visible");
            observer.unobserve(entries[i].target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    for (var j = 0; j < targets.length; j += 1) {
      var delay = parseInt(targets[j].getAttribute("data-reveal") || "0", 10);
      if (delay > 0) targets[j].style.transitionDelay = delay + "ms";
      observer.observe(targets[j]);
    }
  }

  /* ------------------------------------------------------------------
     6. Footer year
     ------------------------------------------------------------------ */
  function initYear() {
    var nodes = document.querySelectorAll("[data-year]");
    for (var i = 0; i < nodes.length; i += 1) {
      nodes[i].textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------
     7. Service detail toggles
     ------------------------------------------------------------------ */
  function initServiceDetails() {
    var details = document.querySelectorAll(".service-card__details");

    for (var i = 0; i < details.length; i += 1) {
      var item = details[i];
      var content = item.querySelector(".service-card__details-content");
      if (!content) continue;
      if (content.querySelector(".service-card__collapse")) continue;

      var toggle = document.createElement("button");
      toggle.type = "button";
      toggle.className = "service-card__collapse";
      toggle.textContent = "Show less";
      toggle.setAttribute("aria-label", "Show less");
      toggle.addEventListener("click", function (event) {
        var parent = event.currentTarget.closest(".service-card__details");
        if (parent) parent.removeAttribute("open");
      });

      content.appendChild(toggle);
    }
  }

  /* ------------------------------------------------------------------
     8. Contact form
     Validation mirrors the original server action exactly, so the same
     inputs are rejected with the same wording.
     ------------------------------------------------------------------ */
  function readField(form, key, max) {
    var field = form.elements[key];
    if (!field) return "";
    return String(field.value || "")
      .trim()
      .replace(/\s+/g, " ")
      .slice(0, max);
  }

  function validate(form) {
    var values = {
      name: readField(form, "name", LIMITS.name),
      email: readField(form, "email", LIMITS.email),
      phone: readField(form, "phone", LIMITS.phone),
      organisation: readField(form, "organisation", LIMITS.organisation),
      title: readField(form, "title", LIMITS.title),
      message: readField(form, "message", LIMITS.message),
      honeypot: readField(form, "company", LIMITS.organisation)
    };

    var errors = {};
    if (values.name.length < 2) errors.name = "Please enter your full name.";
    if (!EMAIL_PATTERN.test(values.email)) errors.email = "Enter a valid email address.";
    if (values.phone && !PHONE_PATTERN.test(values.phone)) {
      errors.phone = "Enter a valid phone number or leave it blank.";
    }
    if (values.title.length < 2) errors.title = "Please enter a subject.";
    if (values.message.length < 10) {
      errors.message = "Tell us a little more — at least 10 characters.";
    }

    return { values: values, errors: errors };
  }

  function showErrors(form, errors) {
    var fields = ["name", "email", "phone", "title", "message"];

    for (var i = 0; i < fields.length; i += 1) {
      var key = fields[i];
      var control = form.elements[key];
      var box = form.querySelector('[data-error-for="' + key + '"]');
      var message = errors[key] || "";

      if (control) {
        if (message) {
          control.setAttribute("aria-invalid", "true");
          control.setAttribute("aria-describedby", key + "-error");
        } else {
          control.removeAttribute("aria-invalid");
          control.removeAttribute("aria-describedby");
        }
      }

      if (box) box.textContent = message;
    }
  }

  function setStatus(form, kind, message) {
    var box = form.querySelector("[data-form-status]");
    if (!box) return;
    box.className = "form__status" + (kind ? " form__status--" + kind : "");
    box.textContent = message || "";
  }

  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) return;

    var button = form.querySelector('[type="submit"]');
    var buttonLabel = button ? button.querySelector("[data-submit-label]") : null;
    var hasEmailJs =
      typeof window.emailjs !== "undefined" &&
      CONFIG.emailjs &&
      CONFIG.emailjs.publicKey &&
      CONFIG.emailjs.serviceId &&
      CONFIG.emailjs.templateId;

    if (hasEmailJs) {
      window.emailjs.init({
        publicKey: CONFIG.emailjs.publicKey
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var result = validate(form);

      // Honeypot: hidden from humans, so a filled value means a bot.
      // Report success so the sender does not learn to adapt.
      if (result.values.honeypot) {
        showErrors(form, {});
        setStatus(form, "success", SUCCESS_MESSAGE);
        form.reset();
        return;
      }

      var errorKeys = Object.keys(result.errors);
      if (errorKeys.length) {
        showErrors(form, result.errors);
        setStatus(form, "error", "Please check the highlighted fields and try again.");
        var first = form.elements[errorKeys[0]];
        if (first && first.focus) first.focus();
        return;
      }

      showErrors(form, {});

      var timeField = form.elements["time"];
      if (timeField) {
        timeField.value = new Date().toLocaleString();
      }

      var resetButton = function () {
        if (button) button.disabled = false;
        if (buttonLabel) buttonLabel.textContent = "Send Message";
      };

      if (hasEmailJs) {
        if (button) button.disabled = true;
        if (buttonLabel) buttonLabel.textContent = "Sending…";
        setStatus(form, "", "");

        var sendOnce = function () {
          return window.emailjs.sendForm(
            CONFIG.emailjs.serviceId,
            CONFIG.emailjs.templateId,
            form
          );
        };

        sendOnce()
          .catch(function (error) {
            var status = error && typeof error.status === "number" ? error.status : 0;
            // Retry once for network hiccups (0) or rate limiting (429).
            if (status === 0 || status === 429) {
              return new Promise(function (resolve) {
                setTimeout(resolve, 1200);
              }).then(sendOnce);
            }
            throw error;
          })
          .then(function () {
            setStatus(form, "success", SUCCESS_MESSAGE);
            form.reset();
          })
          .catch(function (error) {
            console.error("EmailJS Error:", error);
            setStatus(form, "error", FAILURE_MESSAGE);
          })
          .then(resetButton, resetButton);
        return;
      }

      var payload = {
        name: result.values.name,
        email: result.values.email,
        phone: result.values.phone || "—",
        organisation: result.values.organisation || "—",
        title: result.values.title,
        message: result.values.message,
        time: timeField ? timeField.value : new Date().toLocaleString(),
        submittedAt: new Date().toISOString()
      };

      if (!CONFIG.formEndpoint) {
        setStatus(form, "error", FAILURE_MESSAGE);
        return;
      }

      if (button) button.disabled = true;
      if (buttonLabel) buttonLabel.textContent = "Sending…";
      setStatus(form, "", "");

      fetch(CONFIG.formEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (response) {
          if (!response.ok) throw new Error("Request failed: " + response.status);
          return response.json().catch(function () {
            return {};
          });
        })
        .then(function (data) {
          if (data && (data.success === false || data.success === "false")) {
            throw new Error(data.message || "Form submission failed");
          }
          setStatus(form, "success", SUCCESS_MESSAGE);
          form.reset();
        })
        .catch(function () {
          setStatus(form, "error", FAILURE_MESSAGE);
        })
        .then(resetButton, resetButton);
    });
  }

  /* ------------------------------------------------------------------
     9. Boot
     ------------------------------------------------------------------ */
  ready(function () {
    applyPayhipLinks();
    initHeader();
    initMobileNav();
    initReveal();
    initYear();
    initServiceDetails();
    initContactForm();
  });
})();