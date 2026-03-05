/* Smart Budget Buddy — single-page travel budget + itinerary planner */

const DESTINATIONS = {
  "Goa": {
    places: [
      "Calangute Beach",
      "Baga Beach",
      "Basilica of Bom Jesus",
      "Fort Aguada",
      "Dudhsagar Falls",
      "Anjuna Flea Market",
      "Chapora Fort",
    ],
    dailyCosts: {
      hotel: 1500,
      food: 700,
      transport: 600,
    },
    currency: "INR",
  },
  "Chennai, Tamil Nadu": {
    places: [
      "Marina Beach",
      "Kapaleeshwarar Temple",
      "Fort St. George",
      "Santhome Basilica",
      "Government Museum, Chennai",
      "Elliot's Beach (Besant Nagar)",
      "DakshinaChitra Heritage Museum",
    ],
    dailyCosts: {
      hotel: 1200,
      food: 500,
      transport: 350,
    },
    currency: "INR",
  },
  "Jaipur, Rajasthan": {
    places: [
      "Amber Fort",
      "Hawa Mahal",
      "City Palace",
      "Jantar Mantar",
      "Jal Mahal",
      "Albert Hall Museum",
      "Nahargarh Fort",
    ],
    dailyCosts: {
      hotel: 1400,
      food: 600,
      transport: 500,
    },
    currency: "INR",
  },
  "Delhi": {
    places: [
      "India Gate",
      "Qutub Minar",
      "Red Fort",
      "Humayun's Tomb",
      "Lotus Temple",
      "Akshardham Temple",
      "Chandni Chowk",
    ],
    dailyCosts: {
      hotel: 1600,
      food: 650,
      transport: 450,
    },
    currency: "INR",
  },
  "Agra, Uttar Pradesh": {
    places: [
      "Taj Mahal",
      "Agra Fort",
      "Mehtab Bagh",
      "Itimad-ud-Daulah",
      "Fatehpur Sikri",
      "Kinari Bazaar",
      "Tomb of Akbar (Sikandra)",
    ],
    dailyCosts: {
      hotel: 1300,
      food: 550,
      transport: 450,
    },
    currency: "INR",
  },
  "Manali, Himachal Pradesh": {
    places: [
      "Solang Valley",
      "Hadimba Devi Temple",
      "Old Manali",
      "Mall Road",
      "Atal Tunnel (viewpoints)",
      "Vashisht Hot Springs",
      "Rohtang Pass (seasonal)",
    ],
    dailyCosts: {
      hotel: 1500,
      food: 650,
      transport: 650,
    },
    currency: "INR",
  },
  "Kerala (Kochi & Munnar)": {
    places: [
      "Fort Kochi",
      "Chinese Fishing Nets",
      "Mattancherry Palace",
      "Munnar Tea Gardens",
      "Eravikulam National Park",
      "Alleppey Backwaters",
      "Athirappilly Falls",
    ],
    dailyCosts: {
      hotel: 1500,
      food: 600,
      transport: 600,
    },
    currency: "INR",
  },
  "Mumbai, Maharashtra": {
    places: [
      "Gateway of India",
      "Marine Drive",
      "Chhatrapati Shivaji Maharaj Terminus",
      "Elephanta Caves",
      "Juhu Beach",
      "Sanjay Gandhi National Park",
      "Haji Ali Dargah",
    ],
    dailyCosts: {
      hotel: 2000,
      food: 800,
      transport: 700,
    },
    currency: "INR",
  },
  "Bengaluru, Karnataka": {
    places: [
      "Lalbagh Botanical Garden",
      "Cubbon Park",
      "Bangalore Palace",
      "ISKCON Temple Bengaluru",
      "Vidhana Soudha (viewpoint)",
      "Bannerghatta National Park",
      "Commercial Street",
    ],
    dailyCosts: {
      hotel: 1700,
      food: 700,
      transport: 650,
    },
    currency: "INR",
  },
  "Hyderabad, Telangana": {
    places: [
      "Charminar",
      "Golconda Fort",
      "Ramoji Film City",
      "Hussain Sagar Lake",
      "Salar Jung Museum",
      "Chowmahalla Palace",
      "Birla Mandir",
    ],
    dailyCosts: {
      hotel: 1600,
      food: 650,
      transport: 600,
    },
    currency: "INR",
  },
  "Kolkata, West Bengal": {
    places: [
      "Victoria Memorial",
      "Howrah Bridge",
      "Indian Museum",
      "Dakshineswar Kali Temple",
      "St. Paul's Cathedral",
      "Science City Kolkata",
      "Park Street",
    ],
    dailyCosts: {
      hotel: 1500,
      food: 650,
      transport: 550,
    },
    currency: "INR",
  },
  "Pune, Maharashtra": {
    places: [
      "Shaniwar Wada",
      "Aga Khan Palace",
      "Sinhagad Fort",
      "Pataleshwar Cave Temple",
      "Osho Garden",
      "Parvati Hill",
      "FC Road",
    ],
    dailyCosts: {
      hotel: 1500,
      food: 650,
      transport: 600,
    },
    currency: "INR",
  },
  "Udaipur, Rajasthan": {
    places: [
      "City Palace, Udaipur",
      "Lake Pichola",
      "Jag Mandir",
      "Saheliyon-ki-Bari",
      "Jagdish Temple",
      "Bagore Ki Haveli",
      "Fateh Sagar Lake",
    ],
    dailyCosts: {
      hotel: 1600,
      food: 650,
      transport: 550,
    },
    currency: "INR",
  },
  "Amritsar, Punjab": {
    places: [
      "Golden Temple",
      "Jallianwala Bagh",
      "Wagah Border Ceremony",
      "Partition Museum",
      "Hall Bazaar",
      "Gobindgarh Fort",
      "Durgiana Temple",
    ],
    dailyCosts: {
      hotel: 1400,
      food: 600,
      transport: 500,
    },
    currency: "INR",
  },
  "Varanasi, Uttar Pradesh": {
    places: [
      "Kashi Vishwanath Temple",
      "Dashashwamedh Ghat",
      "Assi Ghat",
      "Ganga Aarti (evening)",
      "Sarnath",
      "Manikarnika Ghat",
      "Banaras Hindu University",
    ],
    dailyCosts: {
      hotel: 1200,
      food: 550,
      transport: 450,
    },
    currency: "INR",
  },
  "Rishikesh, Uttarakhand": {
    places: [
      "Laxman Jhula",
      "Ram Jhula",
      "Triveni Ghat",
      "Parmarth Niketan Ashram",
      "Beatles Ashram",
      "Ganga Aarti (Rishikesh)",
      "Neer Garh Waterfall",
    ],
    dailyCosts: {
      hotel: 1300,
      food: 550,
      transport: 500,
    },
    currency: "INR",
  },
  "Shimla, Himachal Pradesh": {
    places: [
      "The Ridge",
      "Mall Road, Shimla",
      "Jakhoo Temple",
      "Christ Church, Shimla",
      "Kufri",
      "Green Valley",
      "Viceregal Lodge",
    ],
    dailyCosts: {
      hotel: 1600,
      food: 650,
      transport: 650,
    },
    currency: "INR",
  },
  "Ooty, Tamil Nadu": {
    places: [
      "Ooty Lake",
      "Botanical Gardens, Ooty",
      "Doddabetta Peak",
      "Tea Factory and Museum",
      "Rose Garden, Ooty",
      "Nilgiri Mountain Railway",
      "Pykara Falls",
    ],
    dailyCosts: {
      hotel: 1400,
      food: 600,
      transport: 600,
    },
    currency: "INR",
  },
  "Mysuru, Karnataka": {
    places: [
      "Mysore Palace",
      "Chamundi Hills",
      "Brindavan Gardens",
      "St. Philomena's Church",
      "Devaraja Market",
      "Karanji Lake",
      "Jaganmohan Palace",
    ],
    dailyCosts: {
      hotel: 1200,
      food: 550,
      transport: 500,
    },
    currency: "INR",
  },
  "Srinagar, Jammu & Kashmir": {
    places: [
      "Dal Lake",
      "Nigeen Lake",
      "Mughal Gardens",
      "Shankaracharya Temple",
      "Old City Srinagar",
      "Sonamarg (day trip)",
      "Gulmarg (day trip)",
    ],
    dailyCosts: {
      hotel: 2000,
      food: 750,
      transport: 800,
    },
    currency: "INR",
  },
  "Darjeeling, West Bengal": {
    places: [
      "Tiger Hill",
      "Batasia Loop",
      "Darjeeling Himalayan Railway",
      "Peace Pagoda, Darjeeling",
      "Himalayan Mountaineering Institute",
      "Tea Gardens, Darjeeling",
      "Mall Road, Darjeeling",
    ],
    dailyCosts: {
      hotel: 1500,
      food: 600,
      transport: 650,
    },
    currency: "INR",
  },
  "Gangtok, Sikkim": {
    places: [
      "MG Marg",
      "Rumtek Monastery",
      "Tsomgo Lake",
      "Nathula Pass (permit)",
      "Banjhakri Falls",
      "Hanuman Tok",
      "Tashi View Point",
    ],
    dailyCosts: {
      hotel: 1600,
      food: 650,
      transport: 750,
    },
    currency: "INR",
  },
  "Ahmedabad, Gujarat": {
    places: [
      "Sabarmati Ashram",
      "Adalaj Stepwell",
      "Kankaria Lake",
      "Sidi Saiyyed Mosque",
      "Manek Chowk",
      "Akshardham Temple, Gandhinagar",
      "Calico Museum (check timings)",
    ],
    dailyCosts: {
      hotel: 1300,
      food: 550,
      transport: 550,
    },
    currency: "INR",
  },
  "Puducherry": {
    places: [
      "Promenade Beach",
      "French Quarter (White Town)",
      "Sri Aurobindo Ashram",
      "Auroville",
      "Paradise Beach",
      "Botanical Garden, Puducherry",
      "Basilica of the Sacred Heart of Jesus",
    ],
    dailyCosts: {
      hotel: 1400,
      food: 650,
      transport: 500,
    },
    currency: "INR",
  },
  "Hampi, Karnataka": {
    places: [
      "Virupaksha Temple",
      "Vittala Temple",
      "Stone Chariot",
      "Hampi Bazaar",
      "Hemakuta Hill",
      "Lotus Mahal",
      "Elephant Stables",
    ],
    dailyCosts: {
      hotel: 1100,
      food: 500,
      transport: 450,
    },
    currency: "INR",
  },
  "Coorg, Karnataka": {
    places: [
      "Abbey Falls",
      "Raja's Seat",
      "Dubare Elephant Camp",
      "Talacauvery",
      "Coffee Plantation Visit",
      "Nisargadhama",
      "Madikeri Fort",
    ],
    dailyCosts: {
      hotel: 1500,
      food: 600,
      transport: 650,
    },
    currency: "INR",
  },
  "Gokarna, Karnataka": {
    places: [
      "Om Beach",
      "Kudle Beach",
      "Half Moon Beach",
      "Paradise Beach",
      "Mahabaleshwar Temple",
      "Mirjan Fort",
      "Sunset Point (cliff views)",
    ],
    dailyCosts: {
      hotel: 1200,
      food: 550,
      transport: 500,
    },
    currency: "INR",
  },
  "Kanyakumari, Tamil Nadu": {
    places: [
      "Vivekananda Rock Memorial",
      "Thiruvalluvar Statue",
      "Kanyakumari Beach",
      "Sunrise View Point",
      "Sunset View Point",
      "Bhagavathy Amman Temple",
      "Vattakottai Fort",
    ],
    dailyCosts: {
      hotel: 1100,
      food: 500,
      transport: 450,
    },
    currency: "INR",
  },
  "Bhubaneswar, Odisha": {
    places: [
      "Lingaraja Temple",
      "Udayagiri and Khandagiri Caves",
      "Nandankanan Zoological Park",
      "Odisha State Museum",
      "Mukteshwar Temple",
      "Ekamra Haat",
      "Dhauli Shanti Stupa",
    ],
    dailyCosts: {
      hotel: 1200,
      food: 500,
      transport: 500,
    },
    currency: "INR",
  },
  "Puri, Odisha": {
    places: [
      "Jagannath Temple",
      "Puri Beach",
      "Chilika Lake (Satapada)",
      "Konark Sun Temple",
      "Raghurajpur Artist Village",
      "Narendra Tank",
      "Gundicha Temple",
    ],
    dailyCosts: {
      hotel: 1200,
      food: 500,
      transport: 550,
    },
    currency: "INR",
  },
};

