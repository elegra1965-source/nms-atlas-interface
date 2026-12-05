# ATLAS — No Man's Sky AI Interface

**Live:** [atlas.nomansskyhub.app](https://atlas.nomansskyhub.app)

A voice-first AI companion themed on *No Man's Sky*. Speak to the Atlas and it speaks back, with a live HUD around it: the current expedition, real community-charted worlds, your local weather and lore from across the universe. Free for everyone with no key: the NMS Archive answers No Man's Sky questions from built-in lore and the live NMS Wiki (in English), at no cost. Add your own Anthropic API key and ATLAS becomes a true AI that can talk about anything, in your language.

Part of the [No Man's Sky Hub](https://nomansskyhub.app) family of fan tools.

![ATLAS interface: the orb, live HUD panels and transmission log](screenshots/01-interface.jpg)

**Contents** — long sections are folded; tap to open.

- [Highlights (v4.5)](#highlights-v45)
- [New here? Take the tour](#new-here-take-the-tour)
- [Where the code is](#where-the-code-is)
- [Using this code?](#using-this-code)
- [Licence](#licence)
- [Credits](#credits)

<!-- folded -->

## Highlights (v4.5)

<details>
<summary>▸ Tap to open</summary>

- **Expedition alerts and Traveller ID.** 🔔 EXPEDITION ALERTS under the countdown turns on new-expedition / ends-in-24h notifications from ATLAS itself, in your language (`nms-push.js`; sent by the Weather station's alert server), and ATLAS greets you by the Traveller ID name saved on the Hub.
- **Atlas Codex:** ask how to craft or refine anything, where to find it, or what an item is used for — real recipes and sources read live from the [No Man's Sky Wiki](https://nomanssky.fandom.com), no API key needed
- **Expedition guide:** every milestone of the current expedition by phase, with hints and rewards
- **Voice in, voice out**, with wake word, continuous mode, hold-to-talk and interruptions
- **Long-term memory** of what you tell it about yourself, stored only in your browser
- **Community Research, live.** The ticker shows the Space Anomaly's Community Research tier and progress (e.g. *Tier 2 of 2 — 41%*), the same figure as Hello Games' [Galactic Atlas](https://galacticatlas.nomanssky.com/poi/community-research) sidebar, and you can ask ATLAS *"what's the community research at?"*, with or without a key.
- **Live expedition ticker and countdown** from the official Galactic Atlas feed. It finds new expeditions by itself
- **Galactic Alliances tile** with the live top 5 in the left panel (on phones it sits where the Visual Archive was; both archives now share one tile)
- **Live alliance leaderboard ticker** under the expedition ticker: the top 10 Galactic Alliances with members, stations and 24-hour changes, plus where your own alliances rank. Leaderboard courtesy of [Voyager's Haven](https://havenmap.online), built by [u/IAmThe-Ekimo-1920](https://www.reddit.com/user/IAmThe-Ekimo-1920/)
- **Real worlds in the System Scan, straight from the game.** Voyager's Haven picks a random player-charted system; [NMS Almanac](https://nmsalmanac.com) (by Borjomi) then fills in what the game itself says about it: system and planet names, star, race, economy, conflict, biome, weather, sentinels, flora, fauna, and the Almanac's picture of the planet. Each ⟳ picks another system and a random planet in it. The portal address (glyphs + hex) points at that exact planet, and **◈ SHOW ON GALACTIC MAP** takes you there. If the Almanac doesn't know a system, the scan falls back to Haven's own data; if a traveller uploaded a photo to Haven, it shows too. Credited under the scan: *Data: NMS Almanac* (links to the planet's Almanac page) and *Charted by … via Voyager's Haven*. Almanac answers come through the Galactic Map's cached Almanac lookup, so the Almanac key never reaches the browser.
- **Captions that fit.** The glyph + English captions while ATLAS speaks always show whole lines (never half a line). While they're up, the question bar and quick chips step aside, and the orb (then the glyph line) shrinks on short screens, so all 3 English lines always show. The box closes 1 second after the last word (or straight away on End Transmission / an orb tap), and the question bar fades back in. The Transmission Log bar then glows and says *◂ Full transmission saved here* for a few seconds, so you know where the whole answer went.
- **Big log window.** The **⤢** button on the Transmission Log bar (or, on phones, a tap on the log) opens the whole log in a big, easy-to-read window. Press and hold to select any text, tap **⧉** to copy one message, or **⧉ Copy all**. While it's open, *Select all* only takes the log, not the whole page. **✕**, Close, the phone's Back button or tapping outside only close the window; nothing is deleted (that's ⌫ Purge).

  <img src="screenshots/08-log-window.jpg" alt="The Transmission Log open in its big window on a phone, with a copy button on each message" width="300">
- **Galactic Alliances.** Between expeditions the countdown panel becomes an alliances briefing. Log up to three of your own alliances and ATLAS knows who you fly with
- **Phone-friendly**, with arrows that show when a tile strip scrolls sideways
- **Calm mode.** A small **Calm** switch in the bottom-left corner swaps the patterned and image backgrounds for a plain dark one, for anyone who finds the page busy. It's shared across the whole No Man's Sky Hub family (one switch turns it on for every site) and lives in `atlas-nms-assistant/calm.js`.
- **Your language.** The 🌐 button switches the page between English, Español, Deutsch, Nederlands, Polski, Français, Português (Brasil), Italiano, Русский, Українська, 简体中文, 日本語 and 한국어. With your own key, ATLAS answers in your language, and the voice and microphone use it too (free voices built into your device; if it has none for your language, ATLAS says so and speaks English). Answers from the free NMS Archive stay in English, with a note saying so. The choice is shared by the whole No Man's Sky Hub family: pick it once and every site follows (a small cookie on `.nomansskyhub.app`; when you pick a language, an anonymous count of which one is sent to the site's cookie-free GoatCounter stats, so we can see which languages people use). On a first visit the page offers your phone's language once instead of switching by itself. Names, glyphs and portal addresses stay as they are. It lives in `atlas-nms-assistant/lang.js` (the same file on every site), with one small pack per language in `lang/` and a font for Polish letters in `fonts/`.
- **Always the newest version.** An installed app on a phone isn't reloaded when you switch back to it, so it could keep showing an old version until it was closed and reopened. Now, each time you come back to it (and every 30 minutes while it stays open), it checks for a new version. If one is live, a small bar says “New version ready · tap to update”, in your language. One tap reloads in place; × hides it. It never reloads by itself, so nothing you're in the middle of is lost. It lives in `nms-update.js`, the same file on every site. ATLAS now turns on its own offline/update worker (`sw.js`) for everyone, not only when alerts are on, so this works here too.
- **⟳ Refresh.** In the installed app there's no browser reload button (and pull-to-refresh doesn't work everywhere), so a small ⟳ button sits next to the language button. Tap it and it checks for a new version and reloads in place, on the same view. It only shows in the installed app. After a big batch of updates, the first open on that day says “✓ Updated · that's the last update today”, so nobody wonders if more pop-ups are coming. The old nms-atlas-interface-ai.netlify.app address now sends search engines here with a permanent (301) redirect.
- **Share on Discord.** Under the expedition countdown the share row is X, Reddit and Discord (it replaced Copy link). Discord has no share link, so the button copies a short message with the link, says “Copied — paste it in any server or DM” and opens Discord so you pick where to post it.

  <img src="screenshots/06-update-bar.jpg" alt="The update bar at the bottom of the page on a phone: New version ready, tap to update, with a close button" width="390">

- **Patch notes after a big update.** After you tap the update bar (or the first time you open a new version) a short pop-up says what changed, with NEW / IMPROVED / FIXED tags: a scan line sweeps down the screen and the panel appears behind it. It shows once per version, in your language, and only the newest notes if you skipped a version. The "already seen" mark is a small shared cookie, `nms_pn`, kept for 7 days across all six sites and holding only the release date (like the language cookie), so going from one site to the next doesn't repeat the same pop-up.

  <img src="screenshots/09-patch-notes.jpg" alt="The patch notes pop-up on a phone: System update received, Patch notes with the version, and the list of changes with NEW and IMPROVED tags" width="390">


<p>
  <img src="screenshots/07-almanac-scan.jpg" alt="System Scan with NMS Almanac data: Atticun-Gaen system, planet Japar VIII with its Almanac picture, sentinels, portal glyphs and hex, credits to NMS Almanac and Voyager's Haven" width="244">
  <img src="screenshots/03-alliances.jpg" alt="Galactic Alliances panel with the Traveller's own alliances" width="290">

  <img src="screenshots/10-alliances-live-ticker.jpg" alt="The desktop interface with the live Galactic Alliances tile and the alliances ticker under the expedition ticker (example data)" width="560">
</p>

<img src="screenshots/04-languages.jpg" alt="ATLAS on a phone: the language picker (left) and the interface in Deutsch (right)" width="560">

- **★ Reviews & feedback.** The REVIEWS & FEEDBACK button under SISTER PROJECTS in the Signal Origin tile opens the same pop-up as the Hub: leave a review (stars, and an "OK to show" switch), report a bug (your device type and browser are added so it can be fixed faster) ask for something new, or pick **Other** to ask a plain question (four chips in a 2x2 grid). You can add an email address if you'd like a reply; it's used only as the email's reply-to and is never saved. If you send too many in an hour, an NMS "SIGNAL QUEUED" screen asks you to wait. This site is ticked for you. Everything goes to elegra1965 through the Hub, and nothing shows on the site without his OK. In all 8 languages; the question at the top now reads "What's it about, traveller?".

  <img src="screenshots/09-reviews-feedback.jpg" alt="The Reviews and feedback button in the Signal Origin tile and the pop-up it opens, on a phone" width="560">

  <img src="screenshots/11-feedback-other-reply-email.jpg" alt="The feedback pop-up with four chips (Review, Bug, Idea / request, Other) and the optional reply email (example text)" width="290">

- **How it works · FAQ.** ATLAS is a fixed full-screen app, so its FAQ opens as a pop-up from **How it works · FAQ** in Settings. Six questions, in all eight languages, and the same questions are in the page's search data.

- **New crystal icons.** Every icon on ATLAS has been redrawn in one faceted crystal style, so all six sites match, and every picture has a text description for screen readers. The icons are toned down a little so they don't shout over the content.

  <img src="screenshots/icons-crystal.jpg" alt="The new crystal icons on ATLAS: buttons and menus drawn as faceted cyan crystals with amber accents" width="300">

</details>

## New here? Take the tour

First-time visitors get a small **New here? ▶ Take the tour / Dive in** box (shown once, never again). The tour dims the page and spotlights the orb, tap to speak, typing, quick questions, settings and the transmission log, one step at a time with Back / Next / Skip. Replay it any time from the **▷** button next to the cog button. The phone's Back button closes it, and it's translated into every language the site offers. Shared `nms-tour.js`, the same file on every nomansskyhub.app site.

The last step is **Your language**: it points at the 🌐 button, because one choice there changes every site in the family.

**Back to top.** Once you scroll down, a teal ⇧ arrow appears in the bottom-right corner. Tap it to glide back to the top (instant with reduced motion). It's the same arrow on every No Man's Sky Hub site.

<img src="screenshots/05-tour.jpg" alt="Left: the New here? Take the tour prompt. Right: tour step 1 of 6, Meet the Atlas, spotlighting the orb" width="560">

## Where the code is

The whole site lives in [`atlas-nms-assistant/`](atlas-nms-assistant/). That folder's [README](atlas-nms-assistant/README.md) covers setup, controls, voices, the API key and every file. Netlify publishes that folder on every push to `main`.

## Using this code?

It's free to use under the MIT licence. If you use any of it in your own project, site, video or post, please credit **elegra1965 / No Man's Sky Hub** with a link to [nomansskyhub.app](https://nomansskyhub.app). The MIT licence also asks you to keep the copyright notice in `LICENSE` with any copied code.

## Licence

The code is MIT licensed (see `atlas-nms-assistant/LICENSE`). Game names and imagery belong to Hello Games and are not covered by that licence.

*An unofficial, fan-made project. Not affiliated with, sponsored by, or endorsed by Hello Games or Anthropic.*

## Credits

- Live expedition data: the official Galactic Atlas API by Hello Games
- Recipes, sources and expedition milestones: the [No Man's Sky Wiki](https://nomanssky.fandom.com) community (CC BY-SA)
- Real planet and system data + planet pictures in the System Scan: [NMS Almanac](https://nmsalmanac.com) by Borjomi. Thanks for the API.
- Real worlds and the alliance leaderboard: [Voyager's Haven](https://havenmap.online), built and run by [u/IAmThe-Ekimo-1920](https://www.reddit.com/user/IAmThe-Ekimo-1920/). Thanks for opening up the Haven API. Haven's data belongs to Haven and its contributors.

Built by elegra1965.
