const shell = document.getElementById("player-shell");
const title = document.getElementById("game-title");
const frame = document.getElementById("game-frame");
const fullscreenButton = document.getElementById("fullscreen-button");
const directLink = document.getElementById("direct-link");
const status = document.getElementById("player-status");
const gameTitle = document.body.dataset.gameTitle;
const gameUrl = document.body.dataset.gameUrl;

if (!gameTitle || !gameUrl) {
  throw new Error("This game page is missing its title or URL.");
}

const parsedGameUrl = new URL(gameUrl, window.location.href);
const isSameOriginHttp = parsedGameUrl.protocol === "http:" && parsedGameUrl.origin === window.location.origin;
if (parsedGameUrl.protocol !== "https:" && !isSameOriginHttp) {
  throw new Error(`Expected an HTTPS URL or a same-origin HTTP game URL: ${gameUrl}`);
}

document.title = `${gameTitle} — Ludi`;
title.textContent = gameTitle;
frame.title = `${gameTitle} game`;
frame.src = parsedGameUrl.href;
directLink.href = parsedGameUrl.href;

fullscreenButton.addEventListener("click", async () => {
  try {
    if (document.fullscreenElement === shell) {
      await document.exitFullscreen();
    } else if (shell.requestFullscreen) {
      await shell.requestFullscreen();
    } else {
      status.textContent = "Fullscreen is not supported by this browser.";
    }
  } catch (error) {
    status.textContent = `Could not enter fullscreen: ${error.message}`;
  }
});

document.addEventListener("fullscreenchange", () => {
  const isFullscreen = document.fullscreenElement === shell;
  fullscreenButton.textContent = isFullscreen ? "Exit fullscreen" : "Fullscreen";
  fullscreenButton.setAttribute("aria-label", isFullscreen ? "Exit fullscreen" : "Enter fullscreen");
});
