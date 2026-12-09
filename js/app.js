import { AKTUELLES_ITEMS, UPCOMING_DATES } from '../data/aktuelles_2026.js';
import { DECISION_CATEGORIES, DECISIONS } from '../data/decisions_2026.js';
import { PARTY_DOSSIER_ORDER, PARTY_DOSSIERS } from '../data/parties_info.js';
import {
  BUNDESREGIERUNG,
  ELECTION_YEAR_COLORS,
  GOV_TYPES,
  PARTIES,
  STATE_ORDER,
  STATES,
} from '../data/politics_2026.js';
import { projectGeoJSON } from './geo.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Application State
const appState = {
  activeView: 'map', // 'map' | 'aktuelles' | 'decisions' | 'parties'
  selectedId: 'DE-BW',
  inspectorTab: 'overview', // 'overview' | 'decisions'
  mode: 'party', // 'party' | 'govType' | 'bundesrat' | 'election'
  partyFilter: null,
  projected: null,
  // Aktuelles view filters & live feed data
  aktuellesMode: 'all', // 'all' | 'live' | 'curated'
  aktuellesScope: 'ALL', // 'ALL' | 'BUND' | 'STATES'
  aktuellesOrigin: 'ALL', // 'ALL' | 'tagesschau' | 'bundestag' | 'bundesrat' | 'bundesregierung'
  liveFeed: null,
  // Decisions view filters
  decisionSearch: '',
  decisionScope: 'ALL', // 'ALL' | 'BUND' | 'STATES'
  decisionCategory: 'ALL',
  decisionParty: 'ALL',
  // Parties view selection
  selectedPartyId: 'CDU',
};

// DOM Elements
const mapSvg = document.getElementById('germany-map');
const tooltipEl = document.getElementById('map-tooltip');
const inspectorBody = document.getElementById('inspector-body');
const stateSelect = document.getElementById('state-select');
const stateDecisionsCountEl = document.getElementById('state-decisions-count');
const inspectorTabButtons = document.querySelectorAll('.inspector-tab');
const legendHeading = document.getElementById('legend-heading');
const legendItems = document.getElementById('legend-items');
const legendResetBtn = document.getElementById('legend-reset-btn');
const modeButtons = document.querySelectorAll('.mode-btn');

const viewTabs = document.querySelectorAll('.view-tab');
const viewMap = document.getElementById('view-map');
const viewAktuelles = document.getElementById('view-aktuelles');
const viewDecisions = document.getElementById('view-decisions');
const viewParties = document.getElementById('view-parties');
const navAktuellesCount = document.getElementById('nav-aktuelles-count');
const navDecisionsCount = document.getElementById('nav-decisions-count');
const navPartiesCount = document.getElementById('nav-parties-count');

const headerDateLabel = document.getElementById('header-date-label');
const aktuellesUpdatedLabel = document.getElementById('aktuelles-updated-label');
const aktuellesSourceChips = document.getElementById('aktuelles-source-chips');
const aktuellesFeedEl = document.getElementById('aktuelles-feed');
const upcomingListEl = document.getElementById('upcoming-list');
const aktModeBtns = document.querySelectorAll('.akt-mode-btn');
const aktScopeBtns = document.querySelectorAll('.akt-scope-btn');

const decisionsSearchInput = document.getElementById('decisions-search');
const decisionsScopeButtons = document.querySelectorAll('.scope-btn');
const decisionsPartySelect = document.getElementById('decisions-party-filter');
const decisionsCategoryChips = document.getElementById('decisions-category-chips');
const decisionsGrid = document.getElementById('decisions-grid');
const decisionsSubtitle = document.getElementById('decisions-subtitle');

const partyListEl = document.getElementById('party-list');
const partyDossierBody = document.getElementById('party-dossier-body');

const bundBtn = document.getElementById('bund-btn');
const bundModal = document.getElementById('bund-modal');
const bundModalClose = document.getElementById('bund-modal-close');
const bundModalContent = document.getElementById('bund-modal-content');

// Clean modern slate-to-blue scale for Bundesrat power mode
const BUNDESRAT_COLORS = {
  6: '#1E3A8A',
  5: '#2563EB',
  4: '#60A5FA',
  3: '#94A3B8',
};

function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, v);
  }
  return el;
}

function getStatusClass(status) {
  const s = status.toLowerCase();
  if (s.includes('kraft')) return 'status-inkraft';
  if (s.includes('beratung')) return 'status-beratung';
  if (s.includes('urteil')) return 'status-urteil';
  return 'status-beschlossen';
}

function getScopeLabel(scope) {
  if (scope === 'BUND') return 'Bund';
  return STATES[scope]?.name || scope;
}

function renderAvatarBox(photo, name, initials, party) {
  if (photo) {
    return `
      <div class="leader-shield" style="background:${party.color};color:${party.text};box-shadow:0 0 0 2.5px ${party.color}, 0 6px 16px rgba(15,23,42,0.14)">
        <img class="leader-photo" src="${photo}" alt="Porträt von ${name}" loading="lazy" onerror="this.remove();" />
      </div>
    `;
  }
  return `<div class="leader-shield" style="background:${party.color};color:${party.text}">${initials}</div>`;
}

function renderPartyPillButton(pKey) {
  const p = PARTIES[pKey];
  if (!p) return '';
  const hasDossier = Boolean(PARTY_DOSSIERS[pKey]);
  if (hasDossier) {
    return `<button type="button" class="party-pill clickable-party" data-open-party="${pKey}" style="background:${p.color};color:${p.text}" title="Partei-Dossier zu ${p.fullName} öffnen">${p.name}</button>`;
  }
  return `<span class="party-pill" style="background:${p.color};color:${p.text}" title="${p.fullName}">${p.name}</span>`;
}

// ==========================================================================
// NAVIGATION BETWEEN VIEWS (MAP / DECISIONS / PARTIES)
// ==========================================================================

function switchView(viewName) {
  appState.activeView = viewName;
  hideTooltip();

  viewTabs.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });

  viewMap.classList.toggle('hidden', viewName !== 'map');
  viewAktuelles.classList.toggle('hidden', viewName !== 'aktuelles');
  viewDecisions.classList.toggle('hidden', viewName !== 'decisions');
  viewParties.classList.toggle('hidden', viewName !== 'parties');

  if (window.innerWidth <= 1120) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (viewName === 'aktuelles') {
    renderAktuellesView();
  } else if (viewName === 'decisions') {
    renderDecisionsView();
  } else if (viewName === 'parties') {
    renderPartiesView();
  }
}

