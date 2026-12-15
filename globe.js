"use strict";

const globe = document.querySelector("#ascii-globe");
const globeContext = globe.getContext("2d");
const globeStage = globe.parentElement;
const globePlace = document.querySelector("#globe-place");
const globeHover = document.querySelector("#globe-hover");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const radians = Math.PI / 180;
const world = new Map(countries.map(country => [country.code, country]));
const zoomLevels = [1, 1.55, 2.35, 3.6];

// Visible point symbols supplement small areas and territories absent from the raster.
const islandPoints = [
  ["VA", 12.45, 41.90], ["MC", 7.42, 43.74], ["GI", -5.35, 36.14],
  ["MO", 113.54, 22.19], ["SG", 103.82, 1.35], ["SJ", 15.63, 78.23],
  ["IO", 72.41, -7.32], ["CC", 96.83, -12.16], ["CX", 105.63, -10.49],
  ["MV", 73.51, 4.18], ["SC", 55.45, -4.62], ["RE", 55.53, -21.12],
  ["YT", 45.15, -12.82], ["BV", 3.39, -54.42], ["NR", 166.93, -0.52],
  ["MH", 171.38, 7.10], ["MP", 145.74, 15.19], ["TK", -171.85, -9.20],
  ["TV", 179.20, -8.52], ["UM", -177.37, 28.21], ["PN", -130.10, -25.07],
  ["AI", -63.06, 18.22], ["BL", -62.84, 17.90], ["MF", -63.08, 18.07],
  ["VI", -64.93, 18.34], ["BM", -64.78, 32.30], ["MS", -62.20, 16.74],
  ["BQ", -68.27, 12.15], ["GF", -53.24, 3.93], ["GP", -61.55, 16.25],
  ["MQ", -61.03, 14.63],
];

let longitude = 35 * radians;
let latitude = 20 * radians;
let zoom = 0;
let playing = !reduceMotion.matches;
let mouseOver = false;
let selected = null;
let pointer = null;
let width = 0;
let height = 0;
let renderedAt = null;
let frame = 0;
let mapOnScreen = true;
let markers = [];
let landCells = [];
let landOpacity = new Float32Array(0);

