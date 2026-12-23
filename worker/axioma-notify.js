/* ============================================================
   Cloudflare Worker «axioma-notify»
   Принимает заявку с сайта (POST { text }) и шлёт её в Telegram.
   Секреты (Settings → Variables and Secrets): BOT_TOKEN, CHAT_ID
   ============================================================ */

const ALLOWED_ORIGIN = "https://obl1que.github.io";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400"
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: Object.assign({ "Content-Type": "application/json; charset=utf-8" }, CORS)
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    if (request.method !== "POST") return json({ ok: false, error: "method" }, 405);

    // Небольшая защита от чужих сайтов: браузеры подставляют Origin
    const origin = request.headers.get("Origin") || "";
    const okOrigin = !origin || origin === "null" || origin === ALLOWED_ORIGIN;
    if (!okOrigin) return json({ ok: false, error: "origin" }, 403);

    try {
      const data = await request.json();
      const text = String((data && data.text) || "").trim().slice(0, 3900);
      if (!text) return json({ ok: false, error: "empty" }, 400);

      const tg = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/sendMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: env.CHAT_ID, text: text, disable_web_page_preview: true })
      });
      const res = await tg.json();
      return json({ ok: !!res.ok }, res.ok ? 200 : 502);
    } catch (e) {
      return json({ ok: false, error: String(e) }, 500);
    }
  }
};
