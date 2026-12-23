// ================= SETTINGS (change only here) =================
const SHOP_PHONE = "917092660026"; // WhatsApp number with country code 91
const OPEN_HOUR = 9;               // Shop opens at 9 AM
const CLOSE_HOUR = 20;             // Shop closes at 8 PM (24 hour format)



// alert("Welcome TO DSK Agency")

// ================= SECURITY AND IT SOLUTIONS (from the logo) =================// ================= SETTINGS (change only here) =================
const SHOP_PHONE = "917092660026"; // WhatsApp number with country code 91
const OPEN_HOUR = 9;               // Shop opens at 9 AM
const CLOSE_HOUR = 20;             // Shop closes at 8 PM (24 hour format)



// alert("Welcome TO DSK Agency")

// ================= SECURITY AND IT SOLUTIONS (from the logo) =================
const solutions = [
  { name: "CCTV Surveillance",      icon: "📹", text: "Cameras and recorders for home, shop and school.", image: "./images/solutions/cctv-surveillance.jpg", fit: "cover" },
  { name: "Network Solutions",      icon: "🌐", text: "LAN, Wi-Fi and switch set-up.", image: "./images/solutions/network-solutions.jpg", fit: "cover" },
  { name: "Security Systems",       icon: "🛡️", text: "Complete security set-up for your place.", image: "./images/solutions/security-systems.jpg", fit: "cover" },
  { name: "IT Solutions",           icon: "🖥️", text: "Computer, network and IT support.", image: "./images/solutions/it-solutions.jpg", fit: "cover" },
  { name: "Installation & Support", icon: "🔧", text: "Neat fitting and 24 x 7 support.", image: "./images/solutions/installation-support.jpg", fit: "cover" }
];

// ================= CCTV BRANDS =================
const cctvBrands = [
  { name: "CP PLUS",   text: "CCTV cameras and DVR/NVR" },
  { name: "HIKVISION", text: "CCTV cameras and DVR/NVR" },
  {name: "@jhua",text:"CCTV cameras and DVR/NVR"},
  {name: "HI-FOCUS",text:"CCTV cameras and DVR/NVR"},
  {name: "UVISION ",text:"CCTV cameras and DVR/NVR"},
  {name: "Bosch ",text:"CCTV cameras and DVR/NVR"},
];

// ================= SERVICES =================
// type must match data-filter names in index.html
const services = [
  // ---- CCTV ----
  { name: "CCTV Camera Fitting", type: "cctv",   icon: "📹", text: "CP Plus and Hikvision dome,@jhua ,bullet, PTZ, IP and Wi-Fi cameras.", image: "./images/services/cctv-fitting.jpg", fit: "cover" },
  { name: "DVR / NVR Set-up",    type: "cctv",   icon: "🖥️", text: "Recorder, hard disk and mobile phone viewing set-up.", image: "./images/services/dvr-nvr-setup.jpg", fit: "cover" },
  { name: "Night Vision Camera", type: "cctv",   icon: "🌙", text: "Clear video at night for shops, schools and homes.", image: "./images/services/night-vision-camera.jpg", fit: "cover" },
  // ---- Network / IT ----
  { name: "Network Solutions",   type: "it",     icon: "🌐", text: "LAN, Wi-Fi, switch and router set-up.", image: "./images/services/network-solutions.jpg", fit: "cover" },
  { name: "IT Solutions",        type: "it",     icon: "🖥️", text: "Computer and network support for shops and offices.", image: "./images/services/it-solutions.jpg", fit: "cover" },
  // ---- Dish / DTH ----
  { name: "New DTH Connection",  type: "dish",   icon: "📡", text: " Dish TV, d2h new connection.", image: "./images/services/new-dth-connection.jpg", fit: "contain" },
  { name: "DTH Recharge Help",   type: "dish",   icon: "💳", text: "Recharge and channel pack help for all DTH brands.", image: "./images/services/dth-recharge-help.jpg", fit: "contain" },
  { name: "Set-Top Box",         type: "dish",   icon: "📦", text: "SD, HD and recording set-top boxes available.", image: "./images/services/set-top-box.jpg", fit: "cover" },
  { name: "Extra Connection",    type: "dish",   icon: "📺", text: "Second TV connection and multi-room set-up.", image: "./images/services/extra-connection.jpg", fit: "cover" },
  // ---- LED TV ----
  { name: "LED TV Sales",        type: "tv",     icon: "📺", text: "All brands LED TV at low price.", image: "./images/services/led-tv-sales.jpg", fit: "cover" },
  { name: "TV Wall Mounting",    type: "tv",     icon: "🏠", text: "Home and shop TV fitting with neat wiring.", image: "./images/services/tv-wall-mounting.jpg", fit: "contain" },
  // ---- Jio ----
  { name: "Jio Fiber Broadband", type: "jio",    icon: "🌐", text: "New Jio Fiber connection and router set-up.", image: "./images/services/jio-fiber-broadband.webp", fit: "contain" },
  { name: "Jio Set-Top Box",     type: "jio",    icon: "📦", text: "Jio Fiber set-top box and Jio TV set-up.", image: "./images/services/jio-set-top-box.webp", fit: "contain" },
  { name: "Jio SIM",             type: "jio",    icon: "📱", text: "New Jio SIM activation and porting help.", image: "./images/services/jio-sim.jpg", fit: "cover" },
  { name: "Jio Recharge (Prepaid & Postpaid)", text: "Quick Jio prepaid recharge and postpaid bill payment.", type: "jio", icon: "💳", image: "./images/services/jio-recharge.jpg", fit: "cover" },
{ name: "Jio MNP (Port to Jio)", text: "Switch your number to Jio with MNP. New SIM connection, prepaid or postpaid.", type: "jio", icon: "🔄", image: "./images/services/jio-mnp.jpg", fit: "cover" },
  // ---- Repair and refitting ----
  { name: "Refitting",           type: "repair", icon: "🔁", text: "Changing house? We remove and refit your dish, CCTV and TV.", image: "./images/services/refitting.jpg", fit: "cover" },
  { name: "Dish Repair",         type: "repair", icon: "🔧", text: "No signal, no picture and channel problems solved.", image: "./images/services/dish-repair.jpg", fit: "cover" },
  { name: "CCTV Repair",         type: "repair", icon: "🛠️", text: "Camera not working, DVR problem and cable fault.", image: "./images/services/cctv-repair.jpg", fit: "cover" },
  { name: "Jio Fault Support",   type: "repair", icon: "📶", text: "Slow or no internet problem checked and fixed.", image: "./images/services/jio-fault-support.jpg", fit: "cover" },
  // ---- 24x7 care ----
  { name: "24 x 7 Customer Care", type: "care",  icon: "🕒", text: "Call any time for fault and support.", image: "./images/services/customer-care.jpg", fit: "cover" }
];

