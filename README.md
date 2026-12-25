# Speaking Gym website

The public page for Speaking Gym, in English (`index.html`) and Chinese (`zh/index.html`). Plain files, no tracking, nothing loaded from other sites. Online at https://foxnz.github.io/speaking-gym-website/ (GitHub Pages, from `main`): a push to `main` updates it in a minute or two.

- `docs.mjs` holds the Privacy and Support pages. They must match what the app does, so change them together with the app.
- Change words in `build.mjs`, then run `node build.mjs`. Don't edit the HTML files by hand.
- Look at it: `python3 -m http.server 8080`, then open http://localhost:8080
- Write only what the app can do today. The app is not on the App Store, so never write that it can be downloaded.
- The name is Speaking Gym in both languages.
- The look (25 December 2026, after Apple, Things, Speak, Headspace and Notion): white paper, quiet grey tiles, one idea in each. Red only for the icon, links and the second take; the app's screens bring the rest of the colour. No red or pink areas.
- `media/` are real screens of the app on iPhone, iPad and Mac, with example talks and example feedback (no AI ran). Names are `device-page-language.webp`. The waveform is a computer voice.
- When the app changes, take the pictures again.

## Before the App Store

- A check of the name.
- If the address changes, change `SITE` in `build.mjs` and build again.
