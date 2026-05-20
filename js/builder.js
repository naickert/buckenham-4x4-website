/* ============================================================================
   BUCKENHAM 4X4 — "BUILD YOUR 79" CONFIGURATOR
   Vanilla JS, no framework. Reads from window.BUILDER_MODULES,
   window.BUILDER_BASELINE and window.BUILDER_BRAND (data/builder.js).
   ============================================================================ */

(function () {
  "use strict";

  /* --------------------------------------------------------------------------
     0. GUARD — ensure data is available
     -------------------------------------------------------------------------- */
  if (!window.BUILDER_MODULES || !window.BUILDER_BASELINE || !window.BUILDER_BRAND) {
    console.error("Builder: data model not loaded. Check data/builder.js.");
    return;
  }

  var MODULES  = window.BUILDER_MODULES;
  var BASELINE = window.BUILDER_BASELINE;
  var BRAND    = window.BUILDER_BRAND;

  /* --------------------------------------------------------------------------
     1. SVG ICON MAP  (24×24 stroke, fill:none)
     Keys match the "icon" property on each module in the data model.
     -------------------------------------------------------------------------- */
  var ICONS = {
    truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="9" width="14" height="10" rx="1.5"/><path d="M15 13h5l3 3v3h-8V9"/><circle cx="5.5" cy="19.5" r="1.5"/><circle cx="18.5" cy="19.5" r="1.5"/></svg>',

    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L3 6.5v5C3 16.5 7 21 12 22c5-1 9-5.5 9-10.5v-5L12 2z"/><polyline points="9,12 11,14 15,10"/></svg>',

    spring: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="2" x2="12" y2="5"/><path d="M8 5 C8 7 16 7 16 9 S8 11 8 13 S16 13 16 15 S8 17 8 19"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',

    wheel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="9"/><line x1="12" y1="15" x2="12" y2="22"/><line x1="2" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="22" y2="12"/></svg>',

    bar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="10" rx="2"/><path d="M6 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v2"/><line x1="12" y1="11" x2="12" y2="13"/><line x1="8" y1="11" x2="8" y2="13"/><line x1="16" y1="11" x2="16" y2="13"/></svg>',

    rack: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="6" width="20" height="5" rx="1"/><line x1="6" y1="11" x2="6" y2="17"/><line x1="18" y1="11" x2="18" y2="17"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',

    tray: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 8h20v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8z"/><line x1="2" y1="8" x2="22" y2="8"/><line x1="8" y1="8" x2="8" y2="4"/><line x1="16" y1="8" x2="16" y2="4"/></svg>',

    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',

    seat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.57a1 1 0 0 0 .99.84H7v4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4h4.15a1 1 0 0 0 .99-.84l.58-3.57a2 2 0 0 0-1.34-2.23z"/><line x1="9" y1="18" x2="9" y2="22"/><line x1="15" y1="18" x2="15" y2="22"/></svg>',

    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>'
  };

  /* Check-mark SVG used inside .check circles on selected options */
  var CHECK_SVG = '<svg viewBox="0 0 13 13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2,6.5 5.5,10 11,3"/></svg>';

  /* --------------------------------------------------------------------------
     2. STATE  — tracks selected option IDs per module
     -------------------------------------------------------------------------- */
  /* state[moduleId] = Set of selected option IDs */
  var state = {};

  MODULES.forEach(function (mod) {
    state[mod.id] = new Set();
    mod.options.forEach(function (opt) {
      if (opt.default) state[mod.id].add(opt.id);
    });
  });

  /* --------------------------------------------------------------------------
     3. UTILITIES
     -------------------------------------------------------------------------- */

  /**
   * Format a Rand amount: "R1 750 000"
   * Uses non-breaking thin space (U+202F) as thousands separator for style.
   */
  function formatRand(n) {
    // Use normal space for broad compatibility
    return "R" + Math.round(n).toLocaleString("en-ZA").replace(/,/g, " ");
  }

  /**
   * Format a price range. If priceMin===priceMax, one figure only.
   * priceMin===0 && priceMax===0 → "Included" (handled by caller via .free class)
   */
  function formatRange(min, max) {
    if (min === 0 && max === 0) return "Included";
    if (min === max) return formatRand(min);
    return formatRand(min) + " – " + formatRand(max);
  }

  /** Return the build name from the input, or fallback. */
  function getBuildName() {
    var input = document.getElementById("build-name");
    return (input && input.value.trim()) ? input.value.trim() : "Your Custom 79";
  }

  /** Get icon SVG string by key; returns a fallback dot if not found. */
  function getIcon(key) {
    return ICONS[key] || ICONS["plus"];
  }

  /* --------------------------------------------------------------------------
     4. COMPUTE TOTALS
     -------------------------------------------------------------------------- */
  function computeTotals() {
    var low  = BASELINE.priceMin;
    var high = BASELINE.priceMax;
    MODULES.forEach(function (mod) {
      mod.options.forEach(function (opt) {
        if (state[mod.id].has(opt.id)) {
          low  += opt.priceMin;
          high += opt.priceMax;
        }
      });
    });
    return { low: low, high: high };
  }

  function formatTotal(totals) {
    if (totals.low === totals.high) return formatRand(totals.low);
    return formatRand(totals.low) + " – " + formatRand(totals.high);
  }

  /* --------------------------------------------------------------------------
     5. RENDER SPEC SHEET  (right panel + modal clone)
     -------------------------------------------------------------------------- */
  function buildSpecHTML(buildName) {
    var totals = computeTotals();
    var lines  = "";

    /* Baseline line — always first */
    lines += '<div class="spec-line">' +
      '<div class="sl-name"><small>Fitment</small><b>' + BASELINE.name + '</b></div>' +
      '<div class="sl-price">' + formatRange(BASELINE.priceMin, BASELINE.priceMax) + '</div>' +
    '</div>';

    /* One line per selected option */
    MODULES.forEach(function (mod) {
      mod.options.forEach(function (opt) {
        if (!state[mod.id].has(opt.id)) return;
        var priceStr = formatRange(opt.priceMin, opt.priceMax);
        lines += '<div class="spec-line">' +
          '<div class="sl-name"><small>' + escHtml(mod.name) + '</small><b>' + escHtml(opt.name) + '</b></div>' +
          '<div class="sl-price">' + escHtml(priceStr) + '</div>' +
        '</div>';
      });
    });

    var html =
      '<div class="spec-brand">BUCKENHAM 4X4 — CUSTOM 79 BUILD</div>' +
      '<h3>' + escHtml(buildName) + '</h3>' +
      '<div class="spec-sub">Base: ' + escHtml(BRAND.vehicle) + '</div>' +
      '<div class="spec-lines">' + lines + '</div>' +
      '<div class="spec-total">' +
        '<div class="st-label">Estimated Build Total</div>' +
        '<div class="st-value">' + formatTotal(totals) + '</div>' +
        '<div class="st-note">Indicative estimate — final quote on consultation.</div>' +
      '</div>';

    return html;
  }

  /** Minimal HTML escape for user-supplied or data strings */
  function escHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderSpecSheet() {
    var sheet = document.getElementById("spec-sheet");
    if (!sheet) return;
    sheet.innerHTML = buildSpecHTML(getBuildName());
  }

  /* --------------------------------------------------------------------------
     6. RENDER SPEC ACTIONS
     -------------------------------------------------------------------------- */
  function renderSpecActions() {
    var actions = document.getElementById("spec-actions");
    if (!actions) return;

    actions.innerHTML =
      '<button class="btn btn-ghost btn-block" id="btn-download">Download Spec Sheet</button>' +
      '<a class="btn btn-whatsapp btn-block" id="btn-whatsapp" href="#" target="_blank" rel="noopener">Send to Buckenham (WhatsApp)</a>' +
      '<a class="btn btn-dark btn-block" id="btn-email" href="#">Email Enquiry</a>' +
      '<a class="spec-print-link" href="#" id="btn-print">Print / Save as PDF</a>';

    wireActionButtons(actions);
  }

  /* --------------------------------------------------------------------------
     7. WIRE ACTION BUTTONS (download, whatsapp, email, print)
     -------------------------------------------------------------------------- */
  function wireActionButtons(container) {
    if (!container) return;

    /* Download spec sheet as PNG */
    var dlBtn = container.querySelector("#btn-download");
    if (dlBtn) {
      dlBtn.addEventListener("click", function () {
        var sheet = document.getElementById("spec-sheet");
        if (!sheet || typeof html2canvas === "undefined") {
          alert("Image export unavailable. Try Print / PDF instead.");
          return;
        }
        dlBtn.textContent = "Generating…";
        dlBtn.disabled = true;

        /* Give the capture element a solid background */
        var orig = sheet.style.background;
        sheet.style.background = "#1f1f1f";

        html2canvas(sheet, {
          backgroundColor: "#1f1f1f",
          scale: 2,
          useCORS: true,
          logging: false
        }).then(function (canvas) {
          sheet.style.background = orig;
          dlBtn.textContent = "Download Spec Sheet";
          dlBtn.disabled = false;

          /* Build filename from build name */
          var name = getBuildName().replace(/[^a-z0-9]+/gi, "-").toLowerCase();
          var filename = "buckenham-79-" + (name || "build") + ".png";

          var link = document.createElement("a");
          link.download = filename;
          link.href = canvas.toDataURL("image/png");
          link.click();
        }).catch(function (err) {
          console.error("html2canvas error:", err);
          sheet.style.background = orig;
          dlBtn.textContent = "Download Spec Sheet";
          dlBtn.disabled = false;
          alert("Export failed. Try Print / PDF instead.");
        });
      });
    }

    /* WhatsApp — update href dynamically */
    var waBtn = container.querySelector("#btn-whatsapp");
    if (waBtn) {
      waBtn.addEventListener("click", function () {
        waBtn.href = buildWhatsAppURL();
      });
    }

    /* Email — update href dynamically */
    var emailBtn = container.querySelector("#btn-email");
    if (emailBtn) {
      emailBtn.addEventListener("click", function () {
        emailBtn.href = buildEmailURL();
      });
    }

    /* Print */
    var printBtn = container.querySelector("#btn-print");
    if (printBtn) {
      printBtn.addEventListener("click", function (e) {
        e.preventDefault();
        window.print();
      });
    }
  }

  /* --------------------------------------------------------------------------
     8. BUILD WHATSAPP / EMAIL URLS
     -------------------------------------------------------------------------- */
  function buildSummaryText() {
    var name   = getBuildName();
    var totals = computeTotals();
    var lines  = [];

    lines.push("*BUCKENHAM 4X4 — CUSTOM 79 BUILD*");
    lines.push("Build: " + name);
    lines.push("Base Vehicle: " + BRAND.vehicle);
    lines.push("");
    lines.push("*SPEC SUMMARY*");
    lines.push(BASELINE.name + " — " + formatRange(BASELINE.priceMin, BASELINE.priceMax));

    MODULES.forEach(function (mod) {
      mod.options.forEach(function (opt) {
        if (state[mod.id].has(opt.id)) {
          lines.push(mod.name + ": " + opt.name + " — " + formatRange(opt.priceMin, opt.priceMax));
        }
      });
    });

    lines.push("");
    lines.push("*ESTIMATED TOTAL: " + formatTotal(totals) + "*");
    lines.push("(Indicative — final quote on consultation)");
    return lines.join("\n");
  }

  function buildWhatsAppURL() {
    var text = buildSummaryText();
    return "https://wa.me/" + BRAND.whatsapp + "?text=" + encodeURIComponent(text);
  }

  function buildEmailURL() {
    var name    = getBuildName();
    var subject = "Custom 79 Build Enquiry – " + name;
    var body    = buildSummaryText();
    return "mailto:" + BRAND.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  /* --------------------------------------------------------------------------
     9. MOBILE BAR — update running total label
     -------------------------------------------------------------------------- */
  function updateMobileBar() {
    var el = document.getElementById("bar-total");
    if (!el) return;
    var totals = computeTotals();
    el.textContent = formatTotal(totals);
  }

  /* --------------------------------------------------------------------------
     10. RENDER OPTION CARDS
     -------------------------------------------------------------------------- */
  function renderOptionCard(opt, modId, modType) {
    var isSelected = state[modId].has(opt.id);
    var isFree     = (opt.priceMin === 0 && opt.priceMax === 0);
    var priceStr   = isFree ? "Included" : formatRange(opt.priceMin, opt.priceMax);
    var priceClass = isFree ? "opt-price free" : "opt-price";

    /* Tags row */
    var tagsHtml = "";
    if (opt.tags && opt.tags.length) {
      tagsHtml = '<div class="opt-tags">' +
        opt.tags.map(function (t) {
          return '<span class="opt-tag">' + escHtml(t) + '</span>';
        }).join("") +
      '</div>';
    }

    var card = document.createElement("button");
    card.type = "button";
    card.className = "option" + (isSelected ? " selected" : "");
    card.setAttribute("data-opt-id", opt.id);
    card.setAttribute("data-mod-id", modId);
    card.setAttribute("role", modType === "single" ? "radio" : "checkbox");
    card.setAttribute("aria-checked", isSelected ? "true" : "false");
    card.innerHTML =
      '<div class="check">' + CHECK_SVG + '</div>' +
      '<div class="opt-name">' + escHtml(opt.name) + '</div>' +
      '<div class="opt-blurb">' + escHtml(opt.blurb) + '</div>' +
      tagsHtml +
      '<div class="opt-foot">' +
        '<span class="' + priceClass + '">' + escHtml(priceStr) + '</span>' +
      '</div>';

    card.addEventListener("click", function () {
      handleOptionClick(modId, opt.id, modType);
    });

    return card;
  }

  /* --------------------------------------------------------------------------
     11. HANDLE OPTION SELECTION
     -------------------------------------------------------------------------- */
  function handleOptionClick(modId, optId, type) {
    if (type === "single") {
      /* Deselect all, then select clicked */
      state[modId].clear();
      state[modId].add(optId);
    } else {
      /* Multi: toggle */
      if (state[modId].has(optId)) {
        state[modId].delete(optId);
      } else {
        state[modId].add(optId);
      }
    }

    /* Update all cards in this module */
    var mod = MODULES.find(function (m) { return m.id === modId; });
    if (!mod) return;

    var grid = document.querySelector('[data-module-id="' + modId + '"] .option-grid');
    if (!grid) return;

    var cards = grid.querySelectorAll(".option");
    cards.forEach(function (card) {
      var oid = card.getAttribute("data-opt-id");
      var sel = state[modId].has(oid);
      card.classList.toggle("selected", sel);
      card.setAttribute("aria-checked", sel ? "true" : "false");
    });

    /* Rebuild live outputs */
    renderSpecSheet();
    renderSpecActions();
    updateMobileBar();
    updateModalIfOpen();
  }

  /* --------------------------------------------------------------------------
     12. RENDER ALL MODULES
     -------------------------------------------------------------------------- */
  function renderModules() {
    var container = document.getElementById("builder-modules");
    if (!container) return;
    container.innerHTML = "";

    MODULES.forEach(function (mod) {
      var block = document.createElement("div");
      block.className = "module";
      block.id = "module-" + mod.id;
      block.setAttribute("data-module-id", mod.id);

      /* Module head */
      var typeLabel = mod.type === "single" ? "Choose one" : "Choose any";
      var head = document.createElement("div");
      head.className = "module-head";
      head.innerHTML =
        '<div class="ico">' + getIcon(mod.icon) + '</div>' +
        '<h3>' + escHtml(mod.name) + '</h3>' +
        '<span class="tag">' + typeLabel + '</span>';
      block.appendChild(head);

      /* Optional blurb */
      if (mod.blurb) {
        var blurb = document.createElement("p");
        blurb.className = "module-blurb";
        blurb.textContent = mod.blurb;
        block.appendChild(blurb);
      }

      /* Option grid */
      var grid = document.createElement("div");
      grid.className = "option-grid";
      if (mod.type === "single") {
        grid.setAttribute("role", "radiogroup");
        grid.setAttribute("aria-label", mod.name);
      }

      mod.options.forEach(function (opt) {
        grid.appendChild(renderOptionCard(opt, mod.id, mod.type));
      });

      block.appendChild(grid);
      container.appendChild(block);
    });
  }

  /* --------------------------------------------------------------------------
     13. RENDER BUILDER STEPS (pill nav)
     -------------------------------------------------------------------------- */
  function renderSteps() {
    var container = document.getElementById("builder-steps");
    if (!container) return;
    container.innerHTML = "";

    MODULES.forEach(function (mod) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = mod.name;
      btn.setAttribute("data-step-id", mod.id);
      btn.addEventListener("click", function () {
        var target = document.getElementById("module-" + mod.id);
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      container.appendChild(btn);
    });

    /* Highlight current module using IntersectionObserver */
    if ("IntersectionObserver" in window) {
      var moduleEls = document.querySelectorAll(".module[id^='module-']");
      var visibleSet = new Set();

      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          var mid = entry.target.getAttribute("data-module-id");
          if (entry.isIntersecting) {
            visibleSet.add(mid);
          } else {
            visibleSet.delete(mid);
          }
        });
        /* Determine which step buttons to mark done / current */
        var ids = MODULES.map(function (m) { return m.id; });
        /* The "current" is the first visible module in DOM order */
        var currentId = null;
        for (var i = 0; i < ids.length; i++) {
          if (visibleSet.has(ids[i])) { currentId = ids[i]; break; }
        }
        var passedCurrent = false;
        container.querySelectorAll("button[data-step-id]").forEach(function (btn) {
          var sid = btn.getAttribute("data-step-id");
          btn.classList.remove("current", "done");
          if (sid === currentId) {
            btn.classList.add("current");
            passedCurrent = true;
          } else if (!passedCurrent) {
            btn.classList.add("done");
          }
        });
      }, { rootMargin: "-30% 0px -60% 0px", threshold: 0 });

      moduleEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* --------------------------------------------------------------------------
     14. MODAL — review build
     -------------------------------------------------------------------------- */
  function buildModalContent() {
    var modal = document.getElementById("review-modal");
    if (!modal) return;

    var inner   = document.getElementById("modal-spec-inner");
    var actions = document.getElementById("modal-actions");

    if (inner)   inner.innerHTML   = buildSpecHTML(getBuildName());
    if (actions) {
      actions.innerHTML =
        '<button class="btn btn-ghost btn-block" id="modal-btn-download">Download Spec Sheet</button>' +
        '<a class="btn btn-whatsapp btn-block" id="modal-btn-whatsapp" href="#" target="_blank" rel="noopener">Send to Buckenham (WhatsApp)</a>' +
        '<a class="btn btn-dark btn-block" id="modal-btn-email" href="#">Email Enquiry</a>' +
        '<a class="spec-print-link" href="#" id="modal-btn-print">Print / Save as PDF</a>';

      /* Download from modal — capture the main spec sheet */
      var dlBtn = actions.querySelector("#modal-btn-download");
      if (dlBtn) {
        dlBtn.addEventListener("click", function () {
          var sheet = document.getElementById("spec-sheet");
          if (!sheet || typeof html2canvas === "undefined") {
            alert("Image export unavailable. Try Print / PDF instead.");
            return;
          }
          dlBtn.textContent = "Generating…";
          dlBtn.disabled = true;
          var orig = sheet.style.background;
          sheet.style.background = "#1f1f1f";
          html2canvas(sheet, { backgroundColor: "#1f1f1f", scale: 2, useCORS: true, logging: false })
            .then(function (canvas) {
              sheet.style.background = orig;
              dlBtn.textContent = "Download Spec Sheet";
              dlBtn.disabled = false;
              var name = getBuildName().replace(/[^a-z0-9]+/gi, "-").toLowerCase();
              var link = document.createElement("a");
              link.download = "buckenham-79-" + (name || "build") + ".png";
              link.href = canvas.toDataURL("image/png");
              link.click();
            })
            .catch(function () {
              sheet.style.background = orig;
              dlBtn.textContent = "Download Spec Sheet";
              dlBtn.disabled = false;
            });
        });
      }

      var waBtn = actions.querySelector("#modal-btn-whatsapp");
      if (waBtn) waBtn.addEventListener("click", function () { waBtn.href = buildWhatsAppURL(); });

      var emailBtn = actions.querySelector("#modal-btn-email");
      if (emailBtn) emailBtn.addEventListener("click", function () { emailBtn.href = buildEmailURL(); });

      var printBtn = actions.querySelector("#modal-btn-print");
      if (printBtn) printBtn.addEventListener("click", function (e) { e.preventDefault(); window.print(); });
    }
  }

  function openModal() {
    buildModalContent();
    var modal = document.getElementById("review-modal");
    if (modal) modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    var modal = document.getElementById("review-modal");
    if (modal) modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  /** Refresh modal spec if it is currently open */
  function updateModalIfOpen() {
    var modal = document.getElementById("review-modal");
    if (modal && modal.classList.contains("open")) {
      var inner = document.getElementById("modal-spec-inner");
      if (inner) inner.innerHTML = buildSpecHTML(getBuildName());
    }
  }

  /* --------------------------------------------------------------------------
     15. INIT
     -------------------------------------------------------------------------- */
  function init() {
    renderModules();
    renderSteps();
    renderSpecSheet();
    renderSpecActions();
    updateMobileBar();

    /* Build name input — live update spec + bar */
    var nameInput = document.getElementById("build-name");
    if (nameInput) {
      nameInput.addEventListener("input", function () {
        renderSpecSheet();
        renderSpecActions();
        updateModalIfOpen();
      });
    }

    /* Mobile bar review button */
    var reviewBtn = document.getElementById("bar-review-btn");
    if (reviewBtn) reviewBtn.addEventListener("click", openModal);

    /* Modal close button */
    var closeBtn = document.getElementById("modal-close-btn");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    /* Close modal on backdrop click */
    var modal = document.getElementById("review-modal");
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    /* Close modal on Escape */
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
    });
  }

  /* Run on DOM ready */
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
