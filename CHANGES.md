# What changed from v42 to v43

- Bella is the manager. She can rearrange the ice cream case, make shelves, sort and line up flavors, reorder the home page, the cookbook, the collections and menus, and put it all back when Shawn changes her mind. She can also give a rundown of what is in progress and what needs doing.
- Shawn can do the same by hand on the new Arrange page (the menu, or Rearrange under the case). Nothing there can delete a recipe, and the arrangement is part of her backup.
- Recipes that Bella makes up, and copies of the originals, now have the same step-by-step as the first batch: the counter, short lines to tap, and a picture for each step.
- Flavor cards show just the name. What it is comes up when she opens it.
- New sounds from the ice cream shop: a scoop through the tub, a pint lid, cone crunch, whipped cream, paddles churning, a spoon on the dish, somebody whistling. The plops stayed. The prize chimes are gone.

# What changed from v41 to v42

- Bella runs the whole app by voice: any page, back and close, any cooking step by number or name, scrolling, every button, search boxes, the game. What she taps lights up. Erasing, sending, sharing and printing still need a real tap.
- Bella and Shawn can make up a recipe together. Bella asks what she's after, suggests ideas, and saves it with the full method, allergens and a note that it's an untested first try.
- Bella takes dictation. She writes what Shawn says into the batch journal, the business plan or any box, and it saves by itself.
- Half-written notes and recipes are kept too, even if the app is closed in the middle.
- "What's the next step?" turns the page now. She had been repeating the same step.
- The app greets Shawn (that spelling) by name, and so does Bella. The gift itself still says Mom.

# What changed from v40 to v41

- Bella is on. Mom taps the blue scoop and talks, and the read-aloud buttons use her voice. If she can't be reached, the phone's own voice reads instead.
- Midnight Mint is a full recipe now, not just an idea: fresh peppermint custard, two dark chocolates, 12 steps, its own drawings, and a scoop with a mint sprig and a chocolate curl.

# What changed from v39 to v40

- Little happy sounds when she taps: chimes for finished steps, notes that climb as she checks off ingredients, sprinkles, the shop bell, cracking glass and a cheer at the end. They are made on the phone, only start from a tap, and never play over the read-aloud voice. There is an off switch in the handbook and in the menu inside a recipe.
- A tap she can feel on phones that let web apps do that. Newer iPhones do not.
- Every recipe now goes through the same motions as the first batch: its own ingredients drawn on the counter, short lines to tap, and a picture that answers. The recipes themselves are unchanged, and a check compares every friendly step with the original.
- Ice Cream Brûlée is written for four 10-ounce ramekins. It bakes for 50–60 minutes, with the first check at 45. The numbers for 4-ounce ramekins are in the notes.

# What changed from v38 to v39

- Bella is coming soon. The blue scoop stays in the tab bar and says so when tapped. Nothing contacts ElevenLabs, and the read-aloud buttons use the phone's own voice.
- The Home Screen icon is a larger cherry-topped cone on powder blue, with no words. The add page (add/) always shows the newest icon, because it is never kept offline.
- The picture for text-message previews points at the new address.

# What changed from v37 to v38

- The Business plan button on the home page and the Business plan card on the Business page open the planner again, the way they did in v36. In v37 they had been pointed at the game.
- The game has its own card in both places, and the planner page has a "Play it as a game" row.
- The brand book has its "rest of the Churned universe" list back, along with the new pictures.
- Bella opens the planner when Mom asks for the business plan, and the game when she asks for the game.
- On the smallest phones, the pictures on the home page buttons no longer sit on top of the words.
- On shorter screens, the cherry's stem no longer crosses "Life is better with a cherry on top."
- New checks: the planner keeps its buttons and all of its parts, and a plan written by hand comes through a whole game unchanged.

# What changed from v36 to v37

## New: Bella, the voice helper

- A blue scoop in the middle of the tab bar, and at the top of every recipe. Tap it and talk.
- She opens pages, reads recipes and your letter, moves through the steps, sets timers, adds to the shopping list and answers from the handbook. She knows what is on the screen.
- Every read-aloud button uses her voice, with the exact words on the page. A speaker button sits beside each cooking step, and the step being read lights up. The phone's own voice takes over if hers can't.
- An on/off switch and a plain note on privacy in the handbook.

## New: The Road to Opening Day

- A board game version of the business plan. A silver trailer drives through eight flavors to the shop, with a wheel to spin, surprises, paydays, taste tests about her own recipes, and a ribbon to cut at the end.
- Eight stops fill in the real plan. "Decide later" leaves a part blank for the planner.
- Your trailer, cart, shop, team and uniform are in it. She dresses the team, and the uniform turns into an ice cream cone.
- Her place is saved. She can drive it again without losing the plan.

## Also changed

- The planner has an eighth part, The team.
- The trailer and cart drawings in the plan match your pictures, and the brand book shows the trailer, the cart, the inside of the shop, the team and the uniform.
- Backups include the game and the team. Backups from v34, v35 and v36 still load.

## Files

