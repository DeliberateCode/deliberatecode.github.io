(function () {
  // Mobile navigation. The links are plain HTML; this only toggles them.
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest(".site-header")) setOpen(false);
    });
    // Close when keyboard focus moves on into the page.
    nav.addEventListener("focusout", function (event) {
      if (event.relatedTarget && !event.relatedTarget.closest(".site-header")) setOpen(false);
    });
  }

  // Harness filter on the homepage.
  var matrix = document.getElementById("harness-matrix");
  var tabs = document.querySelectorAll("[data-harness-filter]");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var target = tab.getAttribute("data-harness-filter");
      tabs.forEach(function (t) {
        t.setAttribute("aria-pressed", String(t === tab));
      });
      matrix.classList.toggle("is-single", target !== "all");
      matrix.querySelectorAll("[data-harness]").forEach(function (panel) {
        panel.hidden = target !== "all" && panel.getAttribute("data-harness") !== target;
      });
    });
  });

  // Copy buttons. data-copy names the element whose text is copied, so the
  // clipboard always matches the command on the page.
  function fallbackCopy(text) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    var copied = document.execCommand("copy");
    document.body.removeChild(textarea);
    return copied ? Promise.resolve() : Promise.reject(new Error("Copy unavailable"));
  }

  var buttons = document.querySelectorAll("[data-copy]");
  if (!buttons.length) return;

  var status = document.createElement("div");
  status.className = "vh";
  status.setAttribute("role", "status");
  document.body.appendChild(status);

  buttons.forEach(function (btn) {
    var label = btn.querySelector("span");
    var timer;

    function show(text, copied) {
      window.clearTimeout(timer);
      label.textContent = text;
      status.textContent = text;
      btn.classList.toggle("is-copied", copied);
      timer = window.setTimeout(function () {
        label.textContent = "Copy";
        status.textContent = "";
        btn.classList.remove("is-copied");
      }, 2000);
    }

    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-copy"));
      if (!target) return;
      var text = target.textContent.trim();
      var done =
        navigator.clipboard && window.isSecureContext
          ? navigator.clipboard.writeText(text)
          : fallbackCopy(text);
      done.then(
        function () { show("Copied", true); },
        function () { show("Select manually", false); }
      );
    });
  });
})();
