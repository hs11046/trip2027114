// 【超過酷】8泊9日・日本三名泉踏破の旅！交互地图引擎

(function () {
  'use strict';

  const STORAGE_ROUTES = 'jp2027_selected_routes_v2';
  const STORAGE_PICKS = 'jp2027_picked_stops_v2';

  // ==================== STATE ====================
  const urlParams = new URLSearchParams(window.location.search);
  const loadedFromShare = urlParams.has('r') || urlParams.has('p');

  const state = {
    view: urlParams.get('d') && urlParams.get('d') !== 'overview' ? Number(urlParams.get('d')) : 'overview', // 'overview' | 1..9
    selectedRoutes: loadSelectedRoutes(),
    pickedStops: loadPickedStops(),
    filters: {
      hotel: true,
      confirmed: true,
      food: true,
      onsen: true,
      sight: true,
      shopping: true,
      transit: true,
      altRoutes: true
    },
    activeStopId: null,
    drawerTab: 'routes', // 'routes' | 'places'
    placeFilter: 'all',  // 'all' | 'picked' | 'food' | 'sight' | 'shopping' | 'calm'
    basemap: 'gsi',
    isPlaying: false,
    playTimer: null,
    modalTab: 'hotels'
  };

  function loadSelectedRoutes() {
    const defaults = {};
    DAYS.forEach(d => { defaults[d.day] = d.defaultRouteId; });
    const paramR = urlParams.get('r');
    if (paramR) {
      const fromUrl = { ...defaults };
      paramR.split(',').forEach(rid => {
        const dayObj = DAYS.find(d => d.routes.some(r => r.id === rid));
        if (dayObj) fromUrl[dayObj.day] = rid;
      });
      return fromUrl;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_ROUTES) || '{}');
      return { ...defaults, ...saved };
    } catch {
      return defaults;
    }
  }

  function loadPickedStops() {
    const paramP = urlParams.get('p');
    if (paramP !== null) {
      return new Set(paramP ? paramP.split(',').filter(Boolean) : []);
    }
    const defaults = new Set();
    DAYS.forEach(d => {
      d.stops.forEach(s => {
        if (s.defaultSelected) defaults.add(s.id);
      });
    });
    try {
      const saved = localStorage.getItem(STORAGE_PICKS);
      if (saved) return new Set(JSON.parse(saved));
    } catch {}
    return defaults;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_ROUTES, JSON.stringify(state.selectedRoutes));
      localStorage.setItem(STORAGE_PICKS, JSON.stringify(Array.from(state.pickedStops)));
    } catch {}
  }

  // ==================== MAP INIT ====================
  const map = L.map('map', {
    center: [35.85, 137.85],
    zoom: 7,
    minZoom: 5,
    maxZoom: 18,
    zoomControl: false,
    preferCanvas: false
  });
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  const BASEMAPS = {
    gsi: L.tileLayer('https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png', {
      attribution: '&copy; 国土地理院 (GSI Japan)',
      minZoom: 5,
      maxZoom: 18
    }),
    esri: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: '&copy; Esri &amp; Contributors',
      maxZoom: 18
    }),
    topo: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
      attribution: '&copy; Esri World Topo',
      maxZoom: 18
    }),
    osm: L.tileLayer('https://tile.openstreetmap.jp/styles/osm-bright-ja/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap Japan',
      maxZoom: 18
    })
  };
  let currentTileLayer = BASEMAPS.gsi.addTo(map);

  // Layer groups
  const routeLayer = L.layerGroup().addTo(map);
  const markerLayer = L.layerGroup().addTo(map);
  const routeBadgeLayer = L.layerGroup().addTo(map);
  const markerIndex = new Map(); // id -> Leaflet marker

  // ==================== HELPERS ====================
  function getDay(dayNum) {
    return DAYS.find(d => d.day === dayNum);
  }

  function getActiveRoute(dayObj) {
    const rid = state.selectedRoutes[dayObj.day] || dayObj.defaultRouteId;
    return dayObj.routes.find(r => r.id === rid) || dayObj.routes[0];
  }

  function formatJPY(n) {
    return '¥' + Number(n || 0).toLocaleString('ja-JP');
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function googleMapsUrl(lat, lng, label) {
    const q = label ? label : (lat + ',' + lng);
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
  }

  const CROWD_LEVEL_TEXT = {
    0: '未营业 / 午休',
    1: '空闲 · 基本免排队',
    2: '适中 · 略等约 5–10 分',
    3: '较挤 · 预计排队 15–30 分',
    4: '高峰爆满 · 预计 30–60 分+'
  };

  function crowdChipHtml(crowd) {
    if (!crowd) return '';
    const mapLabel = {
      high: '🔥 高峰排队',
      medium: '⏱ 饭点略等',
      low: '🟢 较宽松'
    };
    return `<span class="crowd-chip ${crowd.level}">${mapLabel[crowd.level] || '⏱ 适中'}</span>`;
  }

  function renderTimetableCardHtml(tt, openByDefault = false) {
    const isBus = tt.mode && (tt.mode.includes('巴士') || tt.mode.includes('接驳') || tt.mode.includes('出租车'));
    return `
      <details class="tt-card" ${openByDefault ? 'open' : ''}>
        <summary>
          <div class="tt-head-left">
            <div class="tt-title">${tt.icon || '🚌'} ${tt.title}</div>
            <div class="tt-sub">${tt.mode} · ${tt.fare}</div>
          </div>
          <span class="tt-badge">${tt.badge}</span>
        </summary>
        <div class="tt-body">
          ${(tt.timetables || []).map(row => `
            <div class="tt-dir-block">
              <div class="tt-dir-label">${row.dir}</div>
              <div class="tt-chips">
                ${row.times.map(t => `<span class="tt-chip ${isBus ? 'bus' : ''}">${t}</span>`).join('')}
              </div>
            </div>
          `).join('')}
          ${tt.note ? `<div class="tt-note">💡 ${tt.note}</div>` : ''}
          <div class="tt-disclaimer">※ 参考2025–2026冬季/平日标准时刻，2027年1月出行前建议用 Google Maps / Yahoo!乗換案内 复核最新时刻</div>
        </div>
      </details>
    `;
  }

  function renderCrowdCardHtml(crowd) {
    if (!crowd) return '';
    const slots = crowd.slots || [];
    return `
      <div class="crowd-card">
        <div class="crowd-card-head">
          <span class="crowd-card-title">📊 时段拥挤度参考 ${crowdChipHtml(crowd)}</span>
          ${crowd.reservation ? `<span class="crowd-res-tag">${crowd.reservation}</span>` : ''}
        </div>
        <div class="crowd-hover-readout" id="crowdReadout">
          <span>悬停或点按柱条查看各时段排队情况</span>
        </div>
        <div class="crowd-bars">
          ${slots.map((sl, i) => `
            <div class="crowd-col" data-crowd-idx="${i}" title="${sl.t} · ${CROWD_LEVEL_TEXT[sl.v] || ''}">
              <div class="crowd-bar-track">
                <div class="crowd-bar lv-${sl.v}"></div>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="crowd-labels">
          ${slots.map(sl => `<div class="crowd-time-lbl">${sl.t}</div>`).join('')}
        </div>
        <div class="crowd-meta-lines">
          <div><strong>⏳ 排队参考：</strong>${crowd.waitNote}</div>
          <div><strong>🎯 错峰建议：</strong>${crowd.bestTime}</div>
        </div>
        <div class="crowd-footnote">※ 依据历史客流与口碑规律估算；点击下方「Google 地图」可查看当日实时人流</div>
      </div>
    `;
  }

  function midpointOf(waypoints) {
    if (!waypoints || waypoints.length === 0) return [35.8, 137.8];
    const mid = Math.floor(waypoints.length / 2);
    if (waypoints.length % 2 === 1) return waypoints[mid];
    const a = waypoints[mid - 1];
    const b = waypoints[mid];
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  }

  // ==================== BUDGET CALC ====================
  function updateBudgetHUD() {
    let singleTotal = 0;
    DAYS.forEach(d => {
      const r = getActiveRoute(d);
      singleTotal += (r.costPerPerson || 0);
    });
    const pairTotal = singleTotal * TRIP_META.pax;
    document.getElementById('totalBudgetDisplay').textContent = formatJPY(pairTotal);
  }

  // ==================== CUSTOM MARKERS ====================
  function createPinIcon(opts) {
    const { icon, color, label, status, isHotel, isPicked, isSelected, dimmed, miniTag, miniTagClass } = opts;
    const cls = [
      'map-pin',
      isHotel ? 'is-hotel' : '',
      status === 'confirmed' && !isHotel ? 'is-confirmed' : '',
      status !== 'confirmed' && !isHotel ? 'is-tentative' : '',
      isPicked ? 'is-picked' : '',
      isSelected ? 'selected-pin' : ''
    ].filter(Boolean).join(' ');

    const opacityStyle = dimmed ? 'opacity:0.42;' : '';
    const tagHtml = miniTag ? `<span class="mini-tag ${miniTagClass || ''}">${miniTag}</span>` : '';

    return L.divIcon({
      className: 'custom-pin-wrap',
      iconSize: [36, 36],
      iconAnchor: isHotel ? [18, 18] : [18, 34],
      html: `
        <div class="${cls}" style="${opacityStyle}">
          <div class="pin-circle" style="background:${color};">
            <span class="pin-circle-inner">${icon}</span>
          </div>
          ${label ? `<div class="pin-label">${label}${tagHtml}</div>` : ''}
        </div>
      `
    });
  }

  // ==================== RENDER MAP ====================
  function renderMap(shouldFly = true) {
    routeLayer.clearLayers();
    markerLayer.clearLayers();
    routeBadgeLayer.clearLayers();
    markerIndex.clear();

    if (state.view === 'overview') {
      renderOverviewMap(shouldFly);
    } else {
      renderDayMap(state.view, shouldFly);
    }
    updateBudgetHUD();
  }

  function renderOverviewMap(shouldFly) {
    const allPoints = [];

    // Draw all 9 days' active routes across Japan
    DAYS.forEach(dayObj => {
      const route = getActiveRoute(dayObj);
      if (!route || !route.waypoints) return;
      route.waypoints.forEach(pt => allPoints.push(pt));

      // Halo under-stroke
      L.polyline(route.waypoints, {
        color: '#ffffff',
        weight: 7,
        opacity: 0.72,
        lineJoin: 'round',
        lineCap: 'round'
      }).addTo(routeLayer);

      // Primary colored route
      const line = L.polyline(route.waypoints, {
        color: route.color || dayObj.color,
        weight: 4,
        opacity: 0.9,
        lineJoin: 'round',
        lineCap: 'round'
      }).addTo(routeLayer);

      // Animated direction dashes
      L.polyline(route.waypoints, {
        color: '#ffffff',
        weight: 2,
        opacity: 0.65,
        dashArray: '5 14',
        className: 'animated-route-flow',
        interactive: false
      }).addTo(routeLayer);

      line.bindTooltip(`<strong>Day ${dayObj.day} (${dayObj.date})</strong> · ${dayObj.shortCity}<br/>${route.label} (${formatJPY(route.costPerPerson)}/人)<br/><span style="opacity:.75">点击进入当日详细交互</span>`, {
        sticky: true
      });
      line.on('click', () => selectView(dayObj.day));

      // Midpoint Day chip for longer legs
      if (dayObj.day !== 2 && dayObj.day !== 5) {
        const mid = midpointOf(route.waypoints);
        const badgeIcon = L.divIcon({
          className: 'custom-pin-wrap',
          iconSize: [0, 0],
          html: `<div class="route-map-badge" style="border-color:${dayObj.color};transform:translate(-50%,-50%)">D${dayObj.day} ${dayObj.shortCity}</div>`
        });
        const bm = L.marker(mid, { icon: badgeIcon, zIndexOffset: 200 }).addTo(routeBadgeLayer);
        bm.on('click', () => selectView(dayObj.day));
      }
    });

    // Plot all 5 confirmed Agoda Hotels
    if (state.filters.hotel) {
      Object.values(HOTELS).forEach(h => {
        allPoints.push([h.lat, h.lng]);
        const shortName = h.name.split('（')[0];
        const m = L.marker([h.lat, h.lng], {
          icon: createPinIcon({
            icon: '🏨',
            color: CATEGORY_META.hotel.color,
            label: shortName,
            miniTag: h.nights.split('（')[0],
            miniTagClass: 'hotel',
            status: 'confirmed',
            isHotel: true,
            isSelected: state.activeStopId === h.id
          }),
          zIndexOffset: 700
        }).addTo(markerLayer);

        m.on('click', () => inspectHotel(h));
        markerIndex.set(h.id, m);
      });
    }

    // Plot key confirmed landmarks in overview (Narita, Kokugikan, KIX, Amaharashi, Arima)
    const overviewHighlights = [
      { day: 1, id: 'd1-narita' },
      { day: 2, id: 'd2-kokugikan' },
      { day: 5, id: 'd5-amaharashi' },
      { day: 7, id: 'd7-byodoin' },
      { day: 8, id: 'd8-taikonoyu' },
      { day: 9, id: 'd9-kix' }
    ];
    overviewHighlights.forEach(ref => {
      const d = getDay(ref.day);
      const stop = d.stops.find(s => s.id === ref.id);
      if (!stop) return;
      const cat = CATEGORY_META[stop.category] || CATEGORY_META.sight;
      if (!state.filters[stop.category] && stop.category !== 'transit') return;
      const m = L.marker([stop.lat, stop.lng], {
        icon: createPinIcon({
          icon: cat.icon,
          color: cat.color,
          label: stop.name.split('（')[0].split(' ·')[0],
          miniTag: stop.status === 'confirmed' ? '已定' : `D${ref.day}`,
          miniTagClass: stop.status === 'confirmed' ? 'confirmed' : '',
          status: stop.status,
          isSelected: state.activeStopId === stop.id
        }),
        zIndexOffset: 500
      }).addTo(markerLayer);
      m.on('click', () => inspectStop(stop, d));
      markerIndex.set(stop.id, m);
    });

    if (shouldFly && allPoints.length) {
      map.flyToBounds(L.latLngBounds(allPoints), {
        paddingTopLeft: [390, 90],
        paddingBottomRight: [50, 110],
        duration: 0.9,
        maxZoom: 8
      });
    }
  }

  function renderDayMap(dayNum, shouldFly) {
    const dayObj = getDay(dayNum);
    if (!dayObj) return;
    const activeRoute = getActiveRoute(dayObj);
    const focusPoints = [];

    // 1. Draw alternative routes first (underneath)
    if (state.filters.altRoutes) {
      dayObj.routes.forEach(r => {
        if (r.id === activeRoute.id) return;
        const altLine = L.polyline(r.waypoints, {
          color: r.color || '#64748b',
          weight: 3.5,
          opacity: 0.58,
          dashArray: '8 8',
          lineJoin: 'round'
        }).addTo(routeLayer);

        altLine.on('mouseover', () => altLine.setStyle({ opacity: 0.95, weight: 5 }));
        altLine.on('mouseout', () => altLine.setStyle({ opacity: 0.58, weight: 3.5 }));
        altLine.bindTooltip(`<strong>${r.label}</strong><br/>${r.duration} · ${formatJPY(r.costPerPerson)}/人<br/><em>点击切换为此路线</em>`, { sticky: true });
        altLine.on('click', () => switchRoute(dayObj.day, r.id));

        // Floating clickable badge on alternative route
        const mid = midpointOf(r.waypoints);
        const shortLbl = r.label.split('·')[0].trim();
        const altBadge = L.divIcon({
          className: 'custom-pin-wrap',
          iconSize: [0, 0],
          html: `<div class="route-map-badge alt-badge" style="transform:translate(-50%,-50%)">⇄ ${shortLbl} · ${formatJPY(r.costPerPerson)}</div>`
        });
        const bm = L.marker(mid, { icon: altBadge, zIndexOffset: 250 }).addTo(routeBadgeLayer);
        bm.on('click', () => switchRoute(dayObj.day, r.id));
      });
    }

    // 2. Draw active selected route on top
    if (activeRoute && activeRoute.waypoints) {
      activeRoute.waypoints.forEach(pt => focusPoints.push(pt));

      L.polyline(activeRoute.waypoints, {
        color: '#ffffff',
        weight: 9,
        opacity: 0.85,
        lineJoin: 'round',
        lineCap: 'round'
      }).addTo(routeLayer);

      const mainLine = L.polyline(activeRoute.waypoints, {
        color: activeRoute.color || dayObj.color,
        weight: 5,
        opacity: 0.95,
        lineJoin: 'round',
        lineCap: 'round'
      }).addTo(routeLayer);

      L.polyline(activeRoute.waypoints, {
        color: '#ffffff',
        weight: 2.2,
        opacity: 0.78,
        dashArray: '6 14',
        className: 'animated-route-flow',
        interactive: false
      }).addTo(routeLayer);

      mainLine.bindTooltip(`<strong>✓ 当前已选：${activeRoute.label}</strong><br/>${activeRoute.duration} · ${formatJPY(activeRoute.costPerPerson)}/人`, { sticky: true });
    }

    // 3. Draw relevant Hotel(s) for this day (tonight's hotel + departure hotel if different)
    if (state.filters.hotel) {
      const hotelKeys = new Set([dayObj.hotelKey]);
      if (dayNum > 1) {
        const prevHotelKey = getDay(dayNum - 1).hotelKey;
        if (prevHotelKey !== dayObj.hotelKey) hotelKeys.add(prevHotelKey);
      }
      hotelKeys.forEach(key => {
        const h = HOTELS[key];
        if (!h) return;
        const isTonight = key === dayObj.hotelKey;
        if (isTonight) focusPoints.push([h.lat, h.lng]);

        const m = L.marker([h.lat, h.lng], {
          icon: createPinIcon({
            icon: '🏨',
            color: CATEGORY_META.hotel.color,
            label: h.name.split('（')[0],
            miniTag: isTonight ? (dayNum === 9 ? '退房' : '今晚住') : '出发',
            miniTagClass: 'hotel',
            status: 'confirmed',
            isHotel: true,
            isSelected: state.activeStopId === h.id,
            dimmed: !isTonight
          }),
          zIndexOffset: isTonight ? 800 : 400
        }).addTo(markerLayer);

        m.on('click', () => inspectHotel(h));
        markerIndex.set(h.id, m);
      });
    }

    // 4. Draw all Stops for this day
    dayObj.stops.forEach((stop, idx) => {
      const cat = CATEGORY_META[stop.category] || CATEGORY_META.sight;
      if (stop.category !== 'transit' && !state.filters[stop.category]) return;

      const belongsToOtherRoute = Array.isArray(stop.routeIds) && !stop.routeIds.includes(activeRoute.id);
      if (belongsToOtherRoute && !state.filters.altRoutes) return;

      if (!belongsToOtherRoute) {
        focusPoints.push([stop.lat, stop.lng]);
      }

      const isPicked = stop.status !== 'confirmed' && state.pickedStops.has(stop.id);
      let miniTag = '';
      let miniTagClass = '';
      if (stop.status === 'confirmed') {
        miniTag = '已定';
        miniTagClass = 'confirmed';
      } else if (isPicked) {
        miniTag = '★已选';
        miniTagClass = 'picked';
      } else if (belongsToOtherRoute) {
        miniTag = '备选路线';
      }

      const shortName = stop.name.split('（')[0].split(' &')[0];
      const m = L.marker([stop.lat, stop.lng], {
        icon: createPinIcon({
          icon: cat.icon,
          color: cat.color,
          label: shortName,
          miniTag,
          miniTagClass,
          status: stop.status,
          isHotel: false,
          isPicked,
          isSelected: state.activeStopId === stop.id,
          dimmed: belongsToOtherRoute
        }),
        zIndexOffset: stop.status === 'confirmed' ? 750 : (belongsToOtherRoute ? 300 : 600 + idx)
      }).addTo(markerLayer);

      m.on('click', () => inspectStop(stop, dayObj));
      markerIndex.set(stop.id, m);
    });

    if (shouldFly && focusPoints.length) {
      map.flyToBounds(L.latLngBounds(focusPoints), {
        paddingTopLeft: [390, 96],
        paddingBottomRight: [70, 118],
        duration: 0.85,
        maxZoom: 15
      });
    }
  }

  // ==================== LEFT DRAWER ====================
  function renderDrawer() {
    const badgeEl = document.getElementById('drawerBadge');
    const titleEl = document.getElementById('drawerTitle');
    const subEl = document.getElementById('drawerSub');
    const tabsEl = document.getElementById('drawerTabs');
    const bodyEl = document.getElementById('drawerBody');
    const prevScroll = bodyEl.scrollTop;

    if (state.view === 'overview') {
      tabsEl.style.display = 'none';
      badgeEl.innerHTML = `<span>全景总览 · 8泊9日</span><span class="drawer-weather">❄️ ${TRIP_META.tempRange}</span>`;
      titleEl.textContent = TRIP_META.title;
      subEl.textContent = '已同步 Agoda 5家已订住宿；所有暂定路线与推荐店铺均可在地图上点选切换';

      let singleCost = 0;
      DAYS.forEach(d => singleCost += getActiveRoute(d).costPerPerson);

      bodyEl.innerHTML = `
        <div class="overview-summary-grid">
          <div class="overview-stat">
            <div class="overview-stat-k">Agoda 已确认住宿</div>
            <div class="overview-stat-v">5 家 · 8 晚</div>
          </div>
          <div class="overview-stat">
            <div class="overview-stat-k">当前路线 2人交通</div>
            <div class="overview-stat-v">${formatJPY(singleCost * 2)}</div>
          </div>
          <div class="overview-stat">
            <div class="overview-stat-k">三大名泉制霸</div>
            <div class="overview-stat-v">草津 · 下吕 · 有马</div>
          </div>
          <div class="overview-stat">
            <div class="overview-stat-k">已定核心体验</div>
            <div class="overview-stat-v">相扑 · 叙々苑 · 西园寺圣地</div>
          </div>
        </div>

        <div>
          <div class="section-label"><span>每日行程快览（点击进入单日地图）</span></div>
          <div class="stops-list">
            ${DAYS.map(d => {
              const r = getActiveRoute(d);
              return `
                <div class="overview-day-row" data-jump-day="${d.day}">
                  <div class="overview-day-num" style="background:${d.color}">
                    <span>D${d.day}</span>
                    <span style="font-size:9px;opacity:.85">${d.date}</span>
                  </div>
                  <div class="overview-day-info">
                    <div class="overview-day-title">${d.weatherIcon} ${d.title}</div>
                    <div class="overview-day-route">${r.label} · ${formatJPY(r.costPerPerson)}/人</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('[data-jump-day]').forEach(el => {
        el.addEventListener('click', () => selectView(Number(el.dataset.jumpDay)));
      });
      return;
    }

    // Single day drawer (Separated Tabs: Routes & Timetables vs Shops & Sights)
    const dayObj = getDay(state.view);
    const activeRoute = getActiveRoute(dayObj);
    const hotel = HOTELS[dayObj.hotelKey];

    const routeTabCount = dayObj.routes.length + (dayObj.backupTransits ? dayObj.backupTransits.length : 0);
    const nonTransitStops = dayObj.stops.filter(s => s.category !== 'transit');
    const foodStops = dayObj.stops.filter(s => s.category === 'food' || s.id === 'd2-jojoen');
    const sightOnsenStops = dayObj.stops.filter(s => s.category === 'sight' || s.category === 'onsen');
    const shoppingStops = dayObj.stops.filter(s => s.category === 'shopping');

    badgeEl.innerHTML = `<span>DAY ${dayObj.day} · ${dayObj.date} (${dayObj.weekday})</span><span class="drawer-weather">${dayObj.weatherIcon} ${dayObj.weather}</span>`;
    titleEl.textContent = dayObj.title;
    subEl.textContent = dayObj.subtitle;

    // Render 2-tab switcher
    tabsEl.style.display = 'grid';
    tabsEl.innerHTML = `
      <button class="drawer-tab-btn ${state.drawerTab === 'routes' ? 'active' : ''}" data-drawer-tab="routes">
        <span>🚆 路线与时刻</span>
        <span class="drawer-tab-count">${dayObj.routes.length}</span>
      </button>
      <button class="drawer-tab-btn ${state.drawerTab === 'places' ? 'active' : ''}" data-drawer-tab="places">
        <span>🍽️ 店铺与景点</span>
        <span class="drawer-tab-count">${nonTransitStops.length}</span>
      </button>
    `;
    tabsEl.querySelectorAll('[data-drawer-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.drawerTab = btn.dataset.drawerTab;
        bodyEl.scrollTop = 0;
        renderDrawer();
      });
    });

    if (state.drawerTab === 'routes') {
      const routesHtml = dayObj.routes.map(r => {
        const isActive = r.id === activeRoute.id;
        return `
          <div class="route-card ${isActive ? 'active' : ''}" data-select-route="${r.id}">
            <div class="route-card-top">
              <div class="route-card-title">
                <span class="route-swatch" style="background:${r.color}"></span>
                <span>${r.label}</span>
              </div>
              <span class="route-badge ${r.badgeType || 'alt'}">${isActive ? '✓ 当前方案' : r.badge}</span>
            </div>
            <div class="route-metrics">
              <span>⏱ <span class="mono">${r.duration}</span></span>
              <span>💴 <span class="mono">${formatJPY(r.costPerPerson)}</span>/人 (2人 ${formatJPY(r.costPerPerson * 2)})</span>
            </div>
            <div class="route-summary">${r.summary}</div>
            ${isActive ? `
              <div class="route-steps">
                ${r.steps.map(st => `<div class="route-step-item"><span class="route-step-dot"></span><span>${st}</span></div>`).join('')}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      bodyEl.innerHTML = `
        <div class="context-jump-bar" id="jumpToPlacesBar">
          <span>当日含 <strong>${foodStops.length} 家餐厅</strong> · <strong>${nonTransitStops.length} 个打卡/逛街点</strong></span>
          <span class="context-jump-cta">去挑店 →</span>
        </div>

        <div>
          <div class="section-label">
            <span>可选路线方案（暂定 · 点选即切）</span>
            <span>${dayObj.routes.length} 个方案</span>
          </div>
          <div class="route-options-list">${routesHtml}</div>
        </div>

        ${dayObj.backupTransits && dayObj.backupTransits.length ? `
          <div>
            <div class="section-label">
              <span>🚌 短途备选公交 & 时刻表（防错车）</span>
              <span>${dayObj.backupTransits.length} 条时刻</span>
            </div>
            <div class="transit-backup-list">
              ${dayObj.backupTransits.map((tt, idx) => renderTimetableCardHtml(tt, dayObj.day === 5 && idx < 2)).join('')}
            </div>
          </div>
        ` : ''}

        ${hotel ? `
          <div>
            <div class="section-label"><span>${dayObj.day === 9 ? '退房住宿（Agoda 已确认）' : '当日入住酒店（Agoda 已确认）'}</span></div>
            <div class="hotel-banner" id="drawerHotelCard">
              <img class="hotel-thumb" src="${hotel.image}" alt="${hotel.name}" onerror="this.style.display='none'" />
              <div class="hotel-banner-info">
                <div class="hotel-banner-tag">🏨 Agoda 已预订 · ${hotel.nights}</div>
                <div class="hotel-banner-name">${hotel.name}</div>
                <div class="hotel-banner-sub">${hotel.room}</div>
                <div class="hotel-banner-sub">入住 ${hotel.checkIn} / 退房 ${hotel.checkOut}</div>
              </div>
            </div>
          </div>
        ` : ''}
      `;

      document.getElementById('jumpToPlacesBar').onclick = () => {
        state.drawerTab = 'places';
        bodyEl.scrollTop = 0;
        renderDrawer();
      };

      bodyEl.querySelectorAll('[data-select-route]').forEach(el => {
        el.addEventListener('click', () => switchRoute(dayObj.day, el.dataset.selectRoute));
      });

      const hotelCard = document.getElementById('drawerHotelCard');
      if (hotelCard && hotel) {
        hotelCard.addEventListener('click', () => {
          inspectHotel(hotel);
          map.flyTo([hotel.lat, hotel.lng], Math.max(map.getZoom(), 15), { duration: 0.7 });
        });
      }
      bodyEl.scrollTop = prevScroll;
      return;
    }

    // Tab 2: Places (Restaurants, Sights, Onsen, Shopping, Hubs)
    const filterMatches = s => {
      if (state.placeFilter === 'all') return s.category !== 'transit';
      if (state.placeFilter === 'picked') return s.status === 'confirmed' || state.pickedStops.has(s.id);
      if (state.placeFilter === 'food') return s.category === 'food' || s.id === 'd2-jojoen';
      if (state.placeFilter === 'sight') return s.category === 'sight' || s.category === 'onsen';
      if (state.placeFilter === 'shopping') return s.category === 'shopping';
      if (state.placeFilter === 'calm') return s.crowd && (s.crowd.level === 'low' || s.crowd.level === 'medium');
      if (state.placeFilter === 'transit') return s.category === 'transit';
      return true;
    };

    let filteredStops = dayObj.stops.filter(filterMatches);
    if (filteredStops.length === 0 && state.placeFilter !== 'all') {
      state.placeFilter = 'all';
      filteredStops = dayObj.stops.filter(filterMatches);
    }

    const subFilters = [
      { key: 'all', label: `全部 (${nonTransitStops.length})` },
      { key: 'picked', label: '⭐ 已定/已选' },
      { key: 'food', label: `🍜 美食 (${foodStops.length})` },
      ...(foodStops.length ? [{ key: 'calm', label: '🟢 避开长队' }] : []),
      ...(sightOnsenStops.length ? [{ key: 'sight', label: `♨️ 景点 (${sightOnsenStops.length})` }] : []),
      ...(shoppingStops.length ? [{ key: 'shopping', label: `🛍️ 二奢 (${shoppingStops.length})` }] : []),
      { key: 'transit', label: '🚉 车站' }
    ];

    const stopsHtml = filteredStops.map(s => {
      const cat = CATEGORY_META[s.category] || CATEGORY_META.sight;
      const belongsToOtherRoute = Array.isArray(s.routeIds) && !s.routeIds.includes(activeRoute.id);
      const isPicked = s.status !== 'confirmed' && state.pickedStops.has(s.id);
      let pillHtml = '';
      if (s.status === 'confirmed') pillHtml = `<span class="status-pill confirmed">已确定</span>`;
      else if (isPicked) pillHtml = `<span class="status-pill picked">★ 已选</span>`;
      else pillHtml = `<span class="status-pill recommended">推荐候选</span>`;

      return `
        <div class="stop-item ${state.activeStopId === s.id ? 'active' : ''} ${belongsToOtherRoute ? 'dimmed' : ''}" data-inspect-stop="${s.id}">
          <div class="stop-icon" style="background:${cat.soft};color:${cat.color}">${cat.icon}</div>
          <div class="stop-content">
            <div class="stop-top">
              <div class="stop-name">${s.name}</div>
              ${pillHtml}
            </div>
            <div class="stop-meta">
              <span>${s.timeSlot}</span>
              ${s.crowd ? crowdChipHtml(s.crowd) : ''}
              ${s.price && s.price !== '—' ? `<span>· ${s.price}</span>` : ''}
            </div>
            <div class="stop-desc">${s.description}</div>
          </div>
        </div>
      `;
    }).join('');

    bodyEl.innerHTML = `
      <div class="context-jump-bar" id="jumpToRoutesBar">
        <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">🚆 当前：<strong>${activeRoute.label.split('·')[0].trim()}</strong> · ${formatJPY(activeRoute.costPerPerson)}/人</span>
        <span class="context-jump-cta">切路线/时刻 →</span>
      </div>

      <div class="places-subfilters">
        ${subFilters.map(f => `
          <button class="subfilter-pill ${state.placeFilter === f.key ? 'active' : ''}" data-place-filter="${f.key}">${f.label}</button>
        `).join('')}
      </div>

      <div class="stops-list">
        ${stopsHtml || '<div style="font-size:12px;color:var(--ink-subtle);padding:16px 4px;text-align:center;">该筛选下暂无点位</div>'}
      </div>
    `;

    document.getElementById('jumpToRoutesBar').onclick = () => {
      state.drawerTab = 'routes';
      bodyEl.scrollTop = 0;
      renderDrawer();
    };

    bodyEl.querySelectorAll('[data-place-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.placeFilter = btn.dataset.placeFilter;
        renderDrawer();
      });
    });

    bodyEl.querySelectorAll('[data-inspect-stop]').forEach(el => {
      el.addEventListener('click', () => {
        const stop = dayObj.stops.find(s => s.id === el.dataset.inspectStop);
        if (!stop) return;
        inspectStop(stop, dayObj);
        const targetZoom = stop.category === 'shopping' ? 16 : 15;
        map.flyTo([stop.lat, stop.lng], Math.max(map.getZoom(), targetZoom), { duration: 0.7 });
      });
    });

    bodyEl.scrollTop = prevScroll;
  }

  // ==================== RIGHT INSPECTOR CARD ====================
  function inspectHotel(hotel) {
    state.activeStopId = hotel.id;
    const el = document.getElementById('poiInspector');
    el.innerHTML = `
      <div class="inspector-hero">
        <img src="${hotel.image}" alt="${hotel.name}" onerror="this.style.display='none'" />
        <button class="inspector-close" id="closeInspectorBtn">✕</button>
      </div>
      <div class="inspector-body">
        <div class="inspector-badges">
          <span class="status-pill hotel">🏨 Agoda 已确认预订</span>
          <span class="status-pill recommended">${hotel.nights}</span>
        </div>
        <div>
          <div class="inspector-title">${hotel.name}</div>
          <div class="inspector-jp">${hotel.jpName} · ${hotel.city}</div>
        </div>
        <div class="inspector-kv-grid">
          <div class="inspector-kv"><span class="inspector-kv-label">房型</span><span class="inspector-kv-val">${hotel.room}</span></div>
          <div class="inspector-kv"><span class="inspector-kv-label">时间</span><span class="inspector-kv-val">入住 ${hotel.checkIn} · 退房 ${hotel.checkOut}</span></div>
          <div class="inspector-kv"><span class="inspector-kv-label">地址</span><span class="inspector-kv-val">${hotel.address}</span></div>
        </div>
        <div class="inspector-tip">💡 ${hotel.tips}</div>
        <div class="inspector-actions">
          <a class="inspector-btn gmap" href="${googleMapsUrl(hotel.lat, hotel.lng, hotel.jpName)}" target="_blank" rel="noopener">📍 Google 地图导航</a>
          <button class="inspector-btn" id="jumpHotelDayBtn">查看 Day ${hotel.days[0]}</button>
        </div>
      </div>
    `;
    el.classList.add('open');
    document.getElementById('closeInspectorBtn').onclick = closeInspector;

    if (stop.crowd && stop.crowd.slots) {
      const readout = document.getElementById('crowdReadout');
      el.querySelectorAll('[data-crowd-idx]').forEach(col => {
        const showSlot = () => {
          const sl = stop.crowd.slots[Number(col.dataset.crowdIdx)];
          if (sl && readout) {
            readout.innerHTML = `<strong style="color:var(--ink)">${sl.t}</strong><span>${CROWD_LEVEL_TEXT[sl.v] || ''}</span>`;
          }
        };
        col.addEventListener('mouseenter', showSlot);
        col.addEventListener('click', showSlot);
      });
    }
    document.getElementById('jumpHotelDayBtn').onclick = () => selectView(hotel.days[0]);
    renderMap(false);
  }

  function inspectStop(stop, dayObj) {
    state.activeStopId = stop.id;
    const cat = CATEGORY_META[stop.category] || CATEGORY_META.sight;
    const activeRoute = getActiveRoute(dayObj);
    const belongsToOtherRoute = Array.isArray(stop.routeIds) && !stop.routeIds.includes(activeRoute.id);
    const isPicked = stop.status !== 'confirmed' && state.pickedStops.has(stop.id);

    let statusBadge = `<span class="status-pill recommended">推荐候选（暂定）</span>`;
    if (stop.status === 'confirmed') statusBadge = `<span class="status-pill confirmed">⭐ 已确定行程</span>`;
    else if (isPicked) statusBadge = `<span class="status-pill picked">★ 已加入我的方案</span>`;

    const el = document.getElementById('poiInspector');
    el.innerHTML = `
      <div class="inspector-hero-compact">
        <button class="inspector-close" id="closeInspectorBtn" style="top:12px;right:12px;">✕</button>
        <div class="inspector-badges" style="padding-right:36px;">
          ${statusBadge}
          <span class="status-pill recommended" style="background:${cat.soft};color:${cat.color}">${cat.icon} ${cat.label}</span>
          <span class="status-pill recommended">Day ${dayObj.day} · ${dayObj.date}</span>
        </div>
        <div class="inspector-title" style="margin-top:8px;">${stop.name}</div>
        <div class="inspector-jp">${stop.jpName}</div>
      </div>
      <div class="inspector-body">
        <div class="inspector-kv-grid">
          <div class="inspector-kv"><span class="inspector-kv-label">时段</span><span class="inspector-kv-val">${stop.timeSlot}</span></div>
          <div class="inspector-kv"><span class="inspector-kv-label">营业</span><span class="inspector-kv-val">${stop.hours || '—'}</span></div>
          <div class="inspector-kv"><span class="inspector-kv-label">参考价</span><span class="inspector-kv-val">${stop.price || '—'}</span></div>
          <div class="inspector-kv"><span class="inspector-kv-label">位置</span><span class="inspector-kv-val">${stop.address}</span></div>
        </div>
        <div class="inspector-desc">${stop.description}</div>
        ${stop.crowd ? renderCrowdCardHtml(stop.crowd) : ''}
        ${stop.transitIds && dayObj.backupTransits ? `
          <div class="transit-backup-list">
            ${dayObj.backupTransits.filter(t => stop.transitIds.includes(t.id)).map(t => renderTimetableCardHtml(t, true)).join('')}
          </div>
        ` : ''}
        ${stop.highlights && stop.highlights.length ? `
          <div class="inspector-highlights">
            ${stop.highlights.map(h => `<span class="hl-chip">${h}</span>`).join('')}
          </div>
        ` : ''}
        ${stop.tips ? `<div class="inspector-tip">💡 ${stop.tips}</div>` : ''}
        <div class="inspector-actions">
          ${stop.status !== 'confirmed' && stop.category !== 'transit' ? `
            <button class="inspector-btn ${isPicked ? 'pick-active' : ''}" id="togglePickBtn">
              ${isPicked ? '✓ 已选定（取消）' : '★ 选定这家'}
            </button>
          ` : ''}
          ${belongsToOtherRoute ? `
            <button class="inspector-btn" id="switchMatchingRouteBtn">⇄ 切换至此路线</button>
          ` : ''}
          <a class="inspector-btn gmap" href="${googleMapsUrl(stop.lat, stop.lng, stop.jpName)}" target="_blank" rel="noopener">📍 Google 地图${stop.crowd ? '·实时人流' : ''}</a>
        </div>
      </div>
    `;
    el.classList.add('open');

    document.getElementById('closeInspectorBtn').onclick = closeInspector;

    if (stop.crowd && stop.crowd.slots) {
      const readout = document.getElementById('crowdReadout');
      el.querySelectorAll('[data-crowd-idx]').forEach(col => {
        const showSlot = () => {
          const sl = stop.crowd.slots[Number(col.dataset.crowdIdx)];
          if (sl && readout) {
            readout.innerHTML = `<strong style="color:var(--ink)">${sl.t}</strong><span>${CROWD_LEVEL_TEXT[sl.v] || ''}</span>`;
          }
        };
        col.addEventListener('mouseenter', showSlot);
        col.addEventListener('click', showSlot);
      });
    }

    const togglePickBtn = document.getElementById('togglePickBtn');
    if (togglePickBtn) {
      togglePickBtn.onclick = () => {
        if (state.pickedStops.has(stop.id)) {
          state.pickedStops.delete(stop.id);
          showToast(`已取消选定：${stop.name.split('（')[0]}`);
        } else {
          state.pickedStops.add(stop.id);
          showToast(`★ 已加入我的方案：${stop.name.split('（')[0]}`);
        }
        saveState();
        inspectStop(stop, dayObj);
        renderDrawer();
        renderMap(false);
      };
    }

    const switchBtn = document.getElementById('switchMatchingRouteBtn');
    if (switchBtn && stop.routeIds && stop.routeIds.length) {
      switchBtn.onclick = () => {
        switchRoute(dayObj.day, stop.routeIds[0]);
        inspectStop(stop, dayObj);
      };
    }

    renderDrawer();
    renderMap(false);
  }

  function closeInspector() {
    state.activeStopId = null;
    document.getElementById('poiInspector').classList.remove('open');
    renderDrawer();
    renderMap(false);
  }

  // ==================== ACTIONS ====================
  function selectView(view) {
    stopPlaybackIfManual();
    state.view = view;
    state.placeFilter = 'all';
    state.activeStopId = null;
    document.getElementById('poiInspector').classList.remove('open');
    document.getElementById('drawerBody').scrollTop = 0;
    renderDock();
    renderDrawer();
    renderMap(true);
  }

  function switchRoute(dayNum, routeId) {
    const dayObj = getDay(dayNum);
    const route = dayObj.routes.find(r => r.id === routeId);
    if (!route) return;
    state.selectedRoutes[dayNum] = routeId;
    saveState();
    renderDrawer();
    renderMap(true);
    showToast(`Day ${dayNum} 已切换：${route.label}`);
  }

  // ==================== BOTTOM DOCK ====================
  function renderDock() {
    const dock = document.getElementById('dayDock');
    const overviewBtn = `
      <button class="day-pill overview-pill ${state.view === 'overview' ? 'active' : ''}" data-view="overview">
        <div class="day-pill-top">🗺️ 全景</div>
        <div class="day-pill-city">8泊9日</div>
        <div class="day-pill-sub">全路线</div>
      </button>
    `;
    const dayBtns = DAYS.map(d => `
      <button class="day-pill ${state.view === d.day ? 'active' : ''}" data-view="${d.day}">
        <div class="day-pill-top">D${d.day} · ${d.date}</div>
        <div class="day-pill-city">${d.shortCity}</div>
        <div class="day-pill-sub">${d.weatherIcon} ${d.weekday}</div>
      </button>
    `).join('');

    dock.innerHTML = overviewBtn + dayBtns;
    dock.querySelectorAll('.day-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.view === 'overview' ? 'overview' : Number(btn.dataset.view);
        selectView(v);
      });
    });
  }

  // ==================== JOURNEY PLAYBACK ====================
  let internalPlaybackSwitch = false;
  function stopPlaybackIfManual() {
    if (!internalPlaybackSwitch && state.isPlaying) {
      togglePlayback(false);
    }
  }

  function togglePlayback(forceState) {
    const next = typeof forceState === 'boolean' ? forceState : !state.isPlaying;
    const btn = document.getElementById('playJourneyBtn');
    if (!next) {
      state.isPlaying = false;
      clearInterval(state.playTimer);
      state.playTimer = null;
      btn.textContent = '▶ 路线漫游';
      btn.classList.remove('playing');
      return;
    }

    state.isPlaying = true;
    btn.textContent = '⏸ 停止漫游';
    btn.classList.add('playing');
    let curDay = state.view === 'overview' ? 1 : (state.view >= 9 ? 1 : state.view + 1);

    const step = () => {
      internalPlaybackSwitch = true;
      state.view = curDay;
      state.activeStopId = null;
      document.getElementById('poiInspector').classList.remove('open');
      renderDock();
      renderDrawer();
      renderMap(true);
      internalPlaybackSwitch = false;
      showToast(`🎬 漫游中：Day ${curDay} · ${getDay(curDay).title}`);
      curDay++;
      if (curDay > 9) {
        clearInterval(state.playTimer);
        state.playTimer = setTimeout(() => {
          togglePlayback(false);
          selectView('overview');
          showToast('✨ 9日日本冬旅路线漫游完成！');
        }, 3800);
      }
    };

    step();
    state.playTimer = setInterval(step, 3800);
  }

  // ==================== MODAL (HOTELS / BUDGET / GUIDE) ====================
  function openModal(tab = 'hotels') {
    state.modalTab = tab;
    document.getElementById('guideModal').classList.add('open');
    renderModal();
  }

  function closeModal() {
    document.getElementById('guideModal').classList.remove('open');
  }

  function renderModal() {
    document.querySelectorAll('.modal-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.tab === state.modalTab);
    });
    const body = document.getElementById('modalBody');

    if (state.modalTab === 'hotels') {
      body.innerHTML = `
        <div style="font-size:12.5px;color:var(--ink-muted);display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <span>已完整同步您 Agoda 共享行程中的 5 家已确认酒店（共 8 晚）：</span>
          <a href="${TRIP_META.agodaShareUrl}" target="_blank" rel="noopener" style="color:var(--confirmed);font-weight:600;text-decoration:none;">打开原 Agoda 行程单 ↗</a>
        </div>
        <div class="hotel-grid">
          ${Object.values(HOTELS).map(h => `
            <div class="hotel-full-card">
              <img src="${h.image}" alt="${h.name}" onerror="this.style.display='none'" />
              <div style="flex:1;min-width:0;">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                  <span class="status-pill hotel">${h.nights}</span>
                  <strong style="font-size:14px;">${h.name}</strong>
                </div>
                <div style="font-size:12px;color:var(--ink-muted);margin-top:3px;">
                  ${h.room} · 入住 ${h.checkIn} / 退房 ${h.checkOut}
                </div>
                <div style="font-size:11.5px;color:var(--ink-subtle);margin-top:2px;">📍 ${h.address}</div>
                <div style="font-size:11.5px;color:#6b450d;margin-top:4px;">💡 ${h.tips}</div>
              </div>
              <button class="hud-btn" data-locate-hotel="${h.id}">定位</button>
            </div>
          `).join('')}
        </div>
      `;
      body.querySelectorAll('[data-locate-hotel]').forEach(btn => {
        btn.onclick = () => {
          const h = Object.values(HOTELS).find(x => x.id === btn.dataset.locateHotel);
          if (!h) return;
          closeModal();
          selectView(h.days[0]);
          setTimeout(() => {
            inspectHotel(h);
            map.flyTo([h.lat, h.lng], 15, { duration: 0.7 });
          }, 300);
        };
      });
      return;
    }

    if (state.modalTab === 'budget') {
      let singleSum = 0;
      const rows = DAYS.map(d => {
        const r = getActiveRoute(d);
        singleSum += r.costPerPerson;
        return `
          <tr>
            <td><strong>D${d.day}</strong> (${d.date})</td>
            <td>${r.label}</td>
            <td class="num">${formatJPY(r.costPerPerson)}</td>
            <td class="num">${formatJPY(r.costPerPerson * 2)}</td>
          </tr>
        `;
      }).join('');

      body.innerHTML = `
        <div style="font-size:12.5px;color:var(--ink-muted);">
          以下根据您当前在地图上选定的各日交通方案实时汇总（含 Day 8 太阁之汤套票内入馆券）：
        </div>
        <table class="budget-table">
          <thead>
            <tr>
              <th>日期</th>
              <th>当前已选路线方案</th>
              <th style="text-align:right">单人估价</th>
              <th style="text-align:right">2人合计</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
            <tr style="background:rgba(23,35,59,0.04);font-weight:700;">
              <td colspan="2">全程交通总计（按当前所选方案）</td>
              <td class="num">${formatJPY(singleSum)}</td>
              <td class="num" style="color:var(--confirmed);font-size:14px;">${formatJPY(singleSum * 2)}</td>
            </tr>
          </tbody>
        </table>
        <div style="display:flex;justify-content:flex-end;gap:8px;">
          <button class="hud-btn" id="resetChoicesBtn">↺ 重置所有路线与选店为默认推荐</button>
        </div>
      `;

      document.getElementById('resetChoicesBtn').onclick = () => {
        localStorage.removeItem(STORAGE_ROUTES);
        localStorage.removeItem(STORAGE_PICKS);
        state.selectedRoutes = loadSelectedRoutes();
        state.pickedStops = loadPickedStops();
        renderDrawer();
        renderMap(false);
        renderModal();
        showToast('已重置为默认推荐方案');
      };
      return;
    }

    // Tips tab
    body.innerHTML = `
      <div class="guide-grid">
        <div class="guide-box">
          <h4>🧥 冬季穿衣与防滑（-7°C ~ 10°C）</h4>
          <ul>${TRIP_META.packingTips.map(t => `<li>${t}</li>`).join('')}</ul>
        </div>
        <div class="guide-box">
          <h4>🎫 有马温泉「スルッとQRtto」套票攻略</h4>
          <ul>${TRIP_META.qrPassGuide.map(t => `<li>${t}</li>`).join('')}</ul>
        </div>
      </div>
      <div class="guide-box">
        <h4>📶 网络与通讯确认</h4>
        <p style="font-size:12.5px;color:var(--ink-muted);line-height:1.6;">
          ${TRIP_META.network}。建议在手机提前下载好 Google Maps 离线区域（东京、群马、富山、岐阜、京阪神），并收藏好 5 家 Agoda 酒店日文地址以便随时打车或问路。
        </p>
      </div>
    `;
  }

  // ==================== EVENT LISTENERS ====================
  // Filter chips
  document.querySelectorAll('#filterBar .filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const key = chip.dataset.filter;
      state.filters[key] = !state.filters[key];
      chip.classList.toggle('active', state.filters[key]);
      chip.classList.toggle('inactive', !state.filters[key]);
      renderMap(false);
    });
  });

  // Basemap switcher
  document.querySelectorAll('.basemap-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.basemap;
      if (next === state.basemap) return;
      map.removeLayer(currentTileLayer);
      currentTileLayer = BASEMAPS[next].addTo(map);
      state.basemap = next;
      document.querySelectorAll('.basemap-btn').forEach(b => b.classList.toggle('active', b.dataset.basemap === next));
    });
  });

  // Drawer collapse / reopen
  document.getElementById('collapseDrawerBtn').onclick = () => {
    document.getElementById('leftDrawer').classList.add('collapsed');
    document.getElementById('reopenDrawerBtn').classList.add('visible');
  };
  document.getElementById('reopenDrawerBtn').onclick = () => {
    document.getElementById('leftDrawer').classList.remove('collapsed');
    document.getElementById('reopenDrawerBtn').classList.remove('visible');
  };

  // Top buttons
  document.getElementById('sharePlanBtn').onclick = () => {
    const params = new URLSearchParams();
    const rList = DAYS.map(d => state.selectedRoutes[d.day] || d.defaultRouteId);
    params.set('r', rList.join(','));
    params.set('p', Array.from(state.pickedStops).join(','));
    if (state.view !== 'overview') params.set('d', String(state.view));
    const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}`;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(shareUrl).then(() => {
        showToast('🔗 已复制当前路线方案链接，可直接发给好友！');
      }).catch(() => {
        window.prompt('复制以下链接发送给好友（包含你当前选定的路线和店铺）：', shareUrl);
      });
    } else {
      window.prompt('复制以下链接发送给好友（包含你当前选定的路线和店铺）：', shareUrl);
    }
  };
  document.getElementById('playJourneyBtn').onclick = () => togglePlayback();
  document.getElementById('openGuideBtn').onclick = () => openModal('hotels');
  document.getElementById('budgetPill').onclick = () => openModal('budget');
  document.getElementById('closeGuideModal').onclick = closeModal;
  document.getElementById('guideModal').addEventListener('click', e => {
    if (e.target.id === 'guideModal') closeModal();
  });
  document.querySelectorAll('#modalTabs .modal-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      state.modalTab = tab.dataset.tab;
      renderModal();
    });
  });

  // Keyboard shortcuts: Left/Right arrows switch days, Esc closes inspector/modal
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeInspector();
    } else if (e.key === 'ArrowRight') {
      if (state.view === 'overview') selectView(1);
      else if (state.view < 9) selectView(state.view + 1);
    } else if (e.key === 'ArrowLeft') {
      if (state.view === 1) selectView('overview');
      else if (typeof state.view === 'number' && state.view > 1) selectView(state.view - 1);
    }
  });

  // Click empty map canvas to dismiss inspector
  map.on('click', () => {
    if (state.activeStopId) closeInspector();
  });

  // ==================== BOOTSTRAP ====================
  renderDock();
  renderDrawer();
  renderMap(true);
  if (loadedFromShare) {
    setTimeout(() => showToast('✨ 已载入好友分享的路线与选店方案！'), 450);
  }
})();
