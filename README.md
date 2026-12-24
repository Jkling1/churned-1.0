# Churned.

Mom's Christmas gift, and the creamery that comes after it. Version 39.

The app opens as a wrapped present, walks her through six gift pages, brings her to Batch No. 001 (Madagascar Vanilla Bean) one step at a time, and then opens the shop: 26 ice cream recipes, Ice Cream Brûlée, 2 flavor ideas, a recipe laboratory, menu boards, costs, a batch journal, a business plan and a board game version of that plan.

It is plain HTML, CSS and JavaScript. There is nothing to build and nothing for Mom to sign in to. It uses no outside service, and it works without the internet once it's installed.

## Look at it on your computer

From this folder:

    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

Then open http://127.0.0.1:8080/ in a private window, so it starts wrapped.

## Where it's live

https://jkling1.github.io/churned-1.0/

GitHub Pages serves it from the `gh-pages` branch of `Jkling1/churned-1.0`. That branch holds exactly what is in `dist`. The `main` branch holds this whole project.

To update it, change `dist`, run `node tools/stamp.mjs https://jkling1.github.io/churned-1.0/`, copy the contents of `dist` over the `gh-pages` branch, and push.

churntup.com is not connected yet. It is registered at GoDaddy, and its DNS there will need these records, plus a `CNAME` file containing `churntup.com` on the `gh-pages` branch:

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | jkling1.github.io |

The older copy at https://jkling1.github.io/Hello-world/ is separate. Each web address keeps its own saved recipes and notes, so pick one address for each phone and stay with it. The handbook's Back up and Restore can move everything from one to the other.

`.openai/hosting.json` is carried over from v34. It links this project to the ChatGPT site it was hosted on before. v34's README says that site was private to the owning ChatGPT account, so other people could not open it.

## Put it online somewhere else

Everything Mom needs is inside `dist`. Upload the contents of that folder (not the folder itself) to any static host.

On GitHub Pages: make a repository, put the contents of `dist` at its top level, then choose Settings, Pages, Deploy from a branch. It works at a domain root or in a folder such as `yourname.github.io/churned/`. Before you upload, run this once with your real address, so the picture shows when you text the link:

    node tools/stamp.mjs https://yourname.github.io/churned/

On a free GitHub plan the repository has to be public. The page asks search engines not to list it, but anyone who has the link can open it.

## Set up Mom's iPhone

1. Open the link in Safari on her phone.
2. Tap Share, then Add to Home Screen. On newer iPhones, Share is under the three dots next to the address bar. If you see Open as Web App, leave it on.
3. Open it once from the new icon while the phone is online, so the offline copy can finish saving. Stop at the box. It stays wrapped until someone opens it.

Apple keeps the Home Screen icon separate from Safari. What you do in Safari does not carry over, so the icon always starts wrapped, and notes she saves in Safari will not appear in the icon. Have her use the icon.

If an earlier Churned is already on her phone from the same address, it updates itself the next time it opens online, keeps what was saved, and starts wrapped. The picture on an old icon stays the old one until you remove the icon and add it again, which also clears what was saved in it.

If you opened the gift from the icon while testing, go to The handbook, then Rewrap the gift. That erases everything saved in that copy.

## Files you can add back

These were in the v34 ZIP and were not part of the text file this version was made from. Drop them in at the same paths and the app finds them within a day. Nothing is missing on screen without them.

| File | What it turns on |
| --- | --- |
| `dist/christmas/audio/christmas-welcome.mp3` | A "Listen to Jordan" button on the first page. It plays only when tapped. |
| `dist/audio/recipes/*.mp3` (25 files) | "Listen to method" on full batches. Without them the phone's own voice reads the method. |
| `dist/assets/CHURNED_Cookbook.pdf` | A link to the printed cookbook in the handbook. |

The recordings and the PDF describe the recipes as they were in v34. Those recipes have not changed. Ice Cream Brûlée is newer than both, so it has no recording and isn't in the PDF.

## Bella, the voice helper

She works from the GitHub address, with no domain and no key. Your ElevenLabs account only answers calls that come from this site's address, so nothing secret is in the code. To turn her off, set `on:false` at the top of `dist/js/voice.js`, stamp, and publish; the read-aloud buttons then use the phone's own voice.

She can run the whole app by voice: open and close pages, go to any cooking step, scroll, tap any button, fill in boxes, play the game, and make up new recipes with Shawn. She won't erase, send, share or print anything; those need a real tap. The owner's name is one line, `OWNER`, at the top of the saving code in `dist/js/core.js`.

