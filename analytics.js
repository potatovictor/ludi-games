(() => {
  const config = window.LUDI_ANALYTICS_CONFIG;
  const storageKey = "ludi-analytics-consent";
  const isConfigured = config?.projectKey && config.projectKey !== "YOUR_POSTHOG_PROJECT_API_KEY";
  let gameOpenedTracked = false;
  let posthogInitStarted = false;
  let pendingName = "";

  if (!isConfigured) return;

  const dialog = document.createElement("dialog");
  dialog.id = "ludi-analytics-dialog";
  dialog.setAttribute("aria-labelledby", "ludi-analytics-title");
  dialog.innerHTML = `
    <h2 id="ludi-analytics-title">Help improve Ludi?</h2>
    <p>With your permission, Ludi records pages visited, time on the site, and games opened. PostHog assigns this browser a random persistent ID, which may change if browser storage is cleared. You can optionally add a name, which will appear in the analytics dashboard.</p>
    <label for="ludi-analytics-name">Name (optional)
      <input id="ludi-analytics-name" name="name" type="text" maxlength="80" autocomplete="name">
    </label>
    <div class="analytics-actions">
      <button type="button" data-consent="decline">Decline</button>
      <button type="button" data-consent="accept">Accept analytics</button>
    </div>
  `;
  document.body.append(dialog);

  const settingsButton = document.createElement("button");
  settingsButton.className = "analytics-settings";
  settingsButton.type = "button";
  settingsButton.textContent = "Analytics settings";
  const settingsHost = document.querySelector("footer") || document.querySelector(".player-actions");
  settingsHost?.append(settingsButton);

  function getConsent() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch (error) {
      console.error("Could not read Ludi analytics consent.", error);
      return null;
    }
  }

  function setConsent(value) {
    try {
      window.localStorage.setItem(storageKey, value);
    } catch (error) {
      console.error("Could not save Ludi analytics consent.", error);
    }
  }

  function trackGameOpen() {
    const gameName = document.body.dataset.gameTitle;
    if (gameOpenedTracked || !gameName || !window.posthog) return;
    window.posthog.capture("game_opened", { game_name: gameName });
    gameOpenedTracked = true;
  }

  function installPosthogStub() {
    if (window.posthog?.__SV) return;

    !function (t, e) {
      var o, n, p, r;
      e.__SV || (
        window.posthog = e,
        e._i = [],
        e.init = function (i, s, a) {
          function g(t, e) {
            var o = e.split(".");
            2 === o.length && (t = t[o[0]], e = o[1]);
            t[e] = function () {
              t.push([e].concat(Array.prototype.slice.call(arguments, 0)));
            };
          }
          (p = t.createElement("script")).type = "text/javascript";
          p.crossOrigin = "anonymous";
          p.async = true;
          p.src = `${s.api_host}/static/array.js`;
          p.onerror = (error) => {
            posthogInitStarted = false;
            console.error("Could not load Ludi analytics.", error);
          };
          (r = t.getElementsByTagName("script")[0]).parentNode.insertBefore(p, r);
          var u = e;
          void 0 !== a ? (u = e[a] = []) : a = "posthog";
          u.people = u.people || [];
          Object.defineProperty(u, "toString", {
            configurable: true,
            enumerable: true,
            writable: true,
            value: function (t) {
              var e = "posthog";
              return "posthog" !== a && (e += `.${a}`), t || (e += " (stub)"), e;
            }
          });
          Object.defineProperty(u.people, "toString", {
            configurable: true,
            enumerable: true,
            writable: true,
            value: function () { return `${u.toString(1)}.people (stub)`; }
          });
          o = "capture identify alias people.set people.set_once set_config register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset".split(" ");
          for (n = 0; n < o.length; n++) g(u, o[n]);
          e._i.push([i, s, a]);
        },
        e.__SV = 1
      );
    }(document, window.posthog || []);
  }

  function startAnalytics(name = "") {
    pendingName = name;
    if (window.posthog?.__loaded) {
      window.posthog.opt_in_capturing();
      if (pendingName) {
        const distinctId = window.posthog.get_distinct_id();
        window.posthog.identify(distinctId, { name: pendingName });
      }
      trackGameOpen();
      return;
    }

    if (posthogInitStarted) return;
    posthogInitStarted = true;
    installPosthogStub();
    window.posthog.init(config.projectKey, {
      api_host: config.apiHost,
      persistence: "localStorage",
      disable_cookie: true,
      autocapture: false,
      capture_pageview: true,
      capture_pageleave: true,
      disable_session_recording: true,
      person_profiles: "identified_only",
      ip: false,
      loaded: (client) => {
        if (getConsent() !== "accepted") {
          client.opt_out_capturing();
          return;
        }
        if (pendingName) client.identify(client.get_distinct_id(), { name: pendingName });
        trackGameOpen();
      }
    });
  }

  function openSettings() {
    if (!dialog.open) dialog.showModal();
  }

  settingsButton.addEventListener("click", openSettings);
  dialog.addEventListener("click", (event) => {
    const action = event.target.closest("[data-consent]");
    if (!action) return;

    const choice = action.dataset.consent;
    if (choice === "accept") {
      const name = dialog.querySelector("#ludi-analytics-name").value.trim().slice(0, 80);
      setConsent("accepted");
      if (getConsent() === "accepted") startAnalytics(name);
    } else {
      setConsent("declined");
      if (window.posthog) window.posthog.opt_out_capturing();
    }

    dialog.close();
  });
  dialog.addEventListener("cancel", (event) => event.preventDefault());

  const consent = getConsent();
  if (consent === "accepted") startAnalytics();
  else if (consent !== "declined") openSettings();
})();