// Optional entry fees (INR). Only included when known.
// Note: Google Places does not provide reliable entry fee pricing.
const ENTRY_FEES_INR = {
  "Chennai, Tamil Nadu": {
    "Government Museum, Chennai": 15,
    "Fort St. George": 25,
    "DakshinaChitra Heritage Museum": 250,
    "Kapaleeshwarar Temple": 0,
    "Marina Beach": 0,
    "Santhome Basilica": 0,
    "Elliot's Beach (Besant Nagar)": 0,
  },
  "Delhi": {
    "Red Fort": 35,
    "Qutub Minar": 35,
    "Humayun's Tomb": 35,
    "Akshardham Temple": 0,
    "India Gate": 0,
    "Lotus Temple": 0,
    "Chandni Chowk": 0,
  },
  "Agra, Uttar Pradesh": {
    "Taj Mahal": 50,
    "Agra Fort": 40,
    "Fatehpur Sikri": 40,
    "Itimad-ud-Daulah": 30,
    "Mehtab Bagh": 30,
    "Tomb of Akbar (Sikandra)": 30,
    "Kinari Bazaar": 0,
  },
  "Jaipur, Rajasthan": {
    "Amber Fort": 100,
    "City Palace": 200,
    "Albert Hall Museum": 40,
    "Nahargarh Fort": 50,
    "Hawa Mahal": 50,
    "Jantar Mantar": 50,
    "Jal Mahal": 0,
  },
  "Goa": {
    "Basilica of Bom Jesus": 0,
    "Fort Aguada": 0,
    "Dudhsagar Falls": 0,
    "Calangute Beach": 0,
    "Baga Beach": 0,
    "Anjuna Flea Market": 0,
    "Chapora Fort": 0,
  },
  "Manali, Himachal Pradesh": {
    "Hadimba Devi Temple": 0,
    "Solang Valley": 0,
    "Old Manali": 0,
    "Mall Road": 0,
    "Atal Tunnel (viewpoints)": 0,
    "Vashisht Hot Springs": 0,
    "Rohtang Pass (seasonal)": 0,
  },
  "Kerala (Kochi & Munnar)": {
    "Mattancherry Palace": 5,
    "Eravikulam National Park": 200,
    "Fort Kochi": 0,
    "Chinese Fishing Nets": 0,
    "Munnar Tea Gardens": 0,
    "Alleppey Backwaters": 0,
    "Athirappilly Falls": 0,
  },
};

const els = {
  form: document.getElementById("tripForm"),
  place: document.getElementById("place"),
  placeList: document.getElementById("placeList"),
  budget: document.getElementById("budget"),
  days: document.getElementById("days"),
  resetBtn: document.getElementById("resetBtn"),
  message: document.getElementById("formMessage"),

  itinerary: document.getElementById("itinerary"),
  emptyState: document.getElementById("emptyState"),
  attractionsMeta: document.getElementById("attractionsMeta"),

  totalCost: document.getElementById("totalCost"),
  budgetValue: document.getElementById("budgetValue"),

  breakdown: document.getElementById("breakdown"),
  hotelTotal: document.getElementById("hotelTotal"),
  foodTotal: document.getElementById("foodTotal"),
  transportTotal: document.getElementById("transportTotal"),
  entryFeesTotal: document.getElementById("entryFeesTotal"),
  grandTotal: document.getElementById("grandTotal"),

  transportRow: document.getElementById("transportRow"),

  status: document.getElementById("budgetStatus"),
  statusBadge: document.getElementById("statusBadge"),
  statusText: document.getElementById("statusText"),

  mapsArea: document.getElementById("mapsArea"),
  mapsLink: document.getElementById("mapsLink"),
  mapPreview: document.getElementById("mapPreview"),

  recommendations: document.getElementById("recommendations"),
  hotelReco: document.getElementById("hotelReco"),
  hotelMap: document.getElementById("hotelMap"),
  foodReco: document.getElementById("foodReco"),
  transportReco: document.getElementById("transportReco"),
};

const DEFAULT_DAILY_COSTS_INR = {
  hotel: 1500,
  food: 600,
  transport: 600,
};

let googleReady = false;
let selectedPlaceId = null;
let predictionIndexByDescription = new Map();
let autocompleteDebounceTimer = null;
let latestHotelList = [];
let hotelListExpanded = false;
let latestDestinationText = "";
let latestBestArea = null;
let latestPlanCenter = null;
let latestRestaurantList = [];
let latestDayWiseMeals = null;
let latestGroupedPlaces = [];
let latestDays = 0;
let latestCurrency = "INR";
let latestDestinationKey = null;

const FOOD_GUIDE = {
  "Goa": {
    dishes: ["Goan fish curry", "Prawn balchão", "Chicken cafreal", "Bebinca", "Vindaloo", "Sorpotel"],
    restaurants: ["Fisherman's Wharf", "Gunpowder", "Vinayak Family Restaurant", "Mum's Kitchen"],
  },
  "Chennai, Tamil Nadu": {
    dishes: ["Idli & sambar", "Dosa", "Filter coffee", "Kothu parotta", "Chettinad chicken", "Biryani"],
    restaurants: ["Murugan Idli Shop", "Sangeetha Veg Restaurant", "Ponnusamy Hotel", "Annalakshmi"],
  },
  "Jaipur, Rajasthan": {
    dishes: ["Dal baati churma", "Laal maas", "Pyaaz kachori", "Ghevar", "Ker sangri", "Mirchi vada"],
    restaurants: ["Laxmi Misthan Bhandar (LMB)", "Rawat Mishthan Bhandar", "Handi", "Chokhi Dhani"],
  },
  "Delhi": {
    dishes: ["Chole bhature", "Butter chicken", "Paratha", "Chaat", "Kebabs", "Kulfi"],
    restaurants: ["Karim's", "Paranthe Wali Gali", "Moti Mahal", "Bukhara"],
  },
  "Agra, Uttar Pradesh": {
    dishes: ["Petha", "Bedai & jalebi", "Mughlai curry", "Dalmoth", "Chaat"],
    restaurants: ["Pinch of Spice", "Joney's Place", "Dasaprakash", "Shankara Vegis Restaurant"],
  },
  "Manali, Himachal Pradesh": {
    dishes: ["Siddu", "Thukpa", "Trout fish", "Himachali dham", "Momos"],
    restaurants: ["Johnson's Cafe", "Cafe 1947", "The Corner House", "Chopsticks"],
  },
  "Kerala (Kochi & Munnar)": {
    dishes: ["Appam & stew", "Kerala sadya", "Puttu & kadala", "Malabar biryani", "Fish moilee", "Banana chips"],
    restaurants: ["Dhe Puttu", "Paragon Restaurant", "Kashi Art Cafe", "Grand Hotel"],
  },
};

function formatMoney(amount, currency = "INR") {
  const safe = Number.isFinite(amount) ? amount : 0;
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(Math.round(safe));
}

function getGoogleApiKey() {
  const cfg = (window.APP_CONFIG && typeof window.APP_CONFIG === "object") ? window.APP_CONFIG : null;
  const key = cfg && typeof cfg.googleMapsApiKey === "string" ? cfg.googleMapsApiKey.trim() : "";
  return key;
}

