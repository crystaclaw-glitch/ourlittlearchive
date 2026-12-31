export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname !== "/api/wish") return env.ASSETS.fetch(request);
    if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });

    let data;
    try { data = await request.json(); } catch { return new Response("Bad request", { status: 400 }); }

    const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
    const name = clean(data?.name, 30);
    const wish = clean(data?.wish, 500);
    const song = clean(data?.song, 100);
    if (!name || !wish || !song) return new Response("Incomplete", { status: 400 });

    const res = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text: `🎆 Wish baru dari website!\n\nDari: ${name}\n\n${wish}\n\n🎵 Lagu: ${song}`,
      }),
    });
    if (!res.ok) {
      console.log("Telegram error", res.status, await res.text());
      return new Response("Gagal kirim", { status: 502 });
    }
    return Response.json({ ok: true });
  },
};
