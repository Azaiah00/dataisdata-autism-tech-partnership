"use client";

// Utility: sample points along one or more SVG path "d" strings into 3D points.
// We use the browser's native getPointAtLength() on real <path> elements, so
// this MUST run on the client (it needs the DOM). The points come back
// centered around the origin, flipped to Y-up, and scaled to world units.
import * as THREE from "three";

type SampleOpts = {
  viewBox?: number; // the square viewBox size the paths were drawn in (e.g. 100)
  scale?: number; // multiply each coord to reach world units
  zJitter?: number; // small random depth so the lattice has volume
};

export function sampleSvgPaths(
  ds: string[],
  total: number,
  opts: SampleOpts = {}
): THREE.Vector3[] {
  const viewBox = opts.viewBox ?? 100;
  const scale = opts.scale ?? 1;
  const zJitter = opts.zJitter ?? 0;
  const svgNS = "http://www.w3.org/2000/svg";

  // Attach a hidden <svg> to the document. Some engines only measure path
  // length reliably when the element is actually in the document.
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "0");
  svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  svg.style.opacity = "0";
  svg.style.pointerEvents = "none";

  const paths = ds.map((d) => {
    const p = document.createElementNS(svgNS, "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
    return p;
  });
  document.body.appendChild(svg);

  // Distribute the requested point count across paths by their length, so a
  // longer arc gets proportionally more nodes (even sampling overall).
  const lengths = paths.map((p) => p.getTotalLength());
  const totalLen = lengths.reduce((a, b) => a + b, 0) || 1;

  const points: THREE.Vector3[] = [];
  paths.forEach((p, i) => {
    const n = Math.max(1, Math.round((lengths[i] / totalLen) * total));
    for (let j = 0; j < n; j++) {
      const at = (j / n) * lengths[i];
      const pt = p.getPointAtLength(at);
      const x = (pt.x - viewBox / 2) * scale;
      const y = -(pt.y - viewBox / 2) * scale; // SVG y is down → flip to Y-up
      const z = zJitter ? (Math.random() - 0.5) * zJitter : 0;
      points.push(new THREE.Vector3(x, y, z));
    }
  });

  document.body.removeChild(svg);
  return points;
}
