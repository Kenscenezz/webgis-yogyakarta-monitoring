// ThingSpeak Read-Only Configuration — Kota Yogyakarta WebGIS (Kelompok 4 Pahlawan)
// SECURITY: Never store ThingSpeak Write API Keys in frontend JavaScript!

window.WEBGIS_POINTS = [
  {
    "id": 1,
    "channelId": "3629691",
    "readApiKey": "1TFDM2EA0YN8PJSL",
    "status": "live",
    "owner": "Zavier (Ch 1)",
    "nama": "Titik 1 - Danurejan",
    "kemantren": "Danurejan",
    "kelurahan": "Suryatmajan",
    "lokasi_label": "Koridor Malioboro / Suryatmajan",
    "jarak_jln": 9.61,
    "lat": -7.793144,
    "lon": 110.371787,
    "suhu": 32.4,
    "kelembaban": 63.0,
    "foto": "images/foto_qgis.jpg"
  },
  {
    "id": 2,
    "channelId": "3629692",
    "readApiKey": "8SY48K68JV9M7SAA",
    "status": "live",
    "owner": "Zavier (Ch 2)",
    "nama": "Titik 2 - Gondokusuman",
    "kemantren": "Gondokusuman",
    "kelurahan": "Kotabaru",
    "lokasi_label": "Kotabaru / Jl. Sudirman",
    "jarak_jln": 80.57,
    "lat": -7.7862,
    "lon": 110.3752,
    "suhu": 26.8,
    "kelembaban": 78.0,
    "foto": "images/foto_qgis.jpg"
  },
  {
    "id": 3,
    "channelId": "3629693",
    "readApiKey": "K1WYG7D6RPELALMN",
    "status": "live",
    "owner": "Zavier (Ch 3)",
    "nama": "Titik 3 - Mergangsan",
    "kemantren": "Mergangsan",
    "kelurahan": "Brontokusuman",
    "lokasi_label": "Prawirotaman / Brontokusuman",
    "jarak_jln": 30.27,
    "lat": -7.8195,
    "lon": 110.3712,
    "suhu": 29.6,
    "kelembaban": 71.0,
    "foto": "images/foto_qgis.jpg"
  },
  {
    "id": 4,
    "channelId": "3629694",
    "readApiKey": "L3FRBHEF3VG7ICT7",
    "status": "live",
    "owner": "Zavier (Ch 4)",
    "nama": "Titik 4 - Kraton",
    "kemantren": "Kraton",
    "kelurahan": "Patehan",
    "lokasi_label": "Taman Sari / Patehan",
    "jarak_jln": 192.58,
    "lat": -7.8101,
    "lon": 110.3594,
    "suhu": 28.1,
    "kelembaban": 75.0,
    "foto": "images/foto_wokwi.jpg"
  },
  {
    "id": 5,
    "channelId": "3629803",
    "readApiKey": "GN64E19IAF72N2Z1",
    "status": "live",
    "owner": "Batch 2 - Friend 1 (Ch 1)",
    "nama": "Titik 5 - Gedongtengen",
    "kemantren": "Gedongtengen",
    "kelurahan": "Sosromenduran",
    "lokasi_label": "Stasiun Tugu / Sosromenduran",
    "jarak_jln": 60.93,
    "lat": -7.7892,
    "lon": 110.3635,
    "suhu": 31.0,
    "kelembaban": 66.0,
    "foto": "images/foto_wokwi.jpg"
  },
  {
    "id": 6,
    "channelId": "3629804",
    "readApiKey": "68AZ3FO86XZOT0YE",
    "status": "live",
    "owner": "Batch 2 - Friend 1 (Ch 2)",
    "nama": "Titik 6 - Tegalrejo",
    "kemantren": "Tegalrejo",
    "kelurahan": "Kricak",
    "lokasi_label": "Kricak / Tegalrejo",
    "jarak_jln": 330.25,
    "lat": -7.7795,
    "lon": 110.3568,
    "suhu": 27.4,
    "kelembaban": 76.0,
    "foto": "images/foto_wokwi.jpg"
  },
  {
    "id": 7,
    "channelId": "3629805",
    "readApiKey": "OCCNN46VQCPWOFR4",
    "status": "live",
    "owner": "Batch 2 - Friend 1 (Ch 3)",
    "nama": "Titik 7 - Wirobrajan",
    "kemantren": "Wirobrajan",
    "kelurahan": "Patangpuluhan",
    "lokasi_label": "Patangpuluhan / Wirobrajan",
    "jarak_jln": 24.59,
    "lat": -7.8012,
    "lon": 110.3502,
    "suhu": 28.9,
    "kelembaban": 72.0,
    "foto": "images/foto_thingspeak.jpg"
  },
  {
    "id": 8,
    "channelId": "3629853",
    "readApiKey": "LQHL13HK1WG8DJ0Q",
    "status": "live",
    "owner": "Batch 2 - Friend 1 (Ch 4)",
    "nama": "Titik 8 - Umbulharjo",
    "kemantren": "Umbulharjo",
    "kelurahan": "Tahunan",
    "lokasi_label": "Tahunan / Giwangan",
    "jarak_jln": 110.13,
    "lat": -7.8165,
    "lon": 110.3885,
    "suhu": 30.5,
    "kelembaban": 68.0,
    "foto": "images/foto_thingspeak.jpg"
  },
  {
    "id": 9,
    "channelId": "3629872",
    "readApiKey": "KKEWSOYQ5JV4L8LZ",
    "status": "live",
    "owner": "Batch 2 - Friend 2 (Ch 1)",
    "nama": "Titik 9 - Kotagede",
    "kemantren": "Kotagede",
    "kelurahan": "Prenggan",
    "lokasi_label": "Prenggan / Kotagede",
    "jarak_jln": 98.37,
    "lat": -7.8265,
    "lon": 110.3995,
    "suhu": 27.9,
    "kelembaban": 74.0,
    "foto": "images/foto_thingspeak.jpg"
  }
];

