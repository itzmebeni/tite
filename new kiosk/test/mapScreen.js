const mapData = {
  ground: {
    label: { en: "Ground Floor", tl: "Ground Floor" },
    you: { top: 59, left: 33 },
    offices: [
      {
        key: "agri",
        en: "Agri and Fisheries",
        tl: "Agri and Fisheries",
        image: "pics/departments/agri.jpg",
        top: 19,
        left: 24,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 47 },
          { left: 22, top: 47 },
          { left: 22, top: 22 },
          { left: 24, top: 19 }
        ]
      },
      {
        key: "engineering",
        en: "Engineering Office",
        tl: "Engineering Office",
        image: "pics/pacman.jpg",
        top: 19,
        left: 39,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 47 },
          { left: 39, top: 47 },
          { left: 39, top: 19 }
        ]
      },
      {
        key: "menro",
        en: "MENRO",
        tl: "MENRO",
        image: "pics/pacman.jpg",
        top: 20,
        left: 62,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 47 },
          { left: 53, top: 47 },
          { left: 53, top: 21 },
          { left: 62, top: 20 }
        ]
      },
      {
        key: "mswd",
        en: "MSWD",
        tl: "MSWD",
        image: "pics/pacman.jpg",
        top: 18,
        left: 77,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 47 },
          { left: 53, top: 47 },
          { left: 53, top: 22 },
          { left: 77, top: 18 }
        ]
      },
      {
        key: "ossbo",
        en: "OSSBO",
        tl: "OSSBO",
        image: "pics/pacman.jpg",
        top: 36,
        left: 53,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 47 },
          { left: 53, top: 47 },
          { left: 53, top: 36 }
        ]
      },
      {
        key: "tourism",
        en: "Tourism Office",
        tl: "Tourism Office",
        image: "pics/pacman.jpg",
        top: 57,
        left: 29,
        route: [
          { left: 33, top: 59 },
          { left: 29, top: 59 },
          { left: 29, top: 57 }
        ]
      },
      {
        key: "ee",
        en: "EE Room",
        tl: "EE Room",
        image: "pics/pacman.jpg",
        top: 58,
        left: 35,
        route: [
          { left: 33, top: 59 },
          { left: 35, top: 59 },
          { left: 35, top: 58 }
        ]
      },
      {
        key: "atm",
        en: "ATM",
        tl: "ATM",
        image: "pics/pacman.jpg",
        top: 57,
        left: 41,
        route: [
          { left: 33, top: 59 },
          { left: 41, top: 59 },
          { left: 41, top: 57 }
        ]
      },
      {
        key: "pantry",
        en: "Pantry",
        tl: "Pantry",
        image: "pics/pacman.jpg",
        top: 73,
        left: 34,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 73 },
          { left: 34, top: 73 }
        ]
      },
      {
        key: "assessor",
        en: "Assessor's Office",
        tl: "Assessor's Office",
        image: "pics/pacman.jpg",
        top: 79,
        left: 30,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 73 },
          { left: 30, top: 73 },
          { left: 30, top: 79 }
        ]
      },
      {
        key: "archive",
        en: "Archive Room",
        tl: "Archive Room",
        image: "pics/pacman.jpg",
        top: 77,
        left: 18,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 73 },
          { left: 18, top: 73 },
          { left: 18, top: 77 }
        ]
      },
      {
        key: "gso",
        en: "GSO",
        tl: "GSO",
        image: "pics/pacman.jpg",
        top: 91,
        left: 11,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 90 },
          { left: 11, top: 90 },
          { left: 11, top: 91 }
        ]
      },
      {
        key: "mcr",
        en: "Municipal Civil Registrar",
        tl: "Municipal Civil Registrar",
        image: "pics/pacman.jpg",
        top: 90,
        left: 24,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 90 },
          { left: 24, top: 90 }
        ]
      },
      {
        key: "records",
        en: "Records Room",
        tl: "Records Room",
        image: "pics/pacman.jpg",
        top: 89,
        left: 19,
        route: [
          { left: 33, top: 59 },
          { left: 33, top: 89 },
          { left: 19, top: 89 }
        ]
      },
      {
        key: "bplo",
        en: "BPLO",
        tl: "BPLO",
        image: "pics/pacman.jpg",
        top: 84,
        left: 80,
        route: [
          { left: 33, top: 59 },
          { left: 53, top: 59 },
          { left: 53, top: 84 },
          { left: 80, top: 84 }
        ]
      },
      {
        key: "treasury",
        en: "Treasurer's Office",
        tl: "Treasurer's Office",
        image: "pics/pacman.jpg",
        top: 91,
        left: 67,
        route: [
          { left: 33, top: 59 },
          { left: 53, top: 59 },
          { left: 53, top: 91 },
          { left: 67, top: 91 }
        ]
      },
      {
        key: "comelec",
        en: "COMELEC",
        tl: "COMELEC",
        image: "pics/pacman.jpg",
        top: 89,
        left: 54,
        route: [
          { left: 33, top: 59 },
          { left: 53, top: 59 },
          { left: 53, top: 89 },
          { left: 54, top: 89 }
        ]
      }
    ]
  },

  second: {
    label: { en: "2nd Floor", tl: "2nd Floor" },
    you: { top: 38, left: 33 },
    offices: [
      {
        key: "accounting",
        en: "Accounting Office",
        tl: "Accounting Office",
        image: "pics/mani.jpg",
        top: 18,
        left: 17,
        route: [
          { left: 33, top: 38 },
          { left: 33, top: 19 },
          { left: 17, top: 18 }
        ]
      },
      {
        key: "training1",
        en: "Training Room 1",
        tl: "Training Room 1",
        image: "pics/mani.jpg",
        top: 18,
        left: 38,
        route: [
          { left: 33, top: 38 },
          { left: 38, top: 38 },
          { left: 38, top: 18 }
        ]
      },
      {
        key: "mayor",
        en: "Mayor's Office",
        tl: "Mayor's Office",
        image: "pics/mani.jpg",
        top: 20,
        left: 54,
        route: [
          { left: 33, top: 38 },
          { left: 52, top: 38 },
          { left: 52, top: 20 },
          { left: 54, top: 20 }
        ]
      },
      {
        key: "av",
        en: "AV/Conference Room",
        tl: "AV/Conference Room",
        image: "pics/mani.jpg",
        top: 16,
        left: 69,
        route: [
          { left: 33, top: 38 },
          { left: 52, top: 38 },
          { left: 52, top: 16 },
          { left: 69, top: 16 }
        ]
      },
      {
        key: "mo_secretariat",
        en: "MO Secretariat",
        tl: "MO Secretariat",
        image: "pics/mani.jpg",
        top: 50,
        left: 53,
        route: [
          { left: 33, top: 38 },
          { left: 52, top: 38 },
          { left: 52, top: 50 },
          { left: 53, top: 50 }
        ]
      },
      {
        key: "admin",
        en: "Admin Office",
        tl: "Admin Office",
        image: "pics/mani.jpg",
        top: 39,
        left: 57,
        route: [
          { left: 33, top: 38 },
          { left: 52, top: 38 },
          { left: 57, top: 38 },
          { left: 57, top: 39 }
        ]
      },
      {
        key: "conference2",
        en: "Conference Room 1",
        tl: "Conference Room 1",
        image: "pics/mani.jpg",
        top: 66,
        left: 73,
        route: [
          { left: 33, top: 38 },
          { left: 52, top: 38 },
          { left: 52, top: 66 },
          { left: 73, top: 66 }
        ]
      },
      {
        key: "vice_mayor",
        en: "Vice Mayor's Office",
        tl: "Vice Mayor's Office",
        image: "pics/mani.jpg",
        top: 86,
        left: 63,
        route: [
          { left: 33, top: 38 },
          { left: 52, top: 38 },
          { left: 52, top: 86 },
          { left: 63, top: 86 }
        ]
      },
      {
        key: "mayors_conf",
        en: "Mayor's Conference",
        tl: "Mayor's Conference",
        image: "pics/mani.jpg",
        top: 86,
        left: 73,
        route: [
          { left: 33, top: 38 },
          { left: 52, top: 38 },
          { left: 52, top: 86 },
          { left: 73, top: 86 }
        ]
      },
      {
        key: "lgu_ledger",
        en: "Ledger / LGU Office",
        tl: "Ledger / LGU Office",
        image: "pics/mani.jpg",
        top: 90,
        left: 13,
        route: [
          { left: 33, top: 38 },
          { left: 33, top: 90 },
          { left: 13, top: 90 }
        ]
      },
      {
        key: "legal",
        en: "Legal Office",
        tl: "Legal Office",
        image: "pics/mani.jpg",
        top: 66,
        left: 18,
        route: [
          { left: 33, top: 38 },
          { left: 33, top: 66 },
          { left: 18, top: 66 }
        ]
      },
      {
        key: "personnel",
        en: "Personnel Office",
        tl: "Personnel Office",
        image: "pics/mani.jpg",
        top: 65,
        left: 26,
        route: [
          { left: 33, top: 38 },
          { left: 33, top: 65 },
          { left: 26, top: 65 }
        ]
      },
      {
        key: "medpc",
        en: "MEDPC",
        tl: "MEDPC",
        image: "pics/mani.jpg",
        top: 80,
        left: 30,
        route: [
          { left: 33, top: 38 },
          { left: 33, top: 80 },
          { left: 30, top: 80 }
        ]
      }
    ]
  },

  third: {
    label: { en: "3rd Floor", tl: "3rd Floor" },
    you: { top: 19, left: 28 },
    offices: [
      {
        key: "cto",
        en: "CTO Office",
        tl: "CTO Office",
        image: "pics/departments/cto.jpg",
        top: 12,
        left: 27,
        route: [
          { left: 28, top: 19 },
          { left: 27, top: 19 },
          { left: 27, top: 12 }
        ]
      },
      {
        key: "it_room",
        en: "IT Room",
        tl: "IT Room",
        image: "pics/departments/it_room.jpg",
        top: 20,
        left: 24,
        route: [
          { left: 28, top: 19 },
          { left: 24, top: 19 },
          { left: 24, top: 20 }
        ]
      },
      {
        key: "tech_area",
        en: "Technician Area",
        tl: "Technician Area",
        image: "pics/departments/tech_area.jpg",
        top: 9,
        left: 50,
        route: [
          { left: 28, top: 19 },
          { left: 50, top: 19 },
          { left: 50, top: 9 }
        ]
      },
      {
        key: "sb7",
        en: "SB-7 Office",
        tl: "SB-7 Office",
        image: "pics/departments/sb7.jpg",
        top: 16,
        left: 61,
        route: [
          { left: 28, top: 19 },
          { left: 50, top: 19 },
          { left: 61, top: 19 },
          { left: 61, top: 16 }
        ]
      },
      {
        key: "sb3",
        en: "SB-3 Office",
        tl: "SB-3 Office",
        image: "pics/departments/sb3.jpg",
        top: 48,
        left: 25,
        route: [
          { left: 28, top: 19 },
          { left: 28, top: 48 },
          { left: 25, top: 48 }
        ]
      },
      {
        key: "sb_secretariat",
        en: "SB Secretariat",
        tl: "SB Secretariat",
        image: "pics/departments/sb_secretariat.jpg",
        top: 82,
        left: 15,
        route: [
          { left: 28, top: 19 },
          { left: 28, top: 82 },
          { left: 15, top: 82 }
        ]
      },
      {
        key: "vice_mayor_3f",
        en: "Vice Mayor's Office",
        tl: "Vice Mayor's Office",
        image: "pics/departments/vice_mayor_3f.jpg",
        top: 88,
        left: 29,
        route: [
          { left: 28, top: 19 },
          { left: 28, top: 88 },
          { left: 29, top: 88 }
        ]
      },
      {
        key: "meeting_room",
        en: "Meeting Room",
        tl: "Meeting Room",
        image: "pics/departments/meeting_room.jpg",
        top: 89,
        left: 38,
        route: [
          { left: 28, top: 19 },
          { left: 38, top: 19 },
          { left: 38, top: 89 }
        ]
      },
      {
        key: "sb1",
        en: "SB-1 Office",
        tl: "SB-1 Office",
        image: "pics/departments/sb1.jpg",
        top: 50,
        left: 57,
        route: [
          { left: 28, top: 19 },
          { left: 50, top: 19 },
          { left: 50, top: 50 },
          { left: 57, top: 50 }
        ]
      },
      {
        key: "conference40",
        en: "Conference Room 40 Pax",
        tl: "Conference Room 40 Pax",
        image: "pics/departments/conference40.jpg",
        top: 82,
        left: 64,
        route: [
          { left: 28, top: 19 },
          { left: 50, top: 19 },
          { left: 50, top: 82 },
          { left: 64, top: 82 }
        ]
      },
      {
        key: "liga",
        en: "Liga ng Barangay",
        tl: "Liga ng Barangay",
        image: "pics/departments/liga.jpg",
        top: 76,
        left: 77,
        route: [
          { left: 28, top: 19 },
          { left: 50, top: 19 },
          { left: 50, top: 76 },
          { left: 77, top: 76 }
        ]
      },
      {
        key: "secretary",
        en: "Secretary Office",
        tl: "Secretary Office",
        image: "pics/departments/secretary.jpg",
        top: 48,
        left: 79,
        route: [
          { left: 28, top: 19 },
          { left: 50, top: 19 },
          { left: 50, top: 48 },
          { left: 79, top: 48 }
        ]
      }
    ]
  }
};

