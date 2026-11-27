// ============================================================
// app.js — what your site DOES.
// Plain JavaScript, no libraries, no installs.
// It uses STARTUP and LISTINGS from data.js (loaded first).
// ============================================================

(function () {
  "use strict";

  // ----------------------------------------------------------
  // 1. Saving things in the browser (localStorage).
  //    This only remembers things on THIS browser on THIS device.
  //    Your teammates and your customers will NOT see it.
  //    A real product would need a server and a database for that.
  // ----------------------------------------------------------
  const storage = {
    get: function (key, fallback) {
      try {
        const saved = localStorage.getItem(key);
        return saved === null ? fallback : JSON.parse(saved);
      } catch (error) {
        return fallback; // storage blocked or broken: just carry on
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (error) {
        // storage blocked (e.g. private window): ignore
      }
    }
  };

  let savedIds = storage.get("savedIds", []);

  // ----------------------------------------------------------
  // 2. Put the startup's name and pitch on the page.
  // ----------------------------------------------------------
  document.title = STARTUP.name;
  document.getElementById("brand-name").textContent = STARTUP.name;
  document.getElementById("tagline").textContent = STARTUP.tagline;
  document.getElementById("pitch").textContent = STARTUP.pitch;

  // ----------------------------------------------------------
  // 3. Views: show one section at a time, based on the #link in the address bar.
  // ----------------------------------------------------------
  function showView() {
    const requested = (window.location.hash || "#home").slice(1);
    const views = document.querySelectorAll("[data-view]");
    const exists = Array.prototype.some.call(views, function (view) {
      return view.id === requested;
    });
    const current = exists ? requested : "home";

    views.forEach(function (view) {
      view.hidden = view.id !== current;
    });

    document.querySelectorAll("nav a").forEach(function (link) {
      if (link.getAttribute("href") === "#" + current) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", showView);

  // ----------------------------------------------------------
  // 4. Explore page: build one card per listing.
  //    We use textContent (not innerHTML) so text is always shown
  //    as text — a basic security habit.
  // ----------------------------------------------------------
  const grid = document.getElementById("listing-grid");
  const searchBox = document.getElementById("search-box");
  const emptyMessage = document.getElementById("empty-message");
  const savedCount = document.getElementById("saved-count");

  function makeCard(item) {
    const card = document.createElement("article");
    card.className = "card";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = item.category;

    const title = document.createElement("h2");
    title.textContent = item.name;

    const text = document.createElement("p");
    text.textContent = item.description;

    const isSaved = savedIds.indexOf(item.id) !== -1;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "button secondary";
    button.textContent = isSaved ? "Saved ✓" : "Save";
    button.setAttribute("aria-pressed", isSaved ? "true" : "false");
    button.addEventListener("click", function () {
      toggleSaved(item.id);
    });

    card.append(tag, title, text, button);
    return card;
  }

  function toggleSaved(id) {
    if (savedIds.indexOf(id) === -1) {
      savedIds.push(id);
    } else {
      savedIds = savedIds.filter(function (savedId) { return savedId !== id; });
    }
    storage.set("savedIds", savedIds);
    renderListings();
  }

  function renderListings() {
    const query = searchBox.value.trim().toLowerCase();
    const matches = LISTINGS.filter(function (item) {
      const text = (item.name + " " + item.category + " " + item.description).toLowerCase();
      return text.indexOf(query) !== -1;
    });

    grid.replaceChildren.apply(grid, matches.map(makeCard));
    emptyMessage.hidden = matches.length > 0;
    savedCount.textContent = savedIds.length === 0
      ? "Tap Save on anything you like."
      : "You've saved " + savedIds.length + " item(s) on this device.";
  }

  searchBox.addEventListener("input", renderListings);

  // ----------------------------------------------------------
  // 5. Network effect comparison.
  // ----------------------------------------------------------
  const networkGrid = document.getElementById("network-grid");

  NETWORK_EFFECTS.forEach(function (effect) {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h2");
    title.textContent = effect.users;

    const text = document.createElement("p");
    text.textContent = effect.description;

    const drills = document.createElement("p");
    drills.textContent = effect.drills;

    const coaches = document.createElement("p");
    coaches.textContent = effect.coaches;

    const competitions = document.createElement("p");
    competitions.textContent = effect.competitions;

    card.append(title, text, drills, coaches, competitions);
    networkGrid.appendChild(card);
  });

  // ----------------------------------------------------------
  // 6. Training plan identification tool.
  // ----------------------------------------------------------
  const trainingForm = document.getElementById("training-form");
  const trainingResult = document.getElementById("training-result");

  trainingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const goal = document.getElementById("training-goal").value;
    const experience = document.getElementById("experience-level").value;
    const recommendation = TRAINING_RECOMMENDATIONS[goal];
    const experienceLabels = {
      beginner: "Start with controlled repetition and technique fundamentals.",
      developing: "Combine focused repetitions with live competition and film review.",
      advanced: "Prioritize combine testing, detailed film adjustments, and game-speed pressure."
    };

    trainingResult.replaceChildren();

    const title = document.createElement("h2");
    title.textContent = recommendation.title;

    const summary = document.createElement("p");
    summary.textContent = recommendation.description;

    const level = document.createElement("p");
    level.textContent = experienceLabels[experience];

    const drillTitle = document.createElement("h3");
    drillTitle.textContent = "Suggested drills";

    const drillList = document.createElement("ul");
    recommendation.drills.forEach(function (drill) {
      const item = document.createElement("li");
      item.textContent = drill;
      drillList.appendChild(item);
    });

    trainingResult.append(title, summary, level, drillTitle, drillList);
    trainingResult.hidden = false;
  });

  // ----------------------------------------------------------
  // 7. Start up.
  // ----------------------------------------------------------
  renderListings();
  showView();
})();
