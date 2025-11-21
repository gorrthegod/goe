/**
 * @license
 * Copyright 2019 Google LLC. All Rights Reserved.
 * SPDX-License-Identifier: Apache-2.0
 */

let map;
let infowindow;

/**
 * Helper function to format county information
 * @param {google.maps.Data.Feature} feature - The GeoJSON feature
 * @returns {string} Formatted county information
 */
function formatCountyInfo(feature) {
  const province = feature.getProperty("PROV");
  const comarca = feature.getProperty("COM");
  const code = feature.getProperty("COD_PROV_C");
  return `${province} - ${comarca} (${code})`;
}

/**
 * Show loading indicator
 */
function showLoading() {
  const infoBox = document.getElementById("info-box");
  infoBox.textContent = "Karte wird geladen...";
  infoBox.style.opacity = "0.7";
}

/**
 * Hide loading indicator
 */
function hideLoading() {
  const infoBox = document.getElementById("info-box");
  infoBox.textContent = "Bewege die Maus über eine Region";
  infoBox.style.opacity = "1";
}

/**
 * Initialize the Google Map with Spanish counties
 */
function initMap() {
  // Show loading indicator
  showLoading();

  // Create map instance
  map = new google.maps.Map(document.getElementById("map"), {
    zoom: 6,
    center: { lat: 40, lng: -4 },
    mapTypeControl: true,
    streetViewControl: false,
  });

  // Create InfoWindow instance
  infowindow = new google.maps.InfoWindow();

  // Load GeoJSON with error handling
  map.data.loadGeoJson(
    "https://gorrthegod.github.io/goe/es_counties_simplify.json",
    null,
    (features) => {
      if (!features || features.length === 0) {
        console.error("Keine Features geladen");
        document.getElementById("info-box").textContent = "Fehler beim Laden der Karte";
        return;
      }
      console.log(`${features.length} Regionen erfolgreich geladen`);
      hideLoading();
    }
  );

  // Set default style for polygons
  map.data.setStyle({
    fillColor: "green",
    fillOpacity: 0.5,
    strokeColor: "#2d5016",
    strokeWeight: 1,
  });

  // Mouseover event: Highlight county and show info
  map.data.addListener("mouseover", (event) => {
    const infoBox = document.getElementById("info-box");
    infoBox.textContent = formatCountyInfo(event.feature);

    map.data.revertStyle();
    map.data.overrideStyle(event.feature, {
      strokeWeight: 3,
      fillColor: "red",
      fillOpacity: 0.7,
    });
  });

  // Mouseout event: Revert to default style
  map.data.addListener("mouseout", () => {
    map.data.revertStyle();
  });

  // Click event: Show popup with county information
  map.data.addListener("click", (event) => {
    const countyInfo = formatCountyInfo(event.feature);
    infowindow.setContent(`<div style="padding: 5px; font-weight: bold;">${countyInfo}</div>`);
    infowindow.setPosition(event.latLng);
    infowindow.open(map);
  });
}

window.initMap = initMap;