function wrapAngle(angle) {
  return ((angle + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
}

function earthCode(lon, lat) {
  const {resolution, rows, codes} = globeBoundaries;
  const row = rows[Math.min(rows.length - 1, Math.max(0, Math.floor((lat / radians + 90) * resolution)))];
  const column = Math.floor((wrapAngle(lon) / radians + 180) * resolution);
  let low = 0;
  let high = row.length / 2 - 1;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (column < row[middle * 2]) high = middle;
    else low = middle + 1;
  }
  return codes[row[low * 2 + 1]];
}

function radius() {
  return Math.min(width, height) * 0.475 * zoomLevels[zoom];
}

function mapPoint(x, y, r, sinLatitude, cosLatitude) {
  const horizontal = (x - width / 2) / r;
  const vertical = (height / 2 - y) / r;
  const distance = horizontal ** 2 + vertical ** 2;
  if (distance > 1) return null;
  const forward = Math.sqrt(1 - distance);
  return [
    wrapAngle(longitude + Math.atan2(horizontal, forward * cosLatitude - vertical * sinLatitude)),
    Math.asin(Math.max(-1, Math.min(1, vertical * cosLatitude + forward * sinLatitude))),
    forward,
  ];
}

function screenPoint(lon, lat, r, sinLatitude, cosLatitude) {
  const delta = lon - longitude;
  const cosLat = Math.cos(lat);
  const sinLat = Math.sin(lat);
  const forward = sinLatitude * sinLat + cosLatitude * cosLat * Math.cos(delta);
  if (forward <= 0) return null;
  return [
    width / 2 + r * cosLat * Math.sin(delta),
    height / 2 - r * (cosLatitude * sinLat - sinLatitude * cosLat * Math.cos(delta)),
  ];
}

function drawGlobe(smooth = false) {
  if (!width || !height) return;
  const ctx = globeContext;
  const r = radius();
  const sinLatitude = Math.sin(latitude);
  const cosLatitude = Math.cos(latitude);
  const fontSize = Math.max(6, Math.min(11, height / 36));
  const columns = Math.ceil(width / (fontSize * .69));
  const rows = Math.ceil(height / (fontSize * 1.15));
  const cellWidth = width / columns;
  const cellHeight = height / rows;
  if (landOpacity.length !== columns * rows) landOpacity = new Float32Array(columns * rows);
  const landGlyphs = ":-=+#@";
  landCells = [];
  ctx.clearRect(0, 0, width, height);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 ${fontSize}px ui-monospace, monospace`;
  for (let row = 0; row < rows; row++) {
    const y = (row + .5) * cellHeight;
    for (let column = 0; column < columns; column++) {
      const x = (column + .5) * cellWidth;
      const position = mapPoint(x, y, r, sinLatitude, cosLatitude);
      if (!position) continue;
      const [lon, lat, light] = position;
      const code = earthCode(lon, lat);
      const index = row * columns + column;
      const target = code ? 1 : 0;
      const alpha = smooth ? landOpacity[index] + (target - landOpacity[index]) * .28 : target;
      landOpacity[index] = alpha;
      if (code) landCells.push({code, x, y, lon, lat});

      if (alpha < .98) {
        ctx.globalAlpha = 1 - alpha;
        ctx.fillStyle = "#ab9680";
        ctx.fillText(light < .23 ? ":" : ".", x, y);
      }
      if (alpha > .02) {
        const highlighted = Boolean(code && selected?.code === code);
        ctx.globalAlpha = highlighted ? 1 : alpha;
        ctx.fillStyle = highlighted ? "#39221a" : "#ac3f20";
        ctx.fillText(highlighted ? "@" : landGlyphs[Math.floor(light * (landGlyphs.length - 1))], x, y);
      }
    }
  }
  ctx.globalAlpha = 1;

  markers = [];
  if (zoom > 0) {
    ctx.fillStyle = "#6c2e1d";
    for (const [code, lon, lat] of islandPoints) {
      const point = screenPoint(lon * radians, lat * radians, r, sinLatitude, cosLatitude);
      if (!point || point[0] < 4 || point[1] < 4 || point[0] > width - 4 || point[1] > height - 4) continue;
      markers.push({code, point, lon: lon * radians, lat: lat * radians});
      ctx.fillText("*", ...point);
    }
  }
  const selectedPoint = selected && screenPoint(selected.lon, selected.lat, r, sinLatitude, cosLatitude);
  if (selectedPoint) {
    ctx.strokeStyle = "#6c2e1d";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(...selectedPoint, 6, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function tick(now) {
  frame = 0;
  if (!playing || mouseOver || !mapOnScreen || document.hidden) return;
  if (renderedAt !== null) {
    longitude = wrapAngle(longitude + Math.min(40, now - renderedAt) * .000075);
    drawGlobe(true);
  }
  renderedAt = now;
  frame = requestAnimationFrame(tick);
}

function syncAnimation() {
  cancelAnimationFrame(frame);
  frame = 0;
  renderedAt = null;
  if (playing && !mouseOver && mapOnScreen && !document.hidden) frame = requestAnimationFrame(tick);
}

function setPlaying(value) {
  if (playing === value) return;
  playing = value;
  syncAnimation();
}

function resizeGlobe() {
  const rect = globe.getBoundingClientRect();
  width = rect.width;
  height = rect.height;
  const density = window.devicePixelRatio || 1;
  globe.width = Math.round(width * density);
  globe.height = Math.round(height * density);
  globeContext.setTransform(density, 0, 0, density, 0, 0);
  drawGlobe();
}

function placeLabel(code) {
  const country = world.get(code);
  return country ? `${country.flag} ${country.name}` : "";
}

function findPlace(x, y) {
  const marker = markers.reduce((nearest, item) => {
    const distance = Math.hypot(x - item.point[0], y - item.point[1]);
    return distance < (nearest?.distance ?? 7) ? {...item, distance} : nearest;
  }, null);
  const point = mapPoint(x, y, radius(), Math.sin(latitude), Math.cos(latitude));
  if (!point && !marker) return null;
  let [lon, lat] = marker ? [marker.lon, marker.lat] : point;
  let code = marker?.code ?? earthCode(lon, lat);
  if (!code) {
    // A land glyph has width. Allow a click near its edge to select the same land cell.
    let distance = 5;
    for (const cell of landCells) {
      const gap = Math.hypot(cell.x - x, cell.y - y);
      if (gap >= distance) continue;
      distance = gap;
      ({lon, lat, code} = cell);
    }
  }
  return {code, lon, lat};
}

function previewPoint(x, y) {
  const place = findPlace(x, y);
  const label = placeLabel(place?.code);
  globeHover.hidden = !label;
  if (!label) return;
  if (globeHover.textContent !== label) globeHover.textContent = label;
  const inset = Math.min(width / 2, globeHover.offsetWidth / 2 + 4);
  const top = y < globeHover.offsetHeight + 12 ? y + 12 : y - globeHover.offsetHeight - 10;
  globeHover.style.left = `${Math.max(inset, Math.min(width - inset, x))}px`;
  globeHover.style.top = `${top}px`;
}

function choosePoint(x, y) {
  const place = findPlace(x, y);
  if (!place) return;
  setPlaying(false);
  globeHover.hidden = true;
  selected = place.code ? place : null;
  globePlace.textContent = placeLabel(place.code) || t("海洋", "Ocean");
  drawGlobe();
  if (world.has(place.code)) {
    window.setTimeout(() => {
      if (selected !== place || !["", "#home", "#main"].includes(window.location.hash)) return;
      const fragment = `#country-${place.code.toLowerCase()}`;
      if (window.location.hash !== fragment) window.location.hash = fragment;
    }, reduceMotion.matches ? 0 : 130);
  }
}

