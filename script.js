(function initPro9() {
  const badge = document.getElementById("pv4t");
  const btn = document.getElementById("pv5h");
  if (!badge || !btn) return;
  const check = badge.querySelector(".pv4u");
  const blurWrap = document.getElementById("pv3p");
  let blurTimer = null;
  function crossBlur() {
    if (!blurWrap) return;
    window.clearTimeout(blurTimer);
    blurWrap.classList.add("is-crossing");
    blurTimer = window.setTimeout(function () {
      blurWrap.classList.remove("is-crossing");
    }, readNum("--pv45", 350) * 0.45);
  }
  function readNum(name, fallback) {
    const value = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
    return Number.isFinite(value) ? value : fallback;
  }
  const len = Math.ceil(check.getTotalLength());
  badge.style.setProperty("--pv3q", String(len));
  let revertTimer = null;
  function reset() {
    crossBlur();
    badge.setAttribute("data-state", "spinning");
  }
  btn.addEventListener("click", function () {
    window.clearTimeout(revertTimer);
    if (badge.getAttribute("data-state") === "done") {
      badge.setAttribute("data-state", "spinning");
      badge.offsetWidth;
    }
    badge.setAttribute("data-state", "done");
    crossBlur();
    revertTimer = window.setTimeout(reset, readNum("--pv5c", 2000));
  });
})();
