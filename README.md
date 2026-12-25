# Ludi

A minimal, searchable directory of browser games and game collections from creators across GitHub. Open `index.html` directly or host this repository with GitHub Pages.

## Credits

Ludi lists games hosted on GitHub Pages and links to their source repositories; it does not bundle game code or images. Each game's Play button opens a dedicated page with the original game embedded when its publisher allows it, plus a direct-open fallback and fullscreen and exit controls. Preview images load from the games' official pages or project assets. Each creator keeps their work and license. These are the projects cataloged in the site:

| Game | Creator / project | License noted by GitHub |
| --- | --- | --- |
| Geometry Dash fan project | [ishaanSh06/PolyDash](https://github.com/ishaanSh06/PolyDash) | BSD-3-Clause |
| Slope Classic | [Z10P/slope](https://github.com/Z10P/slope) | No license declared; linked only |
| Escape Road community game | [aymaan2peak/escape-road-game](https://github.com/aymaan2peak/escape-road-game) | MIT |
| WaitingGames | [KroxenStudios/WaitingGames](https://github.com/KroxenStudios/WaitingGames) | Apache-2.0 |

Game names and trademarks belong to their respective owners. Fan-made projects are unofficial. Ludi is not affiliated with the game creators or publishers. Links may be changed or removed if a publisher moves a game.

## Run locally

Open `index.html` in a browser, or serve this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Publish with GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. GitHub will publish the static site at `https://potatovictor.github.io/ludi-games/`.
