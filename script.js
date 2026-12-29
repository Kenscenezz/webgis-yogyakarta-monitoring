const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("toggle-btn");
if (sidebar) {
  sidebar.classList.toggle("collapsed");
  const mainEl = document.querySelector("main");
  if (mainEl) mainEl.classList.toggle("collapsed");
}

if (toggleBtn && sidebar) {
  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");
    const mainEl = document.querySelector("main");
    if (mainEl) mainEl.classList.toggle("collapsed");
    setTimeout(() => {
      if (window.map && typeof window.map.invalidateSize === "function") {
        window.map.invalidateSize();
      }
    }, 350);
  });
}

const toggleStatsBtn = document.getElementById("toggle-statistics");
if (toggleStatsBtn) {
  const statisticsSection = document.getElementById("statistics-section");
  const mapsSection = document.querySelector(".webgis-content");
  if (statisticsSection && mapsSection) {
    mapsSection.style.flex = statisticsSection.classList.contains("collapsed") ? "1" : "0.62";
  }
  toggleStatsBtn.addEventListener("click", () => {
    if (!statisticsSection || !mapsSection) return;
    statisticsSection.classList.toggle("collapsed");
    mapsSection.style.flex = statisticsSection.classList.contains("collapsed") ? "1" : "0.62";
    setTimeout(() => {
      if (window.map && typeof window.map.invalidateSize === "function") {
        window.map.invalidateSize();
      }
    }, 350);
  });
}

function updateClock() {
  const clockEl = document.getElementById("live-clock");
  if (!clockEl) return;
  const now = new Date();
  const datePart = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(now);
  const timePart = new Intl.DateTimeFormat("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Jakarta",
  })
    .format(now)
    .replace(/\./g, ":");
  clockEl.innerText = `${datePart}, ${timePart} WIB`;
}

if (document.getElementById("live-clock")) {
  updateClock();
  setInterval(updateClock, 1000);
}

function renderStatusSummary(elId) {
  const el = document.getElementById(elId);
  if (!el || !window.WEBGIS_POINTS) return;
  const liveCount = window.WEBGIS_POINTS.filter((p) => p.status === "live").length;
  const pendCount = window.WEBGIS_POINTS.length - liveCount;
  const statusHtml = pendCount === 0
    ? `<span class="live-pill">${liveCount}/${window.WEBGIS_POINTS.length} Channel LIVE · Real-Time ThingSpeak</span>`
    : `<span class="live-pill">${liveCount}/${window.WEBGIS_POINTS.length} LIVE</span> · <span class="pend-pill">${pendCount} Batch 2 Pending</span>`;
  el.innerHTML =
    `<span>Status Channel ThingSpeak</span>` +
    `<span>${statusHtml}</span>`;
}

function renderHomeCards() {
  const container = document.getElementById("monitoring-cards-container");
  if (!container || !window.WEBGIS_POINTS) return;
  container.innerHTML = window.WEBGIS_POINTS.map((pt) => {
    const isLive = pt.status === "live";
    const badge = isLive
      ? `<span class="status-badge live">LIVE · Ch ${pt.channelId}</span>`
      : `<span class="status-badge pending">Batch 2 · Menunggu Channel</span>`;
    return `
      <div class="card">
        <img src="${pt.foto}" alt="${pt.nama}" class="stasiun-thumbnail" />
        ${badge}
        <h3>${pt.nama}</h3>
        <p class="kemantren-meta">Kemantren ${pt.kemantren} · Kel. ${pt.kelurahan}</p>
        <div class="point-contents">
          <div class="point-coordinate">
            <p>Lat: <span id="home-lat-${pt.id}">${Number(pt.lat).toFixed(6)}</span></p>
            <p>Lon: <span id="home-lon-${pt.id}">${Number(pt.lon).toFixed(6)}</span></p>
            <p>Suhu: ${Number(pt.suhu).toFixed(1)}°C | RH: ${Number(pt.kelembaban).toFixed(0)}%</p>
          </div>
          <a class="gotomaps" target="_blank" href="https://www.google.com/maps?q=${pt.lat},${pt.lon}" title="Buka di Google Maps">🗺️</a>
        </div>
      </div>`;
  }).join("");
  renderStatusSummary("home-status-summary");
}

