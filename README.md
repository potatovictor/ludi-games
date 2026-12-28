# Ludi

A minimal, searchable directory of browser games and game collections from creators across GitHub. Open `index.html` directly or host this repository with GitHub Pages.

## Credits

Ludi lists games hosted on GitHub Pages and links to their source repositories. Escape Road's MIT-licensed WebGL build is hosted in `games/escape-road/` with its license included; the other games load from their original publishers when embedding is allowed. Each game has a dedicated page with fullscreen and exit controls plus a direct-open fallback. Preview images load from official pages or project assets. Each creator keeps their work and license. These are the projects cataloged in the site:

| Game | Creator / project | License noted by GitHub |
| --- | --- | --- |
| Geometry Dash fan project | [ishaanSh06/PolyDash](https://github.com/ishaanSh06/PolyDash) | BSD-3-Clause |
| Escape Road community game | [aymaan2peak/escape-road-game](https://github.com/aymaan2peak/escape-road-game) | MIT |
| WaitingGames | [KroxenStudios/WaitingGames](https://github.com/KroxenStudios/WaitingGames) | Apache-2.0 |
| T-Rex Runner | [wayou/t-rex-runner](https://github.com/wayou/t-rex-runner) | BSD-3-Clause |
| Floppy Bird | [nebez/floppybird](https://github.com/nebez/floppybird) | Apache-2.0 |

### Official game recommendations

These additions link to the creators' or official projects' own GitHub Pages sites and source repositories. They are original games or official sequels, not fan ports or copies of another game's title. GitHub star counts were checked on 2026-12-25; every listed source had more than 3 stars at that time.

| Game | Official play page | Source repository | Stars | License |
| --- | --- | --- | ---: | --- |
| Candy Box | [Play](https://candybox2.github.io/candybox/) | [candybox2/candybox](https://github.com/candybox2/candybox) | 248 | Not specified |
| Candy Box 2 | [Play](https://candybox2.github.io/) | [candybox2/candybox2.github.io](https://github.com/candybox2/candybox2.github.io) | 619 | GPL-3.0-or-later (code) |
| Hextris | [Play](https://hextris.github.io/hextris/) | [Hextris/hextris](https://github.com/Hextris/hextris) | 2,458 | GPL-3.0-or-later |
| Bitburner | [Play](https://bitburner-official.github.io/) | [bitburner-official/bitburner-src](https://github.com/bitburner-official/bitburner-src) | 1,696 | See source repository |
| Space Commit | [Play](https://pawap90.github.io/space-commit/) | [pawap90/space-commit](https://github.com/pawap90/space-commit) | 37 | MIT |
| Idlepunk | [Play](https://idlepunk.github.io/) | [Idlepunk/Idlepunk.github.io](https://github.com/Idlepunk/Idlepunk.github.io) | 30 | CC BY-NC-SA 4.0 |
| Immortality Idle | [Play](https://immortalityidle.github.io/) | [immortalityidle/immortalityidle.github.io](https://github.com/immortalityidle/immortalityidle.github.io) | 48 | Not specified |
| FarmClicker | [Play](https://farmclicker.github.io/) | [FarmClicker/FarmClicker.github.io](https://github.com/FarmClicker/FarmClicker.github.io) | 14 | Not specified |

Game names and trademarks belong to their respective owners. Fan-made projects are unofficial. Ludi is not affiliated with the game creators or publishers. Links may be changed or removed if a publisher moves a game.

## Run locally

To play the games locally, serve this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Analytics

Ludi uses PostHog for page visits, visit duration, and game-page opens. Analytics starts only after a visitor accepts; visitors can decline or change their choice using **Analytics settings**. PostHog assigns a random persistent ID to each browser; it is not a verified real-world identity and can change when browser storage is cleared. Providing a name is optional; if provided, it is sent to the PostHog project and shown in its dashboard. IP collection, click autocapture, and session recording are disabled.

To enable collection, create a PostHog project and replace `YOUR_POSTHOG_PROJECT_API_KEY` in `analytics-config.js` with its project API key. The key is a public client-side ingestion key, not a secret. Until configured, the site does not load analytics or show the consent prompt. Events include automatic page views/page leaves and `game_opened` with the game name when a Ludi game page loads. Since games run in separate or cross-origin frames, Ludi cannot observe gameplay inside them.

## Publish with GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. GitHub will publish the static site at `https://potatovictor.github.io/ludi-games/`.
