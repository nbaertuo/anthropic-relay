// Anthropic reverse proxy - EdgeOne Pages Function
export async function onRequest({ request }) {
  const url = new URL(request.url);
  const upstream = "https://api.anthropic.com" + url.pathname + url.search;
  const headers = new Headers(request.headers);
  headers.delete("host");
  const resp = await fetch(upstream, {
    method: request.method,
    headers,
    body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
    duplex: "half",
  });
  const out = new Headers(resp.headers);
  out.delete("set-cookie");
  return new Response(resp.body, { status: resp.status, headers: out });
}