const quickAccessKeys = ["mcr", "treasury", "bplo", "mayor", "accounting", "vice_mayor_3f"];

const floorVisuals = {
  ground: {
    zones: [
      { top: 14, left: 13, width: 28, height: 17, tone: "blue" },
      { top: 14, left: 54, width: 29, height: 17, tone: "gold" },
      { top: 72, left: 8, width: 29, height: 17, tone: "green" },
      { top: 71, left: 59, width: 26, height: 18, tone: "blue" }
    ],
    corridors: [
      { type: "v", top: 56, left: 47, height: 62 },
      { type: "h", top: 47, left: 45, width: 40 },
      { type: "h", top: 73, left: 24, width: 28 },
      { type: "h", top: 89, left: 24, width: 22 },
      { type: "h", top: 89, left: 67, width: 23 }
    ]
  },
  second: {
    zones: [
      { top: 12, left: 8, width: 30, height: 17, tone: "green" },
      { top: 12, left: 40, width: 39, height: 16, tone: "blue" },
      { top: 57, left: 8, width: 31, height: 28, tone: "gold" },
      { top: 42, left: 52, width: 29, height: 42, tone: "blue" }
    ],
    corridors: [
      { type: "v", top: 49, left: 47, height: 56 },
      { type: "h", top: 38, left: 33, width: 28 },
      { type: "h", top: 38, left: 54, width: 14 },
      { type: "h", top: 80, left: 24, width: 22 },
      { type: "h", top: 86, left: 62, width: 23 }
    ]
  },
  third: {
    zones: [
      { top: 8, left: 22, width: 18, height: 18, tone: "blue" },
      { top: 9, left: 54, width: 18, height: 16, tone: "gold" },
      { top: 44, left: 2, width: 39, height: 44, tone: "green" },
      { top: 47, left: 52, width: 34, height: 38, tone: "blue" }
    ],
    corridors: [
      { type: "v", top: 22, left: 47, height: 68 },
      { type: "h", top: 19, left: 39, width: 22 },
      { type: "h", top: 48, left: 25, width: 10 },
      { type: "h", top: 50, left: 65, width: 28 },
      { type: "h", top: 82, left: 63, width: 25 }
    ]
  }
};

