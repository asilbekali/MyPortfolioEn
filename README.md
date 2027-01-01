# Asilbek Abdugafforov, personal site

Next.js 16. All text lives in `data/content.ts`; photos are in `public/`.

```bash
npm install
npm run dev      # http://localhost:3000
```

## Connect the Telegram bot

The bot does two jobs: it sends you messages from the contact form, and it publishes your `/post` messages to the blog.

1. In @BotFather, send `/revoke` and choose your bot to get a fresh token.
2. Push the code and deploy it on Vercel.
3. In the Vercel project, open **Storage**, create a **Blob** store with public access and connect it to the project.
4. In **Settings, Environment Variables**, add `TELEGRAM_BOT_TOKEN` with the new token. Redeploy.
5. On your computer, copy `.env.example` to `.env.local`, put the same token there, then run
   `npm run bot:setup -- https://your-site-address`
6. Open the bot and press **Start**. It answers with your Telegram ID. Add it in Vercel as `TELEGRAM_OWNER_ID` and redeploy.

Until step 6 is done the contact form tells visitors to write to you on Telegram directly.

With your own domain, also add `NEXT_PUBLIC_SITE_URL`, for example `https://example.uz`, and run step 5 again with that address.

## Writing posts

| In the bot | What happens |
| --- | --- |
| `/post My title`, then text on the next lines | A text post |
| Photo, several photos or a video with `/post ...` in the caption | A post with media |
| Edit the message in Telegram | The post on the site changes |
| `/delete 123` | The post is removed |

Videos can be up to 20 MB. That is Telegram's limit for bots.
Only the account in `TELEGRAM_OWNER_ID` can publish.

## Visitors and views

Send `/stats` to the bot. It shows visitors and views for today, yesterday, 7 days, 30 days and all time, the most opened pages, and where people came from.

To switch it on, open your Vercel project, then **Storage**, and create an **Upstash for Redis** store (the free plan is enough). Connect it to the project and redeploy.

The site uses no cookies and keeps no addresses. Open `/?me` once on each of your own devices to keep your visits out of the numbers.
