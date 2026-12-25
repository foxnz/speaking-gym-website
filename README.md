# Speaking Gym website

The public page for Speaking Gym, in English (`index.html`) and Chinese (`zh/index.html`). Plain files, no tracking, nothing loaded from other sites. Online at https://foxnz.github.io/speaking-gym-website/ (GitHub Pages, from `main`): a push to `main` updates it in a minute or two.

- Change words in `build.mjs`, then run `node build.mjs`. Don't edit the two HTML files by hand.
- Look at it: `python3 -m http.server 8080`, then open http://localhost:8080
- Write only what the app can do today. The app is not on the App Store, so never write that it can be downloaded.
- The name is Speaking Gym in both languages.
- The look follows the Daily Inch and Sticky Frog pages: centred title, a line-up of devices, one feature per row, a chapter per device, questions, footer. The red, the icon and the sound bars are Speaking Gym's own.
- `media/` are real screens of the app on iPhone, iPad and Mac, with example talks and example feedback (no AI ran). Names are `device-page-language.webp`. The waveform is a computer voice.
- When the app changes, take the pictures again.

## Before the App Store

- A privacy policy page, a way to get in touch, and a check of the name.
- If the address changes, change `SITE` in `build.mjs` and build again.