let currentFloor = "ground";
let currentSearch = "";
let selectedOfficeKey = null;
let hoveredOfficeKey = null;

function isMapScreen() {
  return !!document.getElementById("mapStage");
}

function getSavedLang() {
  return localStorage.getItem("selectedLanguage") || "en";
}

function saveLang(lang) {
  localStorage.setItem("selectedLanguage", lang);
}

function setActiveLanguageChip(lang) {
  document.querySelectorAll("#languageSwitch .lang-chip").forEach((chip) => {
    const active = chip.dataset.lang === lang;
    chip.classList.toggle("active", active);
    chip.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function getCurrentFloorData() {
  return mapData[currentFloor];
}

function getCurrentOffices() {
  return getCurrentFloorData().offices;
}

function getOfficeName(office, lang) {
  return lang === "tl" ? office.tl : office.en;
}

function getFloorLabel(floor, lang) {
  return lang === "tl" ? mapData[floor].label.tl : mapData[floor].label.en;
}

function getAllOfficesWithFloor() {
  return Object.entries(mapData).flatMap(([floor, data]) =>
    data.offices.map((office) => ({ ...office, floor }))
  );
}

function updateStatus(text) {
  const el = document.getElementById("mapStatusText");
  if (el) el.textContent = text;
}

function setMapSubText(office = null) {
  const lang = getSavedLang();
  const title = document.getElementById("sheetTitle");
  const text = document.getElementById("sheetText");
  const floor = document.getElementById("sheetFloor");
  const badge = document.getElementById("mapHeroBadgeText");

  if (badge) {
    badge.textContent = "Interactive Wayfinding";
  }

  if (floor) {
    floor.textContent = getFloorLabel(currentFloor, lang);
  }

  if (!title || !text) return;

  if (!office) {
    title.textContent = lang === "tl" ? "Pumili ng destinasyon" : "Select a destination";
    text.textContent =
      lang === "tl"
        ? "Maghanap o pindutin ang pin ng opisina upang ipakita ang ruta."
        : "Search or tap an office pin to display the route.";
    return;
  }

  title.textContent = getOfficeName(office, lang);
  text.textContent =
    lang === "tl"
      ? `Sundan ang mga yapak papunta sa ${getOfficeName(office, lang)}.`
      : `Follow the footprints to ${getOfficeName(office, lang)}.`;
}

function positionYouMarker() {
  const marker = document.getElementById("mapYouMarker");
  if (!marker) return;

  const you = getCurrentFloorData().you;
  const lang = getSavedLang();

  marker.style.top = `${you.top}%`;
  marker.style.left = `${you.left}%`;

  const label = marker.querySelector(".pin-text--you");
  if (label) label.textContent = lang === "tl" ? "NARITO KA" : "YOU ARE HERE";
}

function ensureMapVisualLayers() {
  const stage = document.getElementById("mapStage");
  if (!stage) return;

  let visualLayer = document.getElementById("mapVisualLayer");
  let zoneLayer = document.getElementById("mapZoneLayer");

  if (!visualLayer) {
    visualLayer = document.createElement("div");
    visualLayer.id = "mapVisualLayer";
    visualLayer.className = "map-visual-layer";
    stage.appendChild(visualLayer);
  }

  if (!zoneLayer) {
    zoneLayer = document.createElement("div");
    zoneLayer.id = "mapZoneLayer";
    zoneLayer.className = "map-zone-layer";
    stage.appendChild(zoneLayer);
  }
}

function renderMapVisuals() {
  ensureMapVisualLayers();

  const visualLayer = document.getElementById("mapVisualLayer");
  const zoneLayer = document.getElementById("mapZoneLayer");
  const config = floorVisuals[currentFloor];

  if (!visualLayer || !zoneLayer || !config) return;

  visualLayer.innerHTML = "";
  zoneLayer.innerHTML = "";

  config.corridors.forEach((corridor) => {
    const el = document.createElement("div");
    el.className = `map-corridor map-corridor--${corridor.type}`;
    el.style.left = `${corridor.left}%`;
    el.style.top = `${corridor.top}%`;

    if (corridor.type === "v") {
      el.style.height = `${corridor.height}%`;
    } else {
      el.style.width = `${corridor.width}%`;
    }

    visualLayer.appendChild(el);
  });

  config.zones.forEach((zone) => {
    const el = document.createElement("div");
    el.className = `map-zone map-zone--${zone.tone}`;
    el.style.top = `${zone.top}%`;
    el.style.left = `${zone.left}%`;
    el.style.width = `${zone.width}%`;
    el.style.height = `${zone.height}%`;
    zoneLayer.appendChild(el);
  });
}

function ensureRouteLayer() {
  const stage = document.getElementById("mapStage");
  if (!stage) return null;

  let layer = document.getElementById("mapRouteLayer");
  if (layer) return layer;

  layer = document.createElement("div");
  layer.id = "mapRouteLayer";
  layer.className = "map-route-layer";
  layer.innerHTML = `
    <svg class="map-route-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path id="mapRouteBase" class="map-route-base" d=""></path>
      <path id="mapRouteGlow" class="map-route-glow" d=""></path>
      <path id="mapRouteLine" class="map-route-line" d=""></path>
    </svg>
    <div class="map-footsteps-layer" id="mapFootstepsLayer" aria-hidden="true"></div>
    <div class="map-destination-badge" id="mapDestinationBadge" hidden></div>
    <div class="map-route-arrow" id="mapRouteArrow" hidden></div>
  `;

  const pinsLayer = document.getElementById("mapPinsLayer");
  if (pinsLayer) stage.insertBefore(layer, pinsLayer);
  else stage.appendChild(layer);

  return layer;
}

function clearRoute() {
  ensureRouteLayer();

  const base = document.getElementById("mapRouteBase");
  const glow = document.getElementById("mapRouteGlow");
  const line = document.getElementById("mapRouteLine");
  const footsteps = document.getElementById("mapFootstepsLayer");
  const badge = document.getElementById("mapDestinationBadge");
  const arrow = document.getElementById("mapRouteArrow");

  if (base) base.setAttribute("d", "");
  if (glow) glow.setAttribute("d", "");
  if (line) line.setAttribute("d", "");
  if (footsteps) footsteps.innerHTML = "";

  if (badge) {
    badge.hidden = true;
    badge.textContent = "";
  }

  if (arrow) {
    arrow.hidden = true;
  }
}

function roundedPathD(points, radius = 3.2) {
  if (!points || points.length < 2) return "";

  if (points.length === 2) {
    return `M ${points[0].left} ${points[0].top} L ${points[1].left} ${points[1].top}`;
  }

  let d = `M ${points[0].left} ${points[0].top}`;

  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const next = points[i + 1];

    const inDx = curr.left - prev.left;
    const inDy = curr.top - prev.top;
    const outDx = next.left - curr.left;
    const outDy = next.top - curr.top;

    const inLen = Math.hypot(inDx, inDy);
    const outLen = Math.hypot(outDx, outDy);

    const r = Math.min(radius, inLen / 2, outLen / 2);

    const entry = {
      left: curr.left - (inDx / inLen) * r,
      top: curr.top - (inDy / inLen) * r
    };

    const exit = {
      left: curr.left + (outDx / outLen) * r,
      top: curr.top + (outDy / outLen) * r
    };

    d += ` L ${entry.left} ${entry.top}`;
    d += ` Q ${curr.left} ${curr.top} ${exit.left} ${exit.top}`;
  }

  const last = points[points.length - 1];
  d += ` L ${last.left} ${last.top}`;

  return d;
}

function createFootprintSVG(isLeft = true) {
  const colorMain = "rgba(22,104,199,0.96)";
  const colorToe = "rgba(15,77,149,0.96)";
  const flip = isLeft ? "" : 'transform="translate(18,0) scale(-1,1)"';

  return `
    <svg viewBox="0 0 18 26" aria-hidden="true">
      <g ${flip}>
        <ellipse cx="9" cy="15" rx="4.2" ry="7.2" fill="${colorMain}"></ellipse>
        <circle cx="6.8" cy="5.5" r="1.5" fill="${colorToe}"></circle>
        <circle cx="8.9" cy="3.8" r="1.35" fill="${colorToe}"></circle>
        <circle cx="11.2" cy="3.6" r="1.15" fill="${colorToe}"></circle>
        <circle cx="13.1" cy="4.6" r="0.95" fill="${colorToe}"></circle>
      </g>
    </svg>
  `;
}

function buildFootstepsFromPath(pathEl) {
  const layer = document.getElementById("mapFootstepsLayer");
  if (!layer || !pathEl) return;

  layer.innerHTML = "";

  const total = pathEl.getTotalLength();
  const spacing = 4.8;
  let stepIndex = 0;

  for (let dist = 0; dist <= total; dist += spacing) {
    const p = pathEl.getPointAtLength(dist);
    const prev = pathEl.getPointAtLength(Math.max(0, dist - 0.3));
    const next = pathEl.getPointAtLength(Math.min(total, dist + 0.3));
    const angle = Math.atan2(next.y - prev.y, next.x - prev.x) * (180 / Math.PI);
    const isLeft = stepIndex % 2 === 0;

    const foot = document.createElement("span");
    foot.className = `map-footstep ${isLeft ? "left-foot" : "right-foot"}`;
    foot.style.left = `${p.x}%`;
    foot.style.top = `${p.y}%`;
    foot.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

    const inner = document.createElement("span");
    inner.className = "map-footstep-inner";
    inner.style.animationDelay = `${stepIndex * 0.14}s`;
    inner.innerHTML = createFootprintSVG(isLeft);

    foot.appendChild(inner);
    layer.appendChild(foot);
    stepIndex++;
  }
}

function placeDestinationBadge(office) {
  const badge = document.getElementById("mapDestinationBadge");
  if (!badge || !office) return;

  const lang = getSavedLang();
  badge.hidden = false;
  badge.textContent = getOfficeName(office, lang);
  badge.style.left = `${office.left}%`;
  badge.style.top = `${Math.max(10, office.top - 8)}%`;
}

function placeRouteArrow(office) {
  const arrow = document.getElementById("mapRouteArrow");
  if (!arrow || !office?.route || office.route.length < 2) return;

  const last = office.route[office.route.length - 1];
  const prev = office.route[office.route.length - 2];
  const angle = Math.atan2(last.top - prev.top, last.left - prev.left) * (180 / Math.PI) + 90;

  arrow.hidden = false;
  arrow.style.left = `${last.left}%`;
  arrow.style.top = `${Math.max(8, last.top - 5)}%`;
  arrow.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
}

function showPreviewCard(office) {
  const card = document.getElementById("mapPreviewCard");
  const image = document.getElementById("mapPreviewImage");
  const title = document.getElementById("mapPreviewTitle");
  const floor = document.getElementById("mapPreviewFloor");
  const kicker = document.getElementById("mapPreviewKicker");
  const stage = document.getElementById("mapStage");
  const lang = getSavedLang();

  if (!card || !image || !title || !floor || !kicker || !stage) return;

  if (!office?.image) {
    hidePreviewCard();
    return;
  }

  image.src = office.image;
  image.alt = getOfficeName(office, lang);
  title.textContent = getOfficeName(office, lang);
  floor.textContent = getFloorLabel(currentFloor, lang);
  kicker.textContent = lang === "tl" ? "Departamento" : "Department";

  const stageRect = stage.getBoundingClientRect();
  const cardWidth = 180;
  const cardHeight = 140;

  let leftPx = (office.left / 100) * stageRect.width + 24;
  let topPx = (office.top / 100) * stageRect.height - 90;

  if (leftPx + cardWidth > stageRect.width - 18) {
    leftPx = (office.left / 100) * stageRect.width - cardWidth - 24;
  }

  if (leftPx < 18) {
    leftPx = 18;
  }

  if (topPx < 130) {
    topPx = (office.top / 100) * stageRect.height + 20;
  }

  if (topPx + cardHeight > stageRect.height - 130) {
    topPx = stageRect.height - cardHeight - 130;
  }

  card.style.left = `${leftPx}px`;
  card.style.top = `${topPx}px`;

  card.hidden = false;
  requestAnimationFrame(() => {
    card.classList.add("show");
  });
}

function hidePreviewCard() {
  const card = document.getElementById("mapPreviewCard");
  if (!card) return;

  card.classList.remove("show");

  setTimeout(() => {
    if (!card.classList.contains("show")) {
      card.hidden = true;
    }
  }, 280);
}

function drawRouteToOffice(office) {
  ensureRouteLayer();

  if (!office?.route?.length) {
    clearRoute();
    return;
  }

  const base = document.getElementById("mapRouteBase");
  const glow = document.getElementById("mapRouteGlow");
  const line = document.getElementById("mapRouteLine");

  const d = roundedPathD(office.route, 3.2);

  if (base) base.setAttribute("d", d);
  if (glow) glow.setAttribute("d", d);
  if (line) line.setAttribute("d", d);

  if (line) {
    requestAnimationFrame(() => buildFootstepsFromPath(line));
  }

  placeDestinationBadge(office);
  placeRouteArrow(office);
}

function shouldShowPinLabel(office, lang) {
  const q = currentSearch.trim().toLowerCase();
  const name = getOfficeName(office, lang).toLowerCase();
  return selectedOfficeKey === office.key || hoveredOfficeKey === office.key || (q && name.includes(q));
}

function renderPins() {
  const pinsLayer = document.getElementById("mapPinsLayer");
  if (!pinsLayer) return;

  const lang = getSavedLang();
  const query = currentSearch.trim().toLowerCase();
  pinsLayer.innerHTML = "";

  getCurrentOffices().forEach((office) => {
    const name = getOfficeName(office, lang);
    const matches = !query || name.toLowerCase().includes(query);
    const selected = selectedOfficeKey === office.key;
    const hovered = hoveredOfficeKey === office.key;
    const showLabel = shouldShowPinLabel(office, lang);

    const pin = document.createElement("button");
    pin.type = "button";
    pin.className = [
      "map-office-pin",
      selected ? "selected" : "",
      hovered ? "hovered" : "",
      matches ? "" : "dimmed",
      showLabel ? "show-label" : ""
    ].join(" ").trim();

    pin.style.top = `${office.top}%`;
    pin.style.left = `${office.left}%`;
    pin.style.setProperty("--pin-offset-x", `${office.offsetX || 0}px`);
    pin.style.setProperty("--pin-offset-y", `${office.offsetY || 0}px`);
    pin.setAttribute("aria-label", name);
    pin.innerHTML = `
      <span class="map-office-pin-core"></span>
      <span class="map-office-pin-label">${name}</span>
    `;

    const onHover = () => {
      hoveredOfficeKey = office.key;
      renderPins();
    };

    const offHover = () => {
      hoveredOfficeKey = null;
      renderPins();
    };

    pin.addEventListener("mouseenter", onHover);
    pin.addEventListener("mouseleave", offHover);
    pin.addEventListener("focus", onHover);
    pin.addEventListener("blur", offHover);
    pin.addEventListener("click", () => selectOffice(office.key, true));

    pinsLayer.appendChild(pin);
  });
}

function renderDirectory() {
  const list = document.getElementById("mapDirectoryList");
  if (!list) return;

  const lang = getSavedLang();
  const query = currentSearch.trim().toLowerCase();

  const filtered = query
    ? getCurrentOffices().filter((office) => getOfficeName(office, lang).toLowerCase().includes(query))
    : getCurrentOffices();

  list.innerHTML = "";

  if (!filtered.length) {
    list.innerHTML = `
      <div class="map-office-empty">
        <i class="fas fa-search" aria-hidden="true"></i>
        <span>${lang === "tl" ? "Walang katugmang opisina." : "No matching office found."}</span>
      </div>
    `;
    return;
  }

  filtered.forEach((office, index) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `map-office-item${selectedOfficeKey === office.key ? " active" : ""}`;
    item.innerHTML = `
      <span class="map-office-number">${index + 1}</span>
      <span class="map-office-text">${getOfficeName(office, lang)}</span>
    `;

    item.addEventListener("mouseenter", () => {
      hoveredOfficeKey = office.key;
      renderPins();
    });

    item.addEventListener("mouseleave", () => {
      hoveredOfficeKey = null;
      renderPins();
    });

    item.addEventListener("focus", () => {
      hoveredOfficeKey = office.key;
      renderPins();
    });

    item.addEventListener("blur", () => {
      hoveredOfficeKey = null;
      renderPins();
    });

    item.addEventListener("click", () => selectOffice(office.key, true));
    list.appendChild(item);
  });

  list.querySelector(".map-office-item.active")?.scrollIntoView({
    block: "nearest",
    behavior: "smooth"
  });
}

function renderQuickAccess() {
  const wrap = document.getElementById("quickChips");
  if (!wrap) return;

  const lang = getSavedLang();
  const offices = getAllOfficesWithFloor();
  wrap.innerHTML = "";

  quickAccessKeys.forEach((key) => {
    const office = offices.find((o) => o.key === key);
    if (!office) return;

    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "map-quick-chip";
    chip.textContent = getOfficeName(office, lang);

    chip.addEventListener("click", () => {
      setFloor(office.floor, false);
      selectOffice(office.key, true);
    });

    wrap.appendChild(chip);
  });
}

function openDirectory() {
  const panel = document.getElementById("mapDirectoryPanel");
  const btn = document.getElementById("mapDirectoryToggle");
  if (!panel || !btn) return;
  panel.classList.add("open");
  btn.setAttribute("aria-expanded", "true");
}

function closeDirectory() {
  const panel = document.getElementById("mapDirectoryPanel");
  const btn = document.getElementById("mapDirectoryToggle");
  if (!panel || !btn) return;
  panel.classList.remove("open");
  btn.setAttribute("aria-expanded", "false");
}

function selectOffice(key, openPanel = false) {
  const office = getCurrentOffices().find((o) => o.key === key);
  if (!office) return;

  const lang = getSavedLang();
  selectedOfficeKey = key;
  hoveredOfficeKey = null;

  renderPins();
  renderDirectory();
  drawRouteToOffice(office);
  setMapSubText(office);
  updateStatus(`${getFloorLabel(currentFloor, lang)} • ${getOfficeName(office, lang)}`);
  showPreviewCard(office);

  if (openPanel) openDirectory();
}

function clearSelection(resetSearch = true) {
  const searchInput = document.getElementById("officeSearch");
  const lang = getSavedLang();

  selectedOfficeKey = null;
  hoveredOfficeKey = null;

  if (resetSearch) {
    currentSearch = "";
    if (searchInput) searchInput.value = "";
  }

  renderPins();
  renderDirectory();
  clearRoute();
  setMapSubText(null);
  hidePreviewCard();
  updateStatus(`${getFloorLabel(currentFloor, lang)} • ${lang === "tl" ? "Pumili ng opisina" : "Select an office"}`);
}

function updateFloorUI() {
  document.querySelectorAll(".floor-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.floor === currentFloor);
  });

  document.querySelectorAll(".floor-map").forEach((map) => {
    map.classList.toggle("active", map.id === `floor-${currentFloor}`);
  });

  positionYouMarker();
}

