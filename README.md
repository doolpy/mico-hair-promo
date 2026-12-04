# SALON de MICO promotion site

Single-page, mobile-friendly anniversary promotion with English, Korean and Chinese copy, direct Instagram and WhatsApp links, Open Graph metadata, and KakaoTalk Feed sharing.

## Before publishing

1. Add the anniversary poster at `assets/anniversary-poster.jpg` (KakaoTalk sharing needs a publicly accessible image URL).
2. Replace `YOUR_KAKAO_JAVASCRIPT_KEY` in `app.js` with the app's JavaScript key. This is a public browser key, not the Admin key.
3. Register `doolpy.github.io` under the JavaScript key's web domains and register the final page URL as Product Link.
4. GitHub Pages is configured to publish from the Actions workflow in `.github/workflows/pages.yml`.

The Kakao feed message supports up to two buttons, used here for Instagram and WhatsApp. It needs no backend, user login, analytics, or personal data collection.

## Update the promotion

Change the title, offer, or service URLs in `index.html` and `app.js`. Replace `assets/anniversary-poster.jpg`; keep the filename so page previews and the KakaoTalk card use it. Translations are in the `copy` object in `app.js`.

## Hosting note

GitHub Pages is free for public repositories. GitHub's Pages policy says it is not intended as free hosting to run an online business. Because this page promotes salon appointments, confirm the current policy applicability before relying on Pages for ongoing business promotion. Kakao Talk Share has a documented daily free quota; additional quota can be billable if enabled.