window.fetchPointData = async function (pt) {
  if (!pt.channelId || !pt.readApiKey || pt.status !== "live") {
    return {
      lat: Number(pt.lat).toFixed(6),
      lon: Number(pt.lon).toFixed(6),
      kelembaban: Number(pt.kelembaban).toFixed(2),
      suhu: Number(pt.suhu).toFixed(2),
      createdAt: null,
      source: "pending"
    };
  }
  var url =
    "https://api.thingspeak.com/channels/" +
    encodeURIComponent(pt.channelId) +
    "/feeds/last.json?timezone=Asia%2FJakarta&api_key=" +
    encodeURIComponent(pt.readApiKey);
  try {
    var resp = await fetch(url);
    if (!resp.ok) throw new Error("HTTP " + resp.status);
    var data = await resp.json();
    var latVal = parseFloat(data.field1);
    var lonVal = parseFloat(data.field2);
    var humVal = parseFloat(data.field3);
    var tempVal = parseFloat(data.field4);
    return {
      lat: !isNaN(latVal) && latVal !== 0 ? latVal.toFixed(6) : Number(pt.lat).toFixed(6),
      lon: !isNaN(lonVal) && lonVal !== 0 ? lonVal.toFixed(6) : Number(pt.lon).toFixed(6),
      kelembaban: !isNaN(humVal) ? humVal.toFixed(2) : Number(pt.kelembaban).toFixed(2),
      suhu: !isNaN(tempVal) ? tempVal.toFixed(2) : Number(pt.suhu).toFixed(2),
      createdAt: data.created_at || null,
      source: !isNaN(tempVal) ? "thingspeak" : "fallback"
    };
  } catch (err) {
    console.warn("ThingSpeak fetch fallback for Titik " + pt.id + ":", err);
    return {
      lat: Number(pt.lat).toFixed(6),
      lon: Number(pt.lon).toFixed(6),
      kelembaban: Number(pt.kelembaban).toFixed(2),
      suhu: Number(pt.suhu).toFixed(2),
      createdAt: null,
      source: "fallback"
    };
  }
};

(function () {
  var geocodeCache = {};
  var queue = Promise.resolve();
  var lastRequestAt = 0;

  function sleep(ms) {
    return new Promise(function (resolve) {
      setTimeout(resolve, ms);
    });
  }

  window.reverseGeocode = function (lat, lon, fallbackLabel) {
    var key = Number(lat).toFixed(4) + "," + Number(lon).toFixed(4);
    if (geocodeCache[key]) {
      return Promise.resolve(geocodeCache[key]);
    }
    queue = queue.then(async function () {
      if (geocodeCache[key]) return geocodeCache[key];
      var elapsed = Date.now() - lastRequestAt;
      if (elapsed < 1100) {
        await sleep(1100 - elapsed);
      }
      lastRequestAt = Date.now();
      try {
        var url =
          "https://nominatim.openstreetmap.org/reverse?lat=" +
          encodeURIComponent(lat) +
          "&lon=" +
          encodeURIComponent(lon) +
          "&format=json&accept-language=id";
        var resp = await fetch(url);
        if (!resp.ok) throw new Error("Nominatim HTTP " + resp.status);
        var json = await resp.json();
        var addr = json.address || {};
        var shortName =
          addr.road ||
          addr.neighbourhood ||
          addr.quarter ||
          addr.village ||
          addr.suburb ||
          addr.city_district ||
          addr.city ||
          fallbackLabel;
        var result = {
          shortName: shortName,
          type: json.type || "urban",
          displayName: json.display_name || fallbackLabel
        };
        geocodeCache[key] = result;
        return result;
      } catch (err) {
        return {
          shortName: fallbackLabel,
          type: "urban",
          displayName: fallbackLabel
        };
      }
    });
    return queue;
  };
})();