// ================= PRODUCTS AND ACCESSORIES =================
// type: cable, cctv, dish, jio, remote, accessory
const products = [
  // ---- Cables ----
  { name: "RG-6 Coaxial Cable",      type: "cable",     icon: "🔌", image: "./images/products/rg6-coaxial-cable.jpg", fit: "cover" },
  { name: "Orient Cables",           type: "cable",     icon: "🔌", image: "./images/products/orient-cables.jpg",     fit: "contain" },
  { name: "AV Cables",               type: "cable",     icon: "🔌", image: "./images/products/av-cables.jpg",         fit: "contain" },
  { name: "HDMI Cables",             type: "cable",     icon: "🔌", image: "./images/products/hdmi-cables.jpg",       fit: "cover" },
  { name: "LAN / Ethernet Cables",   type: "cable",     icon: "🌐", image: "./images/products/lan-ethernet-cables.jpg", fit: "cover" },
  { name: "Thin Fiber-Optic Cables", type: "cable",     icon: "💡", image: "./images/products/fiber-optic-cables.jpg",  fit: "cover" },
  { name: "Cat 6 cable",      type: "cable", icon: "🌐", image: "./images/products/cat6-cable.jpg",        fit: "cover" },
   { name: "3+1 CCTV cable",   type: "cable", icon: "📹", image: "./images/products/cctv-3plus1-cable.jpg", fit: "cover" },
  // ---- CCTV ----
  { name: "CP Plus Cameras",         type: "cctv",      icon: "📹", image: "./images/products/cp-plus-cameras.jpg",   fit: "contain" },
  { name: "Hikvision Cameras",       type: "cctv",      icon: "📹", image: "./images/products/hikvision-cameras.png", fit: "contain" },
  { name: "@jhua",       type: "cctv",      icon: "📹", image: "./images/products/dahua-cameras.jpg",     fit: "cover" },
  { name: "DVR / NVR Recorders",     type: "cctv",      icon: "🖥️", image: "./images/products/dvr-nvr-recorders.png", fit: "contain" },
  { name: "Hard Disk",     type: "cctv",      icon: " 🖥️ ", image: "./images/products/surveillance-hard-disk.png", fit: "contain" },
  
  // ---- Dish / DTH ----
  { name: "Satellite Dish",          type: "dish",      icon: "📡", image: "./images/products/dish-tv-antenna.png",   fit: "contain" },
  { name: "LNB Units",               type: "dish",      icon: "📡", image: "./images/products/lnb-units.jpg",         fit: "cover" },
  { name: "SD Set-Top Box",          type: "dish",      icon: "📦", image: "./images/products/sd-set-top-box.jpg",    fit: "contain" },
  { name: "HD Set-Top Box",          type: "dish",      icon: "📦", image: "./images/products/hd-set-top-box.jpg",    fit: "contain" },
  { name: "Recording (PVR) Set-Top Box", type: "dish",  icon: "📦", image: "./images/products/pvr-set-top-box.jpg",   fit: "contain" },

  // ---- Jio ----
  { name: "Jio Fiber Broadband", desc: "New Jio Fiber connection and router set-up.", type: "jio", icon: "🌐", image: "./images/products/jio-wifi-router.webp", fit: "cover" },
{ name: "Jio Set-Top Box", desc: "Jio Fiber set-top box and Jio TV set-up.", type: "jio", icon: "📦", image: "./images/products/jio-set-top-box.webp", fit: "contain" },
{ name: "Jio WiFi Router / Gateway (ONT)", type: "jio", icon: "📶", image: "./images/products/jio-ax6000.jpg", fit: "contain" },
{ name: "Jio SIM / MNP Recharges(Prepaid & Postpaid)", desc: "New Jio prepaid and postpaid SIM activation and porting help.", type: "jio", icon: "📱", image: "./images/products/jio-sim-card.png", fit: "contain" },


  // ---- Remotes ----
  { name: "Dish TV Remote ", type: "remote",   icon: "🎛️", image: "./images/products/dish-tv-remote.jpg",   fit: "contain" },
  { name: "Jio Fiber Remote",         type: "remote",   icon: "🎛️", image: "./images/products/jio-fiber-remote.jpg", fit: "contain" },
  // ---- Accessories ----
  { name: "F-type Connector",        type: "accessory", icon: "🔩", image: "./images/products/f-type-connector.jpg", fit: "cover" },
  { name: "Wall Clips",              type: "accessory", icon: "📎", image: "./images/products/wall-clips.jpg",       fit: "contain" },
  { name: "Cable Nails",             type: "accessory", icon: "📌", image: "./images/products/cable-nails.jpg",      fit: "contain" },
  { name: "Power Adapters",          type: "accessory", icon: "🔋", image: "./images/products/power-adapters.jpg",   fit: "contain" },
  { name: "BNC connector with DC pin", type: "accessory", icon: "🔌", image: "./images/products/bnc-dc-connector.jpg", fit: "contain" },
  { name: "Video balun", type: "accessory", icon: "🔁", image: "./images/products/video-balun.jpg", fit: "contain" }

];

// ================= JIO MATERIALS =================
const jioMaterials = [
  "Thin Fiber-Optic Cables",
  "Jio WiFi Router / Gateway (ONT)",
  "LAN / Ethernet Cables",
  "HDMI Cables",
  "Power Adapters",
  "Jio Set-Top Box and Remote",
  "Wall Clips and Cable Nails"
];

// ================= DTH BRANDS =================
const brands = [
{ name: "Dish TV",              icon: "📡", image: "./images/brands/dish-tv.png", fit: "contain" }
];

// ================= CAMERA TYPES =================
const cameraTypes = [
  "Dome Camera (indoor)",
  "Bullet Camera (outdoor)",
  "PTZ Camera (rotating)",
  "IP Camera (network)",
  "Wi-Fi Camera",
  "Solar Camera",
  "HD / Analog Camera",
  "Night Vision Camera",
  "Wireless / 4G SIM Camera",
  "DVR and NVR Recorder",
  "Dahua Camera"
];

// ================= DISH AND SET-TOP BOX TYPES =================
const dishTypes = [
  "DTH Dish Antenna and LNB",
  "SD Set-Top Box",
  "HD Set-Top Box",
  "Recording (PVR) Set-Top Box",
  "DD Free Dish Antenna",
  "Multi-TV / Extra Connection",
  "RG-6 Cable and F-type Connector"
];

// ================= PLACES WE SERVE =================
const places = [
  { name: "Homes",           icon: "🏠", text: "TV, dish, Wi-Fi, CCTV", image: "./images/places/homes.jpg", fit: "cover" },
  { name: "Shops",           icon: "🏪", text: "CCTV and internet", image: "./images/places/shops.jpg", fit: "cover" },
  { name: "Schools",         icon: "🏫", text: "Multi-camera security", image: "./images/places/schools.jpg", fit: "cover" },
  { name: "Colleges",        icon: "🎓", text: "Campus CCTV and network", image: "./images/places/colleges.jpg", fit: "cover" },
  { name: "Hospitals",       icon: "🏥", text: "CCTV, TV and Wi-Fi", image: "./images/places/hospitals.jpg", fit: "cover" },
  { name: "Offices",         icon: "🏢", text: "Network and CCTV", image: "./images/places/offices.jpg", fit: "cover" },
  { name: "Hotels & Lodges", icon: "🏨", text: "Room TV and Wi-Fi", image: "./images/places/hotels.jpg", fit: "cover" },
  { name: "Factories",       icon: "🏭", text: "Security cameras", image: "./images/places/factories.jpg", fit: "cover" },
  { name: "Other Places",    icon: "🌍", text: "Other places are also available, contact us", image: "./images/places/other-places.jpg", fit: "cover" }
];

