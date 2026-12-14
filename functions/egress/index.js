export async function onRequest() {
  const out = {};
  try {
    const r = await fetch("https://ipinfo.io/json", { headers: { "User-Agent": "curl/8" } });
    out.ipinfo = await r.json();
  } catch (e) { out.ipinfo_error = String(e).slice(0, 120); }
  try {
    const r2 = await fetch("https://www.cloudflare.com/cdn-cgi/trace");
    const t = await r2.text();
    out.cf_trace = Object.fromEntries(t.split("\n").filter(l=>l.includes("=")).map(l=>l.split("=")));
  } catch (e) { out.cf_error = String(e).slice(0, 120); }
  return new Response(JSON.stringify(out, null, 2), { headers: { "content-type": "application/json" } });
}
