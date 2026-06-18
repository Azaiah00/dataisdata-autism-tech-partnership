// One-off utility: turn the white background of the supplied logo PNGs into
// transparency, then trim the empty margins. We use a BORDER FLOOD FILL (not a
// global "white -> transparent") so the metallic highlights INSIDE the logo
// (which are also near-white) are preserved.
//
// Run with:  node scripts/remove-bg.mjs
import Jimp from "jimp";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// The user-provided artwork is stored in Cursor's per-project assets folder.
const ASSETS =
  "C:\\Users\\azaia\\.cursor\\projects\\c-Users-azaia-OneDrive-autism-tech-partnership-datisdata\\assets";
const OUT = path.join(__dirname, "..", "public");

// Source files (the artwork the user provided) -> output names in /public.
const JOBS = [
  {
    in: "c__Users_azaia_AppData_Roaming_Cursor_User_workspaceStorage_c574a1d74227ad0bd72f6218712bb8be_images_IMG_0576-772d9569-0650-493d-ab85-7044e05758f2.png",
    out: "dataisdata-monogram.png",
  },
  {
    in: "c__Users_azaia_AppData_Roaming_Cursor_User_workspaceStorage_c574a1d74227ad0bd72f6218712bb8be_images_IMG_0578-8d67a792-f19a-4a79-ac81-79af2a6d6f9b.png",
    out: "dataisdata-wordmark.png",
  },
];

// A pixel counts as "background" if it is bright and nearly colorless (white).
function isWhite(r, g, b) {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return min >= 205 && max - min <= 18; // light + low saturation
}

async function process({ in: inName, out }) {
  const img = await Jimp.read(path.join(ASSETS, inName));
  const { width, height, data } = img.bitmap;

  // BFS flood fill from every border pixel through connected white pixels.
  const visited = new Uint8Array(width * height);
  const stack = [];
  const pushIf = (x, y) => {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    const p = y * width + x;
    if (visited[p]) return;
    const i = p * 4;
    if (isWhite(data[i], data[i + 1], data[i + 2])) {
      visited[p] = 1;
      stack.push(p);
    }
  };

  for (let x = 0; x < width; x++) {
    pushIf(x, 0);
    pushIf(x, height - 1);
  }
  for (let y = 0; y < height; y++) {
    pushIf(0, y);
    pushIf(width - 1, y);
  }

  while (stack.length) {
    const p = stack.pop();
    const x = p % width;
    const y = (p - x) / width;
    data[p * 4 + 3] = 0; // make this background pixel transparent
    pushIf(x + 1, y);
    pushIf(x - 1, y);
    pushIf(x, y + 1);
    pushIf(x, y - 1);
  }

  // Soften the cut edge: pixels still opaque but very light get partial alpha,
  // which removes the faint white halo left around the soft drop shadow.
  for (let p = 0; p < width * height; p++) {
    const i = p * 4;
    if (data[i + 3] === 0) continue;
    const lum = (data[i] + data[i + 1] + data[i + 2]) / 3;
    if (lum > 232) data[i + 3] = Math.max(0, Math.round((255 - lum) * 6));
  }

  img.autocrop(0.0006, false);
  await img.writeAsync(path.join(OUT, out));
  console.log(`wrote ${out} (${img.bitmap.width}x${img.bitmap.height})`);
}

for (const job of JOBS) await process(job);
