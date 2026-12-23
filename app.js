// Coral Hearts — Interactive Companion App Logic
(function () {
  "use strict";

  const SAVE_KEY = "coral_hearts_ios_v1";

  const initialModel = {
    theme: "light",
    season: "Spring",
    day: 1,
    includeRaj: false,
    activeTab: "bachelors",
    bachelorFilter: "all",
    seasonFilter: "all",
    searchQuery: "",
    itemCategory: "all",
    itemQuery: "",
    calSeason: "Spring",
    progress: {}
  };

  let appState = restoreModel();
  let activeModalId = null;

  function restoreModel() {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (!saved) return Object.assign({}, initialModel, { progress: {} });
      const parsed = JSON.parse(saved);
      return Object.assign({}, initialModel, parsed, { progress: parsed.progress || {} });
    } catch (_err) {
      return Object.assign({}, initialModel, { progress: {} });
    }
  }

  function persistModel() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(appState));
    } catch (_err) {
      // Storage unavailable
    }
  }

  function ensureProgress(id) {
    if (!appState.progress[id]) {
      appState.progress[id] = {
        hearts: 0,
        fav: false,
        gifts: [false, false],
        bday: false,
        locket: false,
        married: false,
        notes: ""
      };
    }
    return appState.progress[id];
  }

  function escapeHtml(val) {
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function notify(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(notify._timer);
    notify._timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  // Minimal original geometric emblem icons for each bachelor archetype
  function renderEmblem(key, initialLetter) {
    const glyphs = {
      trident: '<circle cx="12" cy="12" r="9" opacity="0.2"/><path d="M12 4v16M7 7v4a5 5 0 0 0 10 0V7"/>',
      leaf: '<path d="M6 19C6 11 11 5 19 5c0 8-5 14-13 14Z"/><path d="M6 19l7-7"/>',
      medical: '<rect x="9.5" y="4.5" width="5" height="15" rx="1.5"/><rect x="4.5" y="9.5" width="15" height="5" rx="1.5"/>',
      flute: '<path d="M4 17 19 5"/><circle cx="9" cy="13" r="1.2" fill="currentColor"/><circle cx="13" cy="10" r="1.2" fill="currentColor"/><circle cx="16.5" cy="7.2" r="1.2" fill="currentColor"/>',
      wine: '<path d="M8 4h8l-1 6a3 3 0 0 1-6 0L8 4Z"/><path d="M12 13v6M9 19h6"/>',
      shield: '<path d="M12 3 5 6v6c0 4.5 3 7.5 7 9 4-1.5 7-4.5 7-9V6l-7-3Z"/>',
      moon: '<path d="M16 14.5A6.5 6.5 0 0 1 9.5 4a7 7 0 1 0 10.5 9.5 6.5 6.5 0 0 1-4 1Z"/>',
      anvil: '<path d="M4 9h16l-2 4H7l-3-4Z"/><path d="M9 13v5M15 13v5M6 18h12"/>',
      hammer: '<path d="M6 18 14 10"/><path d="M12 6 18 12l2-2-6-6-2 2Z"/>',
      fossil: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/>',
      shark: '<path d="M4 17c5-2 11-2 16 0"/><path d="M7 15c1-5 5-9 10-9-1.5 3-1 6 .5 9"/>',
      wave: '<path d="M3 9c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1 3 0"/><path d="M3 15c2.5-2 5-2 7.5 0s5 2 7.5 0 3-1 3 0"/>',
      guitar: '<circle cx="9" cy="15" r="4.5"/><path d="M12.5 11.5 19 5M17 4l3 3"/>',
      star: '<path d="m12 3 2.7 5.7 6.3.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.3-.9L12 3Z"/>',
      coffee: '<path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8Z"/><path d="M16 9.5h2a2 2 0 0 1 0 4h-2"/>'
    };
    const inner = glyphs[key] || `<text x="12" y="16" text-anchor="middle" font-size="13" fill="currentColor">${escapeHtml(initialLetter)}</text>`;
    return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;
  }

  function visibleBachelors() {
    return CORAL_DATA.bachelors.filter(function (b) {
      return appState.includeRaj || !b.isNonBinary;
    });
  }

  function absoluteDay(season, day) {
    const idx = CORAL_DATA.seasons.indexOf(season);
    return (idx < 0 ? 0 : idx) * 28 + Number(day);
  }

  function daysUntil(b) {
    const now = absoluteDay(appState.season, appState.day);
    const target = absoluteDay(b.birthday.season, b.birthday.day);
    let delta = target - now;
    if (delta < 0) delta += 112;
    return delta;
  }

  function syncTheme() {
    document.documentElement.setAttribute("data-theme", appState.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", appState.theme === "dark" ? "#0E191C" : "#0D5C63");
    }
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.setAttribute("aria-label", appState.theme === "dark" ? "Switch to Tropical Sun mode" : "Switch to Reef Night mode");
      btn.innerHTML = appState.theme === "dark"
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 14.5A6.5 6.5 0 0 1 9.5 4a7 7 0 1 0 10.5 9.5 6.5 6.5 0 0 1-4 1Z"/></svg>';
    }
  }

  function syncHeaderDate() {
    const pill = document.getElementById("headerDayPill");
    if (!pill) return;
    pill.textContent = appState.season + " " + appState.day;
    pill.className = "day-pill season-" + appState.season;
  }

  let activeSheetTab = "gifts";

  function getPortraitUrl(b) {
    if (typeof window !== "undefined" && window.CORAL_PORTRAITS && window.CORAL_PORTRAITS[b.id]) {
      return window.CORAL_PORTRAITS[b.id];
    }
    return "./portraits/" + b.id + ".webp";
  }

  function portraitBackdrop(b) {
    return "radial-gradient(circle at 50% 24%, " + b.palette.soft + ", " + b.palette.bg + "33)";
  }

  function renderPortraitImg(b, cls) {
    return '<img class="' + cls + '" src="' + getPortraitUrl(b) + '" alt="' + escapeHtml(b.name) + ' portrait" loading="lazy" />';
  }

  function renderMiniPortrait(b) {
    return '<div class="mini-portrait-wrap" style="background:' + portraitBackdrop(b) + '">' + renderPortraitImg(b, "mini-portrait") + '</div>';
  }

  function renderBirthdayBanner() {
    const slot = document.getElementById("birthdayBannerSlot");
    if (!slot) return;
    const ranked = visibleBachelors()
      .map(function (b) { return { b: b, d: daysUntil(b) }; })
      .sort(function (a, b) { return a.d - b.d; });

    if (!ranked.length) {
      slot.innerHTML = "";
      return;
    }

    const first = ranked[0];
    let headline = "In " + first.d + " days: " + first.b.name + "'s Birthday (" + first.b.birthday.season + " " + first.b.birthday.day + ")";
    if (first.d === 0) headline = "TODAY is " + first.b.name + "'s Birthday! (5x Gift Bonus)";
    if (first.d === 1) headline = "Tomorrow: " + first.b.name + "'s Birthday (" + first.b.birthday.season + " " + first.b.birthday.day + ")";

    slot.innerHTML =
      '<div class="birthday-banner" id="upcomingBdayBanner" data-open-bachelor="' + first.b.id + '">' +
        '<div class="banner-left">' +
          renderMiniPortrait(first.b) +
          '<div style="min-width:0">' +
            '<div class="banner-title">🎂 ' + escapeHtml(headline) + '</div>' +
            '<div class="banner-sub">Quick prep: ' + escapeHtml(first.b.easiestLove) + ' (or Pink Diamond)</div>' +
          '</div>' +
        '</div>' +
        '<span class="banner-cta">Open &rarr;</span>' +
      '</div>';
  }

  function renderBachelors() {
    renderBirthdayBanner();
    const grid = document.getElementById("bachelorGrid");
    const countLabel = document.getElementById("bachelorCount");
    const rajBox = document.getElementById("includeRajToggle");
    if (rajBox) rajBox.checked = appState.includeRaj;

    const query = appState.searchQuery.trim().toLowerCase();
    const filtered = visibleBachelors().filter(function (b) {
      const p = ensureProgress(b.id);
      if (appState.bachelorFilter === "town" && b.isMerfolk) return false;
      if (appState.bachelorFilter === "merfolk" && !b.isMerfolk) return false;
      if (appState.bachelorFilter === "fav" && !p.fav) return false;
      if (appState.seasonFilter !== "all" && b.birthday.season !== appState.seasonFilter) return false;

      if (query) {
        const lovedText = b.lovedItems.map(function (id) {
          return CORAL_DATA.items[id] ? CORAL_DATA.items[id].name : id;
        }).join(" ");
        const likedText = b.likedItems.map(function (id) {
          return CORAL_DATA.items[id] ? CORAL_DATA.items[id].name : id;
        }).join(" ");
        const blob = (b.name + " " + b.occupation + " " + b.residence + " " + b.easiestLove + " " + lovedText + " " + likedText + " " + b.birthday.season).toLowerCase();
        if (blob.indexOf(query) === -1) return false;
      }
      return true;
    });

    filtered.sort(function (a, b) {
      const favA = ensureProgress(a.id).fav ? 1 : 0;
      const favB = ensureProgress(b.id).fav ? 1 : 0;
      if (favA !== favB) return favB - favA;
      return a.name.localeCompare(b.name);
    });

    if (countLabel) {
      countLabel.textContent = "Showing " + filtered.length + " of " + visibleBachelors().length + (appState.includeRaj ? " romanceable characters" : " datable male characters");
    }

    if (!filtered.length) {
      grid.innerHTML = '<div class="empty-state"><strong>No matching bachelors.</strong><br/>Clear your search or try another filter.</div>';
      return;
    }

    grid.innerHTML = filtered.map(function (b) {
      const p = ensureProgress(b.id);
      const maxH = p.married ? 15 : p.locket ? 10 : 8;
      const badge = p.married ? "Married" : p.locket ? "Dating" : "";
      return (
        '<article class="bachelor-card" data-open-bachelor="' + b.id + '" tabindex="0" role="button" aria-label="Open ' + escapeHtml(b.name) + ' gift guide">' +
          '<div class="card-top">' +
            '<div class="avatar-badge" style="background:' + portraitBackdrop(b) + '">' +
              renderPortraitImg(b, "portrait-img") +
              (b.isMerfolk ? '<span class="merfolk-dot" title="Merfolk Kingdom">🌊</span>' : '') +
            '</div>' +
            '<div class="card-meta">' +
              '<div class="card-name-row">' +
                '<h2 class="card-name">' +
                  escapeHtml(b.name) +
                  (b.isNewV13 ? '<span class="tag-v13">NEW 1.3</span>' : '') +
                  (b.isNonBinary ? '<span class="tag-v13">they/them</span>' : '') +
                '</h2>' +
                '<button class="fav-btn ' + (p.fav ? 'active' : '') + '" data-toggle-fav="' + b.id + '" aria-label="Pin ' + escapeHtml(b.name) + '">' +
                  '<svg width="17" height="17" viewBox="0 0 24 24" fill="' + (p.fav ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="2"><path d="M12 20.5 4.6 13.2a4.8 4.8 0 0 1 6.8-6.8L12 7l.6-.6a4.8 4.8 0 0 1 6.8 6.8L12 20.5Z"/></svg>' +
                '</button>' +
              '</div>' +
              '<div class="card-job">' + escapeHtml(b.occupation) + '</div>' +
              '<div class="card-badges">' +
                '<span class="season-pill season-' + b.birthday.season + '">' + b.birthday.season + ' ' + b.birthday.day + '</span>' +
                '<span class="realm-pill">' + (b.isMerfolk ? 'Merfolk' : 'Starlet Town') + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="easy-love-box">' +
            '<div>' +
              '<span class="easy-love-label">Easiest Loved Gift</span>' +
              '<span class="easy-love-val">' + escapeHtml(b.easiestLove) + '</span>' +
            '</div>' +
            '<span style="color:var(--teal);font-weight:700;font-size:0.78rem">Gifts &rarr;</span>' +
          '</div>' +
          '<div class="card-footer">' +
            '<div style="display:flex;align-items:center;gap:6px">' +
              '<span class="heart-chip">♥ ' + p.hearts + '/' + maxH + '</span>' +
              (badge ? '<span class="status-pill">' + badge + '</span>' : '') +
            '</div>' +
            '<div class="weekly-dots" title="2 gifts allowed per in-game week">' +
              '<span>Week:</span>' +
              '<button class="gift-dot ' + (p.gifts[0] ? 'checked' : '') + '" data-quick-gift="' + b.id + ':0" aria-label="Weekly gift 1 for ' + escapeHtml(b.name) + '">' + (p.gifts[0] ? '✓' : '') + '</button>' +
              '<button class="gift-dot ' + (p.gifts[1] ? 'checked' : '') + '" data-quick-gift="' + b.id + ':1" aria-label="Weekly gift 2 for ' + escapeHtml(b.name) + '">' + (p.gifts[1] ? '✓' : '') + '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join("");
  }

  function buildGiftListHtml(itemIds, autoExpandFirst) {
    return itemIds.map(function (itemId, idx) {
      const item = CORAL_DATA.items[itemId];
      if (!item) return "";
      const diffTxt = item.difficulty === "easy" ? "Easy" : item.difficulty === "medium" ? "Mid-Game" : "Rare / Late";
      const preview = item.recipe ? item.recipe : (item.howToGet.length > 84 ? item.howToGet.slice(0, 84) + "..." : item.howToGet);
      return (
        '<div class="gift-row ' + (autoExpandFirst && idx === 0 ? 'expanded' : '') + '">' +
          '<button class="gift-row-header" data-toggle-accordion>' +
            '<div style="min-width:0">' +
              '<div class="gift-row-title">' +
                '<span>' + escapeHtml(item.name) + '</span>' +
                '<span class="diff-tag diff-' + item.difficulty + '">' + diffTxt + '</span>' +
                (item.seasons[0] !== "Any" ? '<span class="realm-pill">' + escapeHtml(item.seasons.join(" / ")) + '</span>' : '') +
              '</div>' +
              '<div class="gift-row-preview">' + escapeHtml(preview) + '</div>' +
            '</div>' +
            '<span style="font-size:0.85rem;color:var(--ink-soft);flex-shrink:0">▾</span>' +
          '</button>' +
          '<div class="gift-row-body">' +
            '<div><strong>How to acquire:</strong> ' + escapeHtml(item.howToGet) + '</div>' +
            (item.recipe ? '<div class="recipe-pill">🍳 ' + escapeHtml(item.recipe) + '</div>' : '') +
            (item.tip ? '<div class="tip-note">💡 ' + escapeHtml(item.tip) + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    }).join("");
  }

  function openBachelorSheet(id, preserveTab) {
    const b = CORAL_DATA.bachelors.find(function (entry) { return entry.id === id; });
    if (!b) return;
    if (!preserveTab) activeSheetTab = "gifts";
    activeModalId = id;
    const p = ensureProgress(id);
    const maxH = p.married ? 15 : p.locket ? 10 : 8;
    if (p.hearts > maxH) {
      p.hearts = maxH;
      persistModel();
    }

    const head = document.getElementById("sheetHeader");
    const body = document.getElementById("sheetBody");

    head.innerHTML =
      '<div style="display:flex;align-items:center;gap:14px;min-width:0">' +
        '<div class="avatar-badge lg" style="background:' + portraitBackdrop(b) + '">' + renderPortraitImg(b, "portrait-img") + '</div>' +
        '<div style="min-width:0">' +
          '<div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap">' +
            '<h2 style="font-family:var(--font-serif);font-size:1.42rem;margin:0;line-height:1.12">' + escapeHtml(b.name) + '</h2>' +
            '<span class="season-pill season-' + b.birthday.season + '">🎂 ' + b.birthday.season + ' ' + b.birthday.day + '</span>' +
            (b.isNewV13 ? '<span class="tag-v13">v1.3 NEW</span>' : '') +
          '</div>' +
          '<div style="font-size:0.84rem;color:var(--ink-muted);margin-top:4px">' + escapeHtml(b.occupation) + ' &bull; ' + escapeHtml(b.realm) + '</div>' +
          '<div style="font-size:0.78rem;color:var(--coral);font-weight:700;margin-top:4px">♥ ' + p.hearts + ' / ' + maxH + ' Hearts' + (p.married ? ' &bull; Married 💍' : p.locket ? ' &bull; Dating' : '') + '</div>' +
        '</div>' +
      '</div>' +
      '<button class="sheet-close" id="closeSheetBtn" aria-label="Close">&times;</button>';

    let pipsHtml = "";
    for (let h = 1; h <= 15; h++) {
      const isLocked = h > maxH;
      const isFilled = h <= p.hearts;
      const title = isLocked
        ? (h <= 10 ? "Give Locket at 8 Hearts to unlock" : "Marry to unlock Hearts 11-15")
        : ("Set to " + h + " Hearts");
      pipsHtml += '<span class="heart-pip ' + (isFilled ? 'filled ' : '') + (isLocked ? 'locked' : '') + '" data-set-heart="' + h + '" title="' + title + '">♥</span>';
    }

    let nextMilestone = "Watch Hangout events (Hearts 2–4) to unlock Heart 6.";
    if (p.hearts >= 5 && p.hearts < 8) nextMilestone = "Complete Hangout events (Hearts 6–8) to prepare for dating.";
    else if (p.hearts >= 8 && !p.locket) nextMilestone = "Ready to date! Buy a Locket (1,500g at Sanchez Brothers Blacksmith) to unlock Hearts 9–10.";
    else if (p.locket && p.hearts < 10) nextMilestone = "Dating! Reach 10 Hearts and watch all Heart & Hangout events.";
    else if (p.locket && !p.married) nextMilestone = "Ready to propose! Upgrade Farmhouse to Level 3 & gift a Diamond Ring (5,000g at Blacksmith).";
    else if (p.married) nextMilestone = "Married! Weekly gift limit removed, Hearts 11–15 unlocked, and Level 4 Farmhouse unlocks kids.";

    const segmentNav =
      '<div class="segmented-control" role="tablist" aria-label="Profile sections">' +
        '<button class="seg-btn ' + (activeSheetTab === "gifts" ? "active" : "") + '" data-sheet-tab="gifts">Gifts &amp; Recipes</button>' +
        '<button class="seg-btn ' + (activeSheetTab === "tracker" ? "active" : "") + '" data-sheet-tab="tracker">Hearts &amp; Week</button>' +
        '<button class="seg-btn ' + (activeSheetTab === "info" ? "active" : "") + '" data-sheet-tab="info">Bio &amp; Schedule</button>' +
      '</div>';

    let contentHtml = "";
    if (activeSheetTab === "gifts") {
      contentHtml =
        (b.unlockNote ? '<div class="unlock-alert"><strong>🔓 Unlock Requirement:</strong> ' + escapeHtml(b.unlockNote) + '</div>' : '') +
        '<div class="detail-card">' +
          '<h3 class="detail-heading"><span>Loved Gifts</span><span class="detail-heading-tag tag-love">+140 pts &bull; +700 B-day</span></h3>' +
          '<p style="margin:0 0 10px;font-size:0.78rem;color:var(--ink-muted)">Tap any item to expand exact acquisition steps, recipes, and seasonal tips.</p>' +
          '<div class="gift-list">' + buildGiftListHtml(b.lovedItems, true) + '</div>' +
        '</div>' +
        '<div class="detail-card">' +
          '<h3 class="detail-heading"><span>Liked Gifts</span><span class="detail-heading-tag tag-like">+70 pts &bull; +350 B-day</span></h3>' +
          '<div class="gift-list">' + buildGiftListHtml(b.likedItems, false) + '</div>' +
          '<div style="margin-top:10px;padding:10px 12px;background:var(--sage-soft);border-radius:12px;font-size:0.8rem">' +
            '<strong>Universal Likes for ' + escapeHtml(b.name) + ':</strong> ' + escapeHtml(b.universalLikesNote) +
          '</div>' +
        '</div>' +
        '<div class="detail-card">' +
          '<h3 class="detail-heading"><span>Do NOT Gift (Traps to Avoid)</span><span class="detail-heading-tag tag-avoid">&minus;35 / &minus;70 pts</span></h3>' +
          '<div style="font-size:0.76rem;font-weight:700;color:var(--avoid);margin-bottom:4px">Hated (&minus;70 pts):</div>' +
          '<div class="avoid-list">' + b.hated.map(function (x) { return '<span class="avoid-chip">✕ ' + escapeHtml(x) + '</span>'; }).join("") + '</div>' +
          '<div style="font-size:0.76rem;font-weight:700;color:var(--ink-muted);margin:10px 0 4px">Disliked (&minus;35 pts):</div>' +
          '<div class="avoid-list">' + b.disliked.map(function (x) { return '<span class="realm-pill">' + escapeHtml(x) + '</span>'; }).join("") + '</div>' +
        '</div>';
    } else if (activeSheetTab === "tracker") {
      contentHtml =
        '<div class="detail-card">' +
          '<h3 class="detail-heading"><span>Relationship Tracker</span><span class="detail-heading-tag tag-love">' + p.hearts + ' / ' + maxH + ' Hearts</span></h3>' +
          '<div class="heart-tracker-row">' +
            '<div class="stepper">' +
              '<button class="stepper-btn" data-step-heart="-1" aria-label="Minus 1 heart">&minus;</button>' +
              '<span class="stepper-val">♥ ' + p.hearts + '</span>' +
              '<button class="stepper-btn" data-step-heart="1" aria-label="Plus 1 heart">+</button>' +
            '</div>' +
            '<button class="check-pill ' + (p.fav ? 'checked-coral' : '') + '" data-sheet-toggle="fav">' + (p.fav ? '♥ Pinned Favorite' : '♡ Pin Favorite') + '</button>' +
          '</div>' +
          '<div class="heart-bar">' + pipsHtml + '</div>' +
          '<div style="font-size:0.8rem;color:var(--ink-muted);margin-bottom:10px">' + escapeHtml(nextMilestone) + '</div>' +
          '<div class="toggle-pill-row">' +
            '<button class="check-pill ' + (p.gifts[0] ? 'checked' : '') + '" data-sheet-gift="0">' + (p.gifts[0] ? '✓' : '○') + ' Weekly Gift 1</button>' +
            '<button class="check-pill ' + (p.gifts[1] ? 'checked' : '') + '" data-sheet-gift="1">' + (p.gifts[1] ? '✓' : '○') + ' Weekly Gift 2</button>' +
            '<button class="check-pill ' + (p.bday ? 'checked-coral' : '') + '" data-sheet-toggle="bday">' + (p.bday ? '✓' : '🎂') + ' Birthday Gift</button>' +
            '<button class="check-pill ' + (p.locket ? 'checked-coral' : '') + '" data-sheet-toggle="locket">' + (p.locket ? '✓' : '○') + ' Locket (Dating)</button>' +
            '<button class="check-pill ' + (p.married ? 'checked-coral' : '') + '" data-sheet-toggle="married">' + (p.married ? '💍' : '○') + ' Married</button>' +
          '</div>' +
        '</div>' +
        '<div class="detail-card">' +
          '<h3 class="detail-heading"><span>Personal Notes</span></h3>' +
          '<textarea class="notes-area" id="bachelorNotesInput" placeholder="Write a reminder for ' + escapeHtml(b.name) + ' (saved automatically on your device)...">' + escapeHtml(p.notes) + '</textarea>' +
        '</div>';
    } else {
      contentHtml =
        (b.unlockNote ? '<div class="unlock-alert"><strong>🔓 Unlock Requirement:</strong> ' + escapeHtml(b.unlockNote) + '</div>' : '') +
        '<div class="detail-card">' +
          '<h3 class="detail-heading"><span>About ' + escapeHtml(b.name) + '</span></h3>' +
          '<p style="margin:0;font-size:0.88rem">' + escapeHtml(b.bio) + '</p>' +
          '<div class="meta-grid">' +
            '<div class="meta-cell"><div class="meta-cell-label">Residence</div><div class="meta-cell-val">' + escapeHtml(b.residence) + '</div></div>' +
            '<div class="meta-cell"><div class="meta-cell-label">Family</div><div class="meta-cell-val">' + escapeHtml(b.family) + '</div></div>' +
          '</div>' +
        '</div>' +
        '<div class="detail-card">' +
          '<h3 class="detail-heading"><span>Where to Find ' + escapeHtml(b.name) + '</span></h3>' +
          '<ul class="schedule-list">' + b.scheduleSummary.map(function (line) { return '<li>' + escapeHtml(line) + '</li>'; }).join("") + '</ul>' +
        '</div>';
    }

    body.innerHTML = segmentNav + contentHtml;
    document.getElementById("sheetBackdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    activeModalId = null;
    document.getElementById("sheetBackdrop").classList.remove("open");
    document.body.style.overflow = "";
  }

  function renderItems() {
    const grid = document.getElementById("itemGrid");
    const countLabel = document.getElementById("itemCount");
    const list = visibleBachelors();
    const q = appState.itemQuery.trim().toLowerCase();

    const rows = Object.keys(CORAL_DATA.items).map(function (id) {
      const item = CORAL_DATA.items[id];
      const lovedBy = list.filter(function (b) { return b.lovedItems.indexOf(id) !== -1; });
      const likedBy = list.filter(function (b) { return b.likedItems.indexOf(id) !== -1; });
      return { id: id, item: item, lovedBy: lovedBy, likedBy: likedBy };
    }).filter(function (entry) {
      if (!entry.lovedBy.length && !entry.likedBy.length) return false;
      if (appState.itemCategory === "easy" && entry.item.difficulty !== "easy") return false;
      if (appState.itemCategory !== "all" && appState.itemCategory !== "easy" && entry.item.category !== appState.itemCategory) return false;
      if (q) {
        const who = entry.lovedBy.concat(entry.likedBy).map(function (b) { return b.name; }).join(" ");
        const blob = (entry.item.name + " " + entry.item.howToGet + " " + (entry.item.recipe || "") + " " + entry.item.seasons.join(" ") + " " + who).toLowerCase();
        if (blob.indexOf(q) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      return (b.lovedBy.length - a.lovedBy.length) || a.item.name.localeCompare(b.item.name);
    });

    if (countLabel) countLabel.textContent = rows.length + " gift items with full acquisition guides";

    if (!rows.length) {
      grid.innerHTML = '<div class="empty-state">No gift items match that search. Try "Tomato", "Beer", "Melon", "Geode", or "Fish".</div>';
      return;
    }

    grid.innerHTML = rows.map(function (entry) {
      const item = entry.item;
      const diffTxt = item.difficulty === "easy" ? "Easy" : item.difficulty === "medium" ? "Mid-Game" : "Rare / Late";
      return (
        '<div class="item-card">' +
          '<div class="item-card-head">' +
            '<h3 class="item-card-title">' + escapeHtml(item.name) + '</h3>' +
            '<div style="display:flex;gap:5px;flex-shrink:0">' +
              '<span class="diff-tag diff-' + item.difficulty + '">' + diffTxt + '</span>' +
              '<span class="realm-pill">' + (item.seasons[0] === "Any" ? "All Year" : escapeHtml(item.seasons.join("/"))) + '</span>' +
            '</div>' +
          '</div>' +
          '<p class="item-how">' + escapeHtml(item.howToGet) + '</p>' +
          (item.recipe ? '<div class="recipe-pill">🍳 ' + escapeHtml(item.recipe) + '</div>' : '') +
          (item.tip ? '<div class="tip-note" style="margin-top:0">💡 ' + escapeHtml(item.tip) + '</div>' : '') +
          (entry.lovedBy.length
            ? '<div class="who-row"><span class="who-label">♥ Loves:</span>' +
              entry.lovedBy.map(function (b) {
                return '<button class="bachelor-chip-btn chip-loved-by" data-open-bachelor="' + b.id + '">' + escapeHtml(b.name) + '</button>';
              }).join("") + '</div>'
            : '') +
          (entry.likedBy.length
            ? '<div class="who-row"><span class="who-label">★ Likes:</span>' +
              entry.likedBy.map(function (b) {
                return '<button class="bachelor-chip-btn chip-liked-by" data-open-bachelor="' + b.id + '">' + escapeHtml(b.name) + '</button>';
              }).join("") + '</div>'
            : '') +
        '</div>'
      );
    }).join("");
  }

  function renderCalendar() {
    const sSel = document.getElementById("currentSeasonSelect");
    const dSel = document.getElementById("currentDaySelect");
    if (sSel) sSel.value = appState.season;
    if (dSel) dSel.value = String(appState.day);

    document.querySelectorAll("[data-cal-season]").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.calSeason === appState.calSeason);
    });

    const grid = document.getElementById("calendarGrid");
    const daysHeader = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const seasonBdays = visibleBachelors().filter(function (b) { return b.birthday.season === appState.calSeason; });
    const seasonFests = CORAL_DATA.festivals.filter(function (f) { return f.season === appState.calSeason; });

    let markup = daysHeader.map(function (d) { return '<div class="cal-dow">' + d + '</div>'; }).join("");
    for (let day = 1; day <= 28; day++) {
      const today = appState.calSeason === appState.season && day === Number(appState.day);
      const bdays = seasonBdays.filter(function (b) { return b.birthday.day === day; });
      const fests = seasonFests.filter(function (f) { return f.day === day; });
      markup +=
        '<div class="cal-cell ' + (today ? 'is-today' : '') + '" data-set-day="' + appState.calSeason + ':' + day + '">' +
          '<span class="cal-day-num">' + day + (today ? ' •' : '') + '</span>' +
          bdays.map(function (b) {
            return '<span class="cal-event-pill cal-bday" data-open-bachelor="' + b.id + '" title="' + escapeHtml(b.name) + ' Birthday">🎂 ' + escapeHtml(b.name) + '</span>';
          }).join("") +
          fests.map(function (f) {
            return '<span class="cal-event-pill cal-fest" title="' + escapeHtml(f.name) + '">✦ ' + escapeHtml(f.name.split(" ")[0]) + '</span>';
          }).join("") +
        '</div>';
    }
    grid.innerHTML = markup;

    const upcoming = document.getElementById("upcomingBirthdaysList");
    const ordered = visibleBachelors()
      .map(function (b) { return { b: b, d: daysUntil(b) }; })
      .sort(function (a, b) { return a.d - b.d; });

    upcoming.innerHTML = ordered.map(function (row) {
      const label = row.d === 0 ? "TODAY! 5×" : row.d === 1 ? "Tomorrow" : ("In " + row.d + "d");
      return (
        '<div class="upcoming-row" data-open-bachelor="' + row.b.id + '">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0">' +
            renderMiniPortrait(row.b) +
            '<div style="min-width:0">' +
              '<div style="font-weight:700;font-size:0.9rem;display:flex;align-items:center;gap:6px;flex-wrap:wrap">' + escapeHtml(row.b.name) + ' <span class="season-pill season-' + row.b.birthday.season + '">' + row.b.birthday.season + ' ' + row.b.birthday.day + '</span></div>' +
              '<div style="font-size:0.76rem;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Prep: ' + escapeHtml(row.b.easiestLove) + '</div>' +
            '</div>' +
          '</div>' +
          '<span style="font-size:0.76rem;font-weight:700;color:' + (row.d === 0 ? 'var(--coral)' : 'var(--teal)') + ';flex-shrink:0">' + label + '</span>' +
        '</div>'
      );
    }).join("");
  }

  function refreshCalculator() {
    const reaction = (document.getElementById("calcReaction") || {}).value || "love";
    const mult = parseFloat((document.getElementById("calcQuality") || {}).value || "1");
    const bday = Boolean((document.getElementById("calcBirthday") || {}).checked);
    const base = CORAL_DATA.giftPoints[reaction] || 0;
    const total = Math.floor(base * mult) * (bday ? 5 : 1);

    const ptsEl = document.getElementById("calcResultPts");
    const noteEl = document.getElementById("calcResultNote");
    if (ptsEl) {
      ptsEl.textContent = (total >= 0 ? "+" : "") + total.toLocaleString() + " pts";
      ptsEl.style.color = total < 0 ? "var(--avoid)" : "var(--teal)";
    }
    if (noteEl) {
      if (total <= 0) {
        noteEl.textContent = "Avoid! Removes heart points (though a bachelor's heart level never drops below his current whole heart).";
      } else if (bday) {
        noteEl.textContent = "5× Birthday bonus! Worth roughly " + (total / 450).toFixed(1) + " mid-tier hearts from a single gift.";
      } else {
        const g8 = Math.ceil(3800 / total);
        const g10 = Math.ceil(5250 / total);
        noteEl.textContent = "From 0 Hearts (gifts only): ~" + g8 + " gifts to reach Heart 8 (Locket) or ~" + g10 + " gifts to reach Heart 10 (Proposal).";
      }
    }
  }

  function renderMyApp() {
    const list = visibleBachelors();
    let heartsSum = 0;
    let giftsDone = 0;
    let dating = 0;
    let spouse = "";

    list.forEach(function (b) {
      const p = ensureProgress(b.id);
      heartsSum += p.hearts;
      if (p.gifts[0]) giftsDone++;
      if (p.gifts[1]) giftsDone++;
      if (p.locket) dating++;
      if (p.married) spouse = b.name;
    });

    const stats = document.getElementById("myStatsRow");
    if (stats) {
      stats.innerHTML =
        '<div class="stat-tile"><div class="stat-num">' + heartsSum + '</div><div class="stat-lbl">Total Hearts</div></div>' +
        '<div class="stat-tile"><div class="stat-num">' + giftsDone + '/' + (list.length * 2) + '</div><div class="stat-lbl">Weekly Gifts</div></div>' +
        '<div class="stat-tile"><div class="stat-num">' + (spouse ? '💍' : dating) + '</div><div class="stat-lbl">' + (spouse ? escapeHtml(spouse) : 'Dating (Locket)') + '</div></div>';
    }

    const standaloneBadge = document.getElementById("iosStandaloneBadge");
    if (standaloneBadge) {
      const standalone = window.navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
      standaloneBadge.textContent = standalone ? "✓ Running as iPhone App" : "iPhone PWA Ready";
      standaloneBadge.className = "detail-heading-tag " + (standalone ? "tag-like" : "tag-love");
    }

    const checklist = document.getElementById("weeklyChecklist");
    const pinned = list.filter(function (b) { return ensureProgress(b.id).fav; });
    const rows = pinned.length ? pinned : list;
    if (checklist) {
      checklist.innerHTML =
        '<div style="font-size:0.78rem;color:var(--ink-muted);margin-bottom:8px">' +
          (pinned.length ? "Focused on your " + pinned.length + " pinned favorite(s):" : "Pin favorites on the Bachelors tab to focus this checklist — showing all:") +
        '</div>' +
        rows.map(function (b) {
          const p = ensureProgress(b.id);
          return (
            '<div class="upcoming-row" style="margin-bottom:7px">' +
              '<div data-open-bachelor="' + b.id + '" style="display:flex;align-items:center;gap:10px;min-width:0;flex:1">' +
                renderMiniPortrait(b) +
                '<div style="min-width:0">' +
                  '<div style="font-weight:700;font-size:0.88rem">' + escapeHtml(b.name) + ' <span style="color:var(--coral)">♥ ' + p.hearts + '</span></div>' +
                  '<div style="font-size:0.75rem;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Grab: ' + escapeHtml(b.easiestLove) + '</div>' +
                '</div>' +
              '</div>' +
              '<div class="weekly-dots">' +
                '<button class="gift-dot ' + (p.gifts[0] ? 'checked' : '') + '" data-quick-gift="' + b.id + ':0">' + (p.gifts[0] ? '✓' : '') + '</button>' +
                '<button class="gift-dot ' + (p.gifts[1] ? 'checked' : '') + '" data-quick-gift="' + b.id + ':1">' + (p.gifts[1] ? '✓' : '') + '</button>' +
              '</div>' +
            '</div>'
          );
        }).join("");
    }
  }

  function activateTab(tab) {
    appState.activeTab = tab;
    persistModel();
    document.querySelectorAll(".view-section").forEach(function (sec) {
      sec.classList.toggle("active", sec.id === "view-" + tab);
    });
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    if (tab === "bachelors") renderBachelors();
    else if (tab === "items") renderItems();
    else if (tab === "calendar") renderCalendar();
    else if (tab === "guide") refreshCalculator();
    else if (tab === "myapp") renderMyApp();
    window.scrollTo(0, 0);
  }

  function bindControls() {
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () { activateTab(btn.dataset.tab); });
    });

    const dayPill = document.getElementById("headerDayPill");
    if (dayPill) dayPill.addEventListener("click", function () { activateTab("calendar"); });

    function flipTheme() {
      appState.theme = appState.theme === "dark" ? "light" : "dark";
      persistModel();
      syncTheme();
      notify(appState.theme === "dark" ? "Reef Night mode enabled" : "Tropical Sun mode enabled");
    }
    const tBtn = document.getElementById("themeToggleBtn");
    const mBtn = document.getElementById("myAppThemeBtn");
    if (tBtn) tBtn.addEventListener("click", flipTheme);
    if (mBtn) mBtn.addEventListener("click", flipTheme);

    const bSearch = document.getElementById("bachelorSearch");
    const bClear = document.getElementById("bachelorSearchClear");
    if (bSearch) {
      bSearch.addEventListener("input", function (e) {
        appState.searchQuery = e.target.value;
        if (bClear) bClear.classList.toggle("visible", appState.searchQuery.length > 0);
        renderBachelors();
      });
    }
    if (bClear) {
      bClear.addEventListener("click", function () {
        appState.searchQuery = "";
        if (bSearch) bSearch.value = "";
        bClear.classList.remove("visible");
        renderBachelors();
      });
    }

    document.querySelectorAll("[data-filter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        appState.bachelorFilter = chip.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach(function (c) { c.classList.toggle("active", c === chip); });
        renderBachelors();
      });
    });

    document.querySelectorAll("[data-season-filter]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        appState.seasonFilter = chip.dataset.seasonFilter;
        document.querySelectorAll("[data-season-filter]").forEach(function (c) { c.classList.toggle("chip-soft-active", c === chip); });
        renderBachelors();
      });
    });

    const rajToggle = document.getElementById("includeRajToggle");
    if (rajToggle) {
      rajToggle.addEventListener("change", function (e) {
        appState.includeRaj = e.target.checked;
        persistModel();
        renderBachelors();
        renderItems();
        renderCalendar();
        renderMyApp();
        notify(appState.includeRaj ? "Included Raj (they/them)" : "Showing the 14 male bachelors");
      });
    }

    const iSearch = document.getElementById("itemSearch");
    const iClear = document.getElementById("itemSearchClear");
    if (iSearch) {
      iSearch.addEventListener("input", function (e) {
        appState.itemQuery = e.target.value;
        if (iClear) iClear.classList.toggle("visible", appState.itemQuery.length > 0);
        renderItems();
      });
    }
    if (iClear) {
      iClear.addEventListener("click", function () {
        appState.itemQuery = "";
        if (iSearch) iSearch.value = "";
        iClear.classList.remove("visible");
        renderItems();
      });
    }

    document.querySelectorAll("[data-item-cat]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        appState.itemCategory = chip.dataset.itemCat;
        document.querySelectorAll("[data-item-cat]").forEach(function (c) { c.classList.toggle("active", c === chip); });
        renderItems();
      });
    });

    document.querySelectorAll("[data-cal-season]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        appState.calSeason = chip.dataset.calSeason;
        persistModel();
        renderCalendar();
      });
    });

    const sSel = document.getElementById("currentSeasonSelect");
    const dSel = document.getElementById("currentDaySelect");
    if (sSel) {
      sSel.addEventListener("change", function (e) {
        appState.season = e.target.value;
        appState.calSeason = appState.season;
        persistModel();
        syncHeaderDate();
        renderCalendar();
        renderBirthdayBanner();
      });
    }
    if (dSel) {
      dSel.addEventListener("change", function (e) {
        appState.day = Number(e.target.value);
        persistModel();
        syncHeaderDate();
        renderCalendar();
        renderBirthdayBanner();
      });
    }

    const nextDay = document.getElementById("nextDayBtn");
    if (nextDay) {
      nextDay.addEventListener("click", function () {
        appState.day += 1;
        if (appState.day > 28) {
          appState.day = 1;
          appState.season = CORAL_DATA.seasons[(CORAL_DATA.seasons.indexOf(appState.season) + 1) % 4];
          appState.calSeason = appState.season;
        }
        persistModel();
        syncHeaderDate();
        renderCalendar();
        renderBirthdayBanner();
        notify("Advanced to " + appState.season + " " + appState.day);
      });
    }

    function clearWeekly() {
      Object.keys(appState.progress).forEach(function (k) {
        appState.progress[k].gifts = [false, false];
      });
      persistModel();
      renderBachelors();
      renderMyApp();
      notify("Weekly gifts reset for the new in-game week!");
    }
    const rw1 = document.getElementById("resetWeekBtn");
    const rw2 = document.getElementById("myAppResetWeekBtn");
    if (rw1) rw1.addEventListener("click", clearWeekly);
    if (rw2) rw2.addEventListener("click", clearWeekly);

    ["calcReaction", "calcQuality", "calcBirthday"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", refreshCalculator);
    });

    const expBtn = document.getElementById("exportDataBtn");
    if (expBtn) {
      expBtn.addEventListener("click", function () {
        const blob = new Blob([JSON.stringify(appState, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "coral-hearts-backup.json";
        link.click();
        URL.revokeObjectURL(url);
        notify("Downloaded coral-hearts-backup.json");
      });
    }

    const impInput = document.getElementById("importDataInput");
    if (impInput) {
      impInput.addEventListener("change", function (e) {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function () {
          try {
            const parsed = JSON.parse(String(reader.result));
            appState = Object.assign({}, initialModel, parsed, { progress: parsed.progress || {} });
            persistModel();
            syncTheme();
            syncHeaderDate();
            activateTab(appState.activeTab || "bachelors");
            notify("Save backup restored!");
          } catch (_err) {
            notify("Invalid backup JSON file.");
          }
        };
        reader.readAsText(file);
        e.target.value = "";
      });
    }

    // Delegated click interactions
    document.addEventListener("click", function (e) {
      const quickGift = e.target.closest("[data-quick-gift]");
      if (quickGift) {
        e.stopPropagation();
        const parts = quickGift.dataset.quickGift.split(":");
        const p = ensureProgress(parts[0]);
        p.gifts[Number(parts[1])] = !p.gifts[Number(parts[1])];
        persistModel();
        renderBachelors();
        renderMyApp();
        return;
      }

      const favToggle = e.target.closest("[data-toggle-fav]");
      if (favToggle) {
        e.stopPropagation();
        const p = ensureProgress(favToggle.dataset.toggleFav);
        p.fav = !p.fav;
        persistModel();
        renderBachelors();
        renderMyApp();
        notify(p.fav ? "Pinned to favorites ♥" : "Unpinned from favorites");
        return;
      }

      const openTarget = e.target.closest("[data-open-bachelor]");
      if (openTarget) {
        e.stopPropagation();
        openBachelorSheet(openTarget.dataset.openBachelor);
        return;
      }

      const calDay = e.target.closest("[data-set-day]");
      if (calDay && !e.target.closest("[data-open-bachelor]")) {
        const parts = calDay.dataset.setDay.split(":");
        appState.season = parts[0];
        appState.day = Number(parts[1]);
        persistModel();
        syncHeaderDate();
        renderCalendar();
        renderBirthdayBanner();
        notify("Date set to " + parts[0] + " " + parts[1]);
        return;
      }

      if (e.target.id === "closeSheetBtn" || e.target.id === "sheetBackdrop") {
        closeModal();
        return;
      }

      const accBtn = e.target.closest("[data-toggle-accordion]");
      if (accBtn) {
        const row = accBtn.closest(".gift-row");
        if (row) row.classList.toggle("expanded");
        return;
      }

      if (activeModalId) {
        const sheetTabBtn = e.target.closest("[data-sheet-tab]");
        if (sheetTabBtn) {
          activeSheetTab = sheetTabBtn.dataset.sheetTab;
          openBachelorSheet(activeModalId, true);
          return;
        }

        const p = ensureProgress(activeModalId);
        const maxH = p.married ? 15 : p.locket ? 10 : 8;

        const stepper = e.target.closest("[data-step-heart]");
        if (stepper) {
          p.hearts = Math.max(0, Math.min(maxH, p.hearts + Number(stepper.dataset.stepHeart)));
          persistModel();
          openBachelorSheet(activeModalId, true);
          renderBachelors();
          return;
        }

        const pip = e.target.closest("[data-set-heart]");
        if (pip) {
          const val = Number(pip.dataset.setHeart);
          if (val > maxH) {
            notify(val <= 10 ? "Enable 'Locket (Dating)' to unlock Hearts 9–10" : "Enable 'Married' to unlock Hearts 11–15");
            return;
          }
          p.hearts = p.hearts === val ? val - 1 : val;
          persistModel();
          openBachelorSheet(activeModalId, true);
          renderBachelors();
          return;
        }

        const sGift = e.target.closest("[data-sheet-gift]");
        if (sGift) {
          const idx = Number(sGift.dataset.sheetGift);
          p.gifts[idx] = !p.gifts[idx];
          persistModel();
          openBachelorSheet(activeModalId, true);
          renderBachelors();
          return;
        }

        const sToggle = e.target.closest("[data-sheet-toggle]");
        if (sToggle) {
          const key = sToggle.dataset.sheetToggle;
          p[key] = !p[key];
          if (key === "married" && p.married) {
            p.locket = true;
            if (p.hearts < 10) p.hearts = 10;
          }
          if (key === "locket" && !p.locket) {
            p.married = false;
            if (p.hearts > 8) p.hearts = 8;
          }
          persistModel();
          openBachelorSheet(activeModalId, true);
          renderBachelors();
          return;
        }
      }
    });

    document.addEventListener("input", function (e) {
      if (e.target && e.target.id === "bachelorNotesInput" && activeModalId) {
        ensureProgress(activeModalId).notes = e.target.value;
        persistModel();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && activeModalId) closeModal();
    });
  }

  function initOfflineWorker() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }
  }

  syncTheme();
  syncHeaderDate();
  bindControls();
  activateTab(appState.activeTab || "bachelors");
  initOfflineWorker();
})();