function setFloor(targetFloor, clearState = true) {
  currentFloor = targetFloor;
  updateFloorUI();
  renderMapVisuals();

  if (clearState) {
    clearSelection(true);
  } else {
    renderPins();
    renderDirectory();
    clearRoute();
    setMapSubText(null);
    hidePreviewCard();

    const lang = getSavedLang();
    updateStatus(`${getFloorLabel(currentFloor, lang)} • ${lang === "tl" ? "Pumili ng opisina" : "Select an office"}`);
  }
}

function searchAcrossAllFloors(value) {
  const lang = getSavedLang();
  const q = value.trim().toLowerCase();
  if (!q) return [];
  return getAllOfficesWithFloor().filter((office) =>
    getOfficeName(office, lang).toLowerCase().includes(q)
  );
}

function initSearch() {
  const input = document.getElementById("officeSearch");
  if (!input) return;

  input.addEventListener("input", () => {
    currentSearch = input.value || "";
    hoveredOfficeKey = null;

    const lang = getSavedLang();
    const q = currentSearch.trim().toLowerCase();

    if (!q) {
      clearSelection(false);
      return;
    }

    openDirectory();
    const matches = searchAcrossAllFloors(currentSearch);

    if (!matches.length) {
      selectedOfficeKey = null;
      renderPins();
      renderDirectory();
      clearRoute();
      setMapSubText(null);
      hidePreviewCard();
      updateStatus(`${getFloorLabel(currentFloor, lang)} • ${lang === "tl" ? "Walang katugmang opisina" : "No matching office"}`);
      return;
    }

    if (matches.length === 1) {
      const match = matches[0];
      if (match.floor !== currentFloor) {
        currentFloor = match.floor;
        updateFloorUI();
        renderMapVisuals();
      }

      selectedOfficeKey = match.key;
      renderPins();
      renderDirectory();
      drawRouteToOffice(match);
      setMapSubText(match);
      showPreviewCard(match);
      updateStatus(`${getFloorLabel(currentFloor, lang)} • ${getOfficeName(match, lang)}`);
      return;
    }

    const sameFloorMatches = matches.filter((m) => m.floor === currentFloor);
    if (!sameFloorMatches.length) {
      currentFloor = matches[0].floor;
      updateFloorUI();
      renderMapVisuals();
    }

    selectedOfficeKey = null;
    renderPins();
    renderDirectory();
    clearRoute();
    setMapSubText(null);
    hidePreviewCard();
    updateStatus(`${getFloorLabel(currentFloor, lang)} • ${matches.length} ${lang === "tl" ? "na tugma" : "matches found"}`);
  });
}

