"use client";

// Builds all the geometry the hero scene morphs between.
// Three position keyframes per node tell the story:
//   disconnected  → four loose clusters drifting apart (inertia)
//   connected     → the DataIsData monogram lattice (the connector at work)
//   momentum      → an upward bridge arc with a gold keystone (the win)
// Plus a "brokered" link graph (nearest-neighbour) so the threads between
// nodes look deliberately connected, never like a random data-viz mesh.
import * as THREE from "three";
import { sampleSvgPaths } from "./sampleSvgPath";

// The monogram as path data (two broken rings + the centre stem bars).
// Matches components/brand/RingMonogram.tsx so the silhouette reads as the mark.
const MONOGRAM_PATHS = [
  "M 56.40 4.45 A 46 46 0 0 1 56.40 95.55",
  "M 43.60 95.55 A 46 46 0 0 1 43.60 4.45",
  "M 55.29 12.37 A 38 38 0 0 1 55.29 87.63",
  "M 44.71 87.63 A 38 38 0 0 1 44.71 12.37",
  "M 45.5 29 L 45.5 71",
  "M 58 29 L 52.5 29 L 52.5 71 L 58 71",
];

// The four disconnected worlds, placed loosely apart in the four quadrants.
export const CLUSTER_LABELS = [
  "Corporations",
  "Government",
  "Nonprofits",
  "Overlooked Talent",
];
// Kept comfortably inside the frame so all four "worlds" read clearly.
const CLUSTER_CENTERS: [number, number, number][] = [
  [-3.1, 1.5, 0.0], // top-left   → Corporations
  [3.1, 1.7, -0.2], // top-right  → Government
  [-2.9, -1.6, -0.1], // bottom-left → Nonprofits
  [2.9, -1.5, -0.3], // bottom-right→ Overlooked Talent
];

export type HeroData = {
  count: number;
  connected: Float32Array;
  disconnected: Float32Array;
  momentum: Float32Array;
  links: Uint16Array; // flat pairs of node indices
  linkDelay: Float32Array; // per-link [0,1) so threads "shoot" in sequence
  keystoneIndex: number; // node sitting at the apex of the bridge
};

export function buildHeroData(count = 200): HeroData {
  // 1) CONNECTED — sample the monogram outline into world-space points.
  const mono = sampleSvgPaths(MONOGRAM_PATHS, count, {
    viewBox: 100,
    scale: 0.052,
    zJitter: 0.25,
  });
  const n = mono.length; // may differ slightly from `count` after rounding
  const connected = new Float32Array(n * 3);
  const disconnected = new Float32Array(n * 3);

  // 2) DISCONNECTED — assign each node to a cluster by its monogram quadrant,
  //    so each "world" later flies into its own region of the mark (brokered).
  for (let i = 0; i < n; i++) {
    const p = mono[i];
    connected.set([p.x, p.y, p.z], i * 3);

    const c = (p.x < 0 ? 0 : 1) + (p.y < 0 ? 2 : 0);
    const center = CLUSTER_CENTERS[c];
    disconnected.set(
      [
        center[0] + (Math.random() - 0.5) * 1.4,
        center[1] + (Math.random() - 0.5) * 1.4,
        center[2] + (Math.random() - 0.5) * 1.1,
      ],
      i * 3
    );
  }

  // 3) MOMENTUM — spread nodes along a glowing bridge arc (parabola), ordered
  //    left→right by their connected x so the arc forms cleanly.
  const order = Array.from({ length: n }, (_, i) => i).sort(
    (a, b) => connected[a * 3] - connected[b * 3]
  );
  const momentum = new Float32Array(n * 3);
  const halfW = 5.2;
  const amp = 2.3;
  const baseY = -1.1;
  let keystoneIndex = order[Math.floor(n / 2)];
  order.forEach((idx, slot) => {
    const t = n > 1 ? slot / (n - 1) : 0.5;
    const x = -halfW + t * halfW * 2;
    const y = baseY + amp * (1 - (x / halfW) * (x / halfW));
    momentum.set(
      [
        x + (Math.random() - 0.5) * 0.12,
        y + (Math.random() - 0.5) * 0.18,
        (Math.random() - 0.5) * 0.6,
      ],
      idx * 3
    );
    if (Math.abs(x) < halfW / n) keystoneIndex = idx; // nearest the apex
  });

  // 4) LINKS — connect each node to its 2 nearest neighbours in the connected
  //    lattice, de-duplicated. This reads as a brokered network, not a grid.
  const { links, linkDelay } = buildLinks(connected, n);

  return {
    count: n,
    connected,
    disconnected,
    momentum,
    links,
    linkDelay,
    keystoneIndex,
  };
}

// Nearest-neighbour graph over the connected positions.
function buildLinks(pos: Float32Array, n: number) {
  const pairs = new Set<string>();
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();

  for (let i = 0; i < n; i++) {
    a.set(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
    // find the two closest other nodes
    let best = [-1, -1];
    let bestD = [Infinity, Infinity];
    for (let j = 0; j < n; j++) {
      if (j === i) continue;
      b.set(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
      const d = a.distanceToSquared(b);
      if (d < bestD[0]) {
        bestD = [d, bestD[0]];
        best = [j, best[0]];
      } else if (d < bestD[1]) {
        bestD[1] = d;
        best[1] = j;
      }
    }
    best.forEach((j) => {
      if (j < 0) return;
      const key = i < j ? `${i}-${j}` : `${j}-${i}`;
      pairs.add(key);
    });
  }

  const list = Array.from(pairs);
  const links = new Uint16Array(list.length * 2);
  const linkDelay = new Float32Array(list.length);
  list.forEach((key, k) => {
    const [i, j] = key.split("-").map(Number);
    links[k * 2] = i;
    links[k * 2 + 1] = j;
    linkDelay[k] = Math.random() * 0.5; // staggered "shoot" timing
  });

  return { links, linkDelay };
}
