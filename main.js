import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.19.0/dist/maplibre-gl.mjs';

const map = new maplibregl.Map({
    container: 'map', // container id
    style: 'https://demotiles.maplibre.org/style.json', // style URL
    center: [-120.5238, 47.3865], // starting position [lng, lat]
    zoom: 6, // starting zoom
    maplibreLogo: true
});

console.log("oh no");

map.on('load', () => {
    console.log("hellooooo");
    map.addSource('drop-boxes', {
        type: 'geojson',
        data: './data/drop-boxes.json'
    });

    map.addLayer({
        id: 'drop-boxes',
        type: 'circle', // Use 'circle' for points, 'line' for lines, 'fill' for polygons
        source: 'drop-boxes',
        paint: {
            'circle-radius': 7,
            'circle-color': '#2563eb',
            'circle-stroke-width': 2,
            'circle-stroke-color': '#ffffff'
        }
    });
});