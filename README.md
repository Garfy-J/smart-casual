# Smart Casual

Browser quiz game, plus a small Cloudflare Worker that serves it and keeps anonymous totals.

- `/` full game, 20 questions
- `/quick` five questions
- `/stats?key=...` private numbers
- add `#presenter` to the full game to show the right answers in a pitch

## Put it online
1. Cloudflare dashboard > Workers & Pages > Create > import this repository. Leave the build command empty and keep the deploy command `npx wrangler deploy`.
2. In the Worker's settings, add a secret named `STATS_KEY` with any long password.
3. Google Analytics: in analytics.google.com, create a property and a Web data stream for the site address, then copy the measurement ID (it starts with G-) into `GA_ID` at the top of `public/analytics.js`. In the stream's Enhanced measurement settings, switch off **Outbound clicks**: share links contain the player's nickname in code, and that option would send them to Google.
4. Optional: add your own domain under Domains & Routes. Do this before sharing in mainland China, and test it there.

## Two sets of numbers
- Google Analytics: sources, countries, devices and these events: `game_start`, `game_over`, `game_complete`, `share`, `share_studio_open`, `challenge_open`, `challenge_accept`. Visitors in Europe are asked first.
- `/stats`: our own anonymous totals. They also cover players Google misses, such as those in mainland China, using ad blockers or saying no to cookies.

No database to create: the totals live in a Durable Object that is set up on the first deploy.

Third party: `public/qr.js` is qrcode-generator by Kazuhiko Arase (MIT). Fonts are from Google Fonts under the SIL Open Font License.
