(function () {
  "use strict";

  function startVextGlobe() {
    var host = document.getElementById("vextLivingGlobe");
    if (!host || !window.am5 || !window.am5map || !window.am5geodata_worldLow) return;

    if (host.dataset.globeReady === "true") return;
    host.dataset.globeReady = "true";

    var root = am5.Root.new(host);
    root._logo && root._logo.dispose();

    var chart = root.container.children.push(am5map.MapChart.new(root, {
      projection: am5map.geoOrthographic(),
      panX: "rotateX",
      panY: "rotateY",
      wheelY: "none",
      wheelX: "none",
      pinchZoom: false,
      minZoomLevel: 1,
      maxZoomLevel: 1,
      zoomLevel: 1,
      homeZoomLevel: 1,
      paddingTop: 0,
      paddingRight: 0,
      paddingBottom: 0,
      paddingLeft: 0,
      background: am5.Rectangle.new(root, {
        fill: am5.color(0x020b20),
        fillOpacity: 0
      })
    }));

    var ocean = chart.series.push(am5map.MapPolygonSeries.new(root, {}));
    ocean.mapPolygons.template.setAll({
      fill: am5.color(0x07365c),
      fillOpacity: 0.34,
      strokeOpacity: 0
    });
    ocean.data.push({
      geometry: am5map.getGeoRectangle(90, 180, -90, -180)
    });

    var earth = chart.series.push(am5map.MapRasterSeries.new(root, {
      src: "https://cdn.amcharts.com/lib/5/geodata/images/earthDay2048.jpg",
      affectsBounds: false
    }));

    var grid = chart.series.push(am5map.GraticuleSeries.new(root, {}));
    grid.mapLines.template.setAll({
      stroke: am5.color(0x8cecff),
      strokeOpacity: 0.30,
      strokeWidth: 0.65
    });

    var countries = chart.series.push(am5map.MapPolygonSeries.new(root, {
      geoJSON: am5geodata_worldLow
    }));
    countries.mapPolygons.template.setAll({
      fill: am5.color(0x168ac4),
      fillOpacity: 0.08,
      stroke: am5.color(0x7ce7ff),
      strokeOpacity: 0.48,
      strokeWidth: 0.55,
      interactive: false
    });

    chart.appear(700, 100);
    chart.animate({
      key: "rotationX",
      from: 0,
      to: 360,
      duration: 30000,
      loops: Infinity
    });

    window.addEventListener("pagehide", function () {
      root.dispose();
      host.dataset.globeReady = "false";
    }, { once: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startVextGlobe, { once: true });
  } else {
    startVextGlobe();
  }
})();