function openPartyDossier(partyId) {
  if (!PARTY_DOSSIERS[partyId]) return;
  appState.selectedPartyId = partyId;
  closeBundModal();
  switchView('parties');
}

function jumpToStateOnMap(stateId) {
  if (!STATES[stateId]) return;
  appState.inspectorTab = 'overview';
  syncInspectorTabUI();
  selectState(stateId);
  switchView('map');
}

// ==========================================================================
// MAP COLORING & SVG RENDERING
// ==========================================================================

function getStateFill(state) {
  if (appState.mode === 'party') {
    return PARTIES[state.leader.party]?.color || '#475569';
  }
  if (appState.mode === 'govType') {
    return GOV_TYPES[state.govType]?.color || '#475569';
  }
  if (appState.mode === 'bundesrat') {
    return BUNDESRAT_COLORS[state.bundesratVotes] || '#94A3B8';
  }
  if (appState.mode === 'election') {
    return ELECTION_YEAR_COLORS[state.nextElection]?.color || '#64748B';
  }
  return '#475569';
}

function getBadgeLabel(state) {
  if (appState.mode === 'party') {
    const p = PARTIES[state.leader.party];
    return { top: state.short, main: p.name, accent: p.color };
  }
  if (appState.mode === 'govType') {
    const g = GOV_TYPES[state.govType];
    return { top: state.short, main: g.short, accent: g.color };
  }
  if (appState.mode === 'bundesrat') {
    return {
      top: state.short,
      main: `${state.bundesratVotes} St.`,
      accent: BUNDESRAT_COLORS[state.bundesratVotes],
    };
  }
  if (appState.mode === 'election') {
    return {
      top: state.short,
      main: String(state.nextElection),
      accent: ELECTION_YEAR_COLORS[state.nextElection]?.color || '#64748B',
    };
  }
  return { top: state.short, main: '', accent: '#475569' };
}

function renderMap() {
  const { width, height, features } = appState.projected;
  mapSvg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  mapSvg.innerHTML = '';

  const deepShadowLayer = createSvgEl('g', { class: 'layer-deep-shadow', 'aria-hidden': 'true' });
  const extrusionLayer = createSvgEl('g', { class: 'layer-extrusion', 'aria-hidden': 'true' });
  const statesLayer = createSvgEl('g', { class: 'layer-states' });
  const badgesLayer = createSvgEl('g', { class: 'layer-badges' });

  for (const feat of features) {
    deepShadowLayer.appendChild(createSvgEl('path', { d: feat.d, class: 'map-extrusion-deep' }));
    extrusionLayer.appendChild(createSvgEl('path', { d: feat.d, class: 'map-extrusion' }));

    const state = STATES[feat.id];
    const g = createSvgEl('g', {
      class: 'state-tile',
      'data-id': feat.id,
      role: 'button',
      'aria-label': `${state.name} – ${state.leader.name} (${PARTIES[state.leader.party].name})`,
    });

    const path = createSvgEl('path', {
      d: feat.d,
      class: 'state-shape',
      fill: getStateFill(state),
    });

    g.appendChild(path);
    g.addEventListener('mouseenter', (e) => handleStateHover(state, e));
    g.addEventListener('mousemove', (e) => positionTooltip(e));
    g.addEventListener('mouseleave', hideTooltip);
    g.addEventListener('click', () => selectState(feat.id, { scrollOnMobile: true }));

    statesLayer.appendChild(g);

    const bg = createSvgEl('g', {
      class: `state-badge-group ${feat.callout ? 'clickable-callout' : ''}`,
      'data-badge-id': feat.id,
    });

    if (feat.callout) {
      bg.addEventListener('click', () => selectState(feat.id, { scrollOnMobile: true }));
      bg.addEventListener('mouseenter', (e) => handleStateHover(state, e));
      bg.addEventListener('mousemove', (e) => positionTooltip(e));
      bg.addEventListener('mouseleave', hideTooltip);

      const midX = (feat.cx + feat.labelX) / 2;
      const midY = (feat.cy + feat.labelY) / 2 - 4;
      bg.appendChild(
        createSvgEl('path', {
          d: `M${feat.cx},${feat.cy} Q${midX},${midY} ${feat.labelX},${feat.labelY}`,
          class: 'callout-line',
        })
      );
      bg.appendChild(
        createSvgEl('circle', {
          cx: feat.cx,
          cy: feat.cy,
          r: 3.2,
          class: 'callout-dot',
        })
      );
    }

    const badgeInfo = getBadgeLabel(state);
    const pillW = badgeInfo.main.length > 6 ? 68 : 56;
    const pillH = 28;
    const px = feat.labelX - pillW / 2;
    const py = feat.labelY - pillH / 2;

    bg.appendChild(
      createSvgEl('rect', {
        x: px,
        y: py,
        width: pillW,
        height: pillH,
        rx: 8,
        class: 'badge-pill',
      })
    );

    bg.appendChild(
      createSvgEl('rect', {
        x: px + 3,
        y: py + 4,
        width: 4.5,
        height: pillH - 8,
        rx: 2.2,
        fill: badgeInfo.accent,
        class: 'badge-accent-bar',
      })
    );

    const topText = createSvgEl('text', {
      x: feat.labelX + 3,
      y: py + 10.5,
      class: 'badge-state-short',
    });
    topText.textContent = badgeInfo.top;
    bg.appendChild(topText);

    const mainText = createSvgEl('text', {
      x: feat.labelX + 3,
      y: py + 23,
      class: 'badge-main-text',
    });
    mainText.textContent = badgeInfo.main;
    bg.appendChild(mainText);

    if (appState.mode === 'party' && state.coalition.length > 1) {
      const dots = state.coalition;
      const spacing = 9;
      const startX = feat.labelX - ((dots.length - 1) * spacing) / 2;
      dots.forEach((pKey, idx) => {
        bg.appendChild(
          createSvgEl('circle', {
            cx: startX + idx * spacing,
            cy: py + pillH + 5.5,
            r: 3,
            fill: PARTIES[pKey]?.color || '#64748B',
            stroke: '#FFFFFF',
            'stroke-width': 1.2,
          })
        );
      });
    }

    badgesLayer.appendChild(bg);
  }

  mapSvg.appendChild(deepShadowLayer);
  mapSvg.appendChild(extrusionLayer);
  mapSvg.appendChild(statesLayer);
  mapSvg.appendChild(badgesLayer);

  syncMapVisualState();
}

