(function () {
  "use strict";

  function startVextGlobe() {
    var host = document.getElementById("vextLivingGlobe");
    if (!host || host.dataset.globeReady === "true") return;

    host.dataset.globeReady = "true";
    host.innerHTML =
      '<div class="vext-blue-orb" aria-hidden="true">' +
        '<span class="vext-orb-meridian vext-orb-meridian-a"></span>' +
        '<span class="vext-orb-meridian vext-orb-meridian-b"></span>' +
        '<span class="vext-orb-meridian vext-orb-meridian-c"></span>' +
        '<span class="vext-orb-latitude"></span>' +
      '</div>';
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startVextGlobe, { once: true });
  } else {
    startVextGlobe();
  }
})();
