/* ============================================================
   Cloudflare Worker «axioma-notify»
   Принимает заявку с сайта (POST { text }) и рассылает её в:
   Telegram, email (Resend), ВК (сообщество «Аксиома - заявки»).

   Секреты (Settings → Variables and Secrets):
   BOT_TOKEN, CHAT_ID — Telegram-бот;
   RESEND_API_KEY, MAIL_TO, MAIL_FROM — почта;
   VK_TOKEN, VK_PEER_ID — сообщество ВК;
   MAX_TOKEN, MAX_USER_ID — бот в MAX (мессенджер max.ru).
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

async function sendTelegram(env, text) {
  const r = await fetch("https://api.telegram.org/bot" + env.BOT_TOKEN + "/sendMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: env.CHAT_ID, text, disable_web_page_preview: true })
  });
  const j = await r.json();
  if (!j || !j.ok) throw new Error((j && j.description) || "telegram error");
  return true;
}

async function sendEmail(env, text) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": "Bearer " + env.RESEND_API_KEY, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.MAIL_FROM || "Аксиома <onboarding@resend.dev>",
      to: [env.MAIL_TO],
      subject: "Новая заявка с сайта «Аксиома»",
      text
    })
  });
  const j = await r.json();
  if (!r.ok || !j || !j.id) throw new Error((j && j.message) || "email error");
  return true;
}

async function sendVk(env, text) {
  const body = new URLSearchParams({
    access_token: env.VK_TOKEN,
    v: "5.199",
    peer_id: env.VK_PEER_ID,
    random_id: String(Math.floor(Math.random() * 2147483647)),
    message: text
  });
  const r = await fetch("https://api.vk.com/method/messages.send", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString()
  });
  const j = await r.json();
  if (!j || j.error || !j.response) throw new Error((j && j.error && j.error.error_msg) || "vk error");
  return true;
}

async function sendMax(env, text) {
  const r = await fetch("https://platform-api.max.ru/messages?user_id=" + encodeURIComponent(env.MAX_USER_ID), {
    method: "POST",
    headers: { "Authorization": env.MAX_TOKEN, "Content-Type": "application/json" },
    body: JSON.stringify({ text })
  });
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.code || !j.message || typeof j.message === "string") {
    throw new Error((j && typeof j.message === "string" && j.message) || ("max error " + r.status));
  }
  return true;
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

      const jobs = [
        ["telegram", () => sendTelegram(env, text)],
        ["email", () => sendEmail(env, text)],
        ["vk", () => sendVk(env, text)]
      ];
      if (env.MAX_TOKEN && env.MAX_USER_ID) jobs.push(["max", () => sendMax(env, text)]);
      const results = await Promise.allSettled(jobs.map((job) => job[1]()));
      const channels = {};
      results.forEach((res, i) => {
        channels[jobs[i][0]] = res.status === "fulfilled" ? true : String((res.reason && res.reason.message) || res.reason);
      });
      const anyOk = results.some((res) => res.status === "fulfilled");
      return json({ ok: anyOk, channels }, anyOk ? 200 : 502);
    } catch (e) {
      return json({ ok: false, error: String(e) }, 500);
    }
  }
};