| File | Change |
| --- | --- |
| `dist/js/voice.js`, `dist/css/voice.css`, `dist/voice/` | New: Bella |
| `dist/js/game.js`, `dist/js/gameart.js`, `dist/css/game.css` | New: the game |
| `dist/img/trailer.webp`, `cart.webp`, `inside.webp`, `uniform.webp` | New: from your pictures |
| `tools/test-voice.mjs`, `test-game.mjs`, `mock-voice.mjs`, `voice-agent.json`, `tools/voice/` | New: checks, a record of the assistants, and the library's build |
| `dist/index.html`, `dist/sw.js` | Load and save the new files |
| `dist/js/core.js`, `guide.js`, `pages.js`, `business.js`, `app.js` | Make room for both |
| `tools/`, `validate.mjs`, `README.md` | Checks and notes |

The recipes and your words are the same.

# What changed from v35 to v36

## New: Ice Cream Brûlée

- Its own section, with your logo. Tap the glass three times and it cracks.
- The recipe: the vanilla bean custard gram for gram, one strip of orange zest, glass sugar on top, a maraschino cherry and a raspberry, Raspberry Ripple's sauce on the side.
- 15 guided steps with their own pictures, a jiggle check, and a finish where she cracks it.
- A card on the home page, a spot in the case, a filter in Flavors, a menu board called The Brûlée Bar that wears the brûlée logo, its own costs and price, a base in the flavor lab, and a page in the brand book.

## Fixed

- With the phone sideways, or on a big screen, the white panel behind the cooking steps could end before the steps did. Now the steps scroll on their own beside the picture.
- The next line to tap slides up after the picture has finished moving, not during.

## Also changed

- The picture and title people see when you text the link.
- Menu templates that start on a cream background now stand out from the page.

## Files

| File | Change |
| --- | --- |
| `dist/js/brulee.js`, `dist/css/brulee.css`, `tools/test-brulee.mjs` | New |
| `dist/icons/for-mom.jpg` | New. Replaces `dist/icons/share.png` |
| `dist/index.html`, `dist/christmas/index.html`, `dist/sw.js` | Load and save the new files, new link preview |
| `dist/js/art.js`, `scenes.js`, `core.js`, `guide.js`, `pages.js`, `business.js`, `app.js` | Make room for the brûlée |
| `dist/css/guide.css` | The sideways fix |
| `tools/`, `validate.mjs`, `README.md` | Brûlée checks and notes |

The 25 v34 recipes, your words, and the shape of the saved data are the same. Backups from v34 and v35 still load.

# What changed from v34 to v35

v35 is a rebuild of the app around the same recipes, words and saved data. v34 kept its live code inside one `index.html`, next to several older script files that no longer ran. v35 splits that into small files that all run.

## Carried over unchanged

| v34 | v35 |
| --- | --- |
| Recipe database inside `dist/index.html` (28 entries) | `dist/js/recipes.js`, checked word for word by `tools/test-recipes.mjs` |
| `dist/legacy-data.js` | `dist/js/legacy-data.js` |
| `dist/recipe-voices.js` (25 recordings listed) | `dist/js/recipe-voices.js`, same list |
| `.openai/hosting.json` | Same file |
| Your letter, dedication, Constitution and brand lines | `dist/js/gift.js`, `dist/js/pages.js` |
| Saved data: `churned.state.v1`, the `churned` database, `churned.creamery.v1` import | Same names, same shape, with new fields added |

## New in `dist`

- `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll`
- `js/art.js`, `js/scenes.js`, `js/core.js`, `js/gift.js`, `js/guide.js`, `js/pages.js`, `js/business.js`, `js/app.js`
- `css/churned.css`, `css/scenes.css`, `css/gift.css`, `css/guide.css`, `css/business.css`
- `fonts/fredoka.woff2`, `fonts/nunito.woff2` and their licenses
- `img/storefront.webp`, `img/pint.webp`, `img/team.webp`, `img/tub.webp`, made from the pictures you attached
- `icons/` (five images), drawn from your logo
- `christmas/index.html`, which now passes old gift links to the new app

## Retired

- `app.js`, `batches.js`, `recipes.js`, `reserve.js`, `studio.js`, `styles.css`, `welcome.js`: not used by v34's live page
- `narration-index.js`: an empty list in v34
- `christmas/gift.css`, `christmas/gift.js`, `christmas/manifest.webmanifest`: the gift is part of the app now
- `extract_cookbook.py`, `tools/narrate.mjs`: they made the old PDF text and paid recordings, and are still in your v34 ZIP

## Tests

| v34 | v35 |
| --- | --- |
| `test-studio.mjs` | `tools/test-data.mjs`, `tools/check-browser.mjs` |
| `tools/test-recipe-cards.mjs` | `tools/test-recipes.mjs` |
| `tools/test-quick-vanilla.mjs` | `tools/test-guide.mjs` |
| `tools/test-recipe-audio.mjs` | `tools/test-audio.mjs` |
| `tools/test-christmas-entry.mjs`, `tools/test-present-gesture.mjs` | `tools/test-gift.mjs`, `tools/check-browser.mjs` |
| `tools/test-install.mjs`, `validate.mjs` | `validate.mjs`, `tools/check-browser.mjs` |
| `tools/check-layout.mjs` | `tools/check-browser.mjs` |
| none | `tools/test-business.mjs` |