function syncMapVisualState() {
  const tiles = mapSvg.querySelectorAll('.state-tile');
  const badges = mapSvg.querySelectorAll('.state-badge-group');

  tiles.forEach((tile) => {
    const id = tile.dataset.id;
    const state = STATES[id];
    const shape = tile.querySelector('.state-shape');

    shape.setAttribute('fill', getStateFill(state));
    tile.classList.toggle('selected', id === appState.selectedId);

    let dimmed = false;
    let juniorMatch = false;

    if (appState.mode === 'party' && appState.partyFilter) {
      const isLead = state.leader.party === appState.partyFilter;
      const inCoalition = state.coalition.includes(appState.partyFilter);
      if (!inCoalition) {
        dimmed = true;
      } else if (!isLead) {
        juniorMatch = true;
      }
    }

    tile.classList.toggle('dimmed', dimmed);
    tile.classList.toggle('junior-match', juniorMatch);
  });

  badges.forEach((bg) => {
    const id = bg.dataset.badgeId;
    const state = STATES[id];
    const pill = bg.querySelector('.badge-pill');
    const accentBar = bg.querySelector('.badge-accent-bar');
    const mainText = bg.querySelector('.badge-main-text');
    const info = getBadgeLabel(state);

    pill.classList.toggle('selected-pill', id === appState.selectedId);
    accentBar.setAttribute('fill', info.accent);
    mainText.textContent = info.main;

    let dimmed = false;
    if (appState.mode === 'party' && appState.partyFilter) {
      dimmed = !state.coalition.includes(appState.partyFilter);
    }
    bg.classList.toggle('dimmed', dimmed);
  });
}

// ==========================================================================
// HOVER TOOLTIP
// ==========================================================================

function handleStateHover(state, event) {
  const stateDecisionCount = DECISIONS.filter((d) => d.scope === state.id).length;
  const coalitionHtml = state.coalition
    .map((k) => {
      const p = PARTIES[k];
      return `<span class="tt-pill" style="background:${p.color};color:${p.text}">${p.name}</span>`;
    })
    .join('');

  const avatarHtml = state.leader.photo
    ? `<img class="tt-avatar" src="${state.leader.photo}" alt="${state.leader.name}" />`
    : '';

  tooltipEl.innerHTML = `
    <div class="tt-header-row">
      ${avatarHtml}
      <div>
        <div class="tt-state">${state.name}</div>
        <div class="tt-leader">${state.leader.title}: <strong>${state.leader.name}</strong></div>
      </div>
    </div>
    <div class="tt-row">${coalitionHtml}</div>
    <div class="tt-hint">${state.bundesratVotes} Bundesrat-Stimmen · ${stateDecisionCount} aktuelle Beschlüsse</div>
  `;

  tooltipEl.classList.add('visible');
  tooltipEl.setAttribute('aria-hidden', 'false');
  positionTooltip(event);
}

function positionTooltip(event) {
  const pad = 16;
  const rect = tooltipEl.getBoundingClientRect();
  let x = event.clientX;
  let y = event.clientY;
  if (x + rect.width + 24 > window.innerWidth) {
    x = event.clientX - rect.width - 28;
  }
  if (y + rect.height + 24 > window.innerHeight) {
    y = event.clientY - rect.height - 24;
  }
  tooltipEl.style.left = `${Math.max(pad, x)}px`;
  tooltipEl.style.top = `${Math.max(pad, y)}px`;
}

function hideTooltip() {
  tooltipEl.classList.remove('visible');
  tooltipEl.setAttribute('aria-hidden', 'true');
}

// ==========================================================================
// RIGHT INSPECTOR PANEL (OVERVIEW & STATE DECISIONS TABS)
// ==========================================================================