// ================= HELPER: make a WhatsApp link =================
function waLink(text) {
  return "https://wa.me/" + SHOP_PHONE + "?text=" + encodeURIComponent(text);
}

// ================= HELPER: make a responsive card image with fallback =================
function cardImageHtml(item) {
  const safeAlt = item.name.trim().replace(/"/g, "&quot;");
  const fitClass = item.fit === "cover" ? " fit-cover" : " fit-contain";
  return (
    '<div class="media-img-wrap' + fitClass + '">' +
      '<img src="' + item.image + '" alt="' + safeAlt + '" class="media-img" loading="lazy" decoding="async" ' +
        'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
      '<div class="icon media-fallback" aria-hidden="true">' + item.icon + '</div>' +
    '</div>'
  );
}

// ================= TRANSLATION HELPERS (safe fallback to English) =================
function trKey(key, fallback) {
  return (window.DSK_I18N && window.DSK_I18N.t) ? window.DSK_I18N.t(key) : fallback;
}
function trText(str) {
  return (window.DSK_I18N && window.DSK_I18N.text) ? window.DSK_I18N.text(str) : str;
}

// Track currently active filters across language switches
let activeServiceFilter = "all";
let activeProductFilter = "all";

// ================= SHOW SECURITY AND IT SOLUTIONS =================
const solutionList = document.getElementById("solutionList");
function renderSolutions() {
  solutionList.innerHTML = "";
  solutions.forEach(function (s) {
    solutionList.innerHTML +=
      '<div class="card dark media-card">' +
        cardImageHtml(s) +
        '<h3>' + trText(s.name) + '</h3>' +
        '<p>' + trText(s.text) + '</p>' +
        '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + s.name) + '">' + trKey("enquire", "Enquire →") + '</a>' +
      '</div>';
  });
}
renderSolutions();

// ================= SHOW CCTV BRANDS =================
const cctvBrandList = document.getElementById("cctvBrandList");
function renderCctvBrands() {
  cctvBrandList.innerHTML = "";
  cctvBrands.forEach(function (b) {
    cctvBrandList.innerHTML +=
      '<div class="card brand">' +
        '<h3>' + b.name + '</h3>' +
        '<p>' + trText(b.text) + '</p>' +
        '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + b.name + " camera") + '">' + trKey("enquire", "Enquire →") + '</a>' +
      '</div>';
  });
}
renderCctvBrands();

// ================= SHOW SERVICES =================
const serviceList = document.getElementById("serviceList");

function showServices(filter) {
  activeServiceFilter = filter;
  serviceList.innerHTML = "";                       // clear old cards
  services.forEach(function (s) {                   // go through each service
    if (filter === "all" || s.type === filter) {    // show if "All" or type matches
      serviceList.innerHTML +=
        '<article class="card media-card">' +
          cardImageHtml(s) +
          '<h3>' + trText(s.name) + '</h3>' +
          '<p>' + trText(s.text) + '</p>' +
          '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + s.name) + '">' + trKey("enquire", "Enquire →") + '</a>' +
        '</article>';
    }
  });
}
showServices("all"); // show all when the page opens

// Service filter buttons
const filterButtons = document.querySelectorAll(".filter");
filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); }); // remove blue from all
    btn.classList.add("active");                                           // clicked one turns blue
    showServices(btn.getAttribute("data-filter"));                         // show matching cards
  });
});

// ================= SHOW PRODUCTS =================
const productList = document.getElementById("productList");

function showProducts(filter) {
  activeProductFilter = filter;
  productList.innerHTML = "";
  products.forEach(function (p) {
    if (filter === "all" || p.type === filter) {
      const safeAlt = p.name.trim().replace(/"/g, "&quot;");
      const fitClass = p.fit === "cover" ? " fit-cover" : " fit-contain";
      const descHtml = p.desc ? '<p class="product-desc">' + trText(p.desc) + '</p>' : '';
      productList.innerHTML +=
        '<div class="card product-card">' +
          '<div class="product-img-wrap' + fitClass + '">' +
            '<img src="' + p.image + '" alt="' + safeAlt + '" class="product-img" loading="lazy" decoding="async" ' +
              'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
            '<div class="icon product-fallback" aria-hidden="true">' + p.icon + '</div>' +
          '</div>' +
          '<h3>' + p.name + '</h3>' +
          descHtml +
          '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, what is the price of " + p.name + "?") + '">' + trKey("askPrice", "Ask Price →") + '</a>' +
        '</div>';
    }
  });
}
showProducts("all");

// Product filter buttons
const productButtons = document.querySelectorAll(".pfilter");
productButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    productButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    showProducts(btn.getAttribute("data-filter"));
  });
});

// ================= SHOW DTH BRANDS =================
const brandList = document.getElementById("brandList");
function renderBrands() {
  brandList.innerHTML = "";
  brands.forEach(function (b) {
    brandList.innerHTML +=
      '<div class="card media-card">' +
        cardImageHtml(b) +
        '<h3>' + b.name + '</h3>' +
        '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + b.name + " connection") + '">' + trKey("enquire", "Enquire →") + '</a>' +
      '</div>';
  });
}
renderBrands();

// ================= SHOW LISTS (camera, dish, Jio materials) =================
function fillList(id, items) {
  const list = document.getElementById(id);   // find the <ul>
  list.innerHTML = "";
  items.forEach(function (item) {
    list.innerHTML += "<li>" + trText(item) + "</li>"; // add one <li> per item
  });
}
function renderAllLists() {
  fillList("cameraTypes", cameraTypes);
  fillList("dishTypes", dishTypes);
  fillList("jioMaterials", jioMaterials);
}
renderAllLists();

// ================= SHOW PLACES =================
const placeList = document.getElementById("placeList");
function renderPlaces() {
  placeList.innerHTML = "";
  places.forEach(function (p) {
    placeList.innerHTML +=
      '<div class="card media-card">' +
        cardImageHtml(p) +
        '<h3>' + trText(p.name) + '</h3>' +
        '<p>' + trText(p.text) + '</p>' +
      '</div>';
  });
}
renderPlaces();

// ================= MOBILE MENU =================
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("show");              // open or close menu
});

menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("show");            // close menu after clicking a link
  });
});

