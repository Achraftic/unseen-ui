type Pt = readonly [number, number];

const f = (n: number) => +n.toFixed(2);

/** Circle centered on 0,0. */
export function circle(r: number): string {
  return `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`;
}

/** Rounded rectangle centered on 0,0. */
export function roundedRect(w: number, h: number, r: number): string {
  const x = w / 2;
  const y = h / 2;
  const k = Math.min(r, x, y);
  return (
    `M${-x + k} ${-y}H${x - k}A${k} ${k} 0 0 1 ${x} ${-y + k}V${y - k}` +
    `A${k} ${k} 0 0 1 ${x - k} ${y}H${-x + k}A${k} ${k} 0 0 1 ${-x} ${y - k}` +
    `V${-y + k}A${k} ${k} 0 0 1 ${-x + k} ${-y}Z`
  );
}

/** Polygon with rounded corners. t = how far (0-0.5) each corner is rounded. */
export function roundedPolygon(points: readonly Pt[], t = 0.25): string {
  const n = points.length;
  let d = "";
  points.forEach((p, i) => {
    const prev = points[(i + n - 1) % n];
    const next = points[(i + 1) % n];
    const a = [p[0] + (prev[0] - p[0]) * t, p[1] + (prev[1] - p[1]) * t];
    const b = [p[0] + (next[0] - p[0]) * t, p[1] + (next[1] - p[1]) * t];
    d += `${i === 0 ? "M" : "L"}${f(a[0])} ${f(a[1])}Q${p[0]} ${p[1]} ${f(b[0])} ${f(b[1])}`;
  });
  return `${d}Z`;
}

/** Regular polygon, pointing up. */
export function regularPolygon(sides: number, radius: number, t = 0.25): string {
  const pts: Pt[] = Array.from({ length: sides }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / sides;
    return [f(Math.cos(a) * radius), f(Math.sin(a) * radius)] as const;
  });
  return roundedPolygon(pts, t);
}

/** Smooth scalloped flower: radius = base + amp * cos(lobes * angle). */
export function flower(lobes: number, base: number, amp: number, steps = 96): string {
  let d = "";
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const r = base + amp * Math.cos(lobes * (a + Math.PI / 2));
    d += `${i === 0 ? "M" : "L"}${f(Math.cos(a) * r)} ${f(Math.sin(a) * r)}`;
  }
  return `${d}Z`;
}

/** Egg: narrower at the top, wider at the bottom. */
export function egg(w: number, h: number): string {
  const x = w / 2;
  const top = -h / 2;
  const bot = h / 2;
  return (
    `M0 ${top}C${x * 0.65} ${top} ${x} ${-h * 0.15} ${x} ${h * 0.1}` +
    `C${x} ${h * 0.36} ${x * 0.6} ${bot} 0 ${bot}` +
    `C${-x * 0.6} ${bot} ${-x} ${h * 0.36} ${-x} ${h * 0.1}` +
    `C${-x} ${-h * 0.15} ${-x * 0.65} ${top} 0 ${top}Z`
  );
}

/** Arch: round top, flat rounded base. */
export function arch(w: number, h: number, baseRadius = 10): string {
  const x = w / 2;
  const top = -h / 2;
  const bot = h / 2;
  const k = baseRadius;
  const cy = top + x;
  return (
    `M${-x} ${bot - k}V${cy}A${x} ${x} 0 0 1 ${x} ${cy}V${bot - k}` +
    `Q${x} ${bot} ${x - k} ${bot}H${-x + k}Q${-x} ${bot} ${-x} ${bot - k}Z`
  );
}

/** Cloud: soft cloud of overlapping circles with flat rounded bottom, ~144w x ~100h, asymmetric top. */
export function cloud(): string {
  return (
    `M -48 48 ` +
    `L 48 48 ` +
    `C 62 48 72 38 72 20 ` +
    `C 72 2 62 -6 46 -10 ` +
    `C 48 -35 34 -50 14 -50 ` +
    `C -4 -50 -14 -36 -18 -26 ` +
    `C -26 -38 -40 -44 -50 -32 ` +
    `C -60 -20 -62 -4 -58 8 ` +
    `C -72 14 -72 34 -60 44 ` +
    `C -56 47 -52 48 -48 48 Z`
  );
}

/** Bean: asymmetric curved kidney blob, slightly tilted. */
export function bean(): string {
  return (
    `M-16 -58` +
    `C12 -62 48 -44 54 -12` +
    `C60 20 42 54 14 62` +
    `C-16 70 -52 56 -56 26` +
    `C-60 -2 -42 -18 -32 -22` +
    `C-20 -26 -28 -56 -16 -58Z`
  );
}

/** Teardrop: rounded pointed top, round bottom. */
export function teardrop(): string {
  return (
    `M0 -62` +
    `C8 -62 58 -10 58 12` +
    `C58 42 32 64 0 64` +
    `C-32 64 -58 42 -58 12` +
    `C-58 -10 -8 -62 0 -62Z`
  );
}

/** Shield: flat-ish top with rounded corners, sides curving to a rounded point. */
export function shield(w = 124, h = 132): string {
  const x = w / 2;
  const top = -h / 2;
  const bot = h / 2;
  return (
    `M0 ${top + 6}` +
    `C${x * 0.4} ${top + 3} ${x - 14} ${top} ${x - 6} ${top + 6}` +
    `C${x} ${top + 12} ${x} ${top + 28} ${x * 0.94} 2` +
    `C${x * 0.82} 32 ${x * 0.45} ${bot - 14} 0 ${bot}` +
    `C${-x * 0.45} ${bot - 14} ${-x * 0.82} 32 ${-x * 0.94} 2` +
    `C${-x} ${top + 28} ${-x} ${top + 12} ${-x + 6} ${top + 6}` +
    `C${-x + 14} ${top} ${-x * 0.4} ${top + 3} 0 ${top + 6}Z`
  );
}

/** Star blob: 5-point star, heavily rounded tips, soft inner corners. */
export function starBlob(outerR = 68, innerR = 34, t = 0.32): string {
  const pts: Pt[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? outerR : innerR;
    pts.push([f(Math.cos(a) * r), f(Math.sin(a) * r)]);
  }
  return roundedPolygon(pts, t);
}

/** Octagon: rounded regular octagon. */
export function octagon(radius = 70, t = 0.28): string {
  const pts: Pt[] = Array.from({ length: 8 }, (_, i) => {
    const a = -Math.PI / 2 + Math.PI / 8 + (i * 2 * Math.PI) / 8;
    return [f(Math.cos(a) * radius), f(Math.sin(a) * radius)] as const;
  });
  return roundedPolygon(pts, t);
}

/** Mochi: round body with two small rounded ear bumps on top. */
export function mochi(): string {
  return (
    `M-18 -48` +
    `C-24 -58 -44 -58 -48 -42` +
    `C-52 -30 -48 -24 -54 -10` +
    `C-62 10 -58 42 -36 58` +
    `C-20 68 20 68 36 58` +
    `C58 42 62 10 54 -10` +
    `C48 -24 52 -30 48 -42` +
    `C44 -58 24 -58 18 -48` +
    `C10 -44 -10 -44 -18 -48Z`
  );
}

