# Asilbek Abdugafforov, personal site

Next.js 16. Photos are in `public/`. All text is in `data/`, always in three languages: `l("English", "O‘zbekcha", "Русский")`.

| File | What is in it |
| --- | --- |
| `data/content.ts` | Story, projects, achievements, photos |
| `data/lab.ts`, `data/books.ts` | What the Lab and the Bookshelf show before you save something in `/admin` |
| `data/words.ts` | Buttons and headings |

English is at `/`, Uzbek at `/uz`, Russian at `/ru`. Blog posts stay in the language you write them in.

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

## Your private page: /admin

Open `/admin` and log in. There you can write long blog posts with photos and videos, add experiments to the Lab and books to the Bookshelf, and see your visitors. Nothing on the site links to this page.

The login and the password are `ADMIN_LOGIN` and `ADMIN_PASSWORD`. Set them in Vercel under **Environment Variables** and in `.env.local` on your computer. **Never write them in the code: this repository is public.** After 8 wrong passwords in 15 minutes an address has to wait. A new password logs everybody out.

- **Lab:** the animation is chosen by the words in your question. The list of words is in `lib/sketches.ts`.
- **Books:** the search looks in Project Gutenberg and Open Library. Both are free and need no key. Books in Project Gutenberg come with all of their pages. Newer books are protected by copyright, so only their name is filled in.
- Texts for the Lab and the Bookshelf are kept in the Upstash store, and book pages, photos and videos in the Blob store. On your own computer everything is in `.blog-data`.

## Visitors and views

Send `/stats` to the bot. It shows visitors and views for today, yesterday, 7 days, 30 days and all time, the most opened pages, and where people came from.

To switch it on, open your Vercel project, then **Storage**, and create an **Upstash for Redis** store (the free plan is enough). Connect it to the project and redeploy.

The same store keeps the likes of blog posts. Without it, the hearts are hidden on the live site. On your own computer likes are saved in `.blog-data`.

The site uses no cookies and keeps no addresses. Open `/?me` once on each of your own devices to keep your visits out of the numbers.