// ================= OPEN / CLOSED STATUS (Asia/Kolkata IST) =================
function getIstTime24(dateInput) {
  const now = dateInput instanceof Date ? dateInput : new Date();
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(now);
    const hourPart = parts.find(function (p) { return p.type === "hour"; });
    const minPart = parts.find(function (p) { return p.type === "minute"; });
    const hour = Number(hourPart ? hourPart.value : 0) % 24;
    const minute = Number(minPart ? minPart.value : 0);
    return { hour: hour, minute: minute };
  } catch (e) {
    // Fallback  IST (UTC+05:30) calculation for older browsers
    const istMs = now.getTime() + (330 + now.getTimezoneOffset()) * 60000;
    const istDate = new Date(istMs);
    return { hour: istDate.getHours(), minute: istDate.getMinutes() };
  }
}

function checkShopStatus(dateInput) {
  const status = document.getElementById("openStatus");
  if (!status) return;

  const ist = getIstTime24(dateInput);
  const totalMinutes = ist.hour * 60 + ist.minute;
  const openMinutes = OPEN_HOUR * 60;   // 09:00 = 540
  const closeMinutes = CLOSE_HOUR * 60; // 20:00 = 1200
  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  const shopIcon =
    '<svg class="status-shop-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 9l1.5-5h15L21 9"/>' +
      '<path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/>' +
      '<path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>' +
      '<path d="M9 20v-6h6v6"/>' +
    '</svg>';

  if (isOpen) {
    status.className = "status open";
    status.innerHTML =
      '<span class="status-dot" aria-hidden="true"></span>' +
      shopIcon +
      '<span class="status-text">' +
        '<span class="status-main">SHOP IS OPEN NOW</span>' +
        '<span class="status-sub">Open: 9:00 AM \u2013 8:00 PM</span>' +
      '</span>';
  } else {
    status.className = "status closed";
    status.innerHTML =
      '<span class="status-dot" aria-hidden="true"></span>' +
      shopIcon +
      '<span class="status-text">' +
        '<span class="status-main">SHOP IS CLOSED NOW</span>' +
        '<span class="status-sub">Opens Tomorrow at 9:00 AM</span>' +
      '</span>';
  }
}

// Run immediately on load, then refresh automatically every 30 seconds
checkShopStatus();
setInterval(checkShopStatus, 30000);

const hoursTextEl = document.getElementById("hoursText");
if (hoursTextEl) {
  hoursTextEl.textContent = trKey("hoursText", "9:00 AM - 8:00 PM");
}

// Re-render all dynamic sections when user changes language
window.addEventListener("dsk:langchange", function () {
  renderSolutions();
  renderCctvBrands();
  showServices(activeServiceFilter);
  showProducts(activeProductFilter);
  renderBrands();
  renderAllLists();
  renderPlaces();
  checkShopStatus();
  const hEl = document.getElementById("hoursText");
  if (hEl) {
    hEl.textContent = trKey("hoursText", "9:00 AM - 8:00 PM");
  }
});

// // ================= ENQUIRY FORM -> WHATSAPP =================
// const form = document.getElementById("enquiryForm");
// const formError = document.getElementById("formError");

// form.addEventListener("submit", function (e) {
//   e.preventDefault();                      // stop page reload
//   const shopphone="919344040239";
//   const name = document.getElementById("name").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const service = document.getElementById("service").value;
//   const place = document.getElementById("place").value;
//   const msg = document.getElementById("msg").value.trim();

//   if (name === "") {                           // name empty
//     formError.textContent = "Please enter your name.";
//     return;
//   }
//   if (phone.length !== 10 || isNaN(phone)) {   // must be 10 digits
//     formError.textContent = "Please enter a valid 10 digit mobile number.";
//     return;
//   }

//   formError.textContent = "";

//   const text =
//     "Hi DSK Agency,\nName: " + name +
//     "\nMobile: " + phone +
//     "\nNeed: " + service +
//     "\nPlace: " + place +
//     "\nMessage: " + (msg || "-");

//     // window.open("https://wa.me/" + shopphone + "?text=" + encodeURIComponent(text), "_blank");

//   // window.open(waLink(text), "_blank");    // open WhatsApp
//    window.location.href = "https://waLink/" + shopphone + "?text=" + encodeURIComponent(text);

//   form.reset();
// });


 // ================= ENQUIRY FORM -> WHATSAPP =================
  
const form = document.getElementById("enquiryForm");
const formError = document.getElementById("formError");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const shopphone = "917092660026";

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const place = document.getElementById("place").value;
  const msg = document.getElementById("msg").value.trim();

  if (name === "") {
    formError.textContent = trKey("errName", "Please enter your name.");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    formError.textContent = trKey("errPhone", "Please enter a valid 10 digit mobile number.");
    return;
  }

  formError.textContent = "";

  const text =
    "Hi DSK Agency! I want to make an enquiry.\n" +
    "Name: " + name + "\n" +
    "Mobile: " + phone + "\n" +
    "Need: " + service + "\n" +
    "Place: " + place + "\n" +
    "Message: " + (msg || "Not provided");

  const whatsappURL =
    "https://wa.me/" + shopphone +
    "?text=" + encodeURIComponent(text);

  window.open(whatsappURL, "_blank");
});



// ================= FOOTER YEAR =================
document.getElementById("year").textContent = new Date().getFullYear();

