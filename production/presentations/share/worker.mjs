// Workers Static Assets can answer a byte-range request with the full film.
// Give browsers a seekable response even on a cold edge cache.
export default {
  async fetch(request, env) {
    const range = request.headers.get("Range");
    const response = await env.ASSETS.fetch(request);
    if (
      response.status !== 200 ||
      request.method !== "GET" ||
      new URL(request.url).pathname !== "/Presentations.mp4"
    )
      return response;
    const headers = new Headers(response.headers);
    headers.set("Accept-Ranges", "bytes");
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    const validator = request.headers.get("If-Range");
    if (
      !match ||
      (!match[1] && !match[2]) ||
      (validator && validator !== headers.get("ETag"))
    ) {
      return new Response(response.body, { headers });
    }
    const film = await response.arrayBuffer();
    const size = film.byteLength;
    const start = match[1]
      ? Number(match[1])
      : Math.max(0, size - Number(match[2]));
    const end =
      match[1] && match[2] ? Math.min(size - 1, Number(match[2])) : size - 1;
    if (start > end)
      return new Response(null, {
        status: 416,
        headers: { "Content-Range": "bytes */" + size },
      });
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(film.slice(start, end + 1), { status: 206, headers });
  },
};