function loadGoogleMapsPlaces() {
  const apiKey = getGoogleApiKey();
  if (!apiKey) return Promise.resolve(false);

  // Already loaded
  if (window.google && window.google.maps && window.google.maps.places) {
    return Promise.resolve(true);
  }

  return new Promise((resolve) => {
    const existing = document.querySelector('script[data-google-maps="1"]');
    if (existing) {
      existing.addEventListener("load", () => resolve(true));
      existing.addEventListener("error", () => resolve(false));
      return;
    }

    const script = document.createElement("script");
    script.dataset.googleMaps = "1";
    script.async = true;
    script.defer = true;
    script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
      apiKey,
    )}&libraries=places&v=weekly`;

    script.addEventListener("load", () => resolve(true));
    script.addEventListener("error", () => resolve(false));
    document.head.appendChild(script);
  });
}

function getCostsForDestination(placeText) {
  const raw = (placeText || "").trim();
  if (!raw) return { dailyCosts: DEFAULT_DAILY_COSTS_INR, currency: "INR" };

  const keys = Object.keys(DESTINATIONS);
  const lower = raw.toLowerCase();

  const direct = DESTINATIONS[raw];
  if (direct) return { dailyCosts: direct.dailyCosts, currency: direct.currency || "INR" };

  const exact = keys.find((k) => k.toLowerCase() === lower);
  if (exact) {
    const d = DESTINATIONS[exact];
    return { dailyCosts: d.dailyCosts, currency: d.currency || "INR" };
  }

  const contains = keys.find((k) => lower.includes(k.toLowerCase()) || k.toLowerCase().includes(lower));
  if (contains) {
    const d = DESTINATIONS[contains];
    return { dailyCosts: d.dailyCosts, currency: d.currency || "INR" };
  }

  // Heuristic fallback for any Indian city (especially from Google "(cities)" autocomplete).
  // Goal: keep budgets reasonable without requiring every city to be curated.
  const normalized = raw.toLowerCase();
  const tier1 = [
    "mumbai",
    "delhi",
    "new delhi",
    "bengaluru",
    "bangalore",
    "hyderabad",
    "chennai",
    "kolkata",
    "pune",
    "ahmedabad",
    "gurugram",
    "gurgaon",
    "noida",
  ];
  const tier2 = [
    "jaipur",
    "lucknow",
    "chandigarh",
    "indore",
    "bhopal",
    "kochi",
    "cochin",
    "coimbatore",
    "visakhapatnam",
    "vizag",
    "nagpur",
    "surat",
    "vadodara",
    "baroda",
    "patna",
    "bhubaneswar",
    "guwahati",
    "amritsar",
    "varanasi",
    "agra",
    "udaipur",
    "jodhpur",
    "mysuru",
    "mysore",
  ];

  const looksIndian = normalized.includes("india") || /,\s*(india|andhra pradesh|arunachal pradesh|assam|bihar|chhattisgarh|goa|gujarat|haryana|himachal pradesh|jharkhand|karnataka|kerala|madhya pradesh|maharashtra|manipur|meghalaya|mizoram|nagaland|odisha|orissa|punjab|rajasthan|sikkim|tamil nadu|telangana|tripura|uttar pradesh|uttarakhand|west bengal|jammu|kashmir|ladakh|delhi)\b/i.test(raw);

  if (tier1.some((k) => normalized.includes(k))) {
    return { dailyCosts: { hotel: 2200, food: 900, transport: 800 }, currency: "INR" };
  }
  if (tier2.some((k) => normalized.includes(k))) {
    return { dailyCosts: { hotel: 1600, food: 700, transport: 650 }, currency: "INR" };
  }
  if (looksIndian) {
    return { dailyCosts: { hotel: 1300, food: 600, transport: 550 }, currency: "INR" };
  }

  return { dailyCosts: DEFAULT_DAILY_COSTS_INR, currency: "INR" };
}

function buildMapsUrl(query) {
  const encoded = encodeURIComponent(query);
  return `https://www.google.com/maps/search/?api=1&query=${encoded}`;
}

function buildMapsEmbedUrl(query) {
  const encoded = encodeURIComponent(query);
  return `https://www.google.com/maps?q=${encoded}&output=embed`;
}

function buildDirectionsUrl({ origin, destination }) {
  const o = encodeURIComponent(String(origin || "").trim());
  const d = encodeURIComponent(String(destination || "").trim());
  return `https://www.google.com/maps/dir/?api=1&origin=${o}&destination=${d}&travelmode=transit`;
}

function buildGoogleHotelsSearchUrl(destinationText) {
  const q = `hotels near ${destinationText}`;
  return `https://www.google.com/search?q=${encodeURIComponent(q)}`;
}

function buildGoogleHotelsMapsUrl(destinationText) {
  return buildMapsUrl(`hotels near ${destinationText}`);
}

function extractQueryFromUrl(url) {
  if (!url) return null;
  try {
    const u = new URL(url);
    const q1 = u.searchParams.get("query");
    if (q1) return q1;
    const q2 = u.searchParams.get("q");
    if (q2) return q2;
  } catch {
    // ignore
  }
  return null;
}

function showMapPreview({ query, url, fallbackText }) {
  if (!els.mapPreview) return;

  const derived = query || extractQueryFromUrl(url);
  const q = String(derived || fallbackText || "").trim();

  if (!q) {
    els.mapPreview.hidden = true;
    els.mapPreview.innerHTML = "";
    return;
  }

  const src = buildMapsEmbedUrl(q);
  els.mapPreview.innerHTML = `<iframe class="maps__frame" title="Map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${escapeAttr(src)}"></iframe>`;
  els.mapPreview.hidden = false;
}

function openMaps(url) {
  if (!url) return;
  // Some embedded/preview browsers block opening new tabs.
  // Try new tab first, then fall back to same-tab.
  const w = window.open(url, "_blank", "noopener,noreferrer");
  if (!w) {
    window.location.href = url;
  }
}

function setMessage(text) {
  els.message.textContent = text || "";
}

function clearOutput() {
  els.itinerary.innerHTML = "";
  els.emptyState.hidden = false;
  els.breakdown.hidden = true;
  els.status.hidden = true;
  els.mapsArea.hidden = true;

  if (els.attractionsMeta) {
    els.attractionsMeta.textContent = "";
    els.attractionsMeta.hidden = true;
  }

  els.totalCost.textContent = "—";
  els.budgetValue.textContent = "—";

  els.hotelTotal.textContent = "—";
  els.foodTotal.textContent = "—";
  els.transportTotal.textContent = "—";
  if (els.entryFeesTotal) els.entryFeesTotal.textContent = "—";
  els.grandTotal.textContent = "—";

  if (els.recommendations) {
    els.recommendations.hidden = true;
  }
  if (els.hotelReco) els.hotelReco.textContent = "—";
  if (els.hotelMap) {
    els.hotelMap.hidden = true;
    els.hotelMap.innerHTML = "";
  }
  if (els.mapPreview) {
    els.mapPreview.hidden = true;
    els.mapPreview.innerHTML = "";
  }
  if (els.foodReco) els.foodReco.textContent = "—";
  if (els.transportReco) els.transportReco.textContent = "—";
}

function chunkForDays(list, days, perDay) {
  const safeDays = Number.isInteger(days) && days > 0 ? days : 1;
  const safePerDay = Number.isInteger(perDay) && perDay > 0 ? perDay : 1;
  const arr = Array.isArray(list) ? list.filter(Boolean) : [];

  const out = [];
  let idx = 0;
  for (let d = 0; d < safeDays; d += 1) {
    const dayItems = [];
    for (let k = 0; k < safePerDay; k += 1) {
      if (!arr.length) break;
      dayItems.push(arr[idx % arr.length]);
      idx += 1;
    }
    out.push(dayItems);
  }
  return out;
}