// ================= BACK TO TOP =================
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  topBtn.style.display = window.scrollY > 400 ? "block" : "none"; // show after 400px scroll
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== DSK FUTURISTIC MOTION PACK v2: reveal every page section =====
document.documentElement.classList.add('fx-ready');
(function initFuturisticMotion(){
  const sections = Array.from(document.querySelectorAll('body > section, main section, .footer, .care-band, .strip'));
  sections.forEach((section, index) => {
    if (!section.classList.contains('hero')) section.classList.add('fx-reveal');
    const groups = section.querySelectorAll('.grid, .grid.two, .grid.four, .grid.five, .steps, .foot-grid');
    groups.forEach(group => group.classList.add('fx-stagger'));
  });
  document.querySelectorAll('.hero .tag, .hero h1, .hero .tamil, .hero .motto, .hero .sub, .hero .care247, .hero .status, .hero .hero-btns, .hero .badges, .hero-logo').forEach((el,i)=>{
    el.classList.add('fx-reveal');
    el.style.transitionDelay = Math.min(i*75,525)+'ms';
  });
  document.querySelectorAll('.section h2, .section h3, .section p, .section ul, .section .map, .section form, .section .owner-box, .section .contact-box, .section .grid > *, .section .steps > *').forEach((el,i)=>{
    if (!el.classList.contains('fx-reveal')) el.classList.add('fx-reveal');
  });
  const revealItems = document.querySelectorAll('.fx-reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add('fx-visible'); obs.unobserve(entry.target); }
      });
    },{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
    revealItems.forEach(el=>observer.observe(el));
  } else { revealItems.forEach(el=>el.classList.add('fx-visible')); }
  // Subtle 3D tilt on pointer devices only; no effect on touchscreens.
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.grid > *, .grid.two > *, .grid.four > *, .grid.five > *, .steps > *, .owner-box, .contact-box').forEach(card=>{
      card.addEventListener('pointermove', e=>{
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5;
        const y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`perspective(850px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*3).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave',()=>{card.style.transform='';});
    });
  }
})();

const solutions = [
  { name: "CCTV Surveillance",      icon: "📹", text: "Cameras and recorders for home, shop and school.", image: "./images/solutions/cctv-surveillance.jpg", fit: "cover" },
  { name: "Network Solutions",      icon: "🌐", text: "LAN, Wi-Fi and switch set-up.", image: "./images/solutions/network-solutions.jpg", fit: "cover" },
  { name: "Security Systems",       icon: "🛡️", text: "Complete security set-up for your place.", image: "./images/solutions/security-systems.jpg", fit: "cover" },
  { name: "IT Solutions",           icon: "🖥️", text: "Computer, network and IT support.", image: "./images/solutions/it-solutions.jpg", fit: "cover" },
  { name: "Installation & Support", icon: "🔧", text: "Neat fitting and 24 x 7 support.", image: "./images/solutions/installation-support.jpg", fit: "cover" }
];

// ================= CCTV BRANDS =================
const cctvBrands = [
  { name: "CP PLUS",   text: "CCTV cameras and DVR/NVR" },
  { name: "HIKVISION", text: "CCTV cameras and DVR/NVR" },
  {name: "@jhua",text:"CCTV cameras and DVR/NVR"},
  {name: "HI-FOCUS",text:"CCTV cameras and DVR/NVR"},
  {name: "UVISION ",text:"CCTV cameras and DVR/NVR"},
  {name: "Bosch ",text:"CCTV cameras and DVR/NVR"},
];

// ================= SERVICES =================
// type must match data-filter names in index.html
const services = [
  // ---- CCTV ----
  { name: "CCTV Camera Fitting", type: "cctv",   icon: "📹", text: "CP Plus and Hikvision dome,@jhua ,bullet, PTZ, IP and Wi-Fi cameras.", image: "./images/services/cctv-fitting.jpg", fit: "cover" },
  { name: "DVR / NVR Set-up",    type: "cctv",   icon: "🖥️", text: "Recorder, hard disk and mobile phone viewing set-up.", image: "./images/services/dvr-nvr-setup.jpg", fit: "cover" },
  { name: "Night Vision Camera", type: "cctv",   icon: "🌙", text: "Clear video at night for shops, schools and homes.", image: "./images/services/night-vision-camera.jpg", fit: "cover" },
  // ---- Network / IT ----
  { name: "Network Solutions",   type: "it",     icon: "🌐", text: "LAN, Wi-Fi, switch and router set-up.", image: "./images/services/network-solutions.jpg", fit: "cover" },
  { name: "IT Solutions",        type: "it",     icon: "🖥️", text: "Computer and network support for shops and offices.", image: "./images/services/it-solutions.jpg", fit: "cover" },
  // ---- Dish / DTH ----
  { name: "New DTH Connection",  type: "dish",   icon: "📡", text: " Dish TV, d2h new connection.", image: "./images/services/new-dth-connection.jpg", fit: "contain" },
  { name: "DTH Recharge Help",   type: "dish",   icon: "💳", text: "Recharge and channel pack help for all DTH brands.", image: "./images/services/dth-recharge-help.jpg", fit: "contain" },
  { name: "Set-Top Box",         type: "dish",   icon: "📦", text: "SD, HD and recording set-top boxes available.", image: "./images/services/set-top-box.jpg", fit: "cover" },
  { name: "Extra Connection",    type: "dish",   icon: "📺", text: "Second TV connection and multi-room set-up.", image: "./images/services/extra-connection.jpg", fit: "cover" },
  // ---- LED TV ----
  { name: "LED TV Sales",        type: "tv",     icon: "📺", text: "All brands LED TV at low price.", image: "./images/services/led-tv-sales.jpg", fit: "cover" },
  { name: "TV Wall Mounting",    type: "tv",     icon: "🏠", text: "Home and shop TV fitting with neat wiring.", image: "./images/services/tv-wall-mounting.jpg", fit: "contain" },
  // ---- Jio ----
  { name: "Jio Fiber Broadband", type: "jio",    icon: "🌐", text: "New Jio Fiber connection and router set-up.", image: "./images/services/jio-fiber-broadband.webp", fit: "contain" },
  { name: "Jio Set-Top Box",     type: "jio",    icon: "📦", text: "Jio Fiber set-top box and Jio TV set-up.", image: "./images/services/jio-set-top-box.webp", fit: "contain" },
  { name: "Jio SIM",             type: "jio",    icon: "📱", text: "New Jio SIM activation and porting help.", image: "./images/services/jio-sim.jpg", fit: "cover" },
  { name: "Jio Recharge (Prepaid & Postpaid)", text: "Quick Jio prepaid recharge and postpaid bill payment.", type: "jio", icon: "💳", image: "./images/services/jio-recharge.jpg", fit: "cover" },
{ name: "Jio MNP (Port to Jio)", text: "Switch your number to Jio with MNP. New SIM connection, prepaid or postpaid.", type: "jio", icon: "🔄", image: "./images/services/jio-mnp.jpg", fit: "cover" },
  // ---- Repair and refitting ----
  { name: "Refitting",           type: "repair", icon: "🔁", text: "Changing house? We remove and refit your dish, CCTV and TV.", image: "./images/services/refitting.jpg", fit: "cover" },
  { name: "Dish Repair",         type: "repair", icon: "🔧", text: "No signal, no picture and channel problems solved.", image: "./images/services/dish-repair.jpg", fit: "cover" },
  { name: "CCTV Repair",         type: "repair", icon: "🛠️", text: "Camera not working, DVR problem and cable fault.", image: "./images/services/cctv-repair.jpg", fit: "cover" },
  { name: "Jio Fault Support",   type: "repair", icon: "📶", text: "Slow or no internet problem checked and fixed.", image: "./images/services/jio-fault-support.jpg", fit: "cover" },
  // ---- 24x7 care ----
  { name: "24 x 7 Customer Care", type: "care",  icon: "🕒", text: "Call any time for fault and support.", image: "./images/services/customer-care.jpg", fit: "cover" }
];

// ================= PRODUCTS AND ACCESSORIES =================
// type: cable, cctv, dish, jio, remote, accessory
const products = [
  // ---- Cables ----
  { name: "RG-6 Coaxial Cable",      type: "cable",     icon: "🔌", image: "./images/products/rg6-coaxial-cable.jpg", fit: "cover" },
  { name: "Orient Cables",           type: "cable",     icon: "🔌", image: "./images/products/orient-cables.jpg",     fit: "contain" },
  { name: "AV Cables",               type: "cable",     icon: "🔌", image: "./images/products/av-cables.jpg",         fit: "contain" },
  { name: "HDMI Cables",             type: "cable",     icon: "🔌", image: "./images/products/hdmi-cables.jpg",       fit: "cover" },
  { name: "LAN / Ethernet Cables",   type: "cable",     icon: "🌐", image: "./images/products/lan-ethernet-cables.jpg", fit: "cover" },
  { name: "Thin Fiber-Optic Cables", type: "cable",     icon: "💡", image: "./images/products/fiber-optic-cables.jpg",  fit: "cover" },
  { name: "Cat 6 cable",      type: "cable", icon: "🌐", image: "./images/products/cat6-cable.jpg",        fit: "cover" },
   { name: "3+1 CCTV cable",   type: "cable", icon: "📹", image: "./images/products/cctv-3plus1-cable.jpg", fit: "cover" },
  // ---- CCTV ----
  { name: "CP Plus Cameras",         type: "cctv",      icon: "📹", image: "./images/products/cp-plus-cameras.jpg",   fit: "contain" },
  { name: "Hikvision Cameras",       type: "cctv",      icon: "📹", image: "./images/products/hikvision-cameras.png", fit: "contain" },
  { name: "@jhua",       type: "cctv",      icon: "📹", image: "./images/products/dahua-cameras.jpg",     fit: "cover" },
  { name: "DVR / NVR Recorders",     type: "cctv",      icon: "🖥️", image: "./images/products/dvr-nvr-recorders.png", fit: "contain" },
  { name: "Hard Disk",     type: "cctv",      icon: " 🖥️ ", image: "./images/products/surveillance-hard-disk.png", fit: "contain" },
  
  // ---- Dish / DTH ----
  { name: "Satellite Dish",          type: "dish",      icon: "📡", image: "./images/products/dish-tv-antenna.png",   fit: "contain" },
  { name: "LNB Units",               type: "dish",      icon: "📡", image: "./images/products/lnb-units.jpg",         fit: "cover" },
  { name: "SD Set-Top Box",          type: "dish",      icon: "📦", image: "./images/products/sd-set-top-box.jpg",    fit: "contain" },
  { name: "HD Set-Top Box",          type: "dish",      icon: "📦", image: "./images/products/hd-set-top-box.jpg",    fit: "contain" },
  { name: "Recording (PVR) Set-Top Box", type: "dish",  icon: "📦", image: "./images/products/pvr-set-top-box.jpg",   fit: "contain" },

  // ---- Jio ----
  { name: "Jio Fiber Broadband", desc: "New Jio Fiber connection and router set-up.", type: "jio", icon: "🌐", image: "./images/products/jio-wifi-router.webp", fit: "cover" },
{ name: "Jio Set-Top Box", desc: "Jio Fiber set-top box and Jio TV set-up.", type: "jio", icon: "📦", image: "./images/products/jio-set-top-box.webp", fit: "contain" },
{ name: "Jio WiFi Router / Gateway (ONT)", type: "jio", icon: "📶", image: "./images/products/jio-ax6000.jpg", fit: "contain" },
{ name: "Jio SIM / MNP Recharges(Prepaid & Postpaid)", desc: "New Jio prepaid and postpaid SIM activation and porting help.", type: "jio", icon: "📱", image: "./images/products/jio-sim-card.png", fit: "contain" },


  // ---- Remotes ----
  { name: "Dish TV Remote ", type: "remote",   icon: "🎛️", image: "./images/products/dish-tv-remote.jpg",   fit: "contain" },
  { name: "Jio Fiber Remote",         type: "remote",   icon: "🎛️", image: "./images/products/jio-fiber-remote.jpg", fit: "contain" },
  // ---- Accessories ----
  { name: "F-type Connector",        type: "accessory", icon: "🔩", image: "./images/products/f-type-connector.jpg", fit: "cover" },
  { name: "Wall Clips",              type: "accessory", icon: "📎", image: "./images/products/wall-clips.jpg",       fit: "contain" },
  { name: "Cable Nails",             type: "accessory", icon: "📌", image: "./images/products/cable-nails.jpg",      fit: "contain" },
  { name: "Power Adapters",          type: "accessory", icon: "🔋", image: "./images/products/power-adapters.jpg",   fit: "contain" },
  { name: "BNC connector with DC pin", type: "accessory", icon: "🔌", image: "./images/products/bnc-dc-connector.jpg", fit: "contain" },
  { name: "Video balun", type: "accessory", icon: "🔁", image: "./images/products/video-balun.jpg", fit: "contain" }

];

// ================= JIO MATERIALS =================
const jioMaterials = [
  "Thin Fiber-Optic Cables",
  "Jio WiFi Router / Gateway (ONT)",
  "LAN / Ethernet Cables",
  "HDMI Cables",
  "Power Adapters",
  "Jio Set-Top Box and Remote",
  "Wall Clips and Cable Nails"
];

// ================= DTH BRANDS =================
const brands = [
{ name: "Dish TV",              icon: "📡", image: "./images/brands/dish-tv.png", fit: "contain" }
];

// ================= CAMERA TYPES =================
const cameraTypes = [
  "Dome Camera (indoor)",
  "Bullet Camera (outdoor)",
  "PTZ Camera (rotating)",
  "IP Camera (network)",
  "Wi-Fi Camera",
  "Solar Camera",
  "HD / Analog Camera",
  "Night Vision Camera",
  "Wireless / 4G SIM Camera",
  "DVR and NVR Recorder",
  "Dahua Camera"
];

// ================= DISH AND SET-TOP BOX TYPES =================
const dishTypes = [
  "DTH Dish Antenna and LNB",
  "SD Set-Top Box",
  "HD Set-Top Box",
  "Recording (PVR) Set-Top Box",
  "DD Free Dish Antenna",
  "Multi-TV / Extra Connection",
  "RG-6 Cable and F-type Connector"
];

// ================= PLACES WE SERVE =================
const places = [
  { name: "Homes",           icon: "🏠", text: "TV, dish, Wi-Fi, CCTV", image: "./images/places/homes.jpg", fit: "cover" },
  { name: "Shops",           icon: "🏪", text: "CCTV and internet", image: "./images/places/shops.jpg", fit: "cover" },
  { name: "Schools",         icon: "🏫", text: "Multi-camera security", image: "./images/places/schools.jpg", fit: "cover" },
  { name: "Colleges",        icon: "🎓", text: "Campus CCTV and network", image: "./images/places/colleges.jpg", fit: "cover" },
  { name: "Hospitals",       icon: "🏥", text: "CCTV, TV and Wi-Fi", image: "./images/places/hospitals.jpg", fit: "cover" },
  { name: "Offices",         icon: "🏢", text: "Network and CCTV", image: "./images/places/offices.jpg", fit: "cover" },
  { name: "Hotels & Lodges", icon: "🏨", text: "Room TV and Wi-Fi", image: "./images/places/hotels.jpg", fit: "cover" },
  { name: "Factories",       icon: "🏭", text: "Security cameras", image: "./images/places/factories.jpg", fit: "cover" },
  { name: "Other Places",    icon: "🌍", text: "Other places are also available, contact us", image: "./images/places/other-places.jpg", fit: "cover" }
];

// ================= HELPER: make a WhatsApp link =================
function waLink(text) {
  return "https://wa.me/" + SHOP_PHONE + "?text=" + encodeURIComponent(text);
}

// ================= HELPER: make a responsive card image with fallback =================
function cardImageHtml(item) {
  const safeAlt = item.name.trim().replace(/"/g, "&quot;");
  const fitClass = item.fit === "cover" ? " fit-cover" : " fit-contain";
  return (
    '<div class="media-img-wrap' + fitClass + '">' +
      '<img src="' + item.image + '" alt="' + safeAlt + '" class="media-img" loading="lazy" decoding="async" ' +
        'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
      '<div class="icon media-fallback" aria-hidden="true">' + item.icon + '</div>' +
    '</div>'
  );
}

// ================= TRANSLATION HELPERS (safe fallback to English) =================
function trKey(key, fallback) {
  return (window.DSK_I18N && window.DSK_I18N.t) ? window.DSK_I18N.t(key) : fallback;
}
function trText(str) {
  return (window.DSK_I18N && window.DSK_I18N.text) ? window.DSK_I18N.text(str) : str;
}

// Track currently active filters across language switches
let activeServiceFilter = "all";
let activeProductFilter = "all";

// ================= SHOW SECURITY AND IT SOLUTIONS =================
const solutionList = document.getElementById("solutionList");
function renderSolutions() {
  solutionList.innerHTML = "";
  solutions.forEach(function (s) {
    solutionList.innerHTML +=
      '<div class="card dark media-card">' +
        cardImageHtml(s) +
        '<h3>' + trText(s.name) + '</h3>' +
        '<p>' + trText(s.text) + '</p>' +
        '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + s.name) + '">' + trKey("enquire", "Enquire →") + '</a>' +
      '</div>';
  });
}
renderSolutions();

// ================= SHOW CCTV BRANDS =================
const cctvBrandList = document.getElementById("cctvBrandList");
function renderCctvBrands() {
  cctvBrandList.innerHTML = "";
  cctvBrands.forEach(function (b) {
    cctvBrandList.innerHTML +=
      '<div class="card brand">' +
        '<h3>' + b.name + '</h3>' +
        '<p>' + trText(b.text) + '</p>' +
        '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + b.name + " camera") + '">' + trKey("enquire", "Enquire →") + '</a>' +
      '</div>';
  });
}
renderCctvBrands();

// ================= SHOW SERVICES =================
const serviceList = document.getElementById("serviceList");

function showServices(filter) {
  activeServiceFilter = filter;
  serviceList.innerHTML = "";                       // clear old cards
  services.forEach(function (s) {                   // go through each service
    if (filter === "all" || s.type === filter) {    // show if "All" or type matches
      serviceList.innerHTML +=
        '<article class="card media-card">' +
          cardImageHtml(s) +
          '<h3>' + trText(s.name) + '</h3>' +
          '<p>' + trText(s.text) + '</p>' +
          '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + s.name) + '">' + trKey("enquire", "Enquire →") + '</a>' +
        '</article>';
    }
  });
}
showServices("all"); // show all when the page opens

// Service filter buttons
const filterButtons = document.querySelectorAll(".filter");
filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); }); // remove blue from all
    btn.classList.add("active");                                           // clicked one turns blue
    showServices(btn.getAttribute("data-filter"));                         // show matching cards
  });
});

// ================= SHOW PRODUCTS =================
const productList = document.getElementById("productList");

function showProducts(filter) {
  activeProductFilter = filter;
  productList.innerHTML = "";
  products.forEach(function (p) {
    if (filter === "all" || p.type === filter) {
      const safeAlt = p.name.trim().replace(/"/g, "&quot;");
      const fitClass = p.fit === "cover" ? " fit-cover" : " fit-contain";
      const descHtml = p.desc ? '<p class="product-desc">' + trText(p.desc) + '</p>' : '';
      productList.innerHTML +=
        '<div class="card product-card">' +
          '<div class="product-img-wrap' + fitClass + '">' +
            '<img src="' + p.image + '" alt="' + safeAlt + '" class="product-img" loading="lazy" decoding="async" ' +
              'onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';">' +
            '<div class="icon product-fallback" aria-hidden="true">' + p.icon + '</div>' +
          '</div>' +
          '<h3>' + p.name + '</h3>' +
          descHtml +
          '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, what is the price of " + p.name + "?") + '">' + trKey("askPrice", "Ask Price →") + '</a>' +
        '</div>';
    }
  });
}
showProducts("all");

// Product filter buttons
const productButtons = document.querySelectorAll(".pfilter");
productButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    productButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    showProducts(btn.getAttribute("data-filter"));
  });
});

// ================= SHOW DTH BRANDS =================
const brandList = document.getElementById("brandList");
function renderBrands() {
  brandList.innerHTML = "";
  brands.forEach(function (b) {
    brandList.innerHTML +=
      '<div class="card media-card">' +
        cardImageHtml(b) +
        '<h3>' + b.name + '</h3>' +
        '<a class="enq" target="_blank" href="' + waLink("Hi DSK Agency, I need " + b.name + " connection") + '">' + trKey("enquire", "Enquire →") + '</a>' +
      '</div>';
  });
}
renderBrands();

// ================= SHOW LISTS (camera, dish, Jio materials) =================
function fillList(id, items) {
  const list = document.getElementById(id);   // find the <ul>
  list.innerHTML = "";
  items.forEach(function (item) {
    list.innerHTML += "<li>" + trText(item) + "</li>"; // add one <li> per item
  });
}
function renderAllLists() {
  fillList("cameraTypes", cameraTypes);
  fillList("dishTypes", dishTypes);
  fillList("jioMaterials", jioMaterials);
}
renderAllLists();

// ================= SHOW PLACES =================
const placeList = document.getElementById("placeList");
function renderPlaces() {
  placeList.innerHTML = "";
  places.forEach(function (p) {
    placeList.innerHTML +=
      '<div class="card media-card">' +
        cardImageHtml(p) +
        '<h3>' + trText(p.name) + '</h3>' +
        '<p>' + trText(p.text) + '</p>' +
      '</div>';
  });
}
renderPlaces();

// ================= MOBILE MENU =================
const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", function () {
  menu.classList.toggle("show");              // open or close menu
});

menu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("show");            // close menu after clicking a link
  });
});

// ================= OPEN / CLOSED STATUS (Asia/Kolkata IST) =================
function getIstTime24(dateInput) {
  const now = dateInput instanceof Date ? dateInput : new Date();
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).formatToParts(now);
    const hourPart = parts.find(function (p) { return p.type === "hour"; });
    const minPart = parts.find(function (p) { return p.type === "minute"; });
    const hour = Number(hourPart ? hourPart.value : 0) % 24;
    const minute = Number(minPart ? minPart.value : 0);
    return { hour: hour, minute: minute };
  } catch (e) {
    // Fallback IST (UTC+05:30) calculation for older browsers
    const istMs = now.getTime() + (330 + now.getTimezoneOffset()) * 60000;
    const istDate = new Date(istMs);
    return { hour: istDate.getHours(), minute: istDate.getMinutes() };
  }
}

function checkShopStatus(dateInput) {
  const status = document.getElementById("openStatus");
  if (!status) return;

  const ist = getIstTime24(dateInput);
  const totalMinutes = ist.hour * 60 + ist.minute;
  const openMinutes = OPEN_HOUR * 60;   // 09:00 = 540
  const closeMinutes = CLOSE_HOUR * 60; // 20:00 = 1200
  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  const shopIcon =
    '<svg class="status-shop-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<path d="M3 9l1.5-5h15L21 9"/>' +
      '<path d="M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9"/>' +
      '<path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/>' +
      '<path d="M9 20v-6h6v6"/>' +
    '</svg>';

  if (isOpen) {
    status.className = "status open";
    status.innerHTML =
      '<span class="status-dot" aria-hidden="true"></span>' +
      shopIcon +
      '<span class="status-text">' +
        '<span class="status-main">SHOP IS OPEN NOW</span>' +
        '<span class="status-sub">Open: 9:00 AM \u2013 8:00 PM</span>' +
      '</span>';
  } else {
    status.className = "status closed";
    status.innerHTML =
      '<span class="status-dot" aria-hidden="true"></span>' +
      shopIcon +
      '<span class="status-text">' +
        '<span class="status-main">SHOP IS CLOSED NOW</span>' +
        '<span class="status-sub">Opens Tomorrow at 9:00 AM</span>' +
      '</span>';
  }
}

// Run immediately on load, then refresh automatically every 30 seconds
checkShopStatus();
setInterval(checkShopStatus, 30000);

const hoursTextEl = document.getElementById("hoursText");
if (hoursTextEl) {
  hoursTextEl.textContent = trKey("hoursText", "9:00 AM - 8:00 PM");
}

// Re-render all dynamic sections when user changes language
window.addEventListener("dsk:langchange", function () {
  renderSolutions();
  renderCctvBrands();
  showServices(activeServiceFilter);
  showProducts(activeProductFilter);
  renderBrands();
  renderAllLists();
  renderPlaces();
  checkShopStatus();
  const hEl = document.getElementById("hoursText");
  if (hEl) {
    hEl.textContent = trKey("hoursText", "9:00 AM - 8:00 PM");
  }
});

// // ================= ENQUIRY FORM -> WHATSAPP =================
// const form = document.getElementById("enquiryForm");
// const formError = document.getElementById("formError");

// form.addEventListener("submit", function (e) {
//   e.preventDefault();                      // stop page reload
//   const shopphone="919344040239";
//   const name = document.getElementById("name").value.trim();
//   const phone = document.getElementById("phone").value.trim();
//   const service = document.getElementById("service").value;
//   const place = document.getElementById("place").value;
//   const msg = document.getElementById("msg").value.trim();

//   if (name === "") {                           // name empty
//     formError.textContent = "Please enter your name.";
//     return;
//   }
//   if (phone.length !== 10 || isNaN(phone)) {   // must be 10 digits
//     formError.textContent = "Please enter a valid 10 digit mobile number.";
//     return;
//   }

//   formError.textContent = "";

//   const text =
//     "Hi DSK Agency,\nName: " + name +
//     "\nMobile: " + phone +
//     "\nNeed: " + service +
//     "\nPlace: " + place +
//     "\nMessage: " + (msg || "-");

//     // window.open("https://wa.me/" + shopphone + "?text=" + encodeURIComponent(text), "_blank");

//   // window.open(waLink(text), "_blank");    // open WhatsApp
//    window.location.href = "https://waLink/" + shopphone + "?text=" + encodeURIComponent(text);

//   form.reset();
// });


 // ================= ENQUIRY FORM -> WHATSAPP =================
  
const form = document.getElementById("enquiryForm");
const formError = document.getElementById("formError");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const shopphone = "917092660026";

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const service = document.getElementById("service").value;
  const place = document.getElementById("place").value;
  const msg = document.getElementById("msg").value.trim();

  if (name === "") {
    formError.textContent = trKey("errName", "Please enter your name.");
    return;
  }

  if (!/^[0-9]{10}$/.test(phone)) {
    formError.textContent = trKey("errPhone", "Please enter a valid 10 digit mobile number.");
    return;
  }

  formError.textContent = "";

  const text =
    "Hi DSK Agency! I want to make an enquiry.\n" +
    "Name: " + name + "\n" +
    "Mobile: " + phone + "\n" +
    "Need: " + service + "\n" +
    "Place: " + place + "\n" +
    "Message: " + (msg || "Not provided");

  const whatsappURL =
    "https://wa.me/" + shopphone +
    "?text=" + encodeURIComponent(text);

  window.open(whatsappURL, "_blank");
});



// ================= FOOTER YEAR =================
document.getElementById("year").textContent = new Date().getFullYear();

// ================= BACK TO TOP =================
const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {
  topBtn.style.display = window.scrollY > 400 ? "block" : "none"; // show after 400px scroll
});

topBtn.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== DSK FUTURISTIC MOTION PACK v2: reveal every page section =====
document.documentElement.classList.add('fx-ready');
(function initFuturisticMotion(){
  const sections = Array.from(document.querySelectorAll('body > section, main section, .footer, .care-band, .strip'));
  sections.forEach((section, index) => {
    if (!section.classList.contains('hero')) section.classList.add('fx-reveal');
    const groups = section.querySelectorAll('.grid, .grid.two, .grid.four, .grid.five, .steps, .foot-grid');
    groups.forEach(group => group.classList.add('fx-stagger'));
  });
  document.querySelectorAll('.hero .tag, .hero h1, .hero .tamil, .hero .motto, .hero .sub, .hero .care247, .hero .status, .hero .hero-btns, .hero .badges, .hero-logo').forEach((el,i)=>{
    el.classList.add('fx-reveal');
    el.style.transitionDelay = Math.min(i*75,525)+'ms';
  });
  document.querySelectorAll('.section h2, .section h3, .section p, .section ul, .section .map, .section form, .section .owner-box, .section .contact-box, .section .grid > *, .section .steps > *').forEach((el,i)=>{
    if (!el.classList.contains('fx-reveal')) el.classList.add('fx-reveal');
  });
  const revealItems = document.querySelectorAll('.fx-reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add('fx-visible'); obs.unobserve(entry.target); }
      });
    },{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
    revealItems.forEach(el=>observer.observe(el));
  } else { revealItems.forEach(el=>el.classList.add('fx-visible')); }
  // Subtle 3D tilt on pointer devices only; no effect on touchscreens.
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.grid > *, .grid.two > *, .grid.four > *, .grid.five > *, .steps > *, .owner-box, .contact-box').forEach(card=>{
      card.addEventListener('pointermove', e=>{
        const r=card.getBoundingClientRect();
        const x=(e.clientX-r.left)/r.width-.5;
        const y=(e.clientY-r.top)/r.height-.5;
        card.style.transform=`perspective(850px) rotateX(${(-y*3).toFixed(2)}deg) rotateY(${(x*3).toFixed(2)}deg) translateY(-3px)`;
      });
      card.addEventListener('pointerleave',()=>{card.style.transform='';});
    });
  }
})();
