export async function onRequest({ request, env, next, waitUntil }) {
  if (request.method !== "GET" && request.method !== "HEAD") return next();

  const url = new URL(request.url);
  const partsDirectory = new URL("./_large-assets/", new URL("/tools/convert-multimedia/", url));
  const manifestResponse = await env.ASSETS.fetch(new URL("manifest.json", partsDirectory));
  if (!manifestResponse.ok) return next();

  const manifest = await manifestResponse.json();
  const asset = manifest[url.pathname];
  if (!asset) return next();

  const headers = new Headers({
    "Cache-Control": "no-transform",
    "Content-Length": String(asset.size),
    "Content-Type": "application/wasm",
  });
  if (request.method === "HEAD") return new Response(null, { headers });

  async function* readParts() {
    for (const part of asset.parts) {
      const response = await env.ASSETS.fetch(new URL(part, partsDirectory));
      if (!response.ok || !response.body) throw new Error(`Cannot read asset part: ${part}`);
      yield* response.body;
    }
  }

  const { readable, writable } = new FixedLengthStream(asset.size);
  waitUntil(ReadableStream.from(readParts()).pipeTo(writable).catch((error) => {
    console.error(`Failed to stream ${url.pathname}`, error);
  }));
  return new Response(readable, { headers });
}
