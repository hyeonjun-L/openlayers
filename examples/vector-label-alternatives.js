import Map from '../src/ol/Map.js';
import View from '../src/ol/View.js';
import GeoJSON from '../src/ol/format/GeoJSON.js';
import VectorLayer from '../src/ol/layer/Vector.js';
import {fromLonLat} from '../src/ol/proj.js';
import VectorSource from '../src/ol/source/Vector.js';
import CircleStyle from '../src/ol/style/Circle.js';
import Fill from '../src/ol/style/Fill.js';
import Stroke from '../src/ol/style/Stroke.js';
import Style from '../src/ol/style/Style.js';
import Text from '../src/ol/style/Text.js';

// The label is placed to the right of the point. When that position collides,
// it is tried to the left, below, above and above right of the point.
const alternatives = [
  {textAlign: 'right', offsetX: -7},
  {textBaseline: 'top', offsetY: 7},
  {textBaseline: 'bottom', offsetY: -7},
  {textAlign: 'left', textBaseline: 'bottom', offsetX: 5, offsetY: -5},
];

const style = new Style({
  image: new CircleStyle({
    radius: 3,
    fill: new Fill({color: '#d33'}),
    stroke: new Stroke({color: '#fff', width: 1}),
  }),
  text: new Text({
    font: '12px Calibri,sans-serif',
    textAlign: 'left',
    offsetX: 7,
    fill: new Fill({color: '#222'}),
    stroke: new Stroke({color: '#fff', width: 3}),
    declutterAlternatives: alternatives,
  }),
});

const layer = new VectorLayer({
  background: '#f4f1ea',
  source: new VectorSource({
    url: 'data/geojson/world-cities.geojson',
    format: new GeoJSON(),
  }),
  declutter: true,
  renderOrder: (a, b) => b.get('population') - a.get('population'),
  style: (feature) => {
    style.getText().setText(feature.get('accentcity'));
    return style;
  },
});

new Map({
  target: 'map',
  layers: [layer],
  view: new View({
    center: fromLonLat([9.5, 50.8]),
    zoom: 6,
  }),
});

document.getElementById('alternatives').addEventListener('change', (event) => {
  style
    .getText()
    .setDeclutterAlternatives(event.target.checked ? alternatives : undefined);
  layer.changed();
});
