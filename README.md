# Ludi

A minimal, searchable directory of browser games and game collections from creators across GitHub. Open `index.html` directly or host this repository with GitHub Pages.

## Credits

Ludi lists games hosted on GitHub Pages and links to their source repositories. Escape Road's MIT-licensed WebGL build is hosted in `games/escape-road/` with its license included; the other games load from their original publishers when embedding is allowed. Each game has a dedicated page with fullscreen and exit controls plus a direct-open fallback. Preview images load from official pages or project assets. Each creator keeps their work and license. These are the projects cataloged in the site:

| Game | Creator / project | License noted by GitHub |
| --- | --- | --- |
| Geometry Dash fan project | [ishaanSh06/PolyDash](https://github.com/ishaanSh06/PolyDash) | BSD-3-Clause |
| Escape Road community game | [aymaan2peak/escape-road-game](https://github.com/aymaan2peak/escape-road-game) | MIT |
| WaitingGames | [KroxenStudios/WaitingGames](https://github.com/KroxenStudios/WaitingGames) | Apache-2.0 |
| 2048 | [gabrielecirulli/2048](https://github.com/gabrielecirulli/2048) | MIT |
| Hextris | [Hextris/hextris](https://github.com/Hextris/hextris) | License not asserted |
| JavaScript Tetris | [jakesgordon/javascript-tetris](https://github.com/jakesgordon/javascript-tetris) | MIT |
| T-Rex Runner | [wayou/t-rex-runner](https://github.com/wayou/t-rex-runner) | BSD-3-Clause |
| Floppy Bird | [nebez/floppybird](https://github.com/nebez/floppybird) | Apache-2.0 |

Game names and trademarks belong to their respective owners. Fan-made projects are unofficial. Ludi is not affiliated with the game creators or publishers. Links may be changed or removed if a publisher moves a game.

## Run locally

To play the games locally, serve this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Publish with GitHub Pages

In the repository settings, open **Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, and save. GitHub will publish the static site at `https://potatovictor.github.io/ludi-games/`.
