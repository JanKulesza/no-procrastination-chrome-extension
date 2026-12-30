# No Procrastination

A Chrome extension that blocks the sites that eat your time and gives the key to a friend.

To open a blocked site, you need a one-time access key. You see each key only once, send it to someone you trust, and have to ask them for it when you want in.

## How it works

1. Add the sites you want to block.
2. Create an access key and send it to a friend.
3. When you visit a blocked site, ask your friend for the key.
4. The key opens that one site for 30 minutes, then stops working. You get a new key to send to your friend.
5. When the time is up, the site is blocked again and any open tabs with it are reloaded.

Adding a site is always free. Removing one takes a key: it turns on removal until you reload the options page.

## Install

The extension is not on the Chrome Web Store yet, so you need [Node.js](https://nodejs.org) to build it.

1. Download or clone this repository.
2. In its folder, run:

   ```bash
   npm install
   npm run build
   ```

3. Open `chrome://extensions` and turn on **Developer mode**.
4. Click **Load unpacked** and choose the `extension` folder.
5. Open the extension's options, add a site and create your first key.

## Good to know

- **Subdomains are blocked too.** Blocking `example.com` also blocks `www.example.com` and `news.example.com`.
- **There is no key recovery yet.** If your friend loses the key, remove the extension and install it again. This also clears your list of sites.
- **It can be bypassed.** You can turn the extension off, use another browser or clear its storage. It is built to stop the habit of opening a site without thinking, not a determined person.
- **Incognito windows are not covered** unless you allow the extension there in `chrome://extensions`.

## Privacy

Everything stays in your browser. The extension has no server, sends no data and does no tracking. It stores your list of sites, the active unlock times and a SHA-256 hash of the current key, never the key itself.

## Permissions

| Permission | Why it is needed |
| --- | --- |
| `declarativeNetRequest` | Block sites |
| `storage` | Save your settings |
| `alarms` | Block a site again when its time is up |
| Access to all sites | Redirect any site you choose to the blocked page |

| Path | Contents |
| --- | --- |
| `src/background.ts` | Blocking rules, unlocking and alarms |
| `src/key-store.ts` | One-time key logic |
| `src/options.ts`, `src/blocked.ts` | Scripts for the two pages |
| `extension/` | Manifest, HTML and CSS, plus compiled code in `js/` |
| `tests/` | Unit tests |

Built with TypeScript and tested with Vitest.