function applyMapLanguage(lang) {
  const texts = {
    en: {
      headerSubtitle: "Building Guide Map",
      heroBadge: "Interactive Wayfinding",
      directoryTitle: "Offices on this floor",
      directorySubText: "Tap an office to highlight it and show the route.",
      directoryBtnText: "View Offices",
      quickLabel: "Quick Access",
      resetBtnText: "Reset",
      legendTitle: "Legend",
      legendYouText: "You are here",
      legendOfficeText: "Office",
      legendSelectedText: "Destination",
      searchPlaceholder: "Search office or department",
      floor1: "Ground Floor",
      floor2: "2nd Floor",
      floor3: "3rd Floor",
      selectOffice: "Select an office",
      previewKicker: "Department"
    },
    tl: {
      headerSubtitle: "Gabay sa Gusali",
      heroBadge: "Interactive Wayfinding",
      directoryTitle: "Mga opisina sa palapag na ito",
      directorySubText: "Pindutin ang opisina upang i-highlight ito at ipakita ang ruta.",
      directoryBtnText: "Tingnan ang mga Opisina",
      quickLabel: "Mabilis na Access",
      resetBtnText: "I-reset",
      legendTitle: "Legend",
      legendYouText: "NARITO KA",
      legendOfficeText: "Opisina",
      legendSelectedText: "Destinasyon",
      searchPlaceholder: "Maghanap ng opisina o departamento",
      floor1: "Ground Floor",
      floor2: "2nd Floor",
      floor3: "3rd Floor",
      selectOffice: "Pumili ng opisina",
      previewKicker: "Departamento"
    }
  };

  const t = texts[lang] || texts.en;

  const setText = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setText("mapHeaderSubtitle", t.headerSubtitle);
  setText("mapHeroBadgeText", t.heroBadge);
  setText("directoryTitle", t.directoryTitle);
  setText("directorySubText", t.directorySubText);
  setText("directoryBtnText", t.directoryBtnText);
  setText("quickLabel", t.quickLabel);
  setText("resetBtnText", t.resetBtnText);
  setText("legendTitle", t.legendTitle);
  setText("legendYouText", t.legendYouText);
  setText("legendOfficeText", t.legendOfficeText);
  setText("legendSelectedText", t.legendSelectedText);
  setText("mapPreviewKicker", t.previewKicker);

  const input = document.getElementById("officeSearch");
  if (input) input.placeholder = t.searchPlaceholder;

  const tabs = document.querySelectorAll(".floor-pill");
  if (tabs[0]) tabs[0].textContent = t.floor1;
  if (tabs[1]) tabs[1].textContent = t.floor2;
  if (tabs[2]) tabs[2].textContent = t.floor3;

  setActiveLanguageChip(lang);
  positionYouMarker();
  renderQuickAccess();
  renderPins();
  renderDirectory();

  if (selectedOfficeKey) {
    const office = getCurrentOffices().find((o) => o.key === selectedOfficeKey);
    if (office) {
      drawRouteToOffice(office);
      setMapSubText(office);
      showPreviewCard(office);
      updateStatus(`${getFloorLabel(currentFloor, lang)} • ${getOfficeName(office, lang)}`);
    } else {
      clearRoute();
      setMapSubText(null);
      hidePreviewCard();
      updateStatus(`${getFloorLabel(currentFloor, lang)} • ${t.selectOffice}`);
    }
  } else {
    clearRoute();
    setMapSubText(null);
    hidePreviewCard();
    updateStatus(`${getFloorLabel(currentFloor, lang)} • ${t.selectOffice}`);
  }
}

