# 🍪 Cookie Monster Browser Extension

[![Chrome Web Store Download](./static/chrome_web_store.png)](https://chrome.google.com/webstore/detail/cookie-monster-plugin/mcfkbhecnoikhkemapgbdmndejfcpfdj)

Everyone loves cookies, especially advertisers and publishers. The European Union too, but they want to make sure everyone consents to cookies, and consents, and consents, and consents.... until the internet is barely usable.

That's when Cookie Monster comes into play. In a quest to make sure it gets to eat more cookies than anyone else, Cookie Monster will eat up those consent dialogs. And without consent, there won't be any advertisers cookies for you (but more for Cookie Monster, yummy!).

# FAQ

## Which browsers are supported?
Right now this is published as a Chrome Extension in the [Chrome Web Store](https://chrome.google.com/webstore/detail/cookie-monster-plugin/mcfkbhecnoikhkemapgbdmndejfcpfdj) and works in Chrome. A Safari version is planned in the future.

## Ok, but what does it really do?
Cookie Monster works a bit like an ad blocker but instead of ads it blocks cookie consent dialogs.

## How can I help?
Submit pages that still have cookie consent dialogs here: https://github.com/zoellner/cookie-monster/issues

## How can I contribute even more?
You can donate to the development of this browser extension here: https://github.com/sponsors/zoellner

# Development

The extension has no build step and no dependencies. `extension/` is the unpacked extension.

- Load it via `chrome://extensions` → Developer mode → Load unpacked → `extension/`
- Blocking rules live in `data/germany.csv` (`domain-pattern, resource-type`, e.g. `*.cookiebot.com, script`). Run `npm run compile` (Node 22+) to regenerate `extension/rules.json`.
- `npm run zip` creates `cookie-monster-chrome.zip`

## Releasing

1. Bump `version` in `extension/manifest.json` and commit
2. Create a GitHub Release; the release workflow publishes to the Chrome Web Store

### Chrome Web Store Secrets

The following secrets need to be configured in GitHub repository settings:

- `CHROME_EXTENSION_ID` - Your Chrome Web Store extension ID
- `CHROME_PUBLISHER_ID` - Publisher ID (Developer Dashboard → Publisher → Settings)
- `CHROME_CLIENT_ID` - OAuth 2.0 Client ID
- `CHROME_CLIENT_SECRET` - OAuth 2.0 Client Secret
- `CHROME_REFRESH_TOKEN` - OAuth refresh token

## Contributing

If you'd like to contribute to the development, please submit your PRs. All contributions are welcome!
