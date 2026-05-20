/* ============================================================================
   BUCKENHAM 4X4 — SHARED SITE SCRIPT
   Mobile nav, scroll-reveal, footer year, simple lightbox.
   ========================================================================== */
(function () {
  "use strict";

  /* ----- Mobile nav toggle ----- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ----- Footer year ----- */
  var yr = document.getElementById("year");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ----- Scroll reveal ----- */
  var reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ----- Lightbox (gallery pages) ----- */
  var lbItems = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (lbItems.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.innerHTML =
      '<span class="lightbox-close" aria-label="Close">&times;</span>' +
      '<span class="lightbox-nav prev" aria-label="Previous">&#8249;</span>' +
      '<img alt="">' +
      '<span class="lightbox-nav next" aria-label="Next">&#8250;</span>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var idx = 0;

    function show(i) {
      idx = (i + lbItems.length) % lbItems.length;
      var src = lbItems[idx].getAttribute("data-lightbox");
      lbImg.src = src;
      lbImg.alt = lbItems[idx].getAttribute("data-caption") || "Buckenham 4x4 build";
    }
    function open(i) { show(i); lb.classList.add("open"); }
    function close() { lb.classList.remove("open"); }

    lbItems.forEach(function (el, i) {
      el.style.cursor = "zoom-in";
      el.addEventListener("click", function () { open(i); });
    });
    lb.querySelector(".lightbox-close").addEventListener("click", close);
    lb.querySelector(".prev").addEventListener("click", function (e) { e.stopPropagation(); show(idx - 1); });
    lb.querySelector(".next").addEventListener("click", function (e) { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
  }

  /* ----- Contact form (front-end only demo) ----- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      var data = new FormData(form);
      var msg =
        "Hi Buckenham 4x4, I'd like to enquire.%0A%0A" +
        "Name: " + encodeURIComponent(data.get("name") || "") + "%0A" +
        "Phone: " + encodeURIComponent(data.get("phone") || "") + "%0A" +
        "Email: " + encodeURIComponent(data.get("email") || "") + "%0A" +
        "Message: " + encodeURIComponent(data.get("message") || "");
      window.open("https://wa.me/27828643653?text=" + msg, "_blank");
      if (status) {
        status.textContent = "Opening WhatsApp to send your enquiry…";
        status.style.color = "var(--good)";
      }
      form.reset();
    });
  }
})();
