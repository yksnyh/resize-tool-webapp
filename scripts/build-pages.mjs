import { spawnSync } from "node:child_process";
import { open, mkdir, readdir, rename, stat, unlink, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";

import { pagesBase } from "../react-router.config.ts";

const build = spawnSync(process.execPath, ["node_modules/@react-router/dev/bin.cjs", "build"], {
  env: { ...process.env, CONVERT_MULTIMEDIA_PAGES: "1" },
  stdio: "inherit",
});
if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const output = "build/pages-build";
const clients = join(output, "client");
const publish = join(output, "publish");
const toolDirectory = join(publish, pagesBase.slice(1, -1));
const assetDirectory = join(toolDirectory, "_large-assets");
const maxAssetSize = 25 * 1024 * 1024;
const sourceArchive = "oss/ffmpeg-core-0.12.10-source.zip";
const sourceCommit = "70417d87a69effa48183d32cce6271b268e681ac";
const sourceDownload = `https://raw.githubusercontent.com/yksnyh/resize-tool-webapp/${sourceCommit}/public/${sourceArchive}`;

await mkdir(dirname(toolDirectory), { recursive: true });
await rename(join(clients, pagesBase.slice(1, -1)), toolDirectory);
for (const name of await readdir(clients)) {
  // React Router writes an SPA fallback and a Vite manifest separately from the pre-rendered routes.
  if (name === "tools" || name === "index.html" || name === ".vite") continue;
  await rename(join(clients, name), join(toolDirectory, name));
}
await unlink(join(toolDirectory, sourceArchive));

const largeAssets = {};
for (const relativePath of await readdir(toolDirectory, { recursive: true })) {
  const asset = join(toolDirectory, relativePath);
  const entry = await stat(asset);
  if (!entry.isFile() || entry.size <= maxAssetSize) continue;

  const url = pagesBase + relativePath.replaceAll("\\", "/");
  const { size } = entry;
  const parts = [];
  await mkdir(assetDirectory, { recursive: true });
  const file = await open(asset, "r");
  try {
    let offset = 0;
    while (offset < size) {
      const part = `${Object.keys(largeAssets).length}-${parts.length}.bin`;
      const length = Math.min(maxAssetSize, size - offset);
      const { buffer, bytesRead } = await file.read(Buffer.alloc(length), 0, length, offset);
      if (bytesRead === 0) throw new Error(`Unexpected end of file: ${asset}`);
      await writeFile(join(assetDirectory, part), buffer.subarray(0, bytesRead));
      parts.push(part);
      offset += bytesRead;
    }
  } finally {
    await file.close();
  }
  await unlink(asset);
  largeAssets[url] = { size, parts };
}

await writeFile(join(assetDirectory, "manifest.json"), JSON.stringify(largeAssets));
await writeFile(join(publish, "_routes.json"), JSON.stringify({
  version: 1,
  include: Object.keys(largeAssets),
  exclude: [],
}));
await writeFile(join(publish, "_redirects"), [
  `${pagesBase.slice(0, -1)} ${pagesBase} 308`,
  `${pagesBase}${sourceArchive} ${sourceDownload} 302`,
  "",
].join("\n"));
await writeFile(join(publish, "404.html"), '<!doctype html><meta charset="utf-8"><title>404</title><h1>404</h1>\n');
