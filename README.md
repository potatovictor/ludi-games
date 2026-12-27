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

Game names and trademarks belong to their respective owners. Fan-made projects are unofficial. Ludi is not affiliated with the game creators or publishers. Links may be changed or removed if a publisher moves a game.

## Run locally

To play the games locally, serve this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Download source from GitHub Actions

The **Download source code** workflow runs when changes are pushed to `main`. To create a ZIP manually, open **Actions**, select **Download source code**, choose **Run workflow**, and download the `ludi-games-source` artifact from the completed run. Artifacts are available for 30 days.

## Analytics

Ludi uses PostHog for page visits, visit duration, and game-page opens. Analytics starts only after a visitor accepts; visitors can decline or change their choice using **Analytics settings**. PostHog assigns a random persistent ID to each browser; it is not a verified real-world identity and can change when browser storage is cleared. Providing a name is optional; if provided, it is sent to the PostHog project and shown in its dashboard. IP collection, click autocapture, and session recording are disabled.

To enable collection, create a PostHog project and replace `YOUR_POSTHOG_PROJECT_API_KEY` in `analytics-config.js` with its project API key. The key is a public client-side ingestion key, not a secret. Until configured, the site does not load analytics or show the consent prompt. Events include automatic page views/page leaves and `game_opened` with the game name when a Ludi game page loads. Since games run in separate or cross-origin frames, Ludi cannot observe gameplay inside them.

## Publish with GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. GitHub will publish the static site at `https://potatovictor.github.io/ludi-games/`.
