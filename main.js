import * as maplibregl from 'https://unpkg.com/maplibre-gl@6.19.0/dist/maplibre-gl.mjs';
import { LayerControl } from 'https://esm.sh/maplibre-gl-layer-control';


const map = new maplibregl.Map({
    container: 'map', // container id
    style: 'https://tiles.openfreemap.org/styles/liberty', // style URL
    bounds: [[-125.233643, 45.043831], [-116.416161, 49.502405]],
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
            'circle-color': [
                'match',
                ['get', 'locType'], 
                'DROP BOX', '#2ecc71',   
                'VOTING CENTER', '#3498db', 
                '#95a5a6'
            ],
            'circle-stroke-width': 2,
            'circle-stroke-color': '#ffffff'
        }

    });

    const layerControl = new LayerControl({
        collapsed: false,
        showOpacitySlider: false,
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
