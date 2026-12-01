(function () {
  "use strict";

  function addGlobeStars(host) {
    var stage = host.closest(".vext-reference-stage");
    if (!stage || stage.querySelector(".vext-globe-starfield")) return;

    if (!document.getElementById("vext-globe-starfield-style")) {
      var style = document.createElement("style");
      style.id = "vext-globe-starfield-style";
      style.textContent =
        ".vext-globe-starfield{position:absolute;left:61.7%;top:13.2%;width:23.6%;height:37.8%;z-index:4;pointer-events:none;overflow:visible}" +
        ".vext-globe-star{position:absolute;width:3px;height:3px;border-radius:50%;background:#dffaff;opacity:.2;transform:scale(.65);box-shadow:0 0 3px 1px rgba(87,207,255,.55),0 0 9px 2px rgba(0,151,255,.32);animation:vextGlobeStarTwinkle var(--twinkle-duration,3.8s) ease-in-out var(--twinkle-delay,0s) infinite;will-change:opacity,transform,filter}" +
        ".vext-globe-star::after{content:'';position:absolute;inset:-2px;border-radius:50%;background:radial-gradient(circle,rgba(155,238,255,.65),transparent 72%);filter:blur(1px)}" +
        "@keyframes vextGlobeStarTwinkle{0%,100%{opacity:.12;transform:scale(.55);filter:brightness(.8)}42%{opacity:.95;transform:scale(1.25);filter:brightness(1.45)}58%{opacity:.58;transform:scale(.9);filter:brightness(1.15)}}"+
        "@media(max-width:700px){.vext-globe-starfield{left:61.7%;top:13.2%;width:23.6%;height:37.8%}.vext-globe-star{width:2.5px;height:2.5px}}" +
        "@media(prefers-reduced-motion:reduce){.vext-globe-star{animation:none!important;opacity:.55;transform:none}}";
      document.head.appendChild(style);
    }

    var field = document.createElement("div");
    field.className = "vext-globe-starfield";
    field.setAttribute("aria-hidden", "true");
    var positions = [
      [50,1],[66,4],[80,10],[91,22],[98,38],[96,55],[88,70],
      [76,83],[61,94],[43,98],[27,91],[13,80],[4,65],[0,48],
      [5,31],[16,17],[31,7],[72,25],[85,46],[72,68],[50,82],[27,68],[14,47],[34,27]
    ];

    positions.forEach(function (position, index) {
      var star = document.createElement("span");
      star.className = "vext-globe-star";
      star.style.left = position[0] + "%";
      star.style.top = position[1] + "%";
      star.style.setProperty("--twinkle-delay", (-((index * 0.47) % 5.2)) + "s");
      star.style.setProperty("--twinkle-duration", (3.1 + (index % 5) * 0.55) + "s");
      field.appendChild(star);
    });

    stage.appendChild(field);
  }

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

    addGlobeStars(host);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startVextGlobe, { once: true });
  } else {
    startVextGlobe();
  }
})();
