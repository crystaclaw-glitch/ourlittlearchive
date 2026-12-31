# Light Up 2027

1. Taruh `fireworks.mp4` di folder `public/` (maksimal 25 MiB).
2. Jalankan di folder ini:

```
npm install
npx wrangler login
npx wrangler deploy
npx wrangler secret put TELEGRAM_BOT_TOKEN
npx wrangler secret put TELEGRAM_CHAT_ID
```

3. Pastikan kamu sudah menekan /start di chat bot kamu, lalu coba kirim wish dari website.

Tes lokal: salin `.dev.vars.example` jadi `.dev.vars`, isi nilainya, lalu `npm run dev`.
Jangan menaruh token di `index.html` atau `wrangler.jsonc`.
