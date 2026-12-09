// Clean Web-Mercator-like equirectangular projection calibrated for Germany (center ~51.1°N)
// Converts GeoJSON Polygon & MultiPolygon coordinates into crisp SVG paths.

const COS_LAT = Math.cos((51.1657 * Math.PI) / 180);

// Manual label offsets (in SVG viewBox units) so every party badge sits cleanly
// inside its state without overlapping neighbors or city-states.
export const LABEL_ANCHORS = {
  'DE-SH': { dx: 0, dy: 4 },
  'DE-HH': { dx: -44, dy: -26, callout: true },
  'DE-MV': { dx: 4, dy: 6 },
  'DE-HB': { dx: -48, dy: 12, callout: true },
  'DE-NI': { dx: 6, dy: 14 },
  'DE-BE': { dx: 66, dy: -16, callout: true },
  'DE-BB': { dx: 12, dy: 24 },
  'DE-ST': { dx: -2, dy: 4 },
  'DE-NW': { dx: -2, dy: 2 },
  'DE-HE': { dx: 0, dy: 6 },
  'DE-TH': { dx: 0, dy: 2 },
  'DE-SN': { dx: 4, dy: 4 },
  'DE-RP': { dx: -4, dy: 4 },
  'DE-SL': { dx: -42, dy: 18, callout: true },
  'DE-BW': { dx: 0, dy: 4 },
  'DE-BY': { dx: 6, dy: 12 },
};

export function projectGeoJSON(geojson, { width = 760, height = 920, padding = 48 } = {}) {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  const projectRaw = ([lon, lat]) => [lon * COS_LAT, -lat];

  const visitCoords = (coords, type) => {
    if (type === 'Polygon') {
      for (const ring of coords) {
        for (const pt of ring) {
          const [x, y] = projectRaw(pt);
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    } else if (type === 'MultiPolygon') {
      for (const poly of coords) {
        visitCoords(poly, 'Polygon');
      }
    }
  };

  for (const feature of geojson.features) {
    visitCoords(feature.geometry.coordinates, feature.geometry.type);
  }

  const dataW = maxX - minX;
  const dataH = maxY - minY;
  const scale = Math.min((width - padding * 2) / dataW, (height - padding * 2) / dataH);
  const offsetX = (width - dataW * scale) / 2 - minX * scale;
  const offsetY = (height - dataH * scale) / 2 - minY * scale;

  const toScreen = ([lon, lat]) => {
    const [rx, ry] = projectRaw([lon, lat]);
    return [+(rx * scale + offsetX).toFixed(2), +(ry * scale + offsetY).toFixed(2)];
  };

  const ringToPath = (ring) => {
    if (!ring.length) return '';
    const pts = ring.map(toScreen);
    return `M${pts[0][0]},${pts[0][1]}` + pts.slice(1).map((p) => `L${p[0]},${p[1]}`).join('') + 'Z';
  };

  // Compute centroid of the largest ring (area-weighted) for clean label placement
  const ringAreaAndCentroid = (ring) => {
    const pts = ring.map(toScreen);
    let area = 0;
    let cx = 0;
    let cy = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      const cross = x0 * y1 - x1 * y0;
      area += cross;
      cx += (x0 + x1) * cross;
      cy += (y0 + y1) * cross;
    }
    area *= 0.5;
    if (Math.abs(area) < 0.01) {
      const avgX = pts.reduce((s, p) => s + p[0], 0) / pts.length;
      const avgY = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      return { area: 0, cx: avgX, cy: avgY };
    }
    return { area: Math.abs(area), cx: cx / (6 * area), cy: cy / (6 * area) };
  };

  const features = geojson.features.map((f) => {
    const { type, coordinates } = f.geometry;
    let d = '';
    let bestRing = null;
    let bestArea = -1;

    if (type === 'Polygon') {
      d = coordinates.map(ringToPath).join(' ');
      const stats = ringAreaAndCentroid(coordinates[0]);
      bestRing = stats;
    } else if (type === 'MultiPolygon') {
      const parts = [];
      for (const poly of coordinates) {
        parts.push(poly.map(ringToPath).join(' '));
        const stats = ringAreaAndCentroid(poly[0]);
        if (stats.area > bestArea) {
          bestArea = stats.area;
          bestRing = stats;
        }
      }
      d = parts.join(' ');
    }

    const anchor = LABEL_ANCHORS[f.properties.id] || { dx: 0, dy: 0 };
    const cx = +bestRing.cx.toFixed(1);
    const cy = +bestRing.cy.toFixed(1);

    return {
      id: f.properties.id,
      name: f.properties.name,
      d,
      cx,
      cy,
      labelX: +(cx + anchor.dx).toFixed(1),
      labelY: +(cy + anchor.dy).toFixed(1),
      callout: Boolean(anchor.callout),
    };
  });

  // Sort so smaller states (Berlin, Hamburg, Bremen, Saarland) render on top of surrounding states
  const smallOrder = { 'DE-BE': 3, 'DE-HH': 3, 'DE-HB': 3, 'DE-SL': 2 };
  features.sort((a, b) => (smallOrder[a.id] || 0) - (smallOrder[b.id] || 0));

  return { width, height, features };
}