Mom taps the blue scoop in the middle of the tab bar, or at the top of a recipe, and talks. Bella can open pages, read recipes and your letter out loud, move through the cooking steps, set timers, work the shopping list and look things up in the handbook. The speaker buttons ("Read method aloud" and the one beside each step) use the same voice. It's the ElevenLabs voice called Bella, the name your v34 credits for the 25 recipe recordings.

She runs on two ElevenLabs assistants in your account, named "Churned: Bella, the voice helper" and "Churned: read aloud". `tools/voice-agent.json` is a full record of both: her instructions, her voice, her limits, and the 19 things she can do.

| | Talking to Bella | Read aloud |
| --- | --- | --- |
| A day | 40 conversations | 150 parts (each step of a method is one part) |
| At once | 2 | 3 |
| Longest | 20 minutes, or 3 minutes of silence | 2½ minutes |

- **There is no key in the app.** The assistants are public, but they only answer when Churned is opened from `churntup.com` or `jkling1.github.io`. If you move the app to another address, add that address in ElevenLabs: open each assistant, then Security, then Allowlist.
- **It uses your ElevenLabs plan's minutes.** The app's link is public, so anyone who has it can talk to her. The daily limits above are there for that.
- **Her words come from the app.** Amounts, times and temperatures are read from the recipe on the screen, at the batch size on the screen. For read-aloud, the app sends the exact words, and if anything different comes back it stops and uses the phone's voice.
- **When she can't talk** (no internet, over a limit, switched off in the handbook), the read-aloud buttons use the phone's own voice.
- **Privacy.** Nothing listens until Mom taps, and the first tap tells her Bella is an AI voice. ElevenLabs is set not to record sound and to delete transcripts after 7 days.
- **To change her voice,** open each assistant in ElevenLabs and pick another one. Nothing in the app needs to change.

`dist/voice/elevenlabs.js` is ElevenLabs' own library (MIT license). It is only downloaded onto the page when she taps. `tools/voice/build.mjs` rebuilds it if you ever want a newer one.

## The Road to Opening Day

A board game version of the business plan, at `#game`. It sits beside the planner and doesn't replace it: the Business plan button on the home page and the card on the Business page open the planner at `#plan`, and the game has its own card in both places.

Forty spaces run through eight flavors, and every fifth space is a stop for one part of the plan: the idea, the shop, the team, the guests, the menu, the price, the date and the dream. Both save to the same plan. If she already wrote a part in the planner, the game starts with her answer, and it only changes if she picks something else. The money, the regulars and the luck are pretend. Paydays are worked out from her own recipe costs and scoop price.

The trailer, cart, uniform, shop and team come from your pictures. The photos are cropped and resized, not redrawn. The driving trailer, the cart and the uniform on the board are vector drawings made to match them.

The planner has everything it had before, plus a part for the team.

## Ice Cream Brûlée

Its section is `#brulee`, and everything about it is in `dist/js/brulee.js` and `dist/css/brulee.css`. The logo is redrawn as vector art from the picture you sent, so it stays sharp at any size and the glass can crack.

The custard is Madagascar Vanilla Bean's, gram for gram, plus one 2-inch strip of orange zest. The raspberry sauce is Raspberry Ripple's. A full batch fills four 10-ounce ramekins about three-quarters full, and bakes for 50–60 minutes at 300°F. A note on the recipe gives the numbers for eight 4-ounce ones.

Nobody has baked this exact recipe yet. The oven, water-bath and sugar steps follow published crème brûlée recipes, and other published custards made with part milk set at about this many yolks. Make one batch before you serve it to guests.

