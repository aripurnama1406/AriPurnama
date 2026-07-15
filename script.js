(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Rotating role text in the hero
  --------------------------------------------------------- */
  var roles = ["Pengembangan Web", "Rekayasa Perangkat Lunak", "Administrasi & Pengadaan"];
  var roleEl = document.getElementById("roleText");

  if (roleEl) {
    if (reduceMotion) {
      roleEl.textContent = roles.join(" / ");
    } else {
      var idx = 0;
      setInterval(function () {
        idx = (idx + 1) % roles.length;
        roleEl.style.opacity = "0";
        setTimeout(function () {
          roleEl.textContent = roles[idx];
          roleEl.style.opacity = "1";
        }, 220);
      }, 2600);
      roleEl.style.transition = "opacity .2s ease";
    }
  }

  /* ---------------------------------------------------------
     2. Scroll progress bar
  --------------------------------------------------------- */
  var progressBar = document.getElementById("scrollProgress");
  function updateProgress() {
    if (!progressBar) return;
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + "%";
  }
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  /* ---------------------------------------------------------
     3. Active nav link highlighting based on scroll position
  --------------------------------------------------------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main .section"));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var nav = document.getElementById("nav");
  var navHeight = nav ? nav.offsetHeight : 68;

  function setActiveLink(id) {
    navLinks.forEach(function (link) {
      link.classList.toggle("active", link.dataset.tab === id);
    });
  }

  var sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    { rootMargin: "-" + (navHeight + 10) + "px 0px -60% 0px", threshold: 0.1 }
  );
  sections.forEach(function (sec) { sectionObserver.observe(sec); });

  /* ---------------------------------------------------------
     4. Reveal-on-scroll for sections
  --------------------------------------------------------- */
  var revealTargets = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  if (reduceMotion) {
    revealTargets.forEach(function (t) { t.classList.add("is-visible"); });
  } else {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach(function (t) { revealObserver.observe(t); });
  }

  /* ---------------------------------------------------------
     5. Copy-to-clipboard for contact details
  --------------------------------------------------------- */
  var toast = document.getElementById("toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 1800);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) { /* no-op */ }
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  document.querySelectorAll(".meta-copy").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      copyText(value).then(function () {
        showToast("Disalin: " + value);
      });
    });
  });
})();
