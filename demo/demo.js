(() => {
  const STORE_KEY = "cellar50-demo-session";
  const DEMO_CODE = "WINE";

  const CATALOG = [
    { name: "Château Margaux", region: "Bordeaux", year: 2015, type: "Red", tags: "Oaky,Leather" },
    { name: "Château d'Issan", region: "Margaux, Bordeaux", year: 2022, type: "Red", tags: "Tobacco, Silk" },
    { name: "Harlan Estate", region: "Oakville, Napa Valley", year: 2021, type: "Red", tags: "Blackberry, Earthy" },
    { name: "Ciacci Piccolomini d'Aragona", region: "Brunello di Montalcino", year: 2020, type: "Red", tags: "Licorice, Cocoa" },
    { name: "Beaulieu Vineyard Georges de Latour", region: "Napa Valley", year: 2021, type: "Red", tags: "Dark Fruit, Polished" },
    { name: "Château Giscours", region: "Margaux, Bordeaux", year: 2022, type: "Red", tags: "Graphite, Dark Berries" },
    { name: "Cloudy Bay", region: "Marlborough", year: 2022, type: "White", tags: "Citrus, Grass" },
    { name: "Dog Point", region: "Marlborough", year: 2023, type: "White", tags: "Citrus, Smoke, Melon" },
    { name: "Astrolabe", region: "Marlborough", year: 2025, type: "White", tags: "Lime, Green Pepper" },
    { name: "Clos Henri", region: "Marlborough", year: 2025, type: "White", tags: "Grapefruit, Mineral" },
    { name: "Simon Family Estate 'Golden Ore'", region: "Rutherford, Napa", year: 2022, type: "White", tags: "Electric, Vibrant" },
    { name: "Markus Huber Berg EL", region: "Traisental, Austria", year: 2024, type: "White", tags: "Pepper, Lime, Zesty" },
    { name: "Louis Roederer Brut Nature Rosé", region: "Champagne, France", year: 2018, type: "Sparkling", tags: "Dry, Strawberry, Citrus" },
    { name: "Nyetimber Blanc de Blancs", region: "West Sussex, England", year: 2016, type: "Sparkling", tags: "Brioche, Lemon Curd" },
    { name: "Veuve Monsigny", region: "Champagne, France", year: "NV", type: "Sparkling", tags: "Crisp, Apple, Floral" },
    { name: "Philipponnat Blanc de Noirs", region: "Champagne, France", year: 2019, type: "Sparkling", tags: "Black Cherry, Hazelnut" },
    { name: "De Margerie Grand Cru Brut", region: "Bouzy, Champagne", year: "NV", type: "Sparkling", tags: "Red Fruit, Delicate" },
    { name: "Château d'Esclans 'Rock Angel'", region: "Provence, France", year: 2024, type: "Rosé", tags: "Honey, Almond, Mineral" },
    { name: "M de Minuty", region: "Côtes de Provence, France", year: 2024, type: "Rosé", tags: "Peach, Orange" },
    { name: "Sancerre 'Le Rabault'", region: "Loire Valley, France", year: 2024, type: "Rosé", tags: "Floral, Spicy" },
    { name: "Saracina Vineyards Rosé", region: "Mendocino, California", year: 2024, type: "Rosé", tags: "Grapefruit, Intense Saline" },
    { name: "Pikasi Barbera Rosé", region: "Vipava Valley, Slovenia", year: 2024, type: "Rosé", tags: "Mixed Berries, Juicy" },
  ];

  const SAMPLE_WINES = ["Wine 1 · Flight A", "Wine 2 · Flight A", "Wine 3 · Flight A"];

  const SAMPLE_JOURNAL = [
    {
      wine_name: "Wine 1 · Flight A", grape: "Nebbiolo", date: "Dec 12, 2026",
      region: "Piedmont", year: 2018, price: 62, scent: "Rose, tar", flavour: "Cherry, leather",
      aftertaste: "Long, drying", color: "Pale", acidity: 7, tannin: 8, score: 4.5,
    },
    {
      wine_name: "Wine 2 · Flight A", grape: "Sauvignon Blanc", date: "Dec 12, 2026",
      region: "Marlborough", year: 2023, price: 24, scent: "Gooseberry, lime", flavour: "Citrus, grass",
      aftertaste: "Crisp", color: "Pale", acidity: 8, tannin: 2, score: 4,
    },
    {
      wine_name: "Wine 3 · Flight A", grape: "Blend", date: "Dec 12, 2026",
      region: "Champagne", year: 2016, price: 48, scent: "Brioche, lemon", flavour: "Apple, almond",
      aftertaste: "Fine bubbles", color: "Pale", acidity: 7, tannin: 1, score: 4.5,
    },
  ];

  const SAMPLE_SUMMARY = [
    { wine_name: "Wine 1 · Flight A", rating_count: 6, avg_score: 86.0, avg_acidity: 7.2, avg_tannin: 7.8 },
    { wine_name: "Wine 2 · Flight A", rating_count: 6, avg_score: 78.5, avg_acidity: 8.1, avg_tannin: 2.4 },
    { wine_name: "Wine 3 · Flight A", rating_count: 5, avg_score: 91.0, avg_acidity: 6.8, avg_tannin: 1.6 },
  ];

  const page = (() => {
    const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (!file || file === "") return "index.html";
    return file;
  })();

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[ch]));
  }

  function todayLabel() {
    return new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
  }

  function roomCode() {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    return Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
  }

  function loadSession() {
    try {
      return JSON.parse(localStorage.getItem(STORE_KEY) || "null");
    } catch {
      return null;
    }
  }

  function saveSession(session) {
    localStorage.setItem(STORE_KEY, JSON.stringify(session));
  }

  function clearSession() {
    localStorage.removeItem(STORE_KEY);
  }

  function defaultEvent() {
    return {
      room_code: DEMO_CODE,
      event_name: "Friday Blind Flight",
      host_name: "Cellar50",
      wines: SAMPLE_WINES.slice(),
    };
  }

  function currentWineIndex(session) {
    return (session.tastings || []).filter((t) => t.user_id === session.user_id).length;
  }

  async function mockApi(url, options = {}) {
    const path = String(url).split("?")[0];
    const body = options.body ? JSON.parse(options.body) : {};

    if (path.endsWith("/create_event") || path.endsWith("create_event")) {
      if (!body.eventName || !body.hostName) throw new Error("Missing event or host name");
      if (!body.wines || !body.wines.length) throw new Error("Add at least one wine");
      const session = {
        room_code: roomCode(),
        user_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        user_name: body.hostName,
        is_host: true,
        event_name: body.eventName,
        host_name: body.hostName,
        wines: body.wines.slice(),
        tastings: [],
      };
      saveSession(session);
      return { status: "success", room_code: session.room_code };
    }

    if (path.endsWith("/join_event") || path.endsWith("join_event")) {
      const code = (body.roomCode || "").toUpperCase().trim();
      const guest = (body.guestName || "").trim();
      if (!code || !guest) throw new Error("Name and room code required");

      const existing = loadSession();
      const event = existing && existing.room_code === code
        ? existing
        : { ...defaultEvent(), room_code: code === DEMO_CODE ? DEMO_CODE : code };

      if (code.length !== 4) throw new Error("Room code must be 4 letters");

      saveSession({
        ...event,
        room_code: code,
        user_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        user_name: guest,
        is_host: false,
        tastings: existing && existing.room_code === code ? (existing.tastings || []) : [],
      });
      return { status: "success" };
    }

    if (path.endsWith("/save_tasting") || path.endsWith("save_tasting")) {
      const session = loadSession();
      if (!session) throw new Error("Not in a tasting session");
      const score = Number(body.score);
      if (!score || score < 1 || score > 5) throw new Error("Score must be 1–5");

      session.tastings = session.tastings || [];
      session.tastings.push({
        ...body,
        user_id: session.user_id,
        user_name: session.user_name,
        wine_name: body.wineName,
        date: todayLabel(),
        score,
      });
      saveSession(session);
      return { status: "success" };
    }

    throw new Error("Demo mode has no backend for " + path);
  }

  function ensureDemoSession() {
    let session = loadSession();
    if (session) return session;
    session = {
      ...defaultEvent(),
      user_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      user_name: "Guest",
      is_host: false,
      tastings: [],
    };
    saveSession(session);
    return session;
  }

  function hydrateTasting() {
    const session = ensureDemoSession();

    const index = currentWineIndex(session);
    if (index >= session.wines.length) {
      location.href = "summary.html";
      return;
    }

    const wine = session.wines[index];
    const wineInput = document.getElementById("wineName");
    const wineTitle = document.querySelector(".tasting-intro__wine");
    const counter = document.querySelector(".step-counter");
    if (wineInput) wineInput.value = wine;
    if (wineTitle) wineTitle.textContent = wine;
    if (counter) {
      counter.innerHTML = `Wine ${index + 1} / ${session.wines.length}<br>
        <span style="font-size:0.6rem; opacity:0.6">Room: ${esc(session.room_code)}</span>`;
    }
  }

  function renderDiscover(type, query) {
    const q = (query || "").trim().toLowerCase();
    const wines = CATALOG.filter((wine) => {
      if (type && wine.type !== type) return false;
      if (!q) return true;
      return [wine.name, wine.region, wine.tags].join(" ").toLowerCase().includes(q);
    });

    const count = document.querySelector(".discover-count");
    if (count) count.textContent = `${wines.length} bottle${wines.length === 1 ? "" : "s"} in catalog`;

    const section = document.querySelector(".discover");
    if (!section) return;

    section.querySelectorAll(".wine-grid, .discover-empty").forEach((el) => el.remove());

    if (!wines.length) {
      section.insertAdjacentHTML("beforeend", `<p class="discover-empty">No wines match that filter. Try a broader search.</p>`);
      return;
    }

    const grid = document.createElement("div");
    grid.className = "wine-grid";
    grid.id = "wineGrid";
    grid.innerHTML = wines.map((wine) => `
      <article class="wine-card wine-card2" data-type="${esc(wine.type)}" tabindex="0">
        <div class="wine-meta"><span>${esc(wine.region)}</span><span>${esc(wine.year)}</span></div>
        <h3>${esc(wine.name)}</h3>
        <p>${esc(wine.type)}</p>
        <div style="margin-top:1rem">
          ${wine.tags.split(",").map((tag) => `<span class="wine-tag">${esc(tag.trim())}</span>`).join("")}
        </div>
      </article>`).join("");
    section.appendChild(grid);

    grid.querySelectorAll(".wine-card").forEach((card) => {
      card.addEventListener("click", () => {
        grid.querySelectorAll(".wine-card.is-active").forEach((c) => c.classList.remove("is-active"));
        card.classList.add("is-active");
      });
    });
  }

  function setupDiscover() {
    const form = document.getElementById("discoverForm");
    if (!form) return;

    const apply = () => {
      const type = document.getElementById("filterType").value;
      const query = form.querySelector(".discover-search").value;
      document.querySelectorAll(".filter-pill").forEach((pill) => {
        const label = pill.textContent.trim();
        pill.classList.toggle("active", (type === "" && label === "All") || label === type);
      });
      renderDiscover(type, query);
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      apply();
    });

    window.setFilter = (type) => {
      document.getElementById("filterType").value = type;
      apply();
    };

    const params = new URLSearchParams(location.search);
    if (params.get("type")) document.getElementById("filterType").value = params.get("type");
    if (params.get("q")) form.querySelector(".discover-search").value = params.get("q");
    apply();
  }

  function journalEntries() {
    const session = loadSession();
    const live = (session && session.tastings ? session.tastings : []).map((t) => ({
      wine_name: t.wine_name || t.wineName,
      grape: t.grape,
      date: t.date,
      region: t.region,
      year: t.year,
      price: t.price,
      scent: t.scent,
      flavour: t.flavour,
      aftertaste: t.aftertaste,
      color: t.color,
      acidity: t.acidity,
      tannin: t.tannin,
      score: t.score,
    }));
    return live.length ? live.slice().reverse() : SAMPLE_JOURNAL;
  }

  function groupStats(entries) {
    const byWine = {};
    entries.forEach((entry) => {
      const key = entry.wine_name;
      if (!byWine[key]) byWine[key] = [];
      byWine[key].push(entry);
    });
    return Object.keys(byWine).map((name) => {
      const rows = byWine[name];
      const avg = (field) => rows.reduce((sum, row) => sum + Number(row[field] || 0), 0) / rows.length;
      return {
        wine_name: name,
        grape: rows[0].grape,
        rating_count: rows.length,
        avg_score: avg("score"),
        avg_year: avg("year"),
        avg_price: avg("price"),
      };
    }).sort((a, b) => b.avg_score - a.avg_score);
  }

  function renderCellar() {
    const entries = journalEntries();
    const stats = groupStats(entries);
    const portfolio = document.querySelector(".portfolio-section");
    const journal = document.querySelector("section[style*='margin-bottom: 6rem']") || document.querySelectorAll("section")[1];
    if (!portfolio || !journal) return;

    const statsHtml = stats.length ? `
      <div class="scrolling-wrapper">
        ${stats.map((wine) => `
          <article class="stat-card">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:1rem;">
              <div class="stat-score-circle">${Number(wine.avg_score).toFixed(1)}</div>
              <div style="text-align:right">
                <span style="font-size:0.7rem;color:#999;text-transform:uppercase;display:block;">Tasted ${wine.rating_count}x</span>
                <span style="font-size:0.6rem;color:var(--burgundy)">Group Stats</span>
              </div>
            </div>
            <div>
              <h3 style="font-size:1.3rem;line-height:1.2;margin-bottom:0.2rem">${esc(wine.wine_name)}</h3>
              <p style="font-size:0.8rem;color:#888;margin-bottom:0.8rem">${esc(wine.grape || "Blend")}</p>
              <div>
                ${wine.avg_year ? `<span class="crowd-stat">Avg Year: <strong>${Math.round(wine.avg_year)}</strong></span>` : ""}
                ${wine.avg_price ? `<span class="crowd-stat">Avg Price: <strong>€${Math.round(wine.avg_price)}</strong></span>` : ""}
              </div>
            </div>
          </article>`).join("")}
      </div>` : `<p class="cellar-empty">No ratings yet. Start tasting to build your portfolio.</p>`;

    portfolio.querySelectorAll(".scrolling-wrapper, .cellar-empty").forEach((el) => el.remove());
    portfolio.insertAdjacentHTML("beforeend", statsHtml);

    const journalHtml = entries.length ? entries.map((tasting) => `
      <article class="journal-entry-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <span style="font-size:0.8rem;color:#999">${esc(tasting.date)}</span>
          <span class="meta-tag">${esc(tasting.grape || "Blend")}</span>
        </div>
        <h3 style="font-size:2.1rem;color:var(--burgundy);margin-bottom:0.5rem;line-height:1.1">${esc(tasting.wine_name)}</h3>
        <p style="font-size:0.9rem;color:#666;font-style:italic;margin-bottom:1.5rem;">
          ${tasting.region ? esc(tasting.region) : ""}
          ${tasting.year ? ` &bull; Guess: ${esc(tasting.year)}` : ""}
          ${tasting.price ? ` &bull; €${esc(tasting.price)}` : ""}
        </p>
        <div class="notes-block">
          <p><strong>Notes</strong> ${esc(tasting.scent)} / ${esc(tasting.flavour)}</p>
          <p><strong>Finish</strong> ${esc(tasting.aftertaste || "—")}</p>
        </div>
        <div class="grid-stats">
          <div class="stat-box"><small>Visual</small><span>${esc(tasting.color || "—")}</span></div>
          <div class="stat-box">
            <small>Acidity ${esc(tasting.acidity)}</small>
            <div class="bar-container"><div class="bar-fill" style="width:${Number(tasting.acidity) * 10}%; background:#aaa"></div></div>
          </div>
          <div class="stat-box">
            <small>Tannin ${esc(tasting.tannin)}</small>
            <div class="bar-container"><div class="bar-fill" style="width:${Number(tasting.tannin) * 10}%; background:var(--burgundy)"></div></div>
          </div>
        </div>
      </article>`).join("") : `<p class="cellar-empty">Your cellar is empty. <a href="basics.html" style="color: var(--burgundy)">Start a tasting</a>.</p>`;

    journal.querySelectorAll(".journal-entry-card, .cellar-empty").forEach((el) => el.remove());
    journal.insertAdjacentHTML("beforeend", journalHtml);
  }

  function summaryRows() {
    const session = loadSession();
    const tastings = session && session.tastings ? session.tastings : [];
    if (!tastings.length) return { session: session || defaultEvent(), stats: SAMPLE_SUMMARY };

    const byWine = {};
    session.wines.forEach((name) => { byWine[name] = []; });
    tastings.forEach((t) => {
      const name = t.wine_name || t.wineName;
      if (!byWine[name]) byWine[name] = [];
      byWine[name].push(t);
    });

    const stats = Object.keys(byWine).filter((name) => byWine[name].length).map((name) => {
      const rows = byWine[name];
      const avg = (field) => rows.reduce((sum, row) => sum + Number(row[field] || 0), 0) / rows.length;
      return {
        wine_name: name,
        rating_count: rows.length,
        avg_score: Math.round(avg("score") * 20 * 10) / 10,
        avg_acidity: Math.round(avg("acidity") * 10) / 10,
        avg_tannin: Math.round(avg("tannin") * 10) / 10,
      };
    });

    return { session, stats };
  }

  function renderSummary() {
    const { session, stats } = summaryRows();
    const title = document.querySelector(".summary-hero__title");
    const host = document.querySelector(".summary-hero__host");
    const badge = document.querySelector(".room-badge");
    const list = document.querySelector(".summary-list");
    if (title) title.textContent = session.event_name;
    if (host) host.textContent = `Hosted by ${session.host_name}`;
    if (badge) {
      badge.innerHTML = `Room: <strong>${esc(session.room_code)}</strong>
        <button class="btn btn--sm btn--ghost" style="padding:0.3rem 0.8rem">Copy</button>`;
      badge.querySelector("button").onclick = () => Cellar50.copyText(session.room_code);
    }
    if (!list) return;

    const cards = stats.length ? stats.map((wine) => `
      <article class="journal-entry summary-wine">
        <div class="summary-wine__header">
          <div>
            <h3 class="summary-wine__name">${esc(wine.wine_name)}</h3>
            <span class="summary-wine__count">Rated by ${wine.rating_count} people</span>
          </div>
          <div style="text-align:right">
            <div class="summary-score">${wine.avg_score}<span>%</span></div>
            <div class="summary-score__label">Avg Score</div>
          </div>
        </div>
        <div class="summary-bars">
          <div class="stat-bar">
            <div class="stat-bar__header"><span>Acidity</span><strong>${wine.avg_acidity}</strong></div>
            <div class="stat-bar__track"><div class="stat-bar__fill stat-bar__fill--acidity" style="width:${wine.avg_acidity * 10}%"></div></div>
          </div>
          <div class="stat-bar">
            <div class="stat-bar__header"><span>Tannin</span><strong>${wine.avg_tannin}</strong></div>
            <div class="stat-bar__track"><div class="stat-bar__fill stat-bar__fill--tannin" style="width:${wine.avg_tannin * 10}%"></div></div>
          </div>
        </div>
      </article>`).join("") : `<p style="text-align:center; color:#888">No ratings yet.</p>`;

    list.innerHTML = `${cards}<div class="summary-actions"><a href="cellar.html" class="btn btn--ghost">Go to My Cellar</a></div>`;
  }

  function setupBasics() {
    clearSession();

    const joinHint = document.querySelector("#section-join .setup-card__hint");
    if (joinHint) joinHint.textContent = "Enter the code provided by your host. Demo code: WINE.";

    const roomInput = document.getElementById("roomCode");
    if (roomInput) roomInput.placeholder = "WINE";

    const wineStep = document.querySelector('.host-step[data-step="2"] .wine-list');
    if (wineStep && !document.getElementById("demoSampleWines")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "demoSampleWines";
      btn.className = "btn btn--ghost demo-sample-btn";
      btn.textContent = "Add sample flight";
      btn.onclick = () => {
        const input = document.getElementById("newWineInput");
        SAMPLE_WINES.forEach((wine) => {
          input.value = wine;
          addWine();
        });
        Cellar50.toast("Sample wines added");
      };
      wineStep.parentElement.insertBefore(btn, wineStep);
    }

    const enterBtn = document.querySelector('.host-step[data-step="3"] .btn[style*="width:100%"]');
    if (enterBtn) enterBtn.onclick = () => { location.href = "tasting.html"; };
  }

  function boot() {
    if (typeof Cellar50 !== "undefined") Cellar50.api = mockApi;

    if (page === "basics.html") setupBasics();
    if (page === "tasting.html") hydrateTasting();
    if (page === "discover.html") setupDiscover();
    if (page === "cellar.html") renderCellar();
    if (page === "summary.html") renderSummary();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
