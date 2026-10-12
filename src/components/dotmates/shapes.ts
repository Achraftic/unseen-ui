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