function syncInspectorTabUI() {
  inspectorTabButtons.forEach((btn) => {
    const active = btn.dataset.itab === appState.inspectorTab;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

function selectState(stateId, { scrollOnMobile = false } = {}) {
  appState.selectedId = stateId;
  stateSelect.value = stateId;
  syncMapVisualState();
  renderInspector(STATES[stateId]);

  if (scrollOnMobile && window.innerWidth <= 820) {
    const panel = document.querySelector('.inspector-panel');
    if (panel) {
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}

function renderInspector(state) {
  const stateDecisions = DECISIONS.filter((d) => d.scope === state.id);
  stateDecisionsCountEl.textContent = String(stateDecisions.length);

  if (appState.inspectorTab === 'decisions') {
    const cardsHtml = stateDecisions
      .map(
        (d) => `
        <article class="state-decision-card">
          <div class="decision-meta-row">
            <span class="cat-pill">${d.category}</span>
            <span class="status-pill ${getStatusClass(d.status)}">${d.status}</span>
            <span class="decision-date">${d.date}</span>
          </div>
          <h3 class="decision-title">${d.title}</h3>
          <p class="decision-summary">${d.summary}</p>
          <div class="decision-footer-row">
            <div class="coalition-chips">${d.parties.map(renderPartyPillButton).join('')}</div>
            <a class="source-link" href="${d.sourceUrl}" target="_blank" rel="noopener">${d.source} ↗</a>
          </div>
        </article>
      `
      )
      .join('');

    inspectorBody.innerHTML = `
      <div class="state-header" style="margin-bottom:-4px;">
        <div>
          <div class="section-label">Landesbeschlüsse 2025–2026</div>
          <h2 class="state-title" style="font-size:1.3rem;margin-top:3px;">${state.name}</h2>
        </div>
      </div>
      <div>${cardsHtml}</div>
      <button type="button" class="inline-action-btn" id="open-all-decisions-btn">
        Alle ${DECISIONS.length} Bundes- & Landesbeschlüsse öffnen →
      </button>
    `;

    const allBtn = document.getElementById('open-all-decisions-btn');
    if (allBtn) {
      allBtn.addEventListener('click', () => {
        appState.decisionScope = 'ALL';
        appState.decisionSearch = '';
        appState.decisionCategory = 'ALL';
        appState.decisionParty = 'ALL';
        switchView('decisions');
      });
    }
    return;
  }

  // Overview Tab
  const leadParty = PARTIES[state.leader.party];
  const govType = GOV_TYPES[state.govType];
  const latestDecision = stateDecisions[0];

  const ribbonHtml = state.coalition
    .map((k) => `<span style="background:${PARTIES[k].color}"></span>`)
    .join('');

  const coalitionChipsHtml = state.coalition.map(renderPartyPillButton).join('');

  const pipsHtml = Array.from({ length: 6 }, (_, i) => {
    const filled = i < state.bundesratVotes ? 'filled' : '';
    return `<span class="vote-pip ${filled}"></span>`;
  }).join('');

  const highlightsHtml = state.highlights
    .map((h) => `<span class="highlight-tag">${h}</span>`)
    .join('');

  const soonTag = state.nextElection === 2027 ? ' · Bald' : '';

  const previewHtml = latestDecision
    ? `
      <div class="section-block" style="padding-top:14px;border-top:1px solid var(--border);">
        <div class="section-label">Jüngste Entscheidung im Land</div>
        <div class="decision-meta-row">
          <span class="cat-pill">${latestDecision.category}</span>
          <span class="status-pill ${getStatusClass(latestDecision.status)}">${latestDecision.status}</span>
          <span class="decision-date">${latestDecision.date}</span>
        </div>
        <div class="decision-title" style="font-size:0.88rem;">${latestDecision.title}</div>
        <button type="button" class="inline-action-btn" id="switch-to-state-decisions">
          Alle ${stateDecisions.length} Beschlüsse aus ${state.name} ansehen →
        </button>
      </div>
    `
    : '';

  inspectorBody.innerHTML = `
    <div class="coalition-ribbon" aria-hidden="true">${ribbonHtml}</div>

    <div class="state-header">
      <div>
        <h2 class="state-title">${state.name}</h2>
        <div class="state-subtitle">${state.capital} · ${state.regionTag}</div>
      </div>
      <span class="gov-status-badge" style="color:${govType.color}">${govType.short}</span>
    </div>

    <div class="leader-row">
      ${renderAvatarBox(state.leader.photo, state.leader.name, state.leader.initials, leadParty)}
      <div class="leader-info">
        <div class="leader-role">${state.leader.title}</div>
        <div class="leader-name">${state.leader.name}</div>
        <div class="leader-meta-row">
          ${renderPartyPillButton(state.leader.party)}
          <span class="since-tag">seit ${state.leader.since}</span>
        </div>
      </div>
    </div>

    <div class="section-block">
      <div class="section-label">Regierungsbündnis (Partei anklicken für Profil)</div>
      <div class="coalition-name">${state.coalitionName}</div>
      <div class="coalition-chips">${coalitionChipsHtml}</div>
    </div>

    <div class="stats-grid">
      <div class="stat-item">
        <div class="stat-label">Bundesrat</div>
        <div class="stat-value">${state.bundesratVotes} <span class="stat-sub">/ 69 Stimmen</span></div>
        <div class="vote-pips" aria-label="${state.bundesratVotes} von maximal 6 Stimmen">${pipsHtml}</div>
      </div>

      <div class="stat-item">
        <div class="stat-label">Nächste Wahl</div>
        <div class="stat-value">${state.nextElection}<span class="stat-sub">${soonTag}</span></div>
        <div class="stat-sub">${state.nextElectionDetail}</div>
      </div>

      <div class="stat-item">
        <div class="stat-label">Bevölkerung</div>
        <div class="stat-value">${state.populationMio.toFixed(1).replace('.', ',')} <span class="stat-sub">Mio.</span></div>
      </div>

      <div class="stat-item">
        <div class="stat-label">Letzte Wahl</div>
        <div class="stat-value" style="font-size:1rem;">${state.lastElection}</div>
      </div>
    </div>

    <div class="section-block">
      <div class="section-label">Aktuelle Lage (Dez 2026)</div>
      <p class="chronicle-text">${state.chronicle}</p>
      <div class="highlights-list">${highlightsHtml}</div>
    </div>

    ${previewHtml}
  `;

  const switchDecBtn = document.getElementById('switch-to-state-decisions');
  if (switchDecBtn) {
    switchDecBtn.addEventListener('click', () => {
      appState.inspectorTab = 'decisions';
      syncInspectorTabUI();
      renderInspector(state);
    });
  }
}

// ==========================================================================
// MAP LEGEND & PARTY FILTER
// ==========================================================================

function renderLegend() {
  legendItems.innerHTML = '';
  legendResetBtn.hidden = !appState.partyFilter;

  if (appState.mode === 'party') {
    legendHeading.textContent = 'Regierungsparteien';
    const order = ['CDU', 'SPD', 'GRUENE', 'CSU', 'AFD', 'LINKE', 'FW'];

    order.forEach((pKey) => {
      const p = PARTIES[pKey];
      const count = STATE_ORDER.filter((id) => STATES[id].coalition.includes(pKey)).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `legend-chip ${appState.partyFilter === pKey ? 'active' : ''}`;
      btn.title = `${p.fullName}: in ${count} Landesregierungen beteiligt`;
      btn.innerHTML = `
        <span class="legend-chip-left">
          <span class="swatch" style="background:${p.color}"></span>
          <span>${p.name}</span>
        </span>
        <span class="legend-count">${count}</span>
      `;
      btn.addEventListener('click', () => {
        appState.partyFilter = appState.partyFilter === pKey ? null : pKey;
        renderLegend();
        syncMapVisualState();
      });
      legendItems.appendChild(btn);
    });
    return;
  }

  legendResetBtn.hidden = true;

  if (appState.mode === 'govType') {
    legendHeading.textContent = 'Regierungsform';
    Object.entries(GOV_TYPES).forEach(([key, g]) => {
      const count = STATE_ORDER.filter((id) => STATES[id].govType === key).length;
      const row = document.createElement('div');
      row.className = 'legend-chip';
      row.style.cursor = 'default';
      row.innerHTML = `
        <span class="legend-chip-left">
          <span class="swatch" style="background:${g.color}"></span>
          <span>${g.short}</span>
        </span>
        <span class="legend-count">${count}</span>
      `;
      legendItems.appendChild(row);
    });
    return;
  }

  if (appState.mode === 'bundesrat') {
    legendHeading.textContent = 'Bundesrat-Stimmen';
    [6, 5, 4, 3].forEach((votes) => {
      const count = STATE_ORDER.filter((id) => STATES[id].bundesratVotes === votes).length;
      const row = document.createElement('div');
      row.className = 'legend-chip';
      row.style.cursor = 'default';
      row.innerHTML = `
        <span class="legend-chip-left">
          <span class="swatch" style="background:${BUNDESRAT_COLORS[votes]}"></span>
          <span>${votes} Stimmen</span>
        </span>
        <span class="legend-count">${count === 1 ? '1 Land' : `${count} Länder`}</span>
      `;
      legendItems.appendChild(row);
    });
    return;
  }

  if (appState.mode === 'election') {
    legendHeading.textContent = 'Nächste Wahl';
    Object.entries(ELECTION_YEAR_COLORS).forEach(([yr, info]) => {
      const count = STATE_ORDER.filter((id) => String(STATES[id].nextElection) === yr).length;
      const row = document.createElement('div');
      row.className = 'legend-chip';
      row.style.cursor = 'default';
      row.innerHTML = `
        <span class="legend-chip-left">
          <span class="swatch" style="background:${info.color}"></span>
          <span>${yr}</span>
        </span>
        <span class="legend-count">${count}</span>
      `;
      legendItems.appendChild(row);
    });
  }
}

// ==========================================================================
// VIEW 1B: AKTUELLES (LATEST DECISIONS TIMELINE + SOURCES)
// ==========================================================================

function renderUpcomingSidebar() {
  upcomingListEl.innerHTML = UPCOMING_DATES.map(
    (u) => `
      <div class="upcoming-item">
        <span class="upcoming-date">${u.date} · ${u.body}</span>
        <div class="upcoming-title">${u.title}</div>
        <p class="upcoming-desc">${u.desc}</p>
        <div>
          <a class="source-link" href="${u.sourceUrl}" target="_blank" rel="noopener">Quelle: ${u.source} ↗</a>
        </div>
      </div>
    `
  ).join('');
}

function renderAktuellesSourceChips() {
  const liveItems = appState.liveFeed?.items || [];
  const statuses = appState.liveFeed?.sourcesStatus || [];

  if (!statuses.length) {
    aktuellesSourceChips.innerHTML = '';
    return;
  }

  const chips = [
    `<button type="button" class="filter-chip ${appState.aktuellesOrigin === 'ALL' ? 'active' : ''}" data-origin="ALL">Alle Quellen (${liveItems.length})</button>`,
    ...statuses
      .filter((s) => s.ok && s.count > 0)
      .map(
        (s) => `
        <button type="button" class="filter-chip ${appState.aktuellesOrigin === s.key ? 'active' : ''}" data-origin="${s.key}">
          ${s.label} (${s.count})
        </button>
      `
      ),
  ];

  aktuellesSourceChips.innerHTML = chips.join('');
}

function getCombinedAktuellesItems() {
  const liveItems = (appState.liveFeed?.items || []).map((item) => ({
    ...item,
    isLive: true,
  }));
  const curatedItems = AKTUELLES_ITEMS.map((item) => ({
    ...item,
    isLive: false,
    origin: 'curated',
  }));

  if (appState.aktuellesMode === 'live') return liveItems;
  if (appState.aktuellesMode === 'curated') return curatedItems;

  // 'all': Keep featured editorial highlight on top, followed by live feed, then remaining curated highlights
  const featured = curatedItems.filter((i) => i.featured);
  const restCurated = curatedItems.filter((i) => !i.featured);
  return [...featured, ...liveItems, ...restCurated];
}

function renderAktuellesView() {
  renderAktuellesSourceChips();

  const pool = getCombinedAktuellesItems();
  const filtered = pool.filter((item) => {
    if (appState.aktuellesScope === 'BUND' && item.scope !== 'BUND') return false;
    if (appState.aktuellesScope === 'STATES' && item.scope === 'BUND') return false;
    if (appState.aktuellesOrigin !== 'ALL' && item.origin !== appState.aktuellesOrigin) return false;
    return true;
  });

  if (!filtered.length) {
    aktuellesFeedEl.innerHTML = `<div class="empty-state">Keine aktuellen Meldungen für diese Auswahl gefunden.</div>`;
    return;
  }

  aktuellesFeedEl.innerHTML = filtered
    .map((item) => {
      const isBund = item.scope === 'BUND';
      const scopeAttr = isBund ? 'data-open-bund="true"' : `data-jump-state="${item.scope}"`;

      let voteHtml = '';
      if (item.voteResult) {
        const total = item.voteResult.yes + item.voteResult.no + item.voteResult.abstain;
        const pYes = ((item.voteResult.yes / total) * 100).toFixed(1);
        const pNo = ((item.voteResult.no / total) * 100).toFixed(1);
        const pAbs = ((item.voteResult.abstain / total) * 100).toFixed(1);
        voteHtml = `
          <div class="vote-result-box">
            <div class="vote-result-header">
              <span>${item.voteResult.label}</span>
              <span>${total} abgegebene Stimmen</span>
            </div>
            <div class="vote-bar-track" aria-label="Abstimmungsergebnis">
              <span class="vote-seg-yes" style="width:${pYes}%"></span>
              <span class="vote-seg-no" style="width:${pNo}%"></span>
              <span class="vote-seg-abs" style="width:${pAbs}%"></span>
            </div>
            <div class="vote-counts">
              <span style="color:#166534">Ja: <strong>${item.voteResult.yes}</strong></span>
              <span style="color:#991b1b">Nein: <strong>${item.voteResult.no}</strong></span>
              <span>Enthaltungen: <strong>${item.voteResult.abstain}</strong></span>
            </div>
          </div>
        `;
      }

      const impactHtml = item.impact
        ? `<p class="akt-impact"><strong>Einordnung:</strong> ${item.impact}</p>`
        : '';

      const statusBadge = item.isLive
        ? `<span class="live-origin-pill">Auto-Feed</span>`
        : `<span class="status-pill ${getStatusClass(item.status)}">${item.status}</span>`;

      const sourcesHtml = item.sources
        .map(
          (s) =>
            `<a class="source-chip-link" href="${s.url}" target="_blank" rel="noopener">${s.label} ↗</a>`
        )
        .join('');

      return `
        <article class="akt-card ${item.featured ? 'featured' : ''}">
          <div class="akt-card-top">
            <span class="akt-date-badge">${item.date}</span>
            <button type="button" class="scope-link-pill ${isBund ? 'bund' : ''}" ${scopeAttr}>${getScopeLabel(
        item.scope
      )}</button>
            <span class="akt-institution">${item.institution}</span>
            <span class="cat-pill" style="margin-left:auto;">${item.category}</span>
            ${statusBadge}
          </div>

          <h3 class="akt-title">${item.title}</h3>
          <p class="decision-summary">${item.summary}</p>
          ${voteHtml}
          ${impactHtml}

          <div class="akt-sources-bar">
            <div class="coalition-chips">${(item.parties || []).map(renderPartyPillButton).join('')}</div>
            <div class="sources-chips">
              <span class="sources-label">Quelle:</span>
              ${sourcesHtml}
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==========================================================================
// VIEW 2: DECISIONS ARCHIVE (FILTERABLE BUND & LÄNDER)
// ==========================================================================

function initDecisionsControls() {
  // Populate party filter select
  const partyOptions = ['CDU', 'CSU', 'SPD', 'GRUENE', 'AFD', 'LINKE', 'FW', 'FDP'];
  decisionsPartySelect.innerHTML =
    '<option value="ALL">Alle Parteien</option>' +
    partyOptions.map((k) => `<option value="${k}">${PARTIES[k].name}</option>`).join('');

  // Render category chips
  const cats = ['ALL', ...DECISION_CATEGORIES];
  decisionsCategoryChips.innerHTML = cats
    .map(
      (cat) => `
      <button type="button" class="filter-chip ${cat === 'ALL' ? 'active' : ''}" data-cat="${cat}">
        ${cat === 'ALL' ? 'Alle Themen' : cat}
      </button>
    `
    )
    .join('');

  decisionsCategoryChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    appState.decisionCategory = btn.dataset.cat;
    decisionsCategoryChips
      .querySelectorAll('.filter-chip')
      .forEach((b) => b.classList.toggle('active', b.dataset.cat === appState.decisionCategory));
    renderDecisionsView();
  });

  decisionsScopeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.decisionScope = btn.dataset.scope;
      decisionsScopeButtons.forEach((b) =>
        b.classList.toggle('active', b.dataset.scope === appState.decisionScope)
      );
      renderDecisionsView();
    });
  });

  decisionsSearchInput.addEventListener('input', () => {
    appState.decisionSearch = decisionsSearchInput.value.trim().toLowerCase();
    renderDecisionsView();
  });

  decisionsPartySelect.addEventListener('change', () => {
    appState.decisionParty = decisionsPartySelect.value;
    renderDecisionsView();
  });
}

function renderDecisionsView() {
  // Sync controls with state
  decisionsSearchInput.value = appState.decisionSearch;
  decisionsPartySelect.value = appState.decisionParty;
  decisionsScopeButtons.forEach((b) =>
    b.classList.toggle('active', b.dataset.scope === appState.decisionScope)
  );
  decisionsCategoryChips
    .querySelectorAll('.filter-chip')
    .forEach((b) => b.classList.toggle('active', b.dataset.cat === appState.decisionCategory));

  const filtered = DECISIONS.filter((d) => {
    if (appState.decisionScope === 'BUND' && d.scope !== 'BUND') return false;
    if (appState.decisionScope === 'STATES' && d.scope === 'BUND') return false;
    if (appState.decisionCategory !== 'ALL' && d.category !== appState.decisionCategory) return false;
    if (appState.decisionParty !== 'ALL' && !d.parties.includes(appState.decisionParty)) return false;
    if (appState.decisionSearch) {
      const hay = `${d.title} ${d.summary} ${d.category} ${getScopeLabel(d.scope)} ${d.source}`.toLowerCase();
      if (!hay.includes(appState.decisionSearch)) return false;
    }
    return true;
  });

  decisionsSubtitle.textContent = `${filtered.length} von ${DECISIONS.length} dokumentierten Beschlüssen & Gesetzen (Bund & 16 Länder, 2025–2026)`;

  if (!filtered.length) {
    decisionsGrid.innerHTML = `<div class="empty-state">Keine Entscheidungen für diese Filterkombination gefunden.</div>`;
    return;
  }

  decisionsGrid.innerHTML = filtered
    .map((d) => {
      const isBund = d.scope === 'BUND';
      const scopeAttr = isBund ? 'data-open-bund="true"' : `data-jump-state="${d.scope}"`;
      return `
        <article class="decision-card">
          <div class="decision-meta-row">
            <button type="button" class="scope-link-pill ${isBund ? 'bund' : ''}" ${scopeAttr} title="${
        isBund ? 'Bundesübersicht öffnen' : `${getScopeLabel(d.scope)} auf der Karte anzeigen`
      }">${getScopeLabel(d.scope)}</button>
            <span class="cat-pill">${d.category}</span>
            <span class="status-pill ${getStatusClass(d.status)}">${d.status}</span>
            <span class="decision-date">${d.date}</span>
          </div>
          <h3 class="decision-title">${d.title}</h3>
          <p class="decision-summary">${d.summary}</p>
          <div class="decision-footer-row">
            <div class="coalition-chips">${d.parties.map(renderPartyPillButton).join('')}</div>
            <a class="source-link" href="${d.sourceUrl}" target="_blank" rel="noopener">${d.source} ↗</a>
          </div>
        </article>
      `;
    })
    .join('');
}

// ==========================================================================
// VIEW 3: PARTY DOSSIERS COMPENDIUM
// ==========================================================================

function renderPartiesView() {
  // Sidebar list
  partyListEl.innerHTML = PARTY_DOSSIER_ORDER.map((id) => {
    const p = PARTIES[id];
    const d = PARTY_DOSSIERS[id];
    const pctMatch = d.bundestag2025.percent.match(/^([<\d,.\s]+%)/);
    const shortPct = pctMatch ? pctMatch[1].trim() : d.bundestag2025.percent;
    return `
      <button type="button" class="party-list-item ${appState.selectedPartyId === id ? 'active' : ''}" data-select-party="${id}">
        <span class="pli-left">
          <span class="pli-bar" style="background:${p.color}"></span>
          <span style="min-width:0;">
            <div class="pli-name">${p.name}</div>
            <div class="pli-sub">${d.members} Mitgl.</div>
          </span>
        </span>
        <span class="pli-pct">${shortPct}</span>
      </button>
    `;
  }).join('');

  // Main Dossier
  const id = appState.selectedPartyId;
  const p = PARTIES[id];
  const d = PARTY_DOSSIERS[id];

  const govStates = STATE_ORDER.filter((sid) => STATES[sid].coalition.includes(id));
  const leadStates = STATE_ORDER.filter((sid) => STATES[sid].leader.party === id);
  const brVotes = govStates.reduce((sum, sid) => sum + STATES[sid].bundesratVotes, 0);
  const relatedDecisionsCount = DECISIONS.filter((dec) => dec.parties.includes(id)).length;

  const positionsHtml = d.positions
    .map(
      (pos) => `
      <div class="position-card">
        <div class="position-topic">${pos.topic}</div>
        <p class="position-text">${pos.text}</p>
      </div>
    `
    )
    .join('');

  const initiativesHtml = d.recentInitiatives.map((item) => `<li>${item}</li>`).join('');

  const govStatesHtml = govStates.length
    ? govStates
        .map((sid) => {
          const st = STATES[sid];
          const isLead = st.leader.party === id ? ' (MP)' : '';
          return `<button type="button" class="state-jump-chip" data-jump-state="${sid}">${st.name}${isLead}</button>`;
        })
        .join('')
    : `<span class="kpi-sub">Aktuell an keiner Landesregierung beteiligt.</span>`;

  const leaderAvatarsHtml =
    d.leaderPhotos && d.leaderPhotos.length
      ? `<div class="dossier-leaders-stack">${d.leaderPhotos
          .map(
            (lp) =>
              `<img class="dossier-leader-avatar" src="${lp.photo}" alt="Porträt von ${lp.name}" title="${lp.name}" loading="lazy" />`
          )
          .join('')}</div>`
      : '';

  const sourcesHtml = [...d.sources, 'Porträts: Wikimedia Commons']
    .map((s) => `<span class="highlight-tag">${s}</span>`)
    .join('');

  partyDossierBody.innerHTML = `
    <div class="dossier-accent-bar" style="background:${p.color}"></div>

    <div class="dossier-header">
      <div>
        <div class="section-label">Gegründet ${d.founded}</div>
        <h2 class="dossier-title">${p.fullName} (${p.name})</h2>
        <div class="dossier-orientation">${d.orientation}</div>
      </div>
      <span class="dossier-role-pill">${d.bundestag2025.role}</span>
    </div>

    <div class="dossier-kpi-grid">
      <div class="kpi-box">
        <span class="stat-label">Parteispitze (Dez 2026)</span>
        ${leaderAvatarsHtml}
        <span class="kpi-val">${d.leadership}</span>
      </div>
      <div class="kpi-box">
        <span class="stat-label">Mitglieder</span>
        <span class="kpi-val">${d.members}</span>
        <span class="kpi-sub">${d.memberTrend}</span>
      </div>
      <div class="kpi-box">
        <span class="stat-label">Bundestagswahl 2025</span>
        <span class="kpi-val">${d.bundestag2025.percent}</span>
        <span class="kpi-sub">${d.bundestag2025.seats}</span>
      </div>
      <div class="kpi-box">
        <span class="stat-label">Länder & Bundesrat</span>
        <span class="kpi-val">${govStates.length} Länder · ${brVotes} St.</span>
        <span class="kpi-sub">Stellt ${leadStates.length} Regierungschef${leadStates.length === 1 ? '' : 's'}</span>
      </div>
    </div>

    <div class="section-block">
      <div class="section-label">Profil & Einordnung</div>
      <p class="chronicle-text">${d.profile}</p>
    </div>

    <div class="section-block">
      <div class="section-label">Zentrale Positionen nach Themenfeld</div>
      <div class="positions-grid">${positionsHtml}</div>
    </div>

    <div class="section-block">
      <div class="section-label">Aktuelle Beschlüsse & Entwicklungen (2025–2026)</div>
      <ul class="initiatives-list">${initiativesHtml}</ul>
      ${
        relatedDecisionsCount > 0
          ? `<div style="margin-top:6px;">
              <button type="button" class="state-jump-chip" id="party-decisions-jump">
                Alle ${relatedDecisionsCount} dokumentierten Beschlüsse mit ${p.name}-Beteiligung anzeigen →
              </button>
            </div>`
          : ''
      }
    </div>

    <div class="section-block">
      <div class="section-label">Aktuelle Regierungsbeteiligungen in den Ländern</div>
      <div class="state-jump-row">${govStatesHtml}</div>
    </div>

    <div class="section-block" style="padding-top:12px;border-top:1px solid var(--border);">
      <div class="section-label">Quellen & Datengrundlage</div>
      <div class="highlights-list">${sourcesHtml}</div>
    </div>
  `;

  const partyDecBtn = document.getElementById('party-decisions-jump');
  if (partyDecBtn) {
    partyDecBtn.addEventListener('click', () => {
      appState.decisionScope = 'ALL';
      appState.decisionCategory = 'ALL';
      appState.decisionSearch = '';
      appState.decisionParty = id;
      switchView('decisions');
    });
  }
}

// ==========================================================================
// FEDERAL OVERVIEW MODAL (BUNDESTAG 2025 + BUNDESRAT 2026)
// ==========================================================================

function openBundModal() {
  const partyVotes = {};
  Object.keys(PARTIES).forEach((k) => (partyVotes[k] = 0));
  STATE_ORDER.forEach((id) => {
    const s = STATES[id];
    s.coalition.forEach((pKey) => {
      partyVotes[pKey] = (partyVotes[pKey] || 0) + s.bundesratVotes;
    });
  });

  const sortedParties = ['CDU', 'SPD', 'GRUENE', 'CSU', 'FW', 'LINKE', 'AFD', 'SONST'].filter(
    (k) => partyVotes[k] > 0
  );

  const barsHtml = sortedParties
    .map((k) => {
      const p = PARTIES[k];
      const v = partyVotes[k];
      const pct = Math.round((v / BUNDESREGIERUNG.bundesratTotal) * 100);
      return `
        <div class="br-row">
          <span>${p.name}</span>
          <div class="br-track"><div class="br-fill" style="width:${pct}%;background:${p.color}"></div></div>
          <span style="text-align:right;color:var(--ink-soft)">${v} St.</span>
        </div>
      `;
    })
    .join('');

  const btBarHtml = BUNDESREGIERUNG.bundestagSeats
    .map((item) => {
      const p = PARTIES[item.party];
      const w = (item.seats / BUNDESREGIERUNG.bundestagTotal) * 100;
      return `<span style="width:${w.toFixed(2)}%;background:${p.color}" title="${item.label || p.name}: ${item.seats} Sitze (${item.percent}%)"></span>`;
    })
    .join('');

  const btLegendHtml = BUNDESREGIERUNG.bundestagSeats
    .map((item) => {
      const p = PARTIES[item.party];
      return `
        <span class="bt-legend-item">
          <span class="swatch" style="background:${p.color}"></span>
          <strong>${item.label || p.name}</strong> ${item.seats} (${String(item.percent).replace('.', ',')} %)
        </span>
      `;
    })
    .join('');

  const fedChips = BUNDESREGIERUNG.coalition.map(renderPartyPillButton).join('');

  bundModalContent.innerHTML = `
    <div class="leader-row" style="margin-bottom:14px;">
      ${renderAvatarBox(BUNDESREGIERUNG.kanzlerPhoto, BUNDESREGIERUNG.kanzler, 'FM', PARTIES.CDU)}
      <div class="leader-info">
        <div class="leader-role">Bundeskanzler · Vizekanzler: ${BUNDESREGIERUNG.vizekanzler} (SPD)</div>
        <div class="leader-name">${BUNDESREGIERUNG.kanzler}</div>
        <div class="leader-meta-row">
          ${fedChips}
          <span class="since-tag">seit ${BUNDESREGIERUNG.since}</span>
        </div>
      </div>
    </div>

    <p class="chronicle-text" style="margin-bottom:16px;">${BUNDESREGIERUNG.summary}</p>

    <div class="section-label">21. Deutscher Bundestag (${BUNDESREGIERUNG.bundestagTotal} Sitze · Wahl ${BUNDESREGIERUNG.lastElection} · Wahlbeteiligung ${BUNDESREGIERUNG.turnout2025})</div>
    <div class="bt-stacked-bar">${btBarHtml}</div>
    <div class="bt-legend-grid">${btLegendHtml}</div>

    <div class="section-label">Regierungsbeteiligung im Bundesrat (69 Stimmen · Mehrheit ab 35)</div>
    <div class="bundesrat-bars">${barsHtml}</div>
    <p style="font-size:0.72rem;color:var(--ink-muted);margin:12px 0 0;">
      Quellen: bundeswahlleiterin.de, bundestag.de, bundesrat.de · Hinweis: Koalitionsstimmen zählen bei jedem beteiligten Partner mit.
    </p>
  `;

  bundModal.classList.remove('hidden');
}

function closeBundModal() {
  bundModal.classList.add('hidden');
}

// ==========================================================================
// INITIALIZATION & GLOBAL EVENT DELEGATION
// ==========================================================================

function populateDropdown() {
  const sorted = [...STATE_ORDER].sort((a, b) => STATES[a].name.localeCompare(STATES[b].name, 'de'));
  stateSelect.innerHTML = sorted
    .map((id) => `<option value="${id}">${STATES[id].name}</option>`)
    .join('');
  stateSelect.value = appState.selectedId;

  stateSelect.addEventListener('change', () => {
    selectState(stateSelect.value);
  });
}

function wireEvents() {
  // Main View Tabs
  viewTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  // Aktuelles Filters
  aktModeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.aktuellesMode = btn.dataset.amode;
      if (appState.aktuellesMode === 'curated') {
        appState.aktuellesOrigin = 'ALL';
      }
      aktModeBtns.forEach((b) =>
        b.classList.toggle('active', b.dataset.amode === appState.aktuellesMode)
      );
      renderAktuellesView();
    });
  });

  aktScopeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.aktuellesScope = btn.dataset.ascope;
      aktScopeBtns.forEach((b) =>
        b.classList.toggle('active', b.dataset.ascope === appState.aktuellesScope)
      );
      renderAktuellesView();
    });
  });

  aktuellesSourceChips.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    appState.aktuellesOrigin = btn.dataset.origin;
    if (appState.aktuellesOrigin !== 'ALL' && appState.aktuellesMode === 'curated') {
      appState.aktuellesMode = 'live';
      aktModeBtns.forEach((b) => b.classList.toggle('active', b.dataset.amode === 'live'));
    }
    renderAktuellesView();
  });

  // Inspector Tabs (Overview / State Decisions)
  inspectorTabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      appState.inspectorTab = btn.dataset.itab;
      syncInspectorTabUI();
      renderInspector(STATES[appState.selectedId]);
    });
  });

  // Map Mode Buttons
  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      modeButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      appState.mode = btn.dataset.mode;
      appState.partyFilter = null;
      renderLegend();
      renderMap();
    });
  });

  legendResetBtn.addEventListener('click', () => {
    appState.partyFilter = null;
    renderLegend();
    syncMapVisualState();
  });

  // Party sidebar click delegation
  partyListEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-select-party]');
    if (!btn) return;
    appState.selectedPartyId = btn.dataset.selectParty;
    renderPartiesView();
  });

  // Global delegation for clickable party pills, state jump buttons & bund trigger
  document.addEventListener('click', (e) => {
    const partyBtn = e.target.closest('[data-open-party]');
    if (partyBtn) {
      openPartyDossier(partyBtn.dataset.openParty);
      return;
    }
    const stateJump = e.target.closest('[data-jump-state]');
    if (stateJump) {
      jumpToStateOnMap(stateJump.dataset.jumpState);
      return;
    }
    const bundTrigger = e.target.closest('[data-open-bund]');
    if (bundTrigger) {
      openBundModal();
    }
  });

  bundBtn.addEventListener('click', openBundModal);
  bundModalClose.addEventListener('click', closeBundModal);
  bundModal.addEventListener('click', (e) => {
    if (e.target === bundModal) closeBundModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !bundModal.classList.contains('hidden')) {
      closeBundModal();
    }
  });
}

async function loadLiveFeed() {
  try {
    const res = await fetch(`data/live_feed.json?v=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !Array.isArray(data.items)) return;

    appState.liveFeed = data;
    const totalCount = data.items.length + AKTUELLES_ITEMS.length;
    navAktuellesCount.textContent = String(totalCount);

    if (data.updatedAtLabel) {
      aktuellesUpdatedLabel.textContent = `Automatischer Quellen-Feed · Zuletzt aktualisiert: ${data.updatedAtLabel}`;
      const shortDate = data.updatedAtLabel.split(',')[0];
      if (headerDateLabel && shortDate) {
        headerDateLabel.textContent = shortDate;
      }
    }

    if (appState.activeView === 'aktuelles') {
      renderAktuellesView();
    }
  } catch {
    // Graceful fallback: curated AKTUELLES_ITEMS remain visible
  }
}

async function init() {
  navAktuellesCount.textContent = String(AKTUELLES_ITEMS.length);
  navDecisionsCount.textContent = String(DECISIONS.length);
  navPartiesCount.textContent = String(PARTY_DOSSIER_ORDER.length);

  populateDropdown();
  initDecisionsControls();
  renderUpcomingSidebar();
  wireEvents();
  renderLegend();
  renderInspector(STATES[appState.selectedId]);

  loadLiveFeed();

  try {
    const res = await fetch('data/germany_states.geo.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const geojson = await res.json();
    appState.projected = projectGeoJSON(geojson, { width: 760, height: 920, padding: 54 });
    renderMap();
  } catch (err) {
    console.error('Failed to load Germany GeoJSON:', err);
    mapSvg.innerHTML = `<text x="380" y="460" text-anchor="middle" fill="#64748b" font-size="18">Karte konnte nicht geladen werden (${err.message}).</text>`;
  }
}

init();