| Part | Where it comes from |
| --- | --- |
| 300°F oven, 170-175°F middle, 1 teaspoon of sugar each, flame 2 inches away | [America's Test Kitchen](https://www.americastestkitchen.com/recipes/528-classic-creme-brulee) |
| 5 yolks to about 3 cups of dairy, eight 4-ounce ramekins | [Sally's Baking](https://www.sallysbakingaddiction.com/creme-brulee/) |
| 300°F, 55–60 minutes for deeper 7- to 8-ounce ramekins, 30 for shallow ones | [From A Chef's Kitchen](https://www.fromachefskitchen.com/classic-creme-brulee-two/) |
| Orange zest steeped in the cream (4 whole oranges for a full orange flavor, so one strip is a hint) | [Fifteen Spatulas](https://www.fifteenspatulas.com/orange-scented-creme-brulee/) |
| Brûlée that sets with half milk and half cream | [Pierre Hermé, translated](https://www.cuisinedaubery.com/pubaccess/pierrehermesvanillacremebrule.pdf) |
| Edges set, middle jiggles | [Cook's Illustrated](https://www.americastestkitchen.com/cooksillustrated/how-tos/5557-knowing-when-puddings-and-custards-are-done) |

## After you change anything in `dist`

    node tools/stamp.mjs

This updates the version in `sw.js`. Without it, phones that already have Churned keep showing the old copy.

## Checks

    node tools/test-all.mjs        recipes, guide, gift, audio, saved data, costs, voice, game, package
    node tools/check-browser.mjs   the whole app in a browser engine, needs Playwright

| Check | What it proves |
| --- | --- |
| `test-recipes.mjs` | Every quantity, step, temperature, time and note in the v34 recipes still matches v34 exactly (`tools/v34-recipes.json`). |
| `test-brulee.mjs` | The brûlée uses the ice cream's custard and Raspberry Ripple's sauce, scales properly, and never mentions an ice cream machine. |
| `test-guide.mjs` | The friendlier vanilla and brûlée wording keeps every number, and all 26 guides render. |
| `test-gift.mjs` | Your words are all there, and the gift is never forced on someone who already opened it. |
| `test-audio.mjs` | Recordings are matched to the right recipes and only play on a tap. |
| `test-data.mjs` | v34 records and older backups still load, and a backup survives a round trip. |
| `test-business.mjs` | Every ingredient has a price and the sums are right. |
| `test-voice.mjs` | Every line she can read is plain words at every batch size, everything she can do works, and no key is in the app. |
| `test-game.mjs` | 400 whole games with random luck. Each one ends, and the plan holds exactly what was decided. A plan written by hand comes through the game unchanged unless she picks something new. |
| `validate.mjs` | Every file the page uses is saved for offline, and no link is dead. |
| `check-browser.mjs` | Gift to first scoop to brûlée to business plan at 375, 390, 430 and desktop widths, a 320 sweep, sideways, offline, updates, reduced motion, Bella, and the game played to the end at five sizes. |

v34's `validate.mjs` failed because it looked for `recipes.js`, `app.js` and the PDF in the offline list after the live app had moved inside `index.html`. The new one follows what the page really loads, and treats the recordings and the PDF as optional files that are saved after first use.

The browser check runs in Chromium. The gift, the vanilla and brûlée guides and the main pages were also looked at in WebKitGTK, the same engine family as Safari. Neither one is a real iPhone.

The voice checks talk to a stand-in for ElevenLabs (`tools/mock-voice.mjs`), so they are free and make no calls. Her answers were checked separately with eleven tests inside ElevenLabs. A live call from the app can only be made from its real address, so try that on your phone.

## Where things are

| Path | What it holds |
| --- | --- |
| `dist/index.html` | The page itself |
| `dist/js/recipes.js` | Recipes and collections, copied from v34 |
| `dist/js/gift.js` | The unwrapping, the certificate, the letter |
| `dist/js/guide.js` | Step-by-step cooking, thermometer, timers |
| `dist/js/steps.js` | The friendly steps and ingredient drawings for every other recipe |
| `dist/js/sounds.js` | The little sounds, made on the phone, and taps she can feel where the phone allows it |
| `dist/js/organize.js` | Arranging the case, shelves and page order, with undo |
| `dist/js/pages.js` | Home, flavors, recipes, journal, laboratory, shopping, handbook |
| `dist/js/business.js` | Business plan, menus, costs, brand book |
| `dist/js/brulee.js` | Ice Cream Brûlée: the logo, the recipe, its steps and pictures, its page |
| `dist/js/game.js`, `gameart.js` | The Road to Opening Day, and its drawings |
| `dist/js/voice.js` | Bella: how she says things, what she can do, reading aloud, the call panel |
| `dist/voice/` | ElevenLabs' library and its license |
| `dist/js/core.js` | Saving, scaling, shopping list, timers |
| `dist/js/art.js`, `scenes.js` | The logo, every scoop, the kitchen drawings |
| `dist/js/app.js` | Moving between pages, taps and swipes, start-up |
| `dist/christmas/` | Passes old gift links along to the new app |
| `tools/bundle.mjs` | Packs the app into one HTML file for a preview |

## Good to know

- Saved recipes, notes, photos and plans stay on the phone. They do not sync. The handbook has Back up and Restore.
- Timers count down while the app is open. If the phone is locked, the timer is still right when she comes back, but it cannot ring.
- Ingredient prices for eggs, milk, sugar, strawberries, bananas, lemons and coffee start at the U.S. average for November 2026 from the Bureau of Labor Statistics. The others are estimates. She can tap any price and change it.
- The lettering is Fredoka and Nunito, both under the SIL Open Font License. The licenses are in `dist/fonts`.
