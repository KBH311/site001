(function () {
  "use strict";

  /* Mobile navigation ------------------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      }
    });
  }

  /* Reading progress ------------------------------------------------------- */
  var bar = document.getElementById("reading-progress-bar");
  if (bar) {
    var update = function () {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
      bar.style.width = pct + "%";
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }

  /* Article archive: search filter ----------------------------------------- */
  var grid = document.getElementById("article-grid");
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll("[data-article-card]"));
    var groups = Array.prototype.slice.call(grid.querySelectorAll("[data-archive-group]"));
    var input = document.getElementById("article-search");
    var count = document.getElementById("result-count");
    var empty = document.getElementById("empty-state");
    var resets = Array.prototype.slice.call(document.querySelectorAll("[data-reset-search]"));

    var apply = function () {
      var q = input ? input.value.trim().toLowerCase() : "";
      var shown = 0;
      cards.forEach(function (card) {
        var text = (card.getAttribute("data-search") || "") + " " + card.textContent.toLowerCase();
        var visible = !q || text.indexOf(q) !== -1;
        card.hidden = !visible;
        if (visible) shown += 1;
      });
      groups.forEach(function (group) {
        var any = Array.prototype.some.call(group.querySelectorAll("[data-article-card]"), function (card) {
          return !card.hidden;
        });
        group.hidden = !any;
      });
      if (count) {
        count.textContent = q ? "Showing " + shown + " of " + cards.length + " articles" : "Showing all " + cards.length + " articles";
      }
      if (empty) empty.hidden = shown !== 0;
      grid.hidden = shown === 0;
    };

    if (input) {
      var params = new URLSearchParams(window.location.search);
      if (params.get("q")) input.value = params.get("q");
      input.addEventListener("input", apply);
    }
    resets.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (input) input.value = "";
        apply();
        if (input) input.focus();
      });
    });
    apply();
  }
})();
