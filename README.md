# Speaking Gym website

The public page for Speaking Gym, in English (`index.html`) and Chinese (`zh/index.html`). Plain files, no tracking, nothing loaded from other sites. **Not online yet.**

- Change words in `build.mjs`, then run `node build.mjs`. Don't edit the two HTML files by hand.
- Look at it: `python3 -m http.server 8080`, then open http://localhost:8080
- Write only what the app can do today. The app is not on the App Store, so never write that it can be downloaded.
- The name is Speaking Gym in both languages.
- The look follows the Daily Inch and Sticky Frog pages: centred title, a line-up of devices, one feature per row, a chapter per device, questions, footer. The red, the icon and the sound bars are Speaking Gym's own.
- `media/` are real screens of the app on iPhone, iPad and Mac, with example talks and example feedback (no AI ran). Names are `device-page-language.webp`. The waveform is a computer voice.
- When the app changes, take the pictures again.

## Before it goes online

1. Choose where it lives and the address, then set `SITE` in `build.mjs`.
2. Before the App Store: a privacy policy, a way to get in touch, and a check of the name.
