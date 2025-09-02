require([
  "esri/Map",
  "esri/layers/CSVLayer",
  "esri/views/MapView",
  "esri/widgets/Legend"
], function (Map, CSVLayer, MapView, Legend) {

  const url = "https://raw.githubusercontent.com/orhuna/WebGIS_SLU_M1/main/Module%202/stl_crime_wgs_84.csv";

  // Popup template
  const template = {
    title: "Crime committed at {ILEADSStreet}"
  };

  // Heatmap renderer
  const renderer = {
    type: "heatmap",
    colorStops: [
      { color: "rgba(255, 255, 255, 0)", ratio: 0 },
      { color: "rgba(0, 128, 255, 0.5)", ratio: 0.2 },  // blue
      { color: "rgba(0, 255, 128, 0.7)", ratio: 0.4 },  // green
      { color: "rgba(255, 255, 0, 0.8)", ratio: 0.6 },  // yellow
      { color: "rgba(255, 128, 0, 0.9)", ratio: 0.8 },  // orange
      { color: "rgba(255, 0, 0, 1)", ratio: 1 }         // red
    ],
    maxDensity: 0.05,
    minDensity: 0
  };

  // CSV Layer
  const layer = new CSVLayer({
    url: url,
    title: "St. Louis Crime Heatmap",
    copyright: "St. Louis Police Department",
    latitudeField: "Lat",
    longitudeField: "Lon",
    popupTemplate: template,
    renderer: renderer
  });

  const map = new Map({
    basemap: "dark-gray-vector",
    layers: [layer]
  });

  const view = new MapView({
    container: "viewDiv",
    center: [-90.1994, 38.6270], // St. Louis coordinates
    zoom: 9,
    map: map
  });

  view.ui.add(
    new Legend({
      view: view
    }),
    "bottom-left"
  );

});