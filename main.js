import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.19.0/dist/maplibre-gl.mjs';
import { LayerControl } from 'https://esm.sh/maplibre-gl-layer-control';


const map = new maplibregl.Map({
    container: 'map', // container id
    style: 'https://tiles.openfreemap.org/styles/liberty', // style URL
    center: [-120.5238, 47.3865], // starting position [lng, lat]
    zoom: 6.5, // starting zoom
    maplibreLogo: true
});

map.on('load', () => {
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

    const layerControl = new LayerControl({
        collapsed: false,
        layers: ['drop-boxes'],
        layerStates: {
            'drop-boxes': {
                visible: true,
                opacity: 0.5,
                name: 'Drop Box Locations'
            }
        }
    });

    map.addControl(layerControl, 'top-right');
});
