# Dronacharya’s The Gym: website

## Add a photograph (2 steps)
1. Copy the photo into `public/images/` (folders: competitions, international, athletes, training, gym, coach, transformations).
2. Open `src/data/gallery.js` and add one line to `GALLERY`. Training-card photos go in `PROGRAM_PHOTOS`; gym interior photos go in `GYM_PHOTOS`; the coach photo is `IMG.coach`.

## Edit text, prices, FAQ
`src/data/content.js` (programs, prices, "why choose", FAQ), `src/data/knowledge.js` (chatbot answers), `src/data/reviews.js` (Google reviews).

## Put the website online (GitHub + Vercel)
1. Create a free account at github.com, then a new repository called `dronacharyas-gym`.
2. Install GitHub Desktop, choose File > Add local repository (this folder), then Publish repository.
3. Create a free account at vercel.com using "Continue with GitHub". Choose Add New > Project, pick the repository and click Deploy (Vercel detects Vite by itself).
4. Open the link Vercel gives you and test every page, button and form.
5. To change the site later: edit files, then Commit and Push in GitHub Desktop. Vercel republishes by itself.
6. A custom domain can be connected later in Vercel > Settings > Domains. Buying a domain costs money, so only do it when you decide to.
Never type passwords or keys into the files. Put them in Vercel > Settings > Environment Variables.

## Drona AI chatbot (website)
A real AI assistant: it reads the whole conversation and answers from the verified gym facts in `src/data/knowledge.js` (edit the facts there). After deployment it needs ONE thing: an Anthropic API key.
1. Create an account and key at console.anthropic.com (usage is billed by Anthropic; set a spend limit there).
2. Vercel > Settings > Environment Variables > add `ANTHROPIC_API_KEY` (optional: `CHAT_MODEL`). Redeploy.
The key stays on the server (`api/chat.js`) and is never in the website code. Until a key is added, the chatbot honestly says it is in "limited mode" and shows basic details plus a WhatsApp link.

## Instagram chatbot (`api/instagram.js`)
Flow: Instagram DM > bot (answers + quick buttons + website link) > website > Enquire Now > WhatsApp. NOT active until you do this:
1. Instagram account must be Professional (Business or Creator).
2. developers.facebook.com: create an app, add the Instagram messaging product, connect your account, generate an access token.
3. Permissions normally needed: instagram_business_basic and instagram_business_manage_messages (names can change, check Meta's current docs). Meta may require App Review and business verification before the bot can talk to the public.
4. Vercel environment variables: `IG_ACCESS_TOKEN`, `IG_VERIFY_TOKEN` (any secret word you choose), `SITE_URL` (your live website address).
5. In the Meta app > Webhooks: callback URL `https://YOUR-SITE/api/instagram`, same verify token, subscribe to `messages`.
6. Test by messaging the account from a different Instagram account. Meta only lets a bot reply to people who message first (within 24 hours).
Easier no-code alternative: Manychat (paid plans) using the same replies from `src/data/knowledge.js`.

## Google reviews
Quickest: paste real reviews into `src/data/reviews.js`, plus your Google Maps listing link in `GOOGLE.url`. Automatic: add `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` in Vercel and set `useApi: true`.

## Instagram links and live feed
The Instagram buttons (header, footer, Instagram section) go to Bhupender Sharma's profile; links live in `src/data/social.js`. The gym's own profile (@dronacharyathe.gym) stays in the Contact section, the footer and the Instagram section.
A live feed of recent posts is built (`api/instagram-feed.js`) but needs Instagram API access, so it is OFF and shows nothing fake. To switch it on:
1. The Instagram account must be a Professional account (Business or Creator). Personal accounts cannot use the API, and Instagram's old "Basic Display" API for personal accounts was shut down.
2. developers.facebook.com: create an app, add the Instagram API product (Instagram login), add the account as an Instagram tester, and generate a long-lived access token with the `instagram_business_basic` permission (menu names can change; check Meta's current docs).
3. Vercel > Settings > Environment Variables: add `IG_FEED_TOKEN`. Then set `useFeed: true` in `src/data/social.js` and redeploy.
4. The token expires after about 60 days and must be refreshed (Meta documents the refresh call).
Easier no-code alternative: a feed widget service such as Behold or Elfsight, pasted into the Instagram section.
