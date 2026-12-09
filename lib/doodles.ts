// Hand-drawn icons in one pen: plain strokes on a 48×48 grid, rendered at the same
// line weight as every other doodle on the site. Straight segments get a slight,
// deterministic wobble so they read as drawn, not ruled.

function wobble(d: string, seed: number): string {
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280 - 0.5;
  };
  const tokens = d.match(/[MLCQZ]|-?[\d.]+/g) ?? [];
  const out: string[] = [];
  let x = 0, y = 0, sx = 0, sy = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === "M") {
      x = +tokens[++i]; y = +tokens[++i]; sx = x; sy = y;
      out.push(`M${x} ${y}`);
    } else if (t === "L" || t === "Z") {
      const nx = t === "L" ? +tokens[++i] : sx;
      const ny = t === "L" ? +tokens[++i] : sy;
      const len = Math.hypot(nx - x, ny - y);
      const mx = (x + nx) / 2 + rnd() * Math.min(1.6, len * 0.08);
      const my = (y + ny) / 2 + rnd() * Math.min(1.6, len * 0.08);
      out.push(`Q${mx.toFixed(1)} ${my.toFixed(1)} ${nx} ${ny}`);
      x = nx; y = ny;
    } else {
      // curves pass through untouched: copy the command and its numbers
      const n = t === "C" ? 6 : t === "Q" ? 4 : 0;
      out.push(`${t}${tokens.slice(i + 1, i + 1 + n).join(" ")}`);
      if (n) { x = +tokens[i + n - 1]; y = +tokens[i + n]; i += n; }
    }
  }
  return out.join(" ");
}

const raw: Record<string, string> = {
  // A figure stepping through a door
  door: "M24 6 L39 6 L39 42 L31 42 M17 15.5 C 19 15.5 20.5 14 20.5 12 C 20.5 10 19 8.5 17 8.5 C 15 8.5 13.5 10 13.5 12 C 13.5 14 15 15.5 17 15.5 M17 19 L14 30 M9 23 L15 20 L22 23 M14 30 L8 38 M14 30 L21 33 L19 41",
  // EXIT between two rules
  sign: "M5 12 L43 11.5 M5 36.5 L42 36 M8 18 L8 30 M8 18 L14 18 M8 24 L13 24 M8 30 L14 30 M17 18 L25 30 M25 18 L17 30 M29 18 L29 30 M33 18 L42 18 M37.5 18 L37.5 30",
  // Stairs with an arrow going up
  steps: "M6 41 L6 34 L14 34 L14 26 L22 26 L22 18 L30 18 L30 10 L40 10 M22 42 L38 27 M31 26.5 L38 27 L38.5 34",
  // A cursor with a little click burst
  ui: "M22 20 L40 27 L32 30.5 L28.5 39 Z M19 6 L20.5 12 M9 11 L14 15 M6 21 L12 21.5 M9 31 L14 27 M29 7 L27 13",
  // Speech bubble
  talk: "M11 8 L37 8 C 39 8 40.5 9.5 40.5 11.5 L40.5 28 C 40.5 30 39 31.5 37 31.5 L21 31.5 L13 39 L14 31.5 L11 31.5 C 9 31.5 7.5 30 7.5 28 L7.5 11.5 C 7.5 9.5 9 8 11 8 M14 16 L34 16 M14 22.5 L29 22.5",
  // Monitor with www on it
  screen: "M6 8 L42 8 L42 32 L6 32 Z M24 32 L24 39 M16 40 L32 40 M11 17 L12.5 23 L14 19 L15.5 23 L17 17 M19 17 L20.5 23 L22 19 L23.5 23 L25 17 M27 17 L28.5 23 L30 19 L31.5 23 L33 17",
  // Browser window with code brackets
  code: "M6 9 L42 9 L42 39 L6 39 Z M6 16 L42 16 M19 22.5 L14 27.5 L19 32.5 M29 22.5 L34 27.5 L29 32.5 M26.5 21 L21.5 34",
  // Browser window with a wireframe layout
  wire: "M6 9 L42 9 L42 39 L6 39 Z M6 16 L42 16 M11 21 L20 21 L20 34 L11 34 Z M25 22 L37 22 M25 27.5 L37 27.5 M25 33 L32 33",
  // A light bulb: the idea
  product: "M24 8 C 16.5 8 12.5 14 14 20 C 15 24 18.5 26 18.5 31 L29.5 31 C 29.5 26 33 24 34 20 C 35.5 14 31.5 8 24 8 M19 35 L29 35 M20.5 39.5 L27.5 39.5 M24 2 L24 4.5 M10 6 L12 8 M38 6 L36 8 M5 17 L8 17.5 M43 17 L40 17.5",
};

// Flat color areas drawn under the line, like a marker fill that misses the edge a little
const fills: Record<string, string> = {
  talk: "M11 9.5 L37 9.5 L38.5 28 L21 30 L14 36 L14.5 30 L10 29.5 Z",
  screen: "M8 10 L40 10 L40 30 L8 30 Z",
  code: "M7.5 10.5 L40.5 10.5 L40.5 15 L7.5 15 Z",
  wire: "M12 22 L19 22 L19 33 L12 33 Z",
  product: "M24 9.5 C 17.5 9.5 14 15 15.5 20 C 16.5 23.5 19.5 25.5 20 29.5 L28 29.5 C 28.5 25.5 31.5 23.5 32.5 20 C 34 15 30.5 9.5 24 9.5 Z",
  ui: "M23.5 21.5 L37 27 L31 29.5 L28.5 35.5 Z",
};

// An organic blob behind each icon: a closed curve through jittered points on a circle
function blob(seed: number): string {
  let s = seed;
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const n = 7;
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd() * 0.4;
    const r = 18 + rnd() * 5;
    return [26 + Math.cos(a) * r * 1.05, 26 + Math.sin(a) * r * 0.95];
  });
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)}, ${c2[0].toFixed(1)} ${c2[1].toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d + " Z";
}

export const doodleFills = fills;
export const doodleBlobs: Record<string, string> = Object.fromEntries(Object.keys(raw).map((k, i) => [k, blob(31 + i * 17)]));

export const doodles: Record<string, string> = Object.fromEntries(
  Object.entries(raw).map(([k, d], i) => [k, wobble(d, 7 + i * 13)]),
);