function initMapLanguageSwitch() {
  const lang = getSavedLang();
  applyMapLanguage(lang);

  document.querySelectorAll("#languageSwitch .lang-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      saveLang(next);
      applyMapLanguage(next);
    });
  });
}

function initFloorTabs() {
  document.querySelectorAll(".floor-pill").forEach((tab) => {
    tab.addEventListener("click", () => setFloor(tab.dataset.floor, true));
  });
}

function initDirectoryToggle() {
  const toggle = document.getElementById("mapDirectoryToggle");
  const closeBtn = document.getElementById("mapDirectoryClose");

  toggle?.addEventListener("click", () => {
    const panel = document.getElementById("mapDirectoryPanel");
    if (!panel) return;
    panel.classList.contains("open") ? closeDirectory() : openDirectory();
  });

  closeBtn?.addEventListener("click", closeDirectory);
}

function initReset() {
  document.getElementById("mapResetBtn")?.addEventListener("click", () => {
    clearSelection(true);
    closeDirectory();
  });
}

function initMapScreen() {
  if (!isMapScreen()) return;

  ensureMapVisualLayers();
  ensureRouteLayer();
  initMapLanguageSwitch();
  initFloorTabs();
  initDirectoryToggle();
  initSearch();
  initReset();
  setFloor("ground", true);
}

document.addEventListener("DOMContentLoaded", initMapScreen);