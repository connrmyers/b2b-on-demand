(function () {
  var ON_DEMAND_PATH = "/on-demand-test";
  var path = window.location.pathname.replace(/\/$/, "");
  if (path !== ON_DEMAND_PATH) return;

  // Hide B2C header/nav
  var els = document.querySelectorAll(
    "#nav-wrap-p, header, .header, .site-header, .navPages-container"
  );
  for (var i = 0; i < els.length; i++) {
    els[i].style.setProperty("display", "none", "important");
  }

  // Inject B2B nav
  var nav = document.createElement("div");
  nav.style.cssText =
    "position:sticky;top:0;z-index:999999;background:#fff;border-bottom:1px solid rgba(0,0,0,.08);";

  nav.innerHTML =
    '<div style="max-width:1200px;margin:0 auto;padding:14px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;">' +
      '<strong>On-Demand</strong>' +
      '<div style="display:flex;gap:14px;flex-wrap:wrap;">' +
        '<a href="#how">How it works</a>' +
        '<a href="#pricing">Pricing</a>' +
        '<a href="#contact">Contact</a>' +
      '</div>' +
      '<a href="/" style="text-decoration:none;border:1px solid #111;padding:8px 12px;border-radius:999px;">Back to Shop</a>' +
    '</div>';

  document.body.insertBefore(nav, document.body.firstChild);
})();