function renderStatsSkeleton() {
  const container = document.getElementById("statistics-cards-container");
  if (!container || !window.WEBGIS_POINTS) return;
  container.innerHTML = window.WEBGIS_POINTS.map((pt) => {
    const isLive = pt.status === "live";
    const badge = isLive
      ? `<span class="status-badge live">LIVE ThingSpeak · Ch ${pt.channelId}</span>`
      : `<span class="status-badge pending">Batch 2 · Menunggu Channel Teman</span>`;
    const charts = isLive
      ? `
        <div class="graphic-card">
          <h2>Grafik Suhu Titik ${pt.id}</h2>
          <iframe scrolling="no" style="border: 1px solid #cccccc; width: 100%; height: 220px;" src="https://thingspeak.com/channels/${pt.channelId}/charts/4?bgcolor=%23ffffff&color=%23d62020&dynamic=true&results=60&type=line&update=15&width=auto&height=auto&api_key=${encodeURIComponent(pt.readApiKey)}"></iframe>
        </div>
        <div class="graphic-card">
          <h2>Grafik Kelembaban Titik ${pt.id}</h2>
          <iframe scrolling="no" style="border: 1px solid #cccccc; width: 100%; height: 220px;" src="https://thingspeak.com/channels/${pt.channelId}/charts/3?bgcolor=%23ffffff&color=%230284c7&dynamic=true&results=60&type=line&update=15&width=auto&height=auto&api_key=${encodeURIComponent(pt.readApiKey)}"></iframe>
        </div>`
      : `
        <div class="graphic-card">
          <h2>Grafik Suhu Titik ${pt.id}</h2>
          <div class="pending-chart-box">
            <strong>Menunggu Channel ThingSpeak</strong>
            Batch 2 (Selasa/Rabu) — ${pt.owner}.<br/>
            Jalankan <code>update_batch2_channels.py</code> setelah API key siap.
          </div>
        </div>
        <div class="graphic-card">
          <h2>Grafik Kelembaban Titik ${pt.id}</h2>
          <div class="pending-chart-box">
            <strong>Belum Terhubung (No 404)</strong>
            Placeholder target: ${Number(pt.suhu).toFixed(1)}°C / ${Number(pt.kelembaban).toFixed(0)}%.
          </div>
        </div>`;

    return `
      <div class="location-monitor">
        <div class="gatau">
          <div class="coordinate">
            <h4>Koordinat</h4>
            <p id="coordinate${pt.id}">${Number(pt.lat).toFixed(6)} | ${Number(pt.lon).toFixed(6)}</p>
          </div>
          <div class="type">
            <p><strong>Kemantren</strong></p>
            <p id="type${pt.id}">${pt.kemantren}</p>
          </div>
        </div>
        <div class="address">
          <p><strong>Lokasi</strong></p>
          <p id="address${pt.id}">${pt.lokasi_label || ("Kel. " + pt.kelurahan + ", Kota Yogyakarta")}</p>
        </div>
      </div>
      <div class="cards-webgis">
        <div class="card">
          ${badge}
          <h2>${pt.nama}</h2>
          <div class="temperature">
            <div class="block-title">Pemantauan Suhu</div>
            <div class="value" id="suhu-titik${pt.id}">${Number(pt.suhu).toFixed(2)}°C</div>
          </div>
          <div class="humidity">
            <div class="block-title">Pemantauan Kelembaban</div>
            <div class="value" id="kelembaban-titik${pt.id}">${Number(pt.kelembaban).toFixed(2)}%</div>
          </div>
        </div>
        ${charts}
      </div>`;
  }).join("");
  renderStatusSummary("stats-status-summary");
}

function updateGeoJSONLayers(liveMap) {
  [
    typeof json_radius_pemantauan_2 !== "undefined" ? json_radius_pemantauan_2 : null,
    typeof json_titik_pemantauan_koordinat_3 !== "undefined" ? json_titik_pemantauan_koordinat_3 : null,
  ].forEach((fc) => {
    if (!fc || !fc.features) return;
    fc.features.forEach((f) => {
      const pid = f.properties && f.properties.id;
      const live = liveMap[pid];
      if (!live) return;
      f.properties.suhu = parseFloat(live.suhu);
      f.properties.kelembaban = parseFloat(live.kelembaban);
      f.properties.status_channel = live.status;
    });
  });
}

async function fetchStatsAndMapData() {
  if (!window.WEBGIS_POINTS || typeof window.fetchPointData !== "function") return;
  const liveMap = {};
  for (let i = 0; i < window.WEBGIS_POINTS.length; i++) {
    const pt = window.WEBGIS_POINTS[i];
    const live = await window.fetchPointData(pt);
    liveMap[pt.id] = { suhu: live.suhu, kelembaban: live.kelembaban, status: pt.status };

    const suhuEl = document.getElementById("suhu-titik" + pt.id);
    const humEl = document.getElementById("kelembaban-titik" + pt.id);
    const coordEl = document.getElementById("coordinate" + pt.id);
    if (suhuEl) suhuEl.innerText = live.suhu + "°C";
    if (humEl) humEl.innerText = live.kelembaban + "%";
    if (coordEl) coordEl.innerText = live.lat + " | " + live.lon;

    const hLat = document.getElementById("home-lat-" + pt.id);
    const hLon = document.getElementById("home-lon-" + pt.id);
    if (hLat) hLat.innerText = live.lat;
    if (hLon) hLon.innerText = live.lon;
  }
  updateGeoJSONLayers(liveMap);
  if (typeof window.updateLayer === "function") {
    window.updateLayer();
  }
}

renderHomeCards();
renderStatsSkeleton();
if (document.getElementById("statistics-cards-container")) {
  fetchStatsAndMapData();
  setInterval(fetchStatsAndMapData, 15000);
}