function buildFoodPlan({ destinationKey, days, restaurantsFromGoogle }) {
  const guide = (destinationKey && FOOD_GUIDE[destinationKey]) ? FOOD_GUIDE[destinationKey] : null;
  const dishes = guide && guide.dishes ? guide.dishes : [
    "Popular street food",
    "Local thali",
    "Famous sweet",
    "Regional breakfast",
    "Local snacks",
    "Signature dinner",
  ];
  const restaurantsFallback = guide && guide.restaurants ? guide.restaurants : [];

  const googleRestaurants = Array.isArray(restaurantsFromGoogle) ? restaurantsFromGoogle.filter(Boolean) : [];
  const restaurants = googleRestaurants.length
    ? googleRestaurants
    : restaurantsFallback.map((name) => ({
      name,
      address: "",
      mapsUrl: buildMapsUrl(`${name}, ${destinationKey || ""}`),
      priceLevel: null,
      rating: null,
      ratingsTotal: null,
    }));

  const safeDays = Number.isInteger(days) && days > 0 ? days : 1;
  const safeRestaurants = restaurants.length
    ? restaurants
    : [{ name: "Local restaurant", address: "", mapsUrl: buildMapsUrl(`${destinationKey || ""} restaurants`), priceLevel: null, rating: null, ratingsTotal: null }];

  function normalizeDish(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  function buildUniqueDishesByDay(list, dayCount, perDay) {
    const safePerDay = Number.isInteger(perDay) && perDay > 0 ? perDay : 1;
    const pool = Array.isArray(list) ? list.map((x) => String(x || "").trim()).filter(Boolean) : [];

    const uniquePool = [];
    const seen = new Set();
    pool.forEach((item) => {
      const key = normalizeDish(item);
      if (!key || seen.has(key)) return;
      seen.add(key);
      uniquePool.push(item);
    });

    const used = new Set();
    const out = [];
    for (let d = 1; d <= dayCount; d += 1) {
      const dayItems = [];
      for (let i = 0; i < safePerDay; i += 1) {
        const candidate = uniquePool.find((x) => !used.has(normalizeDish(x)));
        if (candidate) {
          used.add(normalizeDish(candidate));
          dayItems.push(candidate);
        } else {
          // No more unique known dishes; use a unique placeholder rather than repeating.
          const ph = `Local specialty (Day ${d})`;
          const ph2 = `Popular food pick (Day ${d})`;
          const pick = i === 0 ? ph : ph2;
          used.add(normalizeDish(pick));
          dayItems.push(pick);
        }
      }
      out.push(dayItems);
    }
    return out;
  }

  function nameKey(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  // Prefer uniqueness by restaurant name (and place id when available).
  const used = new Set();

  function makePlaceholder(mealLabel, dayNumber) {
    const label = String(mealLabel || "Meal");
    const name = `Local ${label} spot (Day ${dayNumber})`;
    return {
      name,
      address: "",
      mapsUrl: buildMapsUrl(`${label} near ${destinationKey || ""}`.trim()),
      priceLevel: null,
      rating: null,
      ratingsTotal: null,
    };
  }

  function pickUniqueRestaurant(preferredIndex, mealLabel, dayNumber) {
    const n = safeRestaurants.length;
    if (!n) return makePlaceholder(mealLabel, dayNumber);

    for (let step = 0; step < n; step += 1) {
      const candidate = safeRestaurants[(preferredIndex + step) % n];
      if (!candidate || !candidate.name) continue;
      const key = candidate.placeId ? `pid:${candidate.placeId}` : `name:${nameKey(candidate.name)}`;
      if (used.has(key)) continue;
      used.add(key);
      // Also mark the name so we don't repeat the same restaurant name even if placeId differs.
      used.add(`name:${nameKey(candidate.name)}`);
      return candidate;
    }

    // Not enough unique restaurants available; use a unique placeholder instead of repeating.
    const ph = makePlaceholder(mealLabel, dayNumber);
    used.add(`name:${nameKey(ph.name)}`);
    return ph;
  }

  const mealsByDay = [];
  for (let d = 0; d < safeDays; d += 1) {
    const base = d * 3;
    mealsByDay.push({
      breakfast: pickUniqueRestaurant(base, "Breakfast", d + 1),
      lunch: pickUniqueRestaurant(base + 1, "Lunch", d + 1),
      dinner: pickUniqueRestaurant(base + 2, "Dinner", d + 1),
    });
  }

  return {
    dishesByDay: buildUniqueDishesByDay(dishes, safeDays, 2),
    mealsByDay,
  };
}

function isFlexPlaceholder(placeName) {
  return String(placeName || "").toLowerCase().includes("flex time");
}

async function fetchDayWiseMealsFromGoogle({ placeText, groupedPlaces, days }) {
  if (!googleReady) return null;

  const safeDays = Number.isInteger(days) && days > 0 ? days : 1;
  const service = createPlacesService();

  // Each day does 3 searches (breakfast/lunch/dinner). Keep this capped.
  const maxGoogleDays = 5;
  const fetchDays = Math.min(safeDays, maxGoogleDays);

  const anchors = [];
  for (let i = 0; i < fetchDays; i += 1) {
    const dayPlaces = (groupedPlaces && groupedPlaces[i]) ? groupedPlaces[i] : [];
    const firstSight = (dayPlaces || []).find((p) => p && !isFlexPlaceholder(p));
    anchors.push(firstSight || (latestBestArea && latestBestArea.label) || placeText);
  }

  async function enrichOne(r) {
    if (!r || !r.place_id) return null;
    const d = await placesGetDetails(service, {
      placeId: r.place_id,
      fields: ["name", "formatted_address", "url", "price_level", "rating", "user_ratings_total"],
    });
    if (d.status !== google.maps.places.PlacesServiceStatus.OK || !d.place) return null;
    return {
      placeId: r.place_id,
      name: d.place.name || r.name,
      address: d.place.formatted_address || r.formatted_address || r.vicinity || "",
      mapsUrl: d.place.url || buildMapsUrl(d.place.name || r.name),
      priceLevel: Number.isFinite(d.place.price_level) ? d.place.price_level : null,
      rating: Number.isFinite(d.place.rating) ? d.place.rating : null,
      ratingsTotal: Number.isFinite(d.place.user_ratings_total) ? d.place.user_ratings_total : null,
    };
  }

  function nameKey(value) {
    return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
  }

  const used = new Set();

  function makePlaceholder(mealLabel, dayNumber, anchor) {
    const label = String(mealLabel || "Meal");
    const name = `Local ${label} spot (Day ${dayNumber})`;
    return {
      placeId: null,
      name,
      address: "",
      mapsUrl: buildMapsUrl(`${label} near ${anchor}, ${placeText}`),
      priceLevel: null,
      rating: null,
      ratingsTotal: null,
    };
  }

  const mealsByDay = [];
  for (let i = 0; i < fetchDays; i += 1) {
    const anchor = anchors[i];

    async function pickOne(query, mealLabel) {
      const { results, status } = await placesTextSearch(service, { query });
      if (status !== google.maps.places.PlacesServiceStatus.OK || !results || !results.length) return null;

      const enriched = (await Promise.all(results.slice(0, 8).map(enrichOne))).filter(Boolean);
      for (const item of enriched) {
        if (!item || !item.name) continue;
        const key = item.placeId ? `pid:${item.placeId}` : `name:${nameKey(item.name)}`;
        if (used.has(key) || used.has(`name:${nameKey(item.name)}`)) continue;
        used.add(key);
        used.add(`name:${nameKey(item.name)}`);
        return item;
      }

      // If we couldn't find a unique restaurant, use a unique placeholder.
      const ph = makePlaceholder(mealLabel, i + 1, anchor);
      used.add(`name:${nameKey(ph.name)}`);
      return ph;
    }

    const [breakfast, lunch, dinner] = await Promise.all([
      pickOne(`best breakfast near ${anchor}, ${placeText}`, "Breakfast"),
      pickOne(`best lunch near ${anchor}, ${placeText}`, "Lunch"),
      pickOne(`best dinner near ${anchor}, ${placeText}`, "Dinner"),
    ]);

    mealsByDay.push({ breakfast, lunch, dinner });
  }

  if (safeDays > fetchDays) {
    for (let i = fetchDays; i < safeDays; i += 1) {
      const anchor = anchors[i % anchors.length] || placeText;
      // Avoid repeating earlier day restaurants; use unique placeholders.
      const breakfast = makePlaceholder("Breakfast", i + 1, anchor);
      const lunch = makePlaceholder("Lunch", i + 1, anchor);
      const dinner = makePlaceholder("Dinner", i + 1, anchor);
      used.add(`name:${nameKey(breakfast.name)}`);
      used.add(`name:${nameKey(lunch.name)}`);
      used.add(`name:${nameKey(dinner.name)}`);
      mealsByDay.push({ breakfast, lunch, dinner });
    }
  }

  return mealsByDay;
}

function renderDayWiseFoodPlan({ destinationKey, days, currency, foodPlan }) {
  if (!els.foodReco) return;

  const safeDays = Number.isInteger(days) && days > 0 ? days : 1;
  const title = destinationKey ? `Day-wise food plan (${destinationKey})` : "Day-wise food plan";

  const dishesByDay = (foodPlan && foodPlan.dishesByDay) ? foodPlan.dishesByDay : [];
  const mealsByDay = (foodPlan && foodPlan.mealsByDay) ? foodPlan.mealsByDay : [];

  function mealHtml(label, item) {
    if (!item || !item.name) {
      return `<div class="reco__addr">${escapeHtml(label)}: —</div>`;
    }
    const safeName = item.name;
    const safeUrl = item.mapsUrl || buildMapsUrl(`${safeName}, ${destinationKey || ""}`);
    const addr = item.address || "";
    return `
      <div class="reco__item">
        <div class="reco__name">${escapeHtml(label)}: ${escapeHtml(safeName)}</div>
        ${addr ? `<div class="reco__addr">Location: ${escapeHtml(addr)}</div>` : ""}
        <div class="reco__links"><a class="js-map" data-maps-url="${escapeAttr(safeUrl)}" href="${escapeAttr(safeUrl)}">Open in Google Maps</a></div>
      </div>
    `;
  }

  const dayBlocks = [];
  for (let d = 1; d <= safeDays; d += 1) {
    const dishes = dishesByDay[d - 1] || [];
    const meals = mealsByDay[d - 1] || { breakfast: null, lunch: null, dinner: null };

    const dishLine = dishes.length
      ? `<div class="reco__addr">Famous food: ${escapeHtml(dishes.join(" • "))}</div>`
      : `<div class="reco__addr">Famous food: —</div>`;

    const mealLines = `
      ${mealHtml("Breakfast", meals.breakfast)}
      ${mealHtml("Lunch", meals.lunch)}
      ${mealHtml("Dinner", meals.dinner)}
    `;

    dayBlocks.push(`
      <div class="reco__item">
        <div class="reco__name">Day ${d}</div>
        ${dishLine}
      </div>
      ${mealLines}
    `);
  }

  els.foodReco.innerHTML = `
    <div class="reco__item">
      <div class="reco__name">${escapeHtml(title)}</div>
      <div class="reco__addr">Breakfast / Lunch / Dinner are suggested near that day's visit area. Tap a place to open the map.</div>
    </div>
    ${dayBlocks.join("")}
  `;
}

function showHotelsMapInPage({ destinationText }) {
  if (!els.hotelMap) return;

  const destination = (destinationText || "").trim();
  if (!destination && !(latestPlanCenter && Number.isFinite(latestPlanCenter.lat) && Number.isFinite(latestPlanCenter.lng))) {
    els.hotelMap.hidden = true;
    els.hotelMap.innerHTML = "";
    return;
  }

  let query = "";
  if (latestPlanCenter && Number.isFinite(latestPlanCenter.lat) && Number.isFinite(latestPlanCenter.lng)) {
    query = `hotels near ${latestPlanCenter.lat},${latestPlanCenter.lng}`;
  } else if (latestBestArea && latestBestArea.label) {
    query = `hotels near ${latestBestArea.label}`;
  } else {
    query = `hotels near ${destination} city center`;
  }

  const src = buildMapsEmbedUrl(query);
  els.hotelMap.innerHTML = `<iframe class="reco__mapFrame" title="Hotels map" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${escapeAttr(src)}"></iframe>`;
  els.hotelMap.hidden = false;
}

function normalizePlaceKey(value) {
  return String(value || "")
    .toLowerCase()
    .replaceAll(/\s+/g, " ")
    .replaceAll(/[().,'’]/g, "")
    .trim();
}

function getEntryFeeINR({ destinationKey, placeName }) {
  const destFees = destinationKey && ENTRY_FEES_INR[destinationKey] ? ENTRY_FEES_INR[destinationKey] : null;
  if (!destFees) return null;

  if (Object.prototype.hasOwnProperty.call(destFees, placeName)) {
    return destFees[placeName];
  }

  const normalized = normalizePlaceKey(placeName);
  const entries = Object.entries(destFees);
  for (const [k, v] of entries) {
    if (normalizePlaceKey(k) === normalized) return v;
  }

  return null;
}

function computeEntryFeesTotalINR({ destinationKey, groupedPlaces }) {
  let total = 0;
  (groupedPlaces || []).flat().forEach((p) => {
    const fee = getEntryFeeINR({ destinationKey, placeName: p });
    if (Number.isFinite(fee) && fee > 0) total += fee;
  });
  return total;
}

function populateDestinations() {
  const keys = Object.keys(DESTINATIONS);
  if (!els.placeList) return;

  // When Google Places is enabled, we show only live city predictions to avoid duplicates.
  if (googleReady) {
    els.placeList.innerHTML = "";
    return;
  }

  els.placeList.innerHTML = "";
  keys.forEach((name) => {
    const opt = document.createElement("option");
    opt.value = name;
    els.placeList.appendChild(opt);
  });
}

function updateDatalistWithPredictions(predictions) {
  if (!els.placeList) return;

  // If Google is available, show only prediction results (no offline list).
  if (googleReady) {
    els.placeList.innerHTML = "";
  } else {
    populateDestinations();
  }
  predictionIndexByDescription = new Map();

  (predictions || []).forEach((p) => {
    if (!p || !p.description || !p.place_id) return;
    predictionIndexByDescription.set(p.description, p.place_id);
    const opt = document.createElement("option");
    opt.value = p.description;
    els.placeList.appendChild(opt);
  });
}

function maybeSetSelectedPlaceIdFromInput() {
  const value = (els.place.value || "").trim();
  selectedPlaceId = predictionIndexByDescription.get(value) || null;
}

function handlePlaceInput() {
  selectedPlaceId = null;
  setMessage("");

  if (!googleReady) return;
  const text = (els.place.value || "").trim();
  if (text.length < 2) {
    updateDatalistWithPredictions([]);
    return;
  }

  if (autocompleteDebounceTimer) {
    window.clearTimeout(autocompleteDebounceTimer);
  }

  autocompleteDebounceTimer = window.setTimeout(() => {
    try {
      const svc = new google.maps.places.AutocompleteService();
      svc.getPlacePredictions(
        {
          input: text,
          componentRestrictions: { country: "in" },
          types: ["(cities)"] ,
        },
        (predictions, status) => {
          if (status !== google.maps.places.PlacesServiceStatus.OK || !predictions) {
            updateDatalistWithPredictions([]);
            return;
          }
          updateDatalistWithPredictions(predictions.slice(0, 8));
          maybeSetSelectedPlaceIdFromInput();
        },
      );
    } catch {
      // If Google API is partially available or blocked, silently ignore.
    }
  }, 220);
}

function createPlacesService() {
  const container = document.createElement("div");
  return new google.maps.places.PlacesService(container);
}

function placesGetDetails(service, request) {
  return new Promise((resolve) => {
    service.getDetails(request, (place, status) => {
      resolve({ place, status });
    });
  });
}

function placesNearbySearch(service, request) {
  return new Promise((resolve) => {
    service.nearbySearch(request, (results, status) => {
      resolve({ results: results || [], status });
    });
  });
}

function placesNearbySearchPaged(service, request, maxResults) {
  const cap = Number.isFinite(maxResults) && maxResults > 0 ? Math.floor(maxResults) : 40;
  return new Promise((resolve) => {
    const all = [];
    const seen = new Set();

    function pushResults(results) {
      (results || []).forEach((r) => {
        if (!r) return;
        const key = r.place_id || r.name;
        if (!key || seen.has(key)) return;
        seen.add(key);
        all.push(r);
      });
    }

    function done(status) {
      resolve({ results: all.slice(0, cap), status });
    }

    function handle(results, status, pagination) {
      if (status !== google.maps.places.PlacesServiceStatus.OK) {
        done(status);
        return;
      }

      pushResults(results);
      if (all.length >= cap) {
        done(status);
        return;
      }

      if (pagination && pagination.hasNextPage) {
        // Google requires a short delay before requesting the next page.
        window.setTimeout(() => {
          try {
            pagination.nextPage();
          } catch {
            done(status);
          }
        }, 1200);
        return;
      }

      done(status);
    }

    service.nearbySearch(request, handle);
  });
}

function placesTextSearch(service, request) {
  return new Promise((resolve) => {
    service.textSearch(request, (results, status) => {
      resolve({ results: results || [], status });
    });
  });
}

function directionsRoute(service, request) {
  return new Promise((resolve) => {
    service.route(request, (result, status) => {
      resolve({ result, status });
    });
  });
}

function normalizeNameKey(value) {
  return String(value || "").trim().toLowerCase().replace(/\s+/g, " ");
}

async function fetchTransitSummary({ origin, destination }) {
  if (!googleReady) return null;
  if (!google || !google.maps || !google.maps.DirectionsService) return null;

  const safeOrigin = String(origin || "").trim();
  const safeDestination = String(destination || "").trim();
  if (!safeOrigin || !safeDestination) return null;

  const svc = new google.maps.DirectionsService();

  const baseReq = {
    origin: safeOrigin,
    destination: safeDestination,
    travelMode: google.maps.TravelMode.TRANSIT,
    provideRouteAlternatives: false,
  };

  // Prefer bus routes first; if none, fall back to any transit.
  const reqBus = {
    ...baseReq,
    transitOptions: { modes: [google.maps.TransitMode.BUS] },
  };

  let { result, status } = await directionsRoute(svc, reqBus);
  if (status !== google.maps.DirectionsStatus.OK || !result || !result.routes || !result.routes.length) {
    ({ result, status } = await directionsRoute(svc, baseReq));
  }
  if (status !== google.maps.DirectionsStatus.OK || !result || !result.routes || !result.routes.length) return null;

  const route = result.routes[0];
  const leg = route.legs && route.legs[0] ? route.legs[0] : null;
  const steps = leg && Array.isArray(leg.steps) ? leg.steps : [];

  const lines = [];
  const seenLines = new Set();
  steps.forEach((s) => {
    if (!s || s.travel_mode !== "TRANSIT" || !s.transit) return;
    const line = s.transit.line || {};
    const shortName = line.short_name || "";
    const name = line.name || "";
    const vehicle = (line.vehicle && line.vehicle.type) ? String(line.vehicle.type) : "";
    const departure = s.transit.departure_stop && s.transit.departure_stop.name ? s.transit.departure_stop.name : "";
    const arrival = s.transit.arrival_stop && s.transit.arrival_stop.name ? s.transit.arrival_stop.name : "";
    const key = normalizeNameKey(`${shortName} ${name} ${vehicle} ${departure} ${arrival}`);
    if (!key || seenLines.has(key)) return;
    seenLines.add(key);
    lines.push({ shortName, name, vehicle, departure, arrival });
  });

  const fareText = route && route.fare && route.fare.text ? String(route.fare.text) : null;
  const durationText = leg && leg.duration && leg.duration.text ? String(leg.duration.text) : null;
  const distanceText = leg && leg.distance && leg.distance.text ? String(leg.distance.text) : null;

  return {
    lines,
    fareText,
    durationText,
    distanceText,
  };
}

async function showTransportPlanInPage({ destinationText, groupedPlaces, days }) {
  if (!els.transportReco) return;

  const safeDays = Number.isInteger(days) && days > 0 ? days : 1;
  const safeDestination = String(destinationText || "").trim();
  const safeGrouped = Array.isArray(groupedPlaces) ? groupedPlaces : [];

  if (els.recommendations) {
    els.recommendations.hidden = false;
    els.recommendations.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const maxDays = Math.min(5, safeDays);
  const sortedHotelsForAnchor = Array.isArray(latestHotelList) ? [...latestHotelList].sort((a, b) => {
    const ap = Number.isFinite(a && a.priceLevel) ? a.priceLevel : 99;
    const bp = Number.isFinite(b && b.priceLevel) ? b.priceLevel : 99;
    if (ap !== bp) return ap - bp;
    const ar = Number.isFinite(a && a.rating) ? a.rating : -1;
    const br = Number.isFinite(b && b.rating) ? b.rating : -1;
    return br - ar;
  }) : [];

  const hotelAnchor =
    (sortedHotelsForAnchor[0] && sortedHotelsForAnchor[0].name)
      ? sortedHotelsForAnchor[0].name
      : ((latestBestArea && latestBestArea.label) ? latestBestArea.label : (safeDestination ? `Hotel in ${safeDestination}` : "Your hotel"));

  const legs = [];
  for (let i = 0; i < maxDays; i += 1) {
    const dayPlaces = safeGrouped[i] || [];
    const sights = (dayPlaces || []).filter((p) => p && !isFlexPlaceholder(p));
    if (!sights.length) continue;

    // Always show hotel -> first place.
    legs.push({ day: i + 1, segment: "Hotel → First place", from: hotelAnchor, to: sights[0] });

    // If we have a second place, show the inter-place leg as well.
    if (sights.length >= 2) {
      legs.push({ day: i + 1, segment: "Between places", from: sights[0], to: sights[1] });
    }

    // Always show last place -> hotel.
    const lastSight = sights[sights.length - 1] || sights[0];
    legs.push({ day: i + 1, segment: "Return to hotel", from: lastSight, to: hotelAnchor });
  }

  if (!legs.length) {
    els.transportReco.innerHTML = `
      <div class="reco__item">
        <div class="reco__name">Day-wise transport</div>
        <div class="reco__addr">Generate an itinerary first to see bus/metro routes.</div>
      </div>
    `;
    return;
  }

  const originDestPairs = legs.map((l) => {
    const origin = `${l.from}, ${safeDestination}`.trim().replace(/^,\s*/, "");
    const destination = `${l.to}, ${safeDestination}`.trim().replace(/^,\s*/, "");
    return { ...l, origin, destination };
  });

  // Fetch transit info (best-effort). If Google doesn't return fares, we still show the route link.
  const summaries = await Promise.all(
    originDestPairs.map((p) => fetchTransitSummary({ origin: p.origin, destination: p.destination })),
  );

  const note = googleReady
    ? "Bus/metro numbers and fares are shown when Google provides them. Some cities/routes may not return fare info."
    : "Add a Google Maps API key (Places + Maps JavaScript API) to fetch bus numbers and fares; otherwise we can only provide route links.";

  const blocks = originDestPairs.map((p, idx) => {
    const s = summaries[idx];
    const dirUrl = buildDirectionsUrl({ origin: p.origin, destination: p.destination });
    const metaParts = [];
    if (s && s.durationText) metaParts.push(`Duration: ${s.durationText}`);
    if (s && s.distanceText) metaParts.push(`Distance: ${s.distanceText}`);
    const metaLine = metaParts.length ? `<div class="reco__addr">${escapeHtml(metaParts.join(" • "))}</div>` : "";

    let linesHtml = "";
    if (s && s.lines && s.lines.length) {
      const top = s.lines.slice(0, 3);
      linesHtml = top
        .map((ln) => {
          const number = ln.shortName ? `Bus ${ln.shortName}` : (ln.name ? ln.name : "Transit line");
          const stops = (ln.departure || ln.arrival) ? `${ln.departure || ""}${ln.departure && ln.arrival ? " → " : ""}${ln.arrival || ""}` : "";
          const vehicle = ln.vehicle ? ` (${ln.vehicle})` : "";
          return `<div class="reco__addr">${escapeHtml(number)}${escapeHtml(vehicle)}${stops ? ` — ${escapeHtml(stops)}` : ""}</div>`;
        })
        .join("");
    } else {
      linesHtml = `<div class="reco__addr">Bus number: Not available (open route)</div>`;
    }

    const fareLine = s && s.fareText
      ? `<div class="reco__addr">Ticket rate: ${escapeHtml(s.fareText)}</div>`
      : `<div class="reco__addr">Ticket rate: Not available (varies by operator)</div>`;

    return `
      <div class="reco__item">
        <div class="reco__name">Day ${p.day}${p.segment ? ` — ${escapeHtml(p.segment)}` : ""}: ${escapeHtml(p.from)} → ${escapeHtml(p.to)}</div>
        ${metaLine}
        ${linesHtml}
        ${fareLine}
        <div class="reco__links"><a class="js-map" data-maps-url="${escapeAttr(dirUrl)}" data-maps-query="${escapeAttr(`${p.from} to ${p.to}`)}" href="${escapeAttr(dirUrl)}">Open route in Google Maps</a></div>
      </div>
    `;
  });

  const header = `
    <div class="reco__item">
      <div class="reco__name">Day-wise transport (bus/metro)</div>
      <div class="reco__addr">${escapeHtml(note)}</div>
      <div class="reco__addr">Hotel anchor: ${escapeHtml(hotelAnchor)}</div>
    </div>
  `;

  els.transportReco.innerHTML = `${header}${blocks.join("")}`;
}


async function fetchAttractionsFromGoogle({ placeId, fallbackText }) {
  if (!googleReady || !placeId) return [];

  const service = createPlacesService();
  const { place, status } = await placesGetDetails(service, {
    placeId,
    fields: ["geometry", "name", "formatted_address"],
  });

  if (status !== google.maps.places.PlacesServiceStatus.OK || !place || !place.geometry) {
    return [];
  }

  const location = place.geometry.location;
  const { results, status: nearbyStatus } = await placesNearbySearchPaged(service, {
    location,
    radius: 25000,
    type: "tourist_attraction",
  }, 40);

  if (nearbyStatus !== google.maps.places.PlacesServiceStatus.OK) {
    return [];
  }

  const byName = new Set();
  const names = [];
  (results || []).forEach((r) => {
    const n = r && r.name ? String(r.name).trim() : "";
    if (!n) return;
    const key = n.toLowerCase();
    if (byName.has(key)) return;
    byName.add(key);
    names.push(n);
  });

  // If nearby results are still limited, try a broader text search.
  if (names.length < 18) {
    const query = `tourist attractions in ${place.name || fallbackText || ""}`.trim();
    if (query && query.length > 8) {
      const { results: textResults, status: textStatus } = await placesTextSearch(service, { query });
      if (textStatus === google.maps.places.PlacesServiceStatus.OK) {
        (textResults || []).forEach((r) => {
          const n = r && r.name ? String(r.name).trim() : "";
          if (!n) return;
          const key = n.toLowerCase();
          if (byName.has(key)) return;
          byName.add(key);
          names.push(n);
        });
      }
    }
  }

  const finalNames = names.slice(0, 40);

  // If results are good enough, return them.
  if (finalNames.length >= 6) return finalNames;

  // Fallback to a curated list if Google returns little.
  const resolved = resolveDestinationKey(fallbackText);
  if (resolved && DESTINATIONS[resolved]) return DESTINATIONS[resolved].places;
  return finalNames;
}

async function fetchNearbyRecommendationsFromGoogle({ placeId }) {
  if (!googleReady || !placeId) {
    return { cityName: null, bestArea: null, hotels: [], restaurants: [], transit: [] };
  }

  const service = createPlacesService();
  const { place, status } = await placesGetDetails(service, {
    placeId,
    fields: ["geometry", "name", "formatted_address"],
  });

  if (status !== google.maps.places.PlacesServiceStatus.OK || !place || !place.geometry) {
    return { cityName: null, bestArea: null, hotels: [], restaurants: [], transit: [] };
  }

  const location = place.geometry.location;
  const center = {
    lat: typeof location.lat === "function" ? location.lat() : null,
    lng: typeof location.lng === "function" ? location.lng() : null,
  };

  const [hotelsSearch, restaurantsSearch, transitSearch] = await Promise.all([
    placesNearbySearch(service, { location, radius: 12000, type: "lodging" }),
    placesNearbySearch(service, { location, radius: 12000, type: "restaurant" }),
    placesNearbySearch(service, { location, radius: 12000, type: "transit_station" }),
  ]);

  const hotels = hotelsSearch.results.slice(0, 10);
  const restaurants = restaurantsSearch.results.slice(0, 5);
  const transit = transitSearch.results.slice(0, 3);

  async function enrich(list) {
    const enriched = [];
    for (const r of list) {
      if (!r || !r.place_id) continue;
      const d = await placesGetDetails(service, {
        placeId: r.place_id,
        fields: ["name", "formatted_address", "url", "price_level", "rating", "user_ratings_total"],
      });
      if (d.status !== google.maps.places.PlacesServiceStatus.OK || !d.place) continue;
      enriched.push({
        name: d.place.name || r.name,
        address: d.place.formatted_address || r.vicinity || "",
        mapsUrl: d.place.url || buildMapsUrl(d.place.name || r.name),
        priceLevel: Number.isFinite(d.place.price_level) ? d.place.price_level : null,
        rating: Number.isFinite(d.place.rating) ? d.place.rating : null,
        ratingsTotal: Number.isFinite(d.place.user_ratings_total) ? d.place.user_ratings_total : null,
      });
    }
    return enriched;
  }

  const [hotelsE, restaurantsE, transitE] = await Promise.all([
    enrich(hotels),
    enrich(restaurants),
    enrich(transit),
  ]);

  return {
    cityName: place.name || null,
    bestArea: {
      label: `${place.name || "City"} city center (near main attractions)`,
      address: place.formatted_address || "",
      mapsUrl: buildMapsUrl(`${place.name || "City"} city center`),
      center,
    },
    hotels: hotelsE,
    restaurants: restaurantsE,
    transit: transitE,
  };
}

function renderRecommendations({ currency, dailyCosts, recos, destinationText }) {
  if (!els.recommendations || !els.hotelReco || !els.foodReco || !els.transportReco) return;

  const hasAny =
    (recos && recos.hotels && recos.hotels.length) ||
    (recos && recos.restaurants && recos.restaurants.length) ||
    (recos && recos.transit && recos.transit.length) ||
    (recos && recos.bestArea);

  els.recommendations.hidden = !hasAny;
  if (!hasAny) return;

  function formatPriceLevel(level) {
    if (!Number.isFinite(level) || level < 0) return "—";
    const count = Math.min(4, Math.max(0, Math.round(level) + 1));
    return "₹".repeat(count);
  }

  function itemHtml({ name, address, mapsUrl, priceLevel, rating, ratingsTotal }) {
    const safeName = name || "";
    const safeAddr = address || "";
    const safeUrl = mapsUrl || buildMapsUrl(`${safeName}, ${destinationText}`);
    const metaParts = [];
    if (Number.isFinite(priceLevel)) metaParts.push(`Price level: ${formatPriceLevel(priceLevel)} (level ${priceLevel})`);
    else metaParts.push("Price level: Not available");
    if (Number.isFinite(rating)) metaParts.push(`Rating: ${rating}${Number.isFinite(ratingsTotal) ? ` (${ratingsTotal})` : ""}`);
    const metaLine = metaParts.length ? metaParts.join(" • ") : "";
    return `
      <div class="reco__item">
        <div class="reco__name">${escapeHtml(safeName)}</div>
        <div class="reco__addr">Location: ${escapeHtml(safeAddr)}</div>
        ${metaLine ? `<div class="reco__addr">${escapeHtml(metaLine)}</div>` : ""}
        <div class="reco__links"><a class="js-map" data-maps-url="${escapeAttr(
          safeUrl,
        )}" href="${escapeAttr(safeUrl)}">Open in Google Maps</a></div>
      </div>
    `;
  }

  const hotelList = recos.hotels || [];
  const sortedHotels = [...hotelList].sort((a, b) => {
    const ap = Number.isFinite(a.priceLevel) ? a.priceLevel : 99;
    const bp = Number.isFinite(b.priceLevel) ? b.priceLevel : 99;
    if (ap !== bp) return ap - bp;
    const ar = Number.isFinite(a.rating) ? a.rating : -1;
    const br = Number.isFinite(b.rating) ? b.rating : -1;
    return br - ar;
  });

  const hotelsToShow = hotelListExpanded ? sortedHotels : sortedHotels.slice(0, 3);

  const googleHotelsUrl = buildGoogleHotelsSearchUrl(destinationText);
  const bestArea = recos && recos.bestArea ? recos.bestArea : null;
  const center =
    bestArea &&
    bestArea.center &&
    Number.isFinite(bestArea.center.lat) &&
    Number.isFinite(bestArea.center.lng)
      ? bestArea.center
      : null;

  const planNearLocationBlock = center
    ? `
    <div class="reco__item">
      <div class="reco__name">Plan near location</div>
      ${bestArea && bestArea.label ? `<div class="reco__addr">${escapeHtml(bestArea.label)}</div>` : ""}
      <div class="reco__addr">Center: ${escapeHtml(`${center.lat.toFixed(5)}, ${center.lng.toFixed(5)}`)}</div>
      <div class="reco__links"><a class="js-map" data-maps-url="${escapeAttr(
        buildMapsUrl(`${center.lat},${center.lng}`),
      )}" href="${escapeAttr(buildMapsUrl(`${center.lat},${center.lng}`))}">Open plan center in Google Maps</a></div>
    </div>
  `
    : "";

  const bestAreaBlock = bestArea
    ? `
    <div class="reco__item">
      <div class="reco__name">Best area to stay</div>
      <div class="reco__addr">${escapeHtml(bestArea.label)}</div>
      ${bestArea.address ? `<div class="reco__addr">${escapeHtml(bestArea.address)}</div>` : ""}
      <div class="reco__links"><a class="js-map" data-maps-url="${escapeAttr(
        bestArea.mapsUrl,
      )}" href="${escapeAttr(bestArea.mapsUrl)}">Open area in Google Maps</a></div>
    </div>
  `
    : "";

  const livePricesLink = `
    <div class="reco__item">
      <div class="reco__name">See live hotel prices</div>
      <div class="reco__addr">Google shows real-time prices; this app can only show price level (₹…₹₹₹₹) via Places.</div>
      <div class="reco__links"><a class="js-map" data-maps-url="${escapeAttr(
        googleHotelsUrl,
      )}" href="${escapeAttr(googleHotelsUrl)}">Open Google results</a></div>
    </div>
  `;

  els.hotelReco.innerHTML = `${planNearLocationBlock}${bestAreaBlock}${livePricesLink}${hotelsToShow.map(itemHtml).join("")}` || "—";

  if (sortedHotels.length > 3) {
    const hint = document.createElement("div");
    hint.className = "reco__addr";
    hint.textContent = hotelListExpanded
      ? "Showing all nearby hotels (sorted low → high by price level)."
      : "Click the Hotel budget row to see more (sorted low → high).";
    els.hotelReco.appendChild(hint);
  }

  els.foodReco.innerHTML = (recos.restaurants || []).map(itemHtml).join("") || "—";

  const transportText = `
    <div class="reco__item">
      <div class="reco__name">Suggested daily transport budget</div>
      <div class="reco__addr">${escapeHtml(formatMoney(dailyCosts.transport, currency))} per day (local travel)</div>
    </div>
  `;

  const transitHtml = (recos.transit || []).map(itemHtml).join("");
  els.transportReco.innerHTML = `${transportText}${transitHtml}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeAttr(value) {
  return escapeHtml(value);
}

function resolveDestinationKey(input) {
  const raw = (input || "").trim();
  if (!raw) return null;

  if (DESTINATIONS[raw]) return raw;

  const keys = Object.keys(DESTINATIONS);
  const lower = raw.toLowerCase();

  const exact = keys.find((k) => k.toLowerCase() === lower);
  if (exact) return exact;

  const prefixMatches = keys.filter((k) => k.toLowerCase().startsWith(lower));
  if (prefixMatches.length === 1) return prefixMatches[0];

  return null;
}

function validateInputs(place, budget, days) {
  if (!place || place.trim().length === 0) {
    return "Please enter a destination.";
  }

  if (!Number.isFinite(budget) || budget <= 0) {
    return "Please enter a budget greater than 0.";
  }

  if (!Number.isInteger(days) || days <= 0) {
    return "Please enter a valid number of days (1 or more).";
  }

  return null;
}

function chunkPlaces(places, days) {
  // Aim for 2 unique places/day. Never repeat a place across the trip.
  const placesPerDay = 2;
  const needed = days * placesPerDay;

  const seen = new Set();
  const unique = [];
  (places || []).forEach((p) => {
    const name = (p || "").trim();
    if (!name) return;
    const key = name.toLowerCase();
    if (seen.has(key)) return;
    seen.add(key);
    unique.push(name);
  });

  const selected = unique.slice(0, needed);

  // If we don't have enough attractions, fill with non-repeating placeholders.
  for (let i = selected.length; i < needed; i += 1) {
    const slot = i + 1;
    selected.push(`Flex time (Activity ${slot})`);
  }

  const byDay = [];
  for (let d = 0; d < days; d += 1) {
    byDay.push(selected.slice(d * placesPerDay, d * placesPerDay + placesPerDay));
  }

  return byDay;
}

function computeCosts(dailyCosts, days, entryFeesTotal = 0) {
  const hotel = dailyCosts.hotel * days;
  const food = dailyCosts.food * days;
  const transport = dailyCosts.transport * days;
  const entryFees = Number.isFinite(entryFeesTotal) ? entryFeesTotal : 0;
  const total = hotel + food + transport + entryFees;

  return { hotel, food, transport, entryFees, total };
}

function scaleDailyCostsToBudget({ dailyCosts, budget, days }) {
  const safeDays = Number.isInteger(days) && days > 0 ? days : 1;
  const safeBudget = Number.isFinite(budget) && budget > 0 ? budget : 0;

  const dailyBudget = safeBudget / safeDays;
  const baseTotal = (dailyCosts.hotel || 0) + (dailyCosts.food || 0) + (dailyCosts.transport || 0);
  if (baseTotal <= 0) return { dailyCosts, dailyBudget, scaled: false };

  // If the user's budget is lower than baseline, scale down proportionally.
  const scale = dailyBudget < baseTotal ? dailyBudget / baseTotal : 1;
  const scaled = scale < 1;

  const scaledHotel = Math.max(0, Math.floor((dailyCosts.hotel || 0) * scale));
  const scaledFood = Math.max(0, Math.floor((dailyCosts.food || 0) * scale));
  const scaledTransport = Math.max(0, Math.floor((dailyCosts.transport || 0) * scale));

  // Ensure we never exceed the daily budget due to rounding.
  let sum = scaledHotel + scaledFood + scaledTransport;
  const cap = Math.floor(dailyBudget);
  if (sum > cap) {
    const over = sum - cap;
    const newHotel = Math.max(0, scaledHotel - over);
    sum = newHotel + scaledFood + scaledTransport;
    return {
      dailyCosts: { hotel: newHotel, food: scaledFood, transport: scaledTransport },
      dailyBudget,
      scaled,
    };
  }

  return {
    dailyCosts: { hotel: scaledHotel, food: scaledFood, transport: scaledTransport },
    dailyBudget,
    scaled,
  };
}

function setBudgetStatus({ budget, total, currency }) {
  els.status.hidden = false;

  const diff = budget - total;
  els.statusBadge.className = "status__badge";

  // With budget-based scaling, the plan should not exceed budget.
  // Show remaining buffer (or 0 if rounding uses the full budget).
  const buffer = Math.max(0, diff);
  els.statusBadge.classList.add("badge--success");
  els.statusBadge.textContent = "Budget plan";
  els.statusText.textContent = `Remaining buffer: ${formatMoney(buffer, currency)}.`;
}

function renderItinerary({ place, days, dailyCosts, currency, groupedPlaces }) {
  const destinationKey = resolveDestinationKey(place);

  els.itinerary.innerHTML = "";
  els.emptyState.hidden = true;

  for (let day = 1; day <= days; day += 1) {
    const dayPlaces = groupedPlaces[day - 1] || [];
    const dailyTotal = dailyCosts.hotel + dailyCosts.food + dailyCosts.transport;

    const card = document.createElement("article");
    card.className = "card";

    const top = document.createElement("div");
    top.className = "card__top";

    const title = document.createElement("h3");
    title.className = "card__title";
    title.textContent = `Day ${day}`;

    const cost = document.createElement("div");
    cost.className = "card__cost";
    cost.textContent = formatMoney(dailyTotal, currency);

    top.appendChild(title);
    top.appendChild(cost);

    const placesList = document.createElement("ol");
    placesList.className = "card__places";

    const slots = ["Morning", "Afternoon"];
    const plannedRaw = (dayPlaces && dayPlaces.length) ? dayPlaces : ["Explore the city"];
    const planned = plannedRaw.slice(0, 2);

    while (planned.length < 2) {
      planned.push("Flex time (Extra)");
    }

    planned.forEach((p, idx) => {
      const li = document.createElement("li");
      const span = document.createElement("span");

      const slotLabel = slots[idx] || `Extra`;
      const fee = getEntryFeeINR({ destinationKey, placeName: p });
      const feeText = Number.isFinite(fee) && fee > 0 ? ` • Entry: ${formatMoney(fee, currency)}` : "";
      span.textContent = `${slotLabel}: ${p}${feeText} `;

      const a = document.createElement("a");
      const url = buildMapsUrl(`${p}, ${place}`);
      a.href = url;
      a.dataset.mapsUrl = url;
      a.dataset.mapsQuery = `${p}, ${place}`;
      a.className = "js-map";
      a.textContent = "Map";
      a.setAttribute("aria-label", `Open ${p} in Google Maps`);

      li.appendChild(span);
      li.appendChild(a);
      placesList.appendChild(li);
    });

    const meta = document.createElement("div");
    meta.className = "card__meta";
    const dayEntryFees = dayPlaces
      .map((p) => getEntryFeeINR({ destinationKey, placeName: p }))
      .filter((v) => Number.isFinite(v) && v > 0)
      .reduce((a, b) => a + b, 0);

    meta.innerHTML = `
      <div>Hotel: ${formatMoney(dailyCosts.hotel, currency)} • Food: ${formatMoney(
        dailyCosts.food,
        currency,
      )} • Transport: ${formatMoney(dailyCosts.transport, currency)}</div>
      ${dayEntryFees > 0 ? `<div>Entry fees (day): ${formatMoney(dayEntryFees, currency)}</div>` : ""}
    `;

    card.appendChild(top);
    card.appendChild(placesList);
    card.appendChild(meta);

    els.itinerary.appendChild(card);
  }
}

function renderBreakdown({ costs, currency }) {
  els.breakdown.hidden = false;
  els.hotelTotal.textContent = formatMoney(costs.hotel, currency);
  els.foodTotal.textContent = formatMoney(costs.food, currency);
  els.transportTotal.textContent = formatMoney(costs.transport, currency);
  if (els.entryFeesTotal) {
    els.entryFeesTotal.textContent = formatMoney(costs.entryFees || 0, currency);
  }
  els.grandTotal.textContent = formatMoney(costs.total, currency);
}

function renderHeaderMetrics({ total, budget, currency }) {
  // In the UI this is labeled "Daily Budget".
  const days = Number.parseInt(els.days.value, 10);
  const safeDays = Number.isInteger(days) && days > 0 ? days : 1;
  els.totalCost.textContent = formatMoney(budget / safeDays, currency);
  els.budgetValue.textContent = formatMoney(budget, currency);
}

function renderMaps({ place }) {
  els.mapsArea.hidden = false;
  const url = buildMapsUrl(place);
  els.mapsLink.href = url;
  els.mapsLink.dataset.mapsUrl = url;
  els.mapsLink.dataset.mapsQuery = place;
}

function handleSubmit(event) {
  event.preventDefault();
  setMessage("");

  maybeSetSelectedPlaceIdFromInput();
  const rawPlaceText = (els.place.value || "").trim();
  const place = resolveDestinationKey(rawPlaceText) || rawPlaceText;
  const budget = Number.parseFloat(els.budget.value);
  const days = Number.parseInt(els.days.value, 10);

  const error = validateInputs(place, budget, days);
  if (error) {
    setMessage(error);
    return;
  }

  (async () => {
    const { dailyCosts: baselineDailyCosts, currency } = getCostsForDestination(place);
    const scaled = scaleDailyCostsToBudget({ dailyCosts: baselineDailyCosts, budget, days });
    const dailyCosts = scaled.dailyCosts;

    let attractionPlaces = null;
    let recos = { hotels: [], restaurants: [], transit: [] };
    if (googleReady && selectedPlaceId) {
      const fromGoogle = await fetchAttractionsFromGoogle({
        placeId: selectedPlaceId,
        fallbackText: place,
      });
      if (fromGoogle && fromGoogle.length > 0) attractionPlaces = fromGoogle;

      recos = await fetchNearbyRecommendationsFromGoogle({ placeId: selectedPlaceId });
    }

    latestHotelList = recos.hotels || [];
    latestDestinationText = place;
    hotelListExpanded = false;
    latestBestArea = recos.bestArea || null;
    latestPlanCenter = (recos.bestArea && recos.bestArea.center) ? recos.bestArea.center : null;

    const basePlaces =
      attractionPlaces || (DESTINATIONS[resolveDestinationKey(place)] && DESTINATIONS[resolveDestinationKey(place)].places) || [];

    if (els.attractionsMeta) {
      if (attractionPlaces && attractionPlaces.length) {
        els.attractionsMeta.textContent = `Found ${attractionPlaces.length} tourist places near ${place} (Google)`;
        els.attractionsMeta.hidden = false;
      } else if (basePlaces && basePlaces.length) {
        els.attractionsMeta.textContent = `Showing ${basePlaces.length} tourist places for ${place}`;
        els.attractionsMeta.hidden = false;
      } else {
        els.attractionsMeta.textContent = "";
        els.attractionsMeta.hidden = true;
      }
    }

    // If we don't have any places, still generate a structure.
    const groupedPlaces = chunkPlaces(basePlaces.length ? basePlaces : ["Explore the city"], days);

    const destinationKey = resolveDestinationKey(place);

    latestGroupedPlaces = groupedPlaces;
    latestDays = days;
    latestCurrency = currency;
    latestDestinationKey = destinationKey;

    // Entry fees are fixed add-ons (only when known). If they exist, fit the remaining plan inside budget.
    const entryFeesTotal = computeEntryFeesTotalINR({ destinationKey, groupedPlaces });
    const effectiveBudget = Math.max(0, budget - entryFeesTotal);
    const scaled2 = scaleDailyCostsToBudget({ dailyCosts: baselineDailyCosts, budget: effectiveBudget, days });
    const dailyCosts2 = scaled2.dailyCosts;
    const costs = computeCosts(dailyCosts2, days, entryFeesTotal);

    renderItinerary({ place, days, dailyCosts: dailyCosts2, currency, groupedPlaces });
    renderBreakdown({ costs, currency });
    renderHeaderMetrics({ total: costs.total, budget, currency });
    setBudgetStatus({ budget, total: costs.total, currency });
    renderMaps({ place });

    renderRecommendations({ currency, dailyCosts: dailyCosts2, recos, destinationText: place });

    // Cache restaurants for Food click.
    latestRestaurantList = recos.restaurants || [];

    if (scaled2.scaled) {
      setMessage("Budget is tight — hotel/food/transport were scaled down to fit your budget (entry fees included where available).\n");
    }
  })();
}

function handleReset() {
  els.form.reset();
  setMessage("");
  selectedPlaceId = null;
  predictionIndexByDescription = new Map();
  populateDestinations();
  latestHotelList = [];
  latestRestaurantList = [];
  latestDayWiseMeals = null;
  hotelListExpanded = false;
  latestDestinationText = "";
  latestBestArea = null;
  latestPlanCenter = null;
  latestGroupedPlaces = [];
  latestDays = 0;
  latestCurrency = "INR";
  latestDestinationKey = null;
  clearOutput();
}

function init() {
  populateDestinations();
  clearOutput();

  els.form.addEventListener("submit", handleSubmit);
  els.resetBtn.addEventListener("click", handleReset);

  els.place.addEventListener("input", handlePlaceInput);
  els.place.addEventListener("change", maybeSetSelectedPlaceIdFromInput);
  els.place.addEventListener("blur", maybeSetSelectedPlaceIdFromInput);

  els.mapsLink.classList.add("js-map");

  const hotelRow = document.getElementById("hotelRow");
  if (hotelRow) {
    const openHotels = () => {
      hotelListExpanded = true;

      const destination = (latestDestinationText || (els.place.value || "")).trim();

      if (els.recommendations) {
        els.recommendations.hidden = false;
        els.recommendations.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      // Show hotels map inside the same page (no new tab).
      showHotelsMapInPage({ destinationText: destination });

      // If we have hotels already fetched, show the expanded list in-page.
      if (latestHotelList.length && els.hotelReco) {
        const recos = { hotels: latestHotelList, restaurants: [], transit: [] };
        renderRecommendations({
          currency: "INR",
          dailyCosts: DEFAULT_DAILY_COSTS_INR,
          recos,
          destinationText: destination || "near you",
        });
        return;
      }

      // If Google Places is configured and a placeId is selected, fetch hotels on-demand.
      if (googleReady && selectedPlaceId) {
        fetchNearbyRecommendationsFromGoogle({ placeId: selectedPlaceId }).then((recos) => {
          latestHotelList = recos.hotels || [];
          latestBestArea = recos.bestArea || null;
          latestPlanCenter = (recos.bestArea && recos.bestArea.center) ? recos.bestArea.center : null;

          // Refresh the in-page map after we learn the plan center.
          showHotelsMapInPage({ destinationText: destination || (recos.cityName || "") });

          renderRecommendations({
            currency: "INR",
            dailyCosts: DEFAULT_DAILY_COSTS_INR,
            recos: { ...recos, restaurants: [], transit: [] },
            destinationText: destination || (recos.cityName || ""),
          });
        });
      }
    };

    hotelRow.addEventListener("click", openHotels);
    hotelRow.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHotels();
      }
    });
  }

  const foodRow = document.getElementById("foodRow");
  if (foodRow) {
    const openFood = () => {
      const destination = (latestDestinationText || (els.place.value || "")).trim();
      const days = latestDays || Number.parseInt(els.days.value, 10) || 1;
      const currency = latestCurrency || "INR";
      const destinationKey = latestDestinationKey || resolveDestinationKey(destination) || destination;

      if (els.recommendations) {
        els.recommendations.hidden = false;
        els.recommendations.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      // Render fast (fallback) immediately.
      const base = buildFoodPlan({ destinationKey, days, restaurantsFromGoogle: latestRestaurantList });
      const firstPlan = {
        dishesByDay: base.dishesByDay,
        mealsByDay: (latestDayWiseMeals && latestDayWiseMeals.length) ? latestDayWiseMeals : base.mealsByDay,
      };
      renderDayWiseFoodPlan({ destinationKey, days, currency, foodPlan: firstPlan });

      // If Google Places is configured, fetch restaurants near each day's sightseeing place.
      if (googleReady) {
        fetchDayWiseMealsFromGoogle({
          placeText: destinationKey || destination,
          groupedPlaces: latestGroupedPlaces,
          days,
        }).then((mealsByDay) => {
          if (!mealsByDay) return;
          latestDayWiseMeals = mealsByDay;
          renderDayWiseFoodPlan({
            destinationKey,
            days,
            currency,
            foodPlan: { dishesByDay: base.dishesByDay, mealsByDay },
          });
        });
      }
    };

    foodRow.addEventListener("click", openFood);
    foodRow.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFood();
      }
    });
  }

  const transportRow = els.transportRow || document.getElementById("transportRow");
  if (transportRow) {
    const openTransport = () => {
      const destination = (latestDestinationText || (els.place.value || "")).trim();
      const days = latestDays || Number.parseInt(els.days.value, 10) || 1;
      showTransportPlanInPage({
        destinationText: destination,
        groupedPlaces: latestGroupedPlaces,
        days,
      });
    };

    transportRow.addEventListener("click", openTransport);
    transportRow.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openTransport();
      }
    });
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target && event.target.closest ? event.target.closest("a.js-map") : null;
    if (!anchor) return;

    // Let users intentionally open links in a new tab/window.
    if (event.defaultPrevented) return;
    if (event.button && event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const url = (anchor.dataset && anchor.dataset.mapsUrl) ? anchor.dataset.mapsUrl : anchor.href;
    if (!url) return;

    const query = (anchor.dataset && anchor.dataset.mapsQuery) ? anchor.dataset.mapsQuery : null;

    event.preventDefault();

    if (els.mapsArea) els.mapsArea.hidden = false;
    showMapPreview({ query, url, fallbackText: "Map" });
  });

  loadGoogleMapsPlaces().then((ok) => {
    googleReady = Boolean(ok);
  });
}

init();