function rotateGlobe(dx, dy) {
  longitude = wrapAngle(longitude + dx);
  latitude = Math.max(-89 * radians, Math.min(89 * radians, latitude + dy));
  drawGlobe();
}

function changeZoom(amount) {
  zoom = Math.max(0, Math.min(zoomLevels.length - 1, zoom + amount));
  drawGlobe();
}

function coordinates(event) {
  const rect = globe.getBoundingClientRect();
  return [event.clientX - rect.left, event.clientY - rect.top];
}

globe.addEventListener("pointerenter", event => {
  if (event.pointerType !== "mouse") return;
  mouseOver = true;
  syncAnimation();
  if (!pointer) previewPoint(...coordinates(event));
});
globe.addEventListener("pointerleave", event => {
  if (event.pointerType !== "mouse") return;
  mouseOver = false;
  globeHover.hidden = true;
  syncAnimation();
});
globe.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  const [x, y] = coordinates(event);
  pointer = {id: event.pointerId, x, y, dragging: false};
  globe.setPointerCapture(event.pointerId);
  globeHover.hidden = true;
  setPlaying(false);
});
globe.addEventListener("pointermove", event => {
  if (!pointer && event.pointerType === "mouse") previewPoint(...coordinates(event));
  if (event.pointerId !== pointer?.id) return;
  const [x, y] = coordinates(event);
  const dx = x - pointer.x;
  const dy = y - pointer.y;
  if (!pointer.dragging && Math.hypot(dx, dy) < 5) return;
  pointer = {id: event.pointerId, x, y, dragging: true};
  rotateGlobe(-dx / radius(), dy / radius());
});
globe.addEventListener("pointerup", event => {
  if (event.pointerId !== pointer?.id) return;
  if (!pointer.dragging) choosePoint(...coordinates(event));
  pointer = null;
});
globe.addEventListener("pointercancel", () => { pointer = null; });
globe.addEventListener("lostpointercapture", () => { pointer = null; });

globe.addEventListener("keydown", event => {
  const directions = {ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 9], ArrowDown: [0, -9]};
  if (Object.hasOwn(directions, event.key)) {
    event.preventDefault();
    setPlaying(false);
    const [dx, dy] = directions[event.key];
    rotateGlobe(dx * radians / zoomLevels[zoom], dy * radians / zoomLevels[zoom]);
  } else if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    choosePoint(width / 2, height / 2);
  } else if (event.key === "+" || event.key === "-") {
    event.preventDefault();
    setPlaying(false);
    changeZoom(event.key === "+" ? 1 : -1);
  }
});

reduceMotion.addEventListener("change", event => setPlaying(!event.matches));
document.addEventListener("visibilitychange", syncAnimation);
new ResizeObserver(resizeGlobe).observe(globeStage);
new IntersectionObserver(([entry]) => {
  mapOnScreen = entry.isIntersecting;
  syncAnimation();
}).observe(globeStage);
resizeGlobe();
syncAnimation();
