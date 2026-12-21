/* ===== DSK Agency Multi-Language System (i18n.js) =====
 * Supports: English (en), Tamil (ta), Hindi (hi), Telugu (te), Malayalam (ml), Kannada (kn)
 * Persists user choice in localStorage ("dsk_lang") across all pages.
 */
(function () {
  "use strict";

  const STORAGE_KEY = "dsk_lang";
  const DEFAULT_LANG = "en";

  const LANGUAGES = [
    { code: "en", native: "English",  sub: "English",   short: "EN" },
    { code: "ta", native: "தமிழ்",    sub: "Tamil",     short: "தமிழ்" },
    { code: "hi", native: "हिन्दी",    sub: "Hindi",     short: "हिन्दी" },
    { code: "te", native: "తెలుగు",   sub: "Telugu",    short: "తెలుగు" },
    { code: "ml", native: "മലയാളം",  sub: "Malayalam", short: "മലയാളം" },
    { code: "kn", native: "ಕನ್ನಡ",    sub: "Kannada",   short: "ಕನ್ನಡ" }
  ];

  /* Translation dictionary: keys are organized by page/section.
   * For dynamic card strings from script.js, DSK_I18N.text(englishString) looks up exact entries.
   */
  const UI = {
    en: {
      // Language menu
      langMenuHead: "Select Language",
      // Top strip & nav
      strip: "💰 Low Price, Best Service | குறைந்த விலை, நிறைந்த சேவை 💰",
      brandTagline: "IT & Security Solutions",
      navHome: "Home",
      navFounders: "Founders",
      navSolutions: "Solutions",
      navServices: "Services",
      navProducts: "Products",
      navBrands: "Brands",
      navJio: "Jio",
      navPlaces: "Places",
      navContact: "Contact",
      callNow: "Call Now",
      backHome: "← Back to Home",
      // Hero
      heroLeft: "Where Great Ideas<br>Become Real Results",
      heroRight: "Connect • Secure • Grow<br>Your Technology Partner",
      heroTag: "IT & Security Solutions | Jio & Dish TV Distributor",
      heroH1: "Your Security, Our Priority",
      heroSubSlogan: "Low Price, Best Service",
      heroMotto: "Smart Solutions | Secure Tomorrow",
      heroCare: "🕒 24 x 7 Customer Care Service",
      statusChecking: "Checking shop time...",
      statusOpen: "🟢 Shop is Open now",
      statusClosed: "🔴 Shop is Closed now, but 24 x 7 customer care is available",
      hoursText: "9:00 AM - 8:00 PM",
      whatsappBtn: "💬 WhatsApp",
      badgeLowPrice: "💰 Low Price",
      badgeGst: "✅ GST Bill",
      badgeFit: "🔧 Fitting & Refitting",
      badgeDoorstep: "🏠 Doorstep Service",
      // Founders
      f1Role: "Founder & Distributor",
      f1Small: "Jio and Dish TV",
      f1Call: "Call 7092660026",
      f1H2: "Founder & Distributor",
      f1Intro: "DSK Agency is run by Sureshkumar D MA, B.Ed, a Jio and Dish TV distributor in Viruthachalam. We provide IT and security solutions: CCTV, network, dish, LED TV and Jio connections, with cables, set-top boxes and remotes at low price.",
      f1Li1: "Jio and Dish TV distributor",
      f1Li2: "CCTV, network and IT solutions",
      f1Li3: "All products at low price",
      f1Li4: "New connection, refitting and repair",
      f1Li5: "24 x 7 customer care service",
      f1KeyHead: "Key Responsibilities",
      f1R1: "Distribution Management: Oversees the distribution and delivery of products to customers and retailers.",
      f1R2: "Supplier Coordination: Maintains relationships with manufacturers, suppliers, and business partners.",
      f1R3: "Sales & Marketing: Develops sales opportunities and expands the customer network.",
      f1R4: "Order & Customer Satisfaction: Coordinates orders, deliveries, and customer requirements to ensure reliable service and timely product delivery.",
      f2Role: "Founder & Organizer",
      f2Small: "Jio and Dish TV",
      f2Call: "9994646304 Call Now",
      f2H2: "Founder & Organizer",
      f2Intro: "An educated and experienced professional with a strong focus on customer satisfaction, business development, and effective management. As the Founder & Organizer of DSK Agency, he contributes to business planning, customer relationships, and the overall development of the agency.",
      f2KeyHead: "Key Responsibilities & Strengths",
      f2R1: "Business planning and organizational development.",
      f2R2: "Customer service and relationship management.",
      f2R3: "Team coordination and operational planning.",
      f2R4: "Problem-solving and decision-making.",
      f2R5: "Professional guidance and customer satisfaction.",
      f2R6: "Building trust through transparent communication.",
      // Sections
      secSolutions: "Security & IT Solutions",
      secServices: "Our Services",
      secCctvBrands: "CCTV Brands & Types",
      subCamTypes: "CCTV Camera Types",
      subDishTypes: "Dish TV & Set-Top Box Types",
      secProducts: "Products & Accessories",
      priceLine: "💰 All products at low price. Tap \"Ask Price\" for today's rate.",
      secBrands: "Dish TV,d2h Brands Available",
      brandsSub: "New connection, recharge help, refitting and repair for every brand.",
      secJio: "Jio Fiber, Jio SIM & Materials",
      jioSubConn: "Jio Connections",
      jioC1: "Jio Fiber Broadband (new connection)",
      jioC2: "Jio Set-Top Box (Jio Fiber TV)",
      jioC3: "New Jio SIM and porting help",
      jioC4: "New MNP connections",
      jioC5: "Router and Wi-Fi set-up, fault support",
      jioBtn: "💬 Ask for Jio Fiber",
      jioSubMat: "Materials & Accessories Required",
      jioDocsHead: "Documents needed",
      jioDocsText: "Aadhaar card for address proof. Please confirm the exact list by phone.",
      // Filters
      fAll: "All",
      fCctv: "CCTV",
      fIt: "Network / IT",
      fDish: "Dish Tv / DTH",
      fTv: "LED TV",
      fJio: "Jio/MNP",
      fRepair: "Repair / Refitting",
      fCare: "24x7 Care",
      pfCable: "Cables",
      pfDish: "Dish / DTH",
      pfRemote: "Remotes",
      pfAccessory: "Accessories",
      // Dynamic links
      enquire: "Enquire →",
      askPrice: "Ask Price →",
      // Care band
      careBandH2: "🕒 24 x 7 Customer Care",
      careBandP: "No signal? Camera off? Internet down? Call us any time.",
      // Places
      secPlaces: "Places We Serve",
      // How It Works
      secHiw: "How It Works",
      hiw1T: "1. Call", hiw1D: "Tell your need",
      hiw2T: "2. Visit", hiw2D: "We check your place",
      hiw3T: "3. Quote", hiw3D: "Low price, clear bill",
      hiw4T: "4. Fitting", hiw4D: "Neat installation",
      hiw5T: "5. Support", hiw5D: "24 x 7 help",
      // Enquiry form
      secEnquiry: "Send Enquiry on WhatsApp",
      lblName: "Your Name",
      phName: "Enter your name",
      lblPhone: "Mobile Number",
      phPhone: "10 digit mobile number",
      lblService: "Need",
      lblPlace: "Place Type",
      lblMsg: "Message (optional)",
      phMsg: "Tell us your problem or address",
      btnSendWa: "💬 Send on WhatsApp",
      errName: "Please enter your name.",
      errPhone: "Please enter a valid 10 digit mobile number.",
      // Contact
      secContact: "Contact Us",
      lblRegAddr: "Registered address:",
      lblShopTime: "Shop time:",
      lblCareTime: "Customer care: 24 x 7",
      // Footer
      footQuick: "Quick Links",
      footHelp: "Help Us",
      footSocial: "Social Media",
      footCall: "Call",
      footOtt: "OTT Apps Installation",
      footCare: "24 x 7 Customer Care",
      footFault: "🔧 Report a Fault",
      footRefit: "🔁 Refitting Request",
      footNewConn: "📡 New Connection",
      footEmail: "✉️ Email Us",
      footAbout: "ℹ️ About Us",
      footPrivacy: "📄 Privacy Policy",
      footTerms: "📜 Terms & Conditions",
      copyRight: "DSK Agency. All rights reserved.",
      // About page
      aboutOwner: "Owner",
      aboutHeroH2: "About Us",
      aboutHeroP: "Your trusted partner for Jio, Dish TV, CCTV and network solutions.",
      aboutWhoH2: "Who We Are",
      aboutWhoP: "DSK Agency is a trusted distributor in Viruthachalam, providing network, Dish TV and CCTV solutions for homes and businesses. We focus on quality products and quick service.",
      aboutLi1: "Jio and Dish TV new connections and recharge",
      aboutLi2: "CCTV, network and security installation",
      aboutLi3: "All products available, including remotes",
      aboutLi4: "Quick service at your location",
      aboutLi5: "24 x 7 customer support",
      aboutS1T: "Jio Connections", aboutS1P: "New connection, recharge and support.",
      aboutS2T: "Dish TV", aboutS2P: "New connection, set-top box and remotes.",
      aboutS3T: "CCTV", aboutS3P: "Camera installation and maintenance.",
      aboutS4T: "Network Setup", aboutS4P: "Wi-Fi and wired network for home and office.",
      aboutNum1: "Years Experience",
      aboutNum2: "Happy Customers",
      aboutNum3: "Support",
      aboutCtaH2: "Need a New Connection or Service?",
      aboutCtaP: "Call us or visit our shop. We are happy to help.",
      // Terms page
      termsTitle: "Terms & Conditions",
      termsUpdated: "Last updated: 18 October 2026",
      termsLead: "By using the DSK Agency website or our services, you agree to the terms below.",
      t1H: "1. Our Services",
      t1P: "DSK Agency provides IT and security solutions, including CCTV, network, Dish TV / DTH, LED TV, Jio Fiber, Jio SIM, MNP, cables, remotes, fitting, refitting and repair.",
      t2H: "2. Prices and Billing",
      t2L1: "Prices shown or told by phone may change without prior notice.",
      t2L2: "The final price is confirmed after we check your place and your need.",
      t2L3: "A GST bill is provided for purchases and services.",
      t3H: "3. Installation and Refitting",
      t3L1: "Installation is done after the customer agrees to the quote.",
      t3L2: "The customer must give safe access to the place and the required power supply.",
      t3L3: "Extra cable, material or labour beyond the quote will be charged only after the customer agrees.",
      t4H: "4. New Connections and Documents",
      t4L1: "Jio, Dish TV and SIM connections need valid ID and address proof (for example, an Aadhaar card).",
      t4L2: "Activation depends on the approval of the service provider.",
      t4L3: "The customer must give correct and true details.",
      t5H: "5. Warranty and Returns",
      t5L1: "Products carry the manufacturer's warranty only (for example, CP Plus, Hikvision).",
      t5L2: "Damage from water, lightning, power surge, or wrong handling is not covered.",
      t5L3: "Products that are used, opened or damaged by the customer cannot be returned.",
      t6H: "6. Recharge and Third-Party Services",
      t6P: "Recharge plans, channel packs, OTT apps and network service are provided by Jio, Dish TV and other companies. We are not responsible for changes in their plans, prices or service.",
      t7H: "7. Customer Care",
      t7P: "We offer 24 x 7 customer care by phone. Visit time may depend on the location, the fault and the staff available.",
      t8H: "8. Limitation of Liability",
      t8P: "DSK Agency is not responsible for losses caused by network failure, power failure, or reasons outside our control.",
      t9H: "9. Changes to These Terms",
      t9P: "We may update these terms at any time. The latest version is always on this page.",
      t10H: "10. Contact Us",
      // Privacy page
      privTitle: "Privacy Policy",
      privUpdated: "Last updated: 18 October 2026",
      privLead: "DSK Agency, Viruthachalam (\"we\", \"us\") respects your privacy. This page explains what information we collect and how we use it.",
      p1H: "1. Information We Collect",
      p1L1: "Your name and mobile number",
      p1L2: "Your address or place type (home, shop, school, etc.)",
      p1L3: "The service you need and any message you send us",
      p1L4: "Documents such as an Aadhaar copy, only when needed for a Jio or Dish TV connection",
      p2H: "2. How We Use Your Information",
      p2L1: "To reply to your enquiry and give you a price quote",
      p2L2: "To install, refit or repair CCTV, Dish TV, Jio and network services",
      p2L3: "To process new connections, SIM and MNP requests",
      p2L4: "To provide customer care and support",
      p3H: "3. WhatsApp Enquiry",
      p3P: "When you use the enquiry form on our website, your details are sent to our WhatsApp number so we can reply. We do not store them on any server through this website.",
      p4H: "4. Sharing of Information",
      p4P: "We do not sell your personal information. We share it only with the service provider (such as Jio or the DTH company) when it is required to activate your connection, or when the law requires it.",
      p5H: "5. Documents and Data Safety",
      p5P: "Documents you give us are used only for your connection or service request. We take reasonable care to keep them safe and do not use them for any other purpose.",
      p6H: "6. Third-Party Links",
      p6P: "Our website links to other sites such as Instagram, Facebook, WhatsApp, Google Maps and OTT apps. We are not responsible for their privacy practices.",
      p7H: "7. Your Rights",
      p7P: "You can ask us to correct or delete your information at any time by contacting us.",
      p8H: "8. Contact Us"
    },

    ta: {
      langMenuHead: "மொழியைத் தேர்ந்தெடுக்கவும்",
      strip: "💰 குறைந்த விலை, நிறைந்த சேவை | Low Price, Best Service 💰",
      brandTagline: "ஐடி & பாதுகாப்பு தீர்வுகள்",
      navHome: "முகப்பு",
      navFounders: "நிறுவனர்கள்",
      navSolutions: "தீர்வுகள்",
      navServices: "சேவைகள்",
      navProducts: "பொருட்கள்",
      navBrands: "பிராண்டுகள்",
      navJio: "Jio",
      navPlaces: "இடங்கள்",
      navContact: "தொடர்பு",
      callNow: "இப்போதே அழைக்கவும்",
      backHome: "← முகப்புக்குத் திரும்புக",
      heroLeft: "சிறந்த எண்ணங்கள்<br>உண்மையான முடிவுகளாக மாறும் இடம்",
      heroRight: "இணையுங்கள் • பாதுகாக்கவும் • வளரவும்<br>உங்கள் தொழில்நுட்பக் கூட்டாளர்",
      heroTag: "ஐடி & பாதுகாப்பு தீர்வுகள் | Jio & Dish TV விநியோகஸ்தர்",
      heroH1: "உங்கள் பாதுகாப்பு, எங்கள் முன்னுரிமை",
      heroSubSlogan: "குறைந்த விலை, நிறைந்த சேவை",
      heroMotto: "புத்திசாலித்தனமான தீர்வுகள் | பாதுகாப்பான நாளை",
      heroCare: "🕒 24 x 7 வாடிக்கையாளர் சேவை",
      statusChecking: "கடை நேரத்தைச் சரிபார்க்கிறது...",
      statusOpen: "🟢 கடை இப்போது திறந்துள்ளது",
      statusClosed: "🔴 கடை இப்போது மூடப்பட்டுள்ளது, ஆனால் 24 x 7 வாடிக்கையாளர் சேவை உள்ளது",
      hoursText: "காலை 9:00 - இரவு 8:00",
      whatsappBtn: "💬 WhatsApp",
      badgeLowPrice: "💰 குறைந்த விலை",
      badgeGst: "✅ GST பில்",
      badgeFit: "🔧 பொருத்துதல் & மாற்றிப் பொருத்துதல்",
      badgeDoorstep: "🏠 வீட்டிற்கே வந்து சேவை",
      f1Role: "நிறுவனர் & விநியோகஸ்தர்",
      f1Small: "Jio மற்றும் Dish TV",
      f1Call: "அழைக்கவும் 7092660026",
      f1H2: "நிறுவனர் & விநியோகஸ்தர்",
      f1Intro: "DSK Agency விருத்தாசலத்தில் Jio மற்றும் Dish TV விநியோகஸ்தரான Sureshkumar D MA, B.Ed அவர்களால் நடத்தப்படுகிறது. நாங்கள் CCTV, நெட்வொர்க், டிஷ், LED TV, Jio இணைப்புகள் மற்றும் கேபிள்கள், செட்-டாப் பாக்ஸ்கள், ரிமோட்டுகளை குறைந்த விலையில் வழங்குகிறோம்.",
      f1Li1: "Jio மற்றும் Dish TV விநியோகஸ்தர்",
      f1Li2: "CCTV, நெட்வொர்க் மற்றும் ஐடி தீர்வுகள்",
      f1Li3: "அனைத்து பொருட்களும் குறைந்த விலையில்",
      f1Li4: "புதிய இணைப்பு, மாற்றிப் பொருத்துதல் & பழுதுபார்ப்பு",
      f1Li5: "24 x 7 வாடிக்கையாளர் சேவை",
      f1KeyHead: "முக்கியப் பொறுப்புகள்",
      f1R1: "விநியோக மேலாண்மை: வாடிக்கையாளர்களுக்கும் சில்லறை விற்பனையாளர்களுக்கும் பொருட்களைச் சரியாக விநியோகித்தல்.",
      f1R2: "வழங்குநர் ஒருங்கிணைப்பு: உற்பத்தியாளர்கள் மற்றும் வணிகக் கூட்டாளர்களுடன் நல்ல உறவைப் பேணுதல்.",
      f1R3: "விற்பனை & சந்தைப்படுத்தல்: புதிய விற்பனை வாய்ப்புகளை உருவாக்கி வாடிக்கையாளர் வலையமைப்பை விரிவுபடுத்துதல்.",
      f1R4: "ஆர்டர் & வாடிக்கையாளர் திருப்தி: ஆர்டர்கள், டெலிவரிகள் மற்றும் வாடிக்கையாளர் தேவைகளை நம்பகமாகவும் சரியான நேரத்திலும் நிறைவேற்றுதல்.",
      f2Role: "நிறுவனர் & அமைப்பாளர்",
      f2Small: "Jio மற்றும் Dish TV",
      f2Call: "9994646304 இப்போதே அழைக்கவும்",
      f2H2: "நிறுவனர் & அமைப்பாளர்",
      f2Intro: "வாடிக்கையாளர் திருப்தி, வணிக வளர்ச்சி மற்றும் சிறந்த மேலாண்மையில் அனுபவம் வாய்ந்தவர். DSK Agency நிறுவனத்தின் நிறுவனர் & அமைப்பாளராக வணிகத் திட்டமிடல் மற்றும் வாடிக்கையாளர் உறவுகளுக்கு முக்கியப் பங்களிப்பு வழங்குகிறார்.",
      f2KeyHead: "முக்கியப் பொறுப்புகள் & பலங்கள்",
      f2R1: "வணிகத் திட்டமிடல் மற்றும் நிறுவன வளர்ச்சி.",
      f2R2: "வாடிக்கையாளர் சேவை மற்றும் உறவு மேலாண்மை.",
      f2R3: "குழு ஒருங்கிணைப்பு மற்றும் செயல்பாட்டுத் திட்டமிடல்.",
      f2R4: "பிரச்சினைகளுக்குத் தீர்வு காணுதல் மற்றும் முடிவெடுத்தல்.",
      f2R5: "தொழில்முறை வழிகாட்டல் மற்றும் வாடிக்கையாளர் திருப்தி.",
      f2R6: "வெளிப்படையான தகவல்தொடர்பு மூலம் நம்பிக்கையை வளர்த்தல்.",
      secSolutions: "பாதுகாப்பு & ஐடி தீர்வுகள்",
      secServices: "எங்கள் சேவைகள்",
      secCctvBrands: "CCTV பிராண்டுகள் & வகைகள்",
      subCamTypes: "CCTV கேமரா வகைகள்",
      subDishTypes: "Dish TV & செட்-டாப் பாக்ஸ் வகைகள்",
      secProducts: "பொருட்கள் & துணைப் பொருட்கள்",
      priceLine: "💰 அனைத்து பொருட்களும் குறைந்த விலையில். இன்றைய விலையை அறிய \"விலை கேளுங்கள்\" அழுத்தவும்.",
      secBrands: "கிடைக்கும் Dish TV, d2h பிராண்டுகள்",
      brandsSub: "அனைத்து பிராண்டுகளுக்கும் புதிய இணைப்பு, ரீசார்ஜ் உதவி, மாற்றிப் பொருத்துதல் & பழுதுபார்ப்பு.",
      secJio: "Jio Fiber, Jio SIM & பொருட்கள்",
      jioSubConn: "Jio இணைப்புகள்",
      jioC1: "Jio Fiber பிராட்பேண்ட் (புதிய இணைப்பு)",
      jioC2: "Jio செட்-டாப் பாக்ஸ் (Jio Fiber TV)",
      jioC3: "புதிய Jio SIM மற்றும் போர்ட்டிங் உதவி",
      jioC4: "புதிய MNP இணைப்புகள்",
      jioC5: "ரூட்டர், Wi-Fi அமைப்பு மற்றும் பழுது உதவி",
      jioBtn: "💬 Jio Fiber கேளுங்கள்",
      jioSubMat: "தேவையான பொருட்கள் & துணைப் பொருட்கள்",
      jioDocsHead: "தேவையான ஆவணங்கள்",
      jioDocsText: "முகவரிச் சான்றாக ஆதார் அட்டை. சரியான பட்டியலைத் தொலைபேசியில் உறுதிப்படுத்தவும்.",
      fAll: "அனைத்தும்", fCctv: "CCTV", fIt: "நெட்வொர்க் / ஐடி", fDish: "Dish Tv / DTH",
      fTv: "LED TV", fJio: "Jio/MNP", fRepair: "பழுதுபார்ப்பு / மாற்றிப் பொருத்துதல்", fCare: "24x7 சேவை",
      pfCable: "கேபிள்கள்", pfDish: "டிஷ் / DTH", pfRemote: "ரிமோட்டுகள்", pfAccessory: "துணைப் பொருட்கள்",
      enquire: "விசாரிக்கவும் →", askPrice: "விலை கேளுங்கள் →",
      careBandH2: "🕒 24 x 7 வாடிக்கையாளர் சேவை",
      careBandP: "சிக்னல் இல்லையா? கேமரா இயங்கவில்லையா? இணையம் வரவில்லையா? எப்போது வேண்டுமானாலும் அழையுங்கள்.",
      secPlaces: "நாங்கள் சேவை செய்யும் இடங்கள்",
      secHiw: "இது எவ்வாறு செயல்படுகிறது",
      hiw1T: "1. அழைப்பு", hiw1D: "உங்கள் தேவையைச் சொல்லுங்கள்",
      hiw2T: "2. நேரில் வருகை", hiw2D: "உங்கள் இடத்தைப் பார்வையிடுகிறோம்",
      hiw3T: "3. விலைப்பட்டியல்", hiw3D: "குறைந்த விலை, தெளிவான பில்",
      hiw4T: "4. பொருத்துதல்", hiw4D: "நேர்த்தியான நிறுவல்",
      hiw5T: "5. ஆதரவு", hiw5D: "24 x 7 உதவி",
      secEnquiry: "WhatsApp-இல் விசாரணை அனுப்பவும்",
      lblName: "உங்கள் பெயர்", phName: "உங்கள் பெயரை உள்ளிடவும்",
      lblPhone: "மொபைல் எண்", phPhone: "10 இலக்க மொபைல் எண்",
      lblService: "தேவை", lblPlace: "இடத்தின் வகை",
      lblMsg: "செய்தி (விருப்பமானது)", phMsg: "உங்கள் பிரச்சினை அல்லது முகவரியை எழுதவும்",
      btnSendWa: "💬 WhatsApp-இல் அனுப்பவும்",
      errName: "தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.",
      errPhone: "தயவுசெய்து சரியான 10 இலக்க மொபைல் எண்ணை உள்ளிடவும்.",
      secContact: "எங்களைத் தொடர்பு கொள்ள",
      lblRegAddr: "பதிவு செய்யப்பட்ட முகவரி:",
      lblShopTime: "கடை நேரம்:",
      lblCareTime: "வாடிக்கையாளர் சேவை: 24 x 7",
      footQuick: "விரைவு இணைப்புகள்", footHelp: "உதவி", footSocial: "சமூக வலைத்தளங்கள்",
      footCall: "அழைக்க", footOtt: "OTT செயலிகள் நிறுவல்",
      footCare: "24 x 7 வாடிக்கையாளர் சேவை",
      footFault: "🔧 பழுதைத் தெரிவிக்கவும்",
      footRefit: "🔁 மாற்றிப் பொருத்துதல் கோரிக்கை",
      footNewConn: "📡 புதிய இணைப்பு",
      footEmail: "✉️ மின்னஞ்சல் அனுப்பவும்",
      footAbout: "ℹ️ எங்களைப் பற்றி",
      footPrivacy: "📄 தனியுரிமைக் கொள்கை",
      footTerms: "📜 விதிமுறைகள் & நிபந்தனைகள்",
      copyRight: "DSK Agency. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
      aboutOwner: "நிறுவனர்",
      aboutHeroH2: "எங்களைப் பற்றி",
      aboutHeroP: "Jio, Dish TV, CCTV மற்றும் நெட்வொர்க் தீர்வுகளுக்கான உங்கள் நம்பகமான கூட்டாளர்.",
      aboutWhoH2: "நாங்கள் யார்",
      aboutWhoP: "DSK Agency விருத்தாசலத்தில் வீடுகள் மற்றும் வணிகங்களுக்கு நெட்வொர்க், Dish TV மற்றும் CCTV தீர்வுகளை வழங்கும் நம்பகமான விநியோகஸ்தர். தரமான பொருட்கள் மற்றும் விரைவான சேவையே எங்கள் இலக்கு.",
      aboutLi1: "Jio மற்றும் Dish TV புதிய இணைப்புகள் & ரீசார்ஜ்",
      aboutLi2: "CCTV, நெட்வொர்க் மற்றும் பாதுகாப்பு நிறுவல்",
      aboutLi3: "ரிமோட்டுகள் உட்பட அனைத்து பொருட்களும் கிடைக்கும்",
      aboutLi4: "உங்கள் இடத்திலேயே விரைவான சேவை",
      aboutLi5: "24 x 7 வாடிக்கையாளர் ஆதரவு",
      aboutS1T: "Jio இணைப்புகள்", aboutS1P: "புதிய இணைப்பு, ரீசார்ஜ் மற்றும் ஆதரவு.",
      aboutS2T: "Dish TV", aboutS2P: "புதிய இணைப்பு, செட்-டாப் பாக்ஸ் மற்றும் ரிமோட்டுகள்.",
      aboutS3T: "CCTV", aboutS3P: "கேமரா நிறுவல் மற்றும் பராமரிப்பு.",
      aboutS4T: "நெட்வொர்க் அமைப்பு", aboutS4P: "வீடு மற்றும் அலுவலகத்திற்கு Wi-Fi & கம்பி நெட்வொர்க்.",
      aboutNum1: "ஆண்டுகள் அனுபவம்", aboutNum2: "மகிழ்ச்சியான வாடிக்கையாளர்கள்", aboutNum3: "ஆதரவு",
      aboutCtaH2: "புதிய இணைப்பு அல்லது சேவை தேவையா?",
      aboutCtaP: "எங்களை அழைக்கவும் அல்லது கடைக்கு வரவும். உதவ மகிழ்ச்சியாக உள்ளோம்.",
      termsTitle: "விதிமுறைகள் & நிபந்தனைகள்",
      termsUpdated: "கடைசியாக புதுப்பிக்கப்பட்டது: 18 அக்டோபர் 2026",
      termsLead: "DSK Agency இணையதளம் அல்லது சேவைகளைப் பயன்படுத்துவதன் மூலம் கீழ்க்காணும் விதிமுறைகளை ஏற்கிறீர்கள்.",
      t1H: "1. எங்கள் சேவைகள்",
      t1P: "DSK Agency CCTV, நெட்வொர்க், Dish TV / DTH, LED TV, Jio Fiber, Jio SIM, MNP, கேபிள்கள், ரிமோட்டுகள், பொருத்துதல், மாற்றிப் பொருத்துதல் மற்றும் பழுதுபார்ப்பு உள்ளிட்ட ஐடி & பாதுகாப்பு தீர்வுகளை வழங்குகிறது.",
      t2H: "2. விலைகள் மற்றும் பில்லிங்",
      t2L1: "காட்டப்படும் அல்லது தொலைபேசியில் சொல்லப்படும் விலைகள் முன்னறிவிப்பின்றி மாறக்கூடும்.",
      t2L2: "உங்கள் இடத்தையும் தேவையையும் சரிபார்த்த பிறகே இறுதி விலை உறுதிப்படுத்தப்படும்.",
      t2L3: "பொருள் கொள்முதல் மற்றும் சேவைகளுக்கு GST பில் வழங்கப்படும்.",
      t3H: "3. நிறுவல் மற்றும் மாற்றிப் பொருத்துதல்",
      t3L1: "வாடிக்கையாளர் விலைப்பட்டியலை ஏற்ற பிறகே நிறுவல் செய்யப்படும்.",
      t3L2: "பாதுகாப்பான இட வசதியையும் தேவையான மின்சாரத்தையும் வாடிக்கையாளர் வழங்க வேண்டும்.",
      t3L3: "கூடுதல் கேபிள், பொருட்கள் அல்லது கூலி வாடிக்கையாளரின் சம்மதத்துடனே வசூலிக்கப்படும்.",
      t4H: "4. புதிய இணைப்புகள் மற்றும் ஆவணங்கள்",
      t4L1: "Jio, Dish TV மற்றும் SIM இணைப்புகளுக்கு சரியான அடையாள மற்றும் முகவரிச் சான்று (ஆதார் அட்டை போன்றவை) தேவை.",
      t4L2: "இணைப்பு செயல்பாடு சேவை வழங்குநரின் ஒப்புதலைப் பொறுத்தது.",
      t4L3: "வாடிக்கையாளர் சரியான மற்றும் உண்மையான தகவல்களை வழங்க வேண்டும்.",
      t5H: "5. வாரண்டி மற்றும் திரும்பப் பெறுதல்",
      t5L1: "பொருட்களுக்கு உற்பத்தியாளரின் வாரண்டி மட்டுமே பொருந்தும் (உதா: CP Plus, Hikvision).",
      t5L2: "நீர், மின்னல், மின் அழுத்த மாற்றம் அல்லது தவறான பயன்பாட்டால் ஏற்படும் சேதங்கள் சேராது.",
      t5L3: "பயன்படுத்தப்பட்ட, திறக்கப்பட்ட அல்லது சேதப்படுத்தப்பட்ட பொருட்கள் திரும்பப் பெறப்படாது.",
      t6H: "6. ரீசார்ஜ் மற்றும் மூன்றாம் தரப்பு சேவைகள்",
      t6P: "ரீசார்ஜ் திட்டங்கள், சேனல் பேக்குகள், OTT செயலிகள் மற்றும் நெட்வொர்க் சேவைகள் Jio, Dish TV மற்றும் பிற நிறுவனங்களால் வழங்கப்படுகின்றன. அவற்றின் மாற்றங்களுக்கு நாங்கள் பொறுப்பல்ல.",
      t7H: "7. வாடிக்கையாளர் சேவை",
      t7P: "தொலைபேசியில் 24 x 7 வாடிக்கையாளர் சேவை வழங்குகிறோம். நேரில் வரும் நேரம் இடம் மற்றும் பணியாளர் கிடைப்பதைப் பொறுத்தது.",
      t8H: "8. பொறுப்பு வரம்பு",
      t8P: "நெட்வொர்க் கோளாறு, மின்சாரத் தடை அல்லது எங்கள் கட்டுப்பாட்டிற்கு அப்பாற்பட்ட காரணங்களால் ஏற்படும் இழப்புகளுக்கு DSK Agency பொறுப்பல்ல.",
      t9H: "9. விதிமுறைகளில் மாற்றங்கள்",
      t9P: "இந்த விதிமுறைகளை நாங்கள் எப்போது வேண்டுமானாலும் புதுப்பிக்கலாம். சமீபத்திய பதிப்பு எப்போதும் இப்பக்கத்தில் இருக்கும்.",
      t10H: "10. எங்களைத் தொடர்பு கொள்ள",
      privTitle: "தனியுரிமைக் கொள்கை",
      privUpdated: "கடைசியாக புதுப்பிக்கப்பட்டது: 18 அக்டோபர் 2026",
      privLead: "DSK Agency, விருத்தாசலம் (\"நாங்கள்\") உங்கள் தனியுரிமையை மதிக்கிறது. நாங்கள் சேகரிக்கும் தகவல்களையும் அவற்றைப் பயன்படுத்தும் விதத்தையும் இப்பக்கம் விளக்குகிறது.",
      p1H: "1. நாங்கள் சேகரிக்கும் தகவல்கள்",
      p1L1: "உங்கள் பெயர் மற்றும் மொபைல் எண்",
      p1L2: "உங்கள் முகவரி அல்லது இடத்தின் வகை (வீடு, கடை, பள்ளி முதலியன)",
      p1L3: "உங்களுக்குத் தேவையான சேவை மற்றும் நீங்கள் அனுப்பும் செய்தி",
      p1L4: "Jio அல்லது Dish TV இணைப்புக்குத் தேவைப்படும்போது மட்டும் ஆதார் நகல் போன்ற ஆவணங்கள்",
      p2H: "2. உங்கள் தகவல்களைப் பயன்படுத்தும் விதம்",
      p2L1: "உங்கள் விசாரணைக்குப் பதிலளித்து விலைப்பட்டியல் வழங்க",
      p2L2: "CCTV, Dish TV, Jio மற்றும் நெட்வொர்க் சேவைகளை நிறுவ, மாற்றிப் பொருத்த, பழுதுபார்க்க",
      p2L3: "புதிய இணைப்பு, SIM மற்றும் MNP கோரிக்கைகளைச் செயல்படுத்த",
      p2L4: "வாடிக்கையாளர் சேவை மற்றும் ஆதரவு வழங்க",
      p3H: "3. WhatsApp விசாரணை",
      p3P: "எங்கள் இணையதளத்தில் விசாரணைப் படிவத்தைப் பயன்படுத்தும்போது, உங்கள் விவரங்கள் பதிலளிக்க எங்கள் WhatsApp எண்ணுக்கு அனுப்பப்படுகின்றன. அவற்றை எந்த சேவையகத்திலும் நாங்கள் சேமிப்பதில்லை.",
      p4H: "4. தகவல்களைப் பகிர்தல்",
      p4P: "உங்கள் தனிப்பட்ட தகவல்களை நாங்கள் விற்பதில்லை. இணைப்பைச் செயல்படுத்த அல்லது சட்டப்படி தேவைப்படும்போது மட்டுமே சேவை வழங்குநருடன் பகிர்கிறோம்.",
      p5H: "5. ஆவணங்கள் மற்றும் தரவு பாதுகாப்பு",
      p5P: "நீங்கள் வழங்கும் ஆவணங்கள் உங்கள் இணைப்பு அல்லது சேவைக்கு மட்டுமே பயன்படுத்தப்படுகின்றன. அவற்றைப் பாதுகாப்பாக வைத்திருக்கத் தேவையான கவனம் செலுத்துகிறோம்.",
      p6H: "6. மூன்றாம் தரப்பு இணைப்புகள்",
      p6P: "எங்கள் இணையதளத்தில் Instagram, Facebook, WhatsApp, Google Maps மற்றும் OTT செயலிகளுக்கு இணைப்புகள் உள்ளன. அவற்றின் தனியுரிமை நடைமுறைகளுக்கு நாங்கள் பொறுப்பல்ல.",
      p7H: "7. உங்கள் உரிமைகள்",
      p7P: "உங்கள் தகவல்களைத் திருத்தவோ நீக்கவோ எங்களை எப்போது வேண்டுமானாலும் தொடர்பு கொள்ளலாம்.",
      p8H: "8. எங்களைத் தொடர்பு கொள்ள"
    },

    hi: {
      langMenuHead: "भाषा चुनें",
      strip: "💰 कम कीमत, बेहतरीन सेवा | Low Price, Best Service 💰",
      brandTagline: "आईटी एवं सुरक्षा समाधान",
      navHome: "होम", navFounders: "संस्थापक", navSolutions: "समाधान", navServices: "सेवाएँ",
      navProducts: "उत्पाद", navBrands: "ब्रांड", navJio: "Jio", navPlaces: "स्थान", navContact: "संपर्क",
      callNow: "अभी कॉल करें", backHome: "← होम पर वापस जाएँ",
      heroLeft: "जहाँ बेहतरीन विचार<br>असली परिणाम बनते हैं",
      heroRight: "जुड़ें • सुरक्षित रहें • आगे बढ़ें<br>आपका टेक्नोलॉजी पार्टनर",
      heroTag: "आईटी एवं सुरक्षा समाधान | Jio एवं Dish TV वितरक",
      heroH1: "आपकी सुरक्षा, हमारी प्राथमिकता",
      heroSubSlogan: "कम कीमत, बेहतरीन सेवा",
      heroMotto: "स्मार्ट समाधान | सुरक्षित कल",
      heroCare: "🕒 24 x 7 ग्राहक सहायता सेवा",
      statusChecking: "दुकान का समय जाँच रहे हैं...",
      statusOpen: "🟢 दुकान अभी खुली है",
      statusClosed: "🔴 दुकान अभी बंद है, लेकिन 24 x 7 ग्राहक सहायता उपलब्ध है",
      hoursText: "सुबह 9:00 - रात 8:00 बजे",
      whatsappBtn: "💬 WhatsApp",
      badgeLowPrice: "💰 कम कीमत", badgeGst: "✅ GST बिल", badgeFit: "🔧 फिटिंग व री-फिटिंग", badgeDoorstep: "🏠 डोरस्टेप सेवा",
      f1Role: "संस्थापक एवं वितरक", f1Small: "Jio और Dish TV", f1Call: "कॉल करें 7092660026", f1H2: "संस्थापक एवं वितरक",
      f1Intro: "DSK Agency का संचालन विरुथाचलम के Jio और Dish TV वितरक Sureshkumar D MA, B.Ed द्वारा किया जाता है। हम CCTV, नेटवर्क, डिश, LED TV और Jio कनेक्शन के साथ केबल, सेट-टॉप बॉक्स और रिमोट कम कीमत पर प्रदान करते हैं।",
      f1Li1: "Jio और Dish TV वितरक", f1Li2: "CCTV, नेटवर्क एवं आईटी समाधान", f1Li3: "सभी उत्पाद कम कीमत पर",
      f1Li4: "नया कनेक्शन, री-फिटिंग और मरम्मत", f1Li5: "24 x 7 ग्राहक सहायता सेवा",
      f1KeyHead: "मुख्य जिम्मेदारियाँ",
      f1R1: "वितरण प्रबंधन: ग्राहकों और विक्रेताओं को उत्पादों के वितरण और डिलीवरी की देखरेख।",
      f1R2: "सप्लायर समन्वय: निर्माताओं, आपूर्तिकर्ताओं और साझेदारों के साथ संबंध बनाए रखना।",
      f1R3: "बिक्री और मार्केटिंग: नए बिक्री अवसर विकसित करना और ग्राहक नेटवर्क बढ़ाना।",
      f1R4: "ऑर्डर एवं ग्राहक संतुष्टि: विश्वसनीय सेवा और समय पर डिलीवरी के लिए ऑर्डर समन्वय।",
      f2Role: "संस्थापक एवं आयोजक", f2Small: "Jio और Dish TV", f2Call: "9994646304 अभी कॉल करें", f2H2: "संस्थापक एवं आयोजक",
      f2Intro: "ग्राहक संतुष्टि, व्यापार विकास और कुशल प्रबंधन पर केंद्रित शिक्षित और अनुभवी पेशेवर। DSK Agency के संस्थापक व आयोजक के रूप में व्यवसाय योजना और ग्राहक संबंधों में योगदान देते हैं।",
      f2KeyHead: "मुख्य जिम्मेदारियाँ और क्षमताएँ",
      f2R1: "व्यवसाय योजना और संगठनात्मक विकास।", f2R2: "ग्राहक सेवा और संबंध प्रबंधन।",
      f2R3: "टीम समन्वय और संचालन योजना।", f2R4: "समस्या समाधान और निर्णय लेना।",
      f2R5: "पेशेवर मार्गदर्शन और ग्राहक संतुष्टि।", f2R6: "पारदर्शी संवाद से विश्वास निर्माण।",
      secSolutions: "सुरक्षा एवं आईटी समाधान", secServices: "हमारी सेवाएँ", secCctvBrands: "CCTV ब्रांड और प्रकार",
      subCamTypes: "CCTV कैमरा प्रकार", subDishTypes: "Dish TV एवं सेट-टॉप बॉक्स प्रकार",
      secProducts: "उत्पाद और एक्सेसरीज़",
      priceLine: "💰 सभी उत्पाद कम कीमत पर। आज का रेट जानने के लिए \"कीमत पूछें\" पर टैप करें।",
      secBrands: "उपलब्ध Dish TV, d2h ब्रांड",
      brandsSub: "हर ब्रांड के लिए नया कनेक्शन, रिचार्ज सहायता, री-फिटिंग और मरम्मत।",
      secJio: "Jio Fiber, Jio SIM और सामग्री", jioSubConn: "Jio कनेक्शन",
      jioC1: "Jio Fiber ब्रॉडबैंड (नया कनेक्शन)", jioC2: "Jio सेट-टॉप बॉक्स (Jio Fiber TV)",
      jioC3: "नया Jio SIM और पोर्टिंग सहायता", jioC4: "नए MNP कनेक्शन", jioC5: "राउटर और Wi-Fi सेटअप, फॉल्ट सहायता",
      jioBtn: "💬 Jio Fiber के लिए पूछें", jioSubMat: "आवश्यक सामग्री एवं एक्सेसरीज़",
      jioDocsHead: "आवश्यक दस्तावेज़", jioDocsText: "पते के प्रमाण के लिए आधार कार्ड। कृपया फोन पर सही सूची की पुष्टि करें।",
      fAll: "सभी", fCctv: "CCTV", fIt: "नेटवर्क / आईटी", fDish: "Dish Tv / DTH", fTv: "LED TV",
      fJio: "Jio/MNP", fRepair: "मरम्मत / री-फिटिंग", fCare: "24x7 सहायता",
      pfCable: "केबल", pfDish: "डिश / DTH", pfRemote: "रिमोट", pfAccessory: "एक्सेसरीज़",
      enquire: "पूछताछ करें →", askPrice: "कीमत पूछें →",
      careBandH2: "🕒 24 x 7 ग्राहक सहायता", careBandP: "सिग्नल नहीं? कैमरा बंद? इंटरनेट बंद? कभी भी कॉल करें।",
      secPlaces: "हम कहाँ सेवा देते हैं",
      secHiw: "यह कैसे काम करता है",
      hiw1T: "1. कॉल करें", hiw1D: "अपनी ज़रूरत बताएँ",
      hiw2T: "2. विज़िट", hiw2D: "हम आपकी जगह जाँचते हैं",
      hiw3T: "3. कोटेशन", hiw3D: "कम कीमत, साफ बिल",
      hiw4T: "4. फिटिंग", hiw4D: "साफ़-सुथरा इंस्टॉलेशन",
      hiw5T: "5. सहायता", hiw5D: "24 x 7 मदद",
      secEnquiry: "WhatsApp पर पूछताछ भेजें",
      lblName: "आपका नाम", phName: "अपना नाम दर्ज करें",
      lblPhone: "मोबाइल नंबर", phPhone: "10 अंकों का मोबाइल नंबर",
      lblService: "आवश्यकता", lblPlace: "स्थान का प्रकार",
      lblMsg: "संदेश (वैकल्पिक)", phMsg: "अपनी समस्या या पता बताएँ",
      btnSendWa: "💬 WhatsApp पर भेजें",
      errName: "कृपया अपना नाम दर्ज करें।", errPhone: "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।",
      secContact: "संपर्क करें", lblRegAddr: "पंजीकृत पता:", lblShopTime: "दुकान का समय:", lblCareTime: "ग्राहक सहायता: 24 x 7",
      footQuick: "त्वरित लिंक", footHelp: "सहायता", footSocial: "सोशल मीडिया", footCall: "कॉल", footOtt: "OTT ऐप इंस्टॉलेशन",
      footCare: "24 x 7 ग्राहक सहायता", footFault: "🔧 खराबी की सूचना दें", footRefit: "🔁 री-फिटिंग अनुरोध",
      footNewConn: "📡 नया कनेक्शन", footEmail: "✉️ ईमेल करें", footAbout: "ℹ️ हमारे बारे में",
      footPrivacy: "📄 गोपनीयता नीति", footTerms: "📜 नियम एवं शर्तें",
      copyRight: "DSK Agency. सर्वाधिकार सुरक्षित।",
      aboutOwner: "मालिक", aboutHeroH2: "हमारे बारे में", aboutHeroP: "Jio, Dish TV, CCTV और नेटवर्क समाधान के लिए आपका विश्वसनीय साथी।",
      aboutWhoH2: "हम कौन हैं", aboutWhoP: "DSK Agency विरुथाचलम में घरों और व्यवसायों के लिए नेटवर्क, Dish TV और CCTV समाधान प्रदान करने वाला विश्वसनीय वितरक है।",
      aboutLi1: "Jio और Dish TV नया कनेक्शन एवं रिचार्ज", aboutLi2: "CCTV, नेटवर्क एवं सुरक्षा इंस्टॉलेशन",
      aboutLi3: "रिमोट सहित सभी उत्पाद उपलब्ध", aboutLi4: "आपके स्थान पर त्वरित सेवा", aboutLi5: "24 x 7 ग्राहक सहायता",
      aboutS1T: "Jio कनेक्शन", aboutS1P: "नया कनेक्शन, रिचार्ज और सहायता।",
      aboutS2T: "Dish TV", aboutS2P: "नया कनेक्शन, सेट-टॉप बॉक्स और रिमोट।",
      aboutS3T: "CCTV", aboutS3P: "कैमरा इंस्टॉलेशन और रखरखाव।",
      aboutS4T: "नेटवर्क सेटअप", aboutS4P: "घर और ऑफिस के लिए Wi-Fi और वायर्ड नेटवर्क।",
      aboutNum1: "वर्षों का अनुभव", aboutNum2: "संतुष्ट ग्राहक", aboutNum3: "सहायता",
      aboutCtaH2: "नया कनेक्शन या सेवा चाहिए?", aboutCtaP: "हमें कॉल करें या दुकान पर आएँ। हमें मदद करके खुशी होगी।",
      termsTitle: "नियम एवं शर्तें", termsUpdated: "अंतिम अपडेट: 18 अक्टूबर 2026",
      termsLead: "DSK Agency वेबसाइट या हमारी सेवाओं का उपयोग करके आप नीचे दी गई शर्तों से सहमत होते हैं।",
      t1H: "1. हमारी सेवाएँ", t1P: "DSK Agency CCTV, नेटवर्क, Dish TV / DTH, LED TV, Jio Fiber, Jio SIM, MNP, केबल, रिमोट, फिटिंग, री-फिटिंग और मरम्मत जैसी आईटी और सुरक्षा सेवाएँ प्रदान करता है।",
      t2H: "2. कीमतें और बिलिंग", t2L1: "दिखाई गई या फोन पर बताई गई कीमतें बिना पूर्व सूचना के बदल सकती हैं।", t2L2: "आपकी जगह और आवश्यकता जाँचने के बाद अंतिम कीमत तय की जाती है।", t2L3: "खरीद और सेवाओं के लिए GST बिल दिया जाता है।",
      t3H: "3. इंस्टॉलेशन और री-फिटिंग", t3L1: "ग्राहक द्वारा कोटेशन स्वीकार करने के बाद इंस्टॉलेशन किया जाता है।", t3L2: "ग्राहक को सुरक्षित पहुँच और आवश्यक बिजली आपूर्ति देनी होगी।", t3L3: "कोटेशन से अधिक केबल, सामग्री या श्रम का शुल्क ग्राहक की सहमति के बाद ही लिया जाएगा।",
      t4H: "4. नए कनेक्शन और दस्तावेज़", t4L1: "Jio, Dish TV और SIM कनेक्शन के लिए वैध पहचान व पते का प्रमाण (जैसे आधार कार्ड) आवश्यक है।", t4L2: "एक्टिवेशन सेवा प्रदाता की मंजूरी पर निर्भर करता है।", t4L3: "ग्राहक को सही और सच्ची जानकारी देनी होगी।",
      t5H: "5. वारंटी और रिटर्न", t5L1: "उत्पादों पर केवल निर्माता की वारंटी लागू होती है (जैसे CP Plus, Hikvision)।", t5L2: "पानी, बिजली गिरने, पावर सर्ज या गलत उपयोग से हुआ नुकसान कवर नहीं होता।", t5L3: "उपयोग किए गए, खोले गए या क्षतिग्रस्त उत्पाद वापस नहीं लिए जा सकते।",
      t6H: "6. रिचार्ज और तृतीय-पक्ष सेवाएँ", t6P: "रिचार्ज प्लान, चैनल पैक, OTT ऐप और नेटवर्क सेवाएँ Jio, Dish TV और अन्य कंपनियों द्वारा दी जाती हैं। उनके बदलावों के लिए हम ज़िम्मेदार नहीं हैं।",
      t7H: "7. ग्राहक सहायता", t7P: "हम फोन पर 24 x 7 ग्राहक सहायता देते हैं। विज़िट का समय स्थान और स्टाफ की उपलब्धता पर निर्भर करता है।",
      t8H: "8. दायित्व की सीमा", t8P: "नेटवर्क या बिजली विफलता या हमारे नियंत्रण से बाहर के कारणों से हुए नुकसान के लिए DSK Agency ज़िम्मेदार नहीं है।",
      t9H: "9. इन शर्तों में बदलाव", t9P: "हम कभी भी इन शर्तों को अपडेट कर सकते हैं। नवीनतम संस्करण हमेशा इस पृष्ठ पर उपलब्ध है।",
      t10H: "10. संपर्क करें",
      privTitle: "गोपनीयता नीति", privUpdated: "अंतिम अपडेट: 18 अक्टूबर 2026",
      privLead: "DSK Agency, विरुथाचलम (\"हम\") आपकी गोपनीयता का सम्मान करता है। यह पृष्ठ बताता है कि हम क्या जानकारी एकत्र करते हैं और उसका उपयोग कैसे करते हैं।",
      p1H: "1. हम कौन-सी जानकारी एकत्र करते हैं", p1L1: "आपका नाम और मोबाइल नंबर", p1L2: "आपका पता या स्थान का प्रकार (घर, दुकान, स्कूल आदि)", p1L3: "आपकी आवश्यक सेवा और संदेश", p1L4: "Jio या Dish TV कनेक्शन के लिए आवश्यक होने पर आधार कॉपी जैसे दस्तावेज़",
      p2H: "2. हम जानकारी का उपयोग कैसे करते हैं", p2L1: "आपकी पूछताछ का उत्तर देने और कीमत बताने के लिए", p2L2: "CCTV, Dish TV, Jio और नेटवर्क सेवाओं की फिटिंग व मरम्मत के लिए", p2L3: "नए कनेक्शन, SIM और MNP अनुरोध प्रोसेस करने के लिए", p2L4: "ग्राहक सेवा और सहायता प्रदान करने के लिए",
      p3H: "3. WhatsApp पूछताछ", p3P: "जब आप पूछताछ फॉर्म का उपयोग करते हैं, तो आपका विवरण जवाब देने के लिए हमारे WhatsApp नंबर पर भेजा जाता है। हम इसे इस वेबसाइट के किसी सर्वर पर संग्रहीत नहीं करते।",
      p4H: "4. जानकारी साझा करना", p4P: "हम आपकी व्यक्तिगत जानकारी नहीं बेचते। कनेक्शन सक्रिय करने या कानूनन आवश्यक होने पर ही इसे सेवा प्रदाता से साझा किया जाता है।",
      p5H: "5. दस्तावेज़ और डेटा सुरक्षा", p5P: "आपके दस्तावेज़ केवल आपके कनेक्शन या सेवा के लिए उपयोग किए जाते हैं और सुरक्षित रखे जाते हैं।",
      p6H: "6. तृतीय-पक्ष लिंक", p6P: "हमारी वेबसाइट Instagram, Facebook, WhatsApp, Google Maps और OTT ऐप्स से जुड़ती है। उनकी गोपनीयता नीतियों के लिए हम ज़िम्मेदार नहीं हैं।",
      p7H: "7. आपके अधिकार", p7P: "आप कभी भी हमसे संपर्क करके अपनी जानकारी सुधारने या हटाने का अनुरोध कर सकते हैं।",
      p8H: "8. संपर्क करें"
    },

    te: {
      langMenuHead: "భాషను ఎంచుకోండి",
      strip: "💰 తక్కువ ధర, ఉత్తమ సేవ | Low Price, Best Service 💰",
      brandTagline: "ఐటి & భద్రతా పరిష్కారాలు",
      navHome: "హోమ్", navFounders: "వ్యవస్థాపకులు", navSolutions: "పరిష్కారాలు", navServices: "సేవలు",
      navProducts: "ఉత్పత్తులు", navBrands: "బ్రాండ్‌లు", navJio: "Jio", navPlaces: "ప్రాంతాలు", navContact: "సంప్రదించండి",
      callNow: "ఇప్పుడే కాల్ చేయండి", backHome: "← హోమ్‌కి తిరిగి వెళ్లండి",
      heroLeft: "గొప్ప ఆలోచనలు<br>నిజమైన ఫలితాలుగా మారే చోటు",
      heroRight: "కనెక్ట్ • సురక్షితం • అభివృద్ధి<br>మీ టెక్నాలజీ భాగస్వామి",
      heroTag: "ఐటి & భద్రతా పరిష్కారాలు | Jio & Dish TV డిస్ట్రిబ్యూటర్",
      heroH1: "మీ భద్రతే మా ప్రాధాన్యత",
      heroSubSlogan: "తక్కువ ధర, ఉత్తమ సేవ",
      heroMotto: "స్మార్ట్ పరిష్కారాలు | సురక్షిత రేపు",
      heroCare: "🕒 24 x 7 కస్టమర్ కేర్ సేవ",
      statusChecking: "షాప్ సమయం తనిఖీ చేస్తోంది...",
      statusOpen: "🟢 షాప్ ఇప్పుడు తెరిచి ఉంది",
      statusClosed: "🔴 షాప్ ఇప్పుడు మూసి ఉంది, కానీ 24 x 7 కస్టమర్ కేర్ అందుబాటులో ఉంది",
      hoursText: "ఉదయం 9:00 - రాత్రి 8:00",
      whatsappBtn: "💬 WhatsApp",
      badgeLowPrice: "💰 తక్కువ ధర", badgeGst: "✅ GST బిల్", badgeFit: "🔧 ఫిట్టింగ్ & రీఫిట్టింగ్", badgeDoorstep: "🏠 డోర్‌స్టెప్ సేవ",
      f1Role: "వ్యవస్థాపకుడు & డిస్ట్రిబ్యూటర్", f1Small: "Jio మరియు Dish TV", f1Call: "కాల్ 7092660026", f1H2: "వ్యవస్థాపకుడు & డిస్ట్రిబ్యూటర్",
      f1Intro: "DSK Agency విరుధాచలంలో Jio మరియు Dish TV డిస్ట్రిబ్యూటర్ Sureshkumar D MA, B.Ed ఆధ్వర్యంలో నడుస్తోంది. మేము CCTV, నెట్‌వర్క్, డిష్, LED TV, Jio కనెక్షన్లు మరియు కేబుళ్లు, సెట్-టాప్ బాక్స్‌లు, రిమోట్‌లను తక్కువ ధరకు అందిస్తాము.",
      f1Li1: "Jio మరియు Dish TV డిస్ట్రిబ్యూటర్", f1Li2: "CCTV, నెట్‌వర్క్ మరియు ఐటి పరిష్కారాలు", f1Li3: "అన్ని ఉత్పత్తులు తక్కువ ధరలో",
      f1Li4: "కొత్త కనెక్షన్, రీఫిట్టింగ్ & మరమ్మత్తు", f1Li5: "24 x 7 కస్టమర్ కేర్ సేవ",
      f1KeyHead: "ప్రధాన బాధ్యతలు",
      f1R1: "పంపిణీ నిర్వహణ: వినియోగదారులకు మరియు రిటైలర్లకు ఉత్పత్తుల పంపిణీని పర్యవేక్షిస్తారు.",
      f1R2: "సరఫరాదారుల సమన్వయం: తయారీదారులు మరియు భాగస్వాములతో సంబంధాలను కొనసాగిస్తారు.",
      f1R3: "విక్రయాలు & మార్కెటింగ్: కొత్త వ్యాపార అవకాశాలను పెంపొందిస్తారు.",
      f1R4: "ఆర్డర్ & కస్టమర్ సంతృప్తి: సమయానికి డెలివరీ మరియు నమ్మకమైన సేవను అందిస్తారు.",
      f2Role: "వ్యవస్థాపకుడు & ఆర్గనైజర్", f2Small: "Jio మరియు Dish TV", f2Call: "9994646304 ఇప్పుడే కాల్ చేయండి", f2H2: "వ్యవస్థాపకుడు & ఆర్గనైజర్",
      f2Intro: "కస్టమర్ సంతృప్తి, వ్యాపార అభివృద్ధి మరియు సమర్థవంతమైన నిర్వహణలో అనుభవజ్ఞులు. DSK Agency వ్యవస్థాపకుడు & ఆర్గనైజర్‌గా ప్రణాళిక మరియు కస్టమర్ సంబంధాలలో కీలక పాత్ర పోషిస్తారు.",
      f2KeyHead: "ప్రధాన బాధ్యతలు & బలాలు",
      f2R1: "వ్యాపార ప్రణాళిక మరియు సంస్థాగత అభివృద్ధి.", f2R2: "కస్టమర్ సేవ మరియు సంబంధాల నిర్వహణ.",
      f2R3: "బృంద సమన్వయం మరియు కార్యాచరణ ప్రణాళిక.", f2R4: "సమస్య పరిష్కారం మరియు నిర్ణయం తీసుకోవడం.",
      f2R5: "వృత్తిపరమైన మార్గదర్శకత్వం మరియు కస్టమర్ సంతృప్తి.", f2R6: "పారదర్శక సంభాషణ ద్వారా నమ్మకాన్ని నిర్మించడం.",
      secSolutions: "భద్రత & ఐటి పరిష్కారాలు", secServices: "మా సేవలు", secCctvBrands: "CCTV బ్రాండ్‌లు & రకాలు",
      subCamTypes: "CCTV కెమెరా రకాలు", subDishTypes: "Dish TV & సెట్-టాప్ బాక్స్ రకాలు",
      secProducts: "ఉత్పత్తులు & యాక్సెసరీలు",
      priceLine: "💰 అన్ని ఉత్పత్తులు తక్కువ ధరకు. నేటి ధర కోసం \"ధర అడగండి\" నొక్కండి.",
      secBrands: "అందుబాటులో ఉన్న Dish TV, d2h బ్రాండ్‌లు",
      brandsSub: "ప్రతి బ్రాండ్‌కు కొత్త కనెక్షన్, రీఛార్జ్ సహాయం, రీఫిట్టింగ్ మరియు మరమ్మత్తు.",
      secJio: "Jio Fiber, Jio SIM & మెటీరియల్స్", jioSubConn: "Jio కనెక్షన్లు",
      jioC1: "Jio Fiber బ్రాడ్‌బ్యాండ్ (కొత్త కనెక్షన్)", jioC2: "Jio సెట్-టాప్ బాక్స్ (Jio Fiber TV)",
      jioC3: "కొత్త Jio SIM మరియు పోర్టింగ్ సహాయం", jioC4: "కొత్త MNP కనెక్షన్లు", jioC5: "రౌటర్, Wi-Fi సెటప్ మరియు ఫాల్ట్ సపోర్ట్",
      jioBtn: "💬 Jio Fiber గురించి అడగండి", jioSubMat: "అవసరమైన మెటీరియల్స్ & యాక్సెసరీలు",
      jioDocsHead: "అవసరమైన పత్రాలు", jioDocsText: "చిరునామా రుజువు కోసం ఆధార్ కార్డ్. దయచేసి ఫోన్ ద్వారా ఖచ్చితమైన జాబితాను నిర్ధారించుకోండి.",
      fAll: "అన్నీ", fCctv: "CCTV", fIt: "నెట్‌వర్క్ / ఐటి", fDish: "Dish Tv / DTH", fTv: "LED TV",
      fJio: "Jio/MNP", fRepair: "మరమ్మత్తు / రీఫిట్టింగ్", fCare: "24x7 కేర్",
      pfCable: "కేబుళ్లు", pfDish: "డిష్ / DTH", pfRemote: "రిమోట్‌లు", pfAccessory: "యాక్సెసరీలు",
      enquire: "విచారించండి →", askPrice: "ధర అడగండి →",
      careBandH2: "🕒 24 x 7 కస్టమర్ కేర్", careBandP: "సిగ్నల్ లేదా? కెమెరా పనిచేయడం లేదా? ఇంటర్నెట్ ఆగిపోయిందా? ఎప్పుడైనా కాల్ చేయండి.",
      secPlaces: "మేము సేవ చేసే ప్రాంతాలు", secHiw: "ఇది ఎలా పనిచేస్తుంది",
      hiw1T: "1. కాల్", hiw1D: "మీ అవసరాన్ని చెప్పండి",
      hiw2T: "2. సందర్శన", hiw2D: "మేము మీ స్థలాన్ని తనిఖీ చేస్తాము",
      hiw3T: "3. కోట్", hiw3D: "తక్కువ ధర, స్పష్టమైన బిల్లు",
      hiw4T: "4. ఫిట్టింగ్", hiw4D: "నీట్ ఇన్‌స్టాలేషన్",
      hiw5T: "5. మద్దతు", hiw5D: "24 x 7 సహాయం",
      secEnquiry: "WhatsApp‌లో విచారణ పంపండి",
      lblName: "మీ పేరు", phName: "మీ పేరును నమోదు చేయండి",
      lblPhone: "మొబైల్ నంబర్", phPhone: "10 అంకెల మొబైల్ నంబర్",
      lblService: "అవసరం", lblPlace: "స్థలం రకం",
      lblMsg: "సందేశం (ఐచ్ఛికం)", phMsg: "మీ సమస్య లేదా చిరునామాను చెప్పండి",
      btnSendWa: "💬 WhatsApp‌లో పంపండి",
      errName: "దయచేసి మీ పేరును నమోదు చేయండి.", errPhone: "దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్ నమోదు చేయండి.",
      secContact: "సంప్రదించండి", lblRegAddr: "నమోదిత చిరునామా:", lblShopTime: "షాప్ సమయం:", lblCareTime: "కస్టమర్ కేర్: 24 x 7",
      footQuick: "త్వరిత లింక్‌లు", footHelp: "సహాయం", footSocial: "సోషల్ మీడియా", footCall: "కాల్", footOtt: "OTT యాప్‌ల ఇన్‌స్టాలేషన్",
      footCare: "24 x 7 కస్టమర్ కేర్", footFault: "🔧 లోపాన్ని నివేదించండి", footRefit: "🔁 రీఫిట్టింగ్ అభ్యర్థన",
      footNewConn: "📡 కొత్త కనెక్షన్", footEmail: "✉️ ఇమెయిల్ చేయండి", footAbout: "ℹ️ మా గురించి",
      footPrivacy: "📄 గోప్యతా విధానం", footTerms: "📜 నిబంధనలు & షరతులు",
      copyRight: "DSK Agency. అన్ని హక్కులు ప్రత్యేకించబడినవి.",
      aboutOwner: "యజమాని", aboutHeroH2: "మా గురించి", aboutHeroP: "Jio, Dish TV, CCTV మరియు నెట్‌వర్క్ పరిష్కారాలకు మీ నమ్మకమైన భాగస్వామి.",
      aboutWhoH2: "మేము ఎవరు", aboutWhoP: "DSK Agency విరుధాచలంలో ఇళ్లు మరియు వ్యాపారాలకు నెట్‌వర్క్, Dish TV మరియు CCTV పరిష్కారాలను అందించే నమ్మకమైన డిస్ట్రిబ్యూటర్.",
      aboutLi1: "Jio మరియు Dish TV కొత్త కనెక్షన్లు & రీఛార్జ్", aboutLi2: "CCTV, నెట్‌వర్క్ మరియు భద్రతా ఇన్‌స్టాలేషన్",
      aboutLi3: "రిమోట్‌లతో సహా అన్ని ఉత్పత్తులు అందుబాటులో", aboutLi4: "మీ స్థలంలోనే వేగవంతమైన సేవ", aboutLi5: "24 x 7 కస్టమర్ సపోర్ట్",
      aboutS1T: "Jio కనెక్షన్లు", aboutS1P: "కొత్త కనెక్షన్, రీఛార్జ్ మరియు మద్దతు.",
      aboutS2T: "Dish TV", aboutS2P: "కొత్త కనెక్షన్, సెట్-టాప్ బాక్స్ మరియు రిమోట్‌లు.",
      aboutS3T: "CCTV", aboutS3P: "కెమెరా ఇన్‌స్టాలేషన్ మరియు నిర్వహణ.",
      aboutS4T: "నెట్‌వర్క్ సెటప్", aboutS4P: "ఇల్లు మరియు ఆఫీసు కోసం Wi-Fi & వైర్డ్ నెట్‌వర్క్.",
      aboutNum1: "సంవత్సరాల అనుభవం", aboutNum2: "సంతోషకరమైన కస్టమర్లు", aboutNum3: "మద్దతు",
      aboutCtaH2: "కొత్త కనెక్షన్ లేదా సేవ కావాలా?", aboutCtaP: "మాకు కాల్ చేయండి లేదా షాప్‌కు రండి. సహాయం చేయడానికి సంతోషిస్తాము.",
      termsTitle: "నిబంధనలు & షరతులు", termsUpdated: "చివరిగా నవీకరించబడింది: 18 అక్టోబర్ 2026",
      termsLead: "DSK Agency వెబ్‌సైట్ లేదా మా సేవలను ఉపయోగించడం ద్వారా మీరు ఈ క్రింది నిబంధనలకు అంగీకరిస్తున్నారు.",
      t1H: "1. మా సేవలు", t1P: "DSK Agency CCTV, నెట్‌వర్క్, Dish TV / DTH, LED TV, Jio Fiber, Jio SIM, MNP, కేబుళ్లు, రిమోట్‌లు, ఫిట్టింగ్, రీఫిట్టింగ్ మరియు మరమ్మత్తు సేవలను అందిస్తుంది.",
      t2H: "2. ధరలు మరియు బిల్లింగ్", t2L1: "చూపిన లేదా ఫోన్‌లో చెప్పిన ధరలు ముందస్తు నోటీసు లేకుండా మారవచ్చు.", t2L2: "మీ స్థలం మరియు అవసరాన్ని తనిఖీ చేసిన తర్వాత తుది ధర నిర్ధారించబడుతుంది.", t2L3: "కొనుగోళ్లు మరియు సేవలకు GST బిల్లు అందించబడుతుంది.",
      t3H: "3. ఇన్‌స్టాలేషన్ మరియు రీఫిట్టింగ్", t3L1: "కస్టమర్ కోట్‌కు అంగీకరించిన తర్వాతే ఇన్‌స్టాలేషన్ చేయబడుతుంది.", t3L2: "కస్టమర్ సురక్షిత ప్రవేశం మరియు అవసరమైన విద్యుత్ సరఫరాను అందించాలి.", t3L3: "కోట్‌కు మించిన అదనపు కేబుల్ లేదా మెటీరియల్ ఖర్చులు కస్టమర్ అంగీకారం తర్వాతే వసూలు చేయబడతాయి.",
      t4H: "4. కొత్త కనెక్షన్లు మరియు పత్రాలు", t4L1: "Jio, Dish TV మరియు SIM కనెక్షన్లకు చెల్లుబాటు అయ్యే గుర్తింపు మరియు చిరునామా రుజువు (ఆధార్ కార్డ్) అవసరం.", t4L2: "యాక్టివేషన్ సర్వీస్ ప్రొవైడర్ ఆమోదంపై ఆధారపడి ఉంటుంది.", t4L3: "కస్టమర్ సరైన మరియు నిజమైన వివరాలను ఇవ్వాలి.",
      t5H: "5. వారంటీ మరియు రిటర్న్స్", t5L1: "ఉత్పత్తులకు తయారీదారు వారంటీ మాత్రమే వర్తిస్తుంది (ఉదా: CP Plus, Hikvision).", t5L2: "నీరు, మెరుపు, పవర్ సర్జ్ లేదా తప్పుడు వినియోగం వల్ల జరిగే నష్టాలు కవర్ కావు.", t5L3: "ఉపయోగించిన, తెరిచిన లేదా పాడైన ఉత్పత్తులను తిరిగి తీసుకోబడవు.",
      t6H: "6. రీఛార్జ్ మరియు తృతీయ-పక్ష సేవలు", t6P: "రీఛార్జ్ ప్లాన్‌లు, ఛానల్ ప్యాక్‌లు, OTT యాప్‌లు మరియు నెట్‌వర్క్ సేవలు Jio, Dish TV మరియు ఇతర కంపెనీల ద్వారా అందించబడతాయి. వాటి మార్పులకు మేము బాధ్యత వహించము.",
      t7H: "7. కస్టమర్ కేర్", t7P: "మేము ఫోన్ ద్వారా 24 x 7 కస్టమర్ కేర్ అందిస్తాము. విజిట్ సమయం ప్రాంతం మరియు సిబ్బంది లభ్యతపై ఆధారపడి ఉంటుంది.",
      t8H: "8. బాధ్యత పరిమితి", t8P: "నెట్‌వర్క్ లోపం, విద్యుత్ వైఫల్యం లేదా మా నియంత్రణకు మించిన కారణాల వల్ల కలిగే నష్టాలకు DSK Agency బాధ్యత వహించదు.",
      t9H: "9. ఈ నిబంధనలలో మార్పులు", t9P: "మేము ఎప్పుడైనా ఈ నిబంధనలను నవీకరించవచ్చు. తాజా వెర్షన్ ఎల్లప్పుడూ ఈ పేజీలో ఉంటుంది.",
      t10H: "10. సంప్రదించండి",
      privTitle: "గోప్యతా విధానం", privUpdated: "చివరిగా నవీకరించబడింది: 18 అక్టోబర్ 2026",
      privLead: "DSK Agency, విరుధాచలం (\"మేము\") మీ గోప్యతను గౌరవిస్తుంది. మేము సేకరించే సమాచారం మరియు దాన్ని ఎలా ఉపయోగిస్తామో ఈ పేజీ వివరిస్తుంది.",
      p1H: "1. మేము సేకరించే సమాచారం", p1L1: "మీ పేరు మరియు మొబైల్ నంబర్", p1L2: "మీ చిరునామా లేదా స్థలం రకం (ఇల్లు, షాప్, పాఠశాల మొదలైనవి)", p1L3: "మీకు అవసరమైన సేవ మరియు పంపిన సందేశం", p1L4: "Jio లేదా Dish TV కనెక్షన్ కోసం అవసరమైనప్పుడు మాత్రమే ఆధార్ కాపీ వంటి పత్రాలు",
      p2H: "2. సమాచారాన్ని మేము ఎలా ఉపయోగిస్తాము", p2L1: "మీ విచారణకు సమాధానం ఇచ్చి ధర కోట్ ఇవ్వడానికి", p2L2: "CCTV, Dish TV, Jio మరియు నెట్‌వర్క్ సేవలను ఇన్‌స్టాల్ లేదా మరమ్మత్తు చేయడానికి", p2L3: "కొత్త కనెక్షన్లు, SIM మరియు MNP అభ్యర్థనలను ప్రాసెస్ చేయడానికి", p2L4: "కస్టమర్ కేర్ మరియు మద్దతు అందించడానికి",
      p3H: "3. WhatsApp విచారణ", p3P: "మీరు విచారణ ఫారం ఉపయోగించినప్పుడు, సమాధానం ఇవ్వడానికి మీ వివరాలు మా WhatsApp నంబర్‌కు పంపబడతాయి. మేము వాటిని ఏ సర్వర్‌లోనూ నిల్వ చేయము.",
      p4H: "4. సమాచార భాగస్వామ్యం", p4P: "మేము మీ వ్యక్తిగత సమాచారాన్ని విక్రయించము. కనెక్షన్ యాక్టివేషన్ కోసం లేదా చట్టం ప్రకారం అవసరమైనప్పుడు మాత్రమే పంచుతాము.",
      p5H: "5. పత్రాలు మరియు డేటా భద్రత", p5P: "మీరు ఇచ్చిన పత్రాలు మీ కనెక్షన్ లేదా సేవకు మాత్రమే ఉపయోగించబడతాయి మరియు సురక్షితంగా ఉంచబడతాయి.",
      p6H: "6. తృతీయ-పక్ష లింక్‌లు", p6P: "మా వెబ్‌సైట్ Instagram, Facebook, WhatsApp, Google Maps మరియు OTT యాప్‌లకు లింక్ చేస్తుంది. వాటి గోప్యతా పద్ధతులకు మేము బాధ్యత వహించము.",
      p7H: "7. మీ హక్కులు", p7P: "మీ సమాచారాన్ని సరిచేయడానికి లేదా తొలగించడానికి ఎప్పుడైనా మమ్మల్ని సంప్రదించవచ్చు.",
      p8H: "8. సంప్రదించండి"
    },

    ml: {
      langMenuHead: "ഭാഷ തിരഞ്ഞെടുക്കുക",
      strip: "💰 കുറഞ്ഞ വില, മികച്ച സേവനം | Low Price, Best Service 💰",
      brandTagline: "ഐടി & സുരക്ഷാ പരിഹാരങ്ങൾ",
      navHome: "ഹോം", navFounders: "സ്ഥാപകർ", navSolutions: "പരിഹാരങ്ങൾ", navServices: "സേവനങ്ങൾ",
      navProducts: "ഉൽപ്പന്നങ്ങൾ", navBrands: "ബ്രാൻഡുകൾ", navJio: "Jio", navPlaces: "സ്ഥലങ്ങൾ", navContact: "ബന്ധപ്പെടുക",
      callNow: "ഇപ്പോൾ വിളിക്കുക", backHome: "← ഹോമിലേക്ക് മടങ്ങുക",
      heroLeft: "മികച്ച ആശയങ്ങൾ<br>യഥാർത്ഥ ഫലങ്ങളാകുന്ന ഇടം",
      heroRight: "കണക്റ്റ് • സുരക്ഷിതമാക്കുക • വളരുക<br>നിങ്ങളുടെ ടെക്നോളജി പങ്കാളി",
      heroTag: "ഐടി & സുരക്ഷാ പരിഹാരങ്ങൾ | Jio & Dish TV വിതരണക്കാരൻ",
      heroH1: "നിങ്ങളുടെ സുരക്ഷ, ഞങ്ങളുടെ മുൻഗണന",
      heroSubSlogan: "കുറഞ്ഞ വില, മികച്ച സേവനം",
      heroMotto: "സ്മാർട്ട് പരിഹാരങ്ങൾ | സുരക്ഷിതമായ നാളെ",
      heroCare: "🕒 24 x 7 കസ്റ്റമർ കെയർ സേവനം",
      statusChecking: "കടയുടെ സമയം പരിശോധിക്കുന്നു...",
      statusOpen: "🟢 കട ഇപ്പോൾ തുറന്നിരിക്കുന്നു",
      statusClosed: "🔴 കട ഇപ്പോൾ അടച്ചിരിക്കുന്നു, എന്നാൽ 24 x 7 കസ്റ്റമർ കെയർ ലഭ്യമാണ്",
      hoursText: "രാവിലെ 9:00 - രാത്രി 8:00",
      whatsappBtn: "💬 WhatsApp",
      badgeLowPrice: "💰 കുറഞ്ഞ വില", badgeGst: "✅ GST ബിൽ", badgeFit: "🔧 ഫിറ്റിംഗ് & റീഫിറ്റിംഗ്", badgeDoorstep: "🏠 ഡോർസ്റ്റെപ്പ് സേവനം",
      f1Role: "സ്ഥാപകൻ & വിതരണക്കാരൻ", f1Small: "Jio & Dish TV", f1Call: "വിളിക്കുക 7092660026", f1H2: "സ്ഥാപകൻ & വിതരണക്കാരൻ",
      f1Intro: "DSK Agency വിരുദ്ധാചലത്തിലെ Jio & Dish TV വിതരണക്കാരനായ Sureshkumar D MA, B.Ed ആണ് നടത്തുന്നത്. CCTV, നെറ്റ്‌വർക്ക്, ഡിഷ്, LED TV, Jio കണക്ഷനുകൾ, കേബിളുകൾ, സെറ്റ്-ടോപ്പ് ബോക്സുകൾ, റിമോട്ടുകൾ എന്നിവ കുറഞ്ഞ വിലയിൽ നൽകുന്നു.",
      f1Li1: "Jio & Dish TV വിതരണക്കാരൻ", f1Li2: "CCTV, നെറ്റ്‌വർക്ക് & ഐടി പരിഹാരങ്ങൾ", f1Li3: "എല്ലാ ഉൽപ്പന്നങ്ങളും കുറഞ്ഞ വിലയിൽ",
      f1Li4: "പുതിയ കണക്ഷൻ, റീഫിറ്റിംഗ് & അറ്റകുറ്റപ്പണി", f1Li5: "24 x 7 കസ്റ്റമർ കെയർ സേവനം",
      f1KeyHead: "പ്രധാന ഉത്തരവാദിത്തങ്ങൾ",
      f1R1: "വിതരണ മാനേജ്മെന്റ്: ഉപഭോക്താക്കൾക്കും വ്യാപാരികൾക്കും ഉൽപ്പന്നങ്ങളുടെ വിതരണം മേൽനോട്ടം വഹിക്കുന്നു.",
      f1R2: "സപ്ലയർ ഏകോപനം: നിർമ്മാതാക്കളുമായും പങ്കാളികളുമായും ബന്ധം നിലനിർത്തുന്നു.",
      f1R3: "സെയിൽസ് & മാർക്കറ്റിംഗ്: പുതിയ വിൽപ്പന അവസരങ്ങൾ സൃഷ്ടിക്കുകയും നെറ്റ്‌വർക്ക് വികസിപ്പിക്കുകയും ചെയ്യുന്നു.",
      f1R4: "ഓർഡർ & സംതൃപ്തി: വിശ്വസനീയമായ സേവനവും സമയബന്ധിതമായ ഡെലിവറിയും ഉറപ്പാക്കുന്നു.",
      f2Role: "സ്ഥാപകൻ & സംഘാടകൻ", f2Small: "Jio & Dish TV", f2Call: "9994646304 ഇപ്പോൾ വിളിക്കുക", f2H2: "സ്ഥാപകൻ & സംഘാടകൻ",
      f2Intro: "ഉപഭോക്തൃ സംതൃപ്തിയിലും ബിസിനസ് വികസനത്തിലും കാര്യക്ഷമമായ മാനേജ്‌മെന്റിലും പരിചയസമ്പന്നൻ. DSK Agency-യുടെ സ്ഥാപകൻ & സംഘാടകനായി പ്രവർത്തിക്കുന്നു.",
      f2KeyHead: "പ്രധാന ഉത്തരവാദിത്തങ്ങളും ശക്തികളും",
      f2R1: "ബിസിനസ് പ്ലാനിംഗും സ്ഥാപന വികസനവും.", f2R2: "കസ്റ്റമർ സർവീസും ബന്ധ മാനേജ്മെന്റും.",
      f2R3: "ടീം ഏകോപനവും പ്രവർത്തന ആസൂത്രണവും.", f2R4: "പ്രശ്നപരിഹാരവും തീരുമാനമെടുക്കലും.",
      f2R5: "പ്രൊഫഷണൽ മാർഗ്ഗനിർദ്ദേശവും സംതൃപ്തിയും.", f2R6: "സുതാര്യമായ ആശയവിനിമയത്തിലൂടെ വിശ്വാസം നേടൽ.",
      secSolutions: "സുരക്ഷ & ഐടി പരിഹാരങ്ങൾ", secServices: "ഞങ്ങളുടെ സേവനങ്ങൾ", secCctvBrands: "CCTV ബ്രാൻഡുകളും തരങ്ങളും",
      subCamTypes: "CCTV ക്യാമറ തരങ്ങൾ", subDishTypes: "Dish TV & സെറ്റ്-ടോപ്പ് ബോക്സ് തരങ്ങൾ",
      secProducts: "ഉൽപ്പന്നങ്ങളും ആക്സസറികളും",
      priceLine: "💰 എല്ലാ ഉൽപ്പന്നങ്ങളും കുറഞ്ഞ വിലയിൽ. ഇന്നത്തെ വില അറിയാൻ \"വില ചോദിക്കുക\" അമർത്തുക.",
      secBrands: "ലഭ്യമായ Dish TV, d2h ബ്രാൻഡുകൾ",
      brandsSub: "എല്ലാ ബ്രാൻഡുകൾക്കും പുതിയ കണക്ഷൻ, റീചാർജ് സഹായം, റീഫിറ്റിംഗ് & അറ്റകുറ്റപ്പണി.",
      secJio: "Jio Fiber, Jio SIM & സാമഗ്രികൾ", jioSubConn: "Jio കണക്ഷനുകൾ",
      jioC1: "Jio Fiber ബ്രോഡ്ബാൻഡ് (പുതിയ കണക്ഷൻ)", jioC2: "Jio സെറ്റ്-ടോപ്പ് ബോക്സ് (Jio Fiber TV)",
      jioC3: "പുതിയ Jio SIM & പോർട്ടിംഗ് സഹായം", jioC4: "പുതിയ MNP കണക്ഷനുകൾ", jioC5: "റൂട്ടർ, Wi-Fi സജ്ജീകരണം, തകരാർ സഹായം",
      jioBtn: "💬 Jio Fiber ചോദിക്കുക", jioSubMat: "ആവശ്യമായ സാമഗ്രികളും ആക്സസറികളും",
      jioDocsHead: "ആവശ്യമായ രേഖകൾ", jioDocsText: "വിലാസ തെളിവിനായി ആധാർ കാർഡ്. കൃത്യമായ പട്ടിക ഫോണിൽ ഉറപ്പാക്കുക.",
      fAll: "എല്ലാം", fCctv: "CCTV", fIt: "നെറ്റ്‌വർക്ക് / ഐടി", fDish: "Dish Tv / DTH", fTv: "LED TV",
      fJio: "Jio/MNP", fRepair: "അറ്റകുറ്റപ്പണി / റീഫിറ്റിംഗ്", fCare: "24x7 സേവനം",
      pfCable: "കേബിളുകൾ", pfDish: "ഡിഷ് / DTH", pfRemote: "റിമോട്ടുകൾ", pfAccessory: "ആക്സസറികൾ",
      enquire: "അന്വേഷിക്കുക →", askPrice: "വില ചോദിക്കുക →",
      careBandH2: "🕒 24 x 7 കസ്റ്റമർ കെയർ", careBandP: "സിഗ്നൽ ഇല്ലേ? ക്യാമറ ഓഫ് ആണോ? ഇന്റർനെറ്റ് ഇല്ലേ? എപ്പോൾ വേണമെങ്കിലും വിളിക്കൂ.",
      secPlaces: "ഞങ്ങൾ സേവനം നൽകുന്ന സ്ഥലങ്ങൾ", secHiw: "ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു",
      hiw1T: "1. വിളിക്കുക", hiw1D: "നിങ്ങളുടെ ആവശ്യം പറയുക",
      hiw2T: "2. സന്ദർശനം", hiw2D: "ഞങ്ങൾ നിങ്ങളുടെ സ്ഥലം പരിശോധിക്കും",
      hiw3T: "3. ക്വോട്ട്", hiw3D: "കുറഞ്ഞ വില, വ്യക്തമായ ബിൽ",
      hiw4T: "4. ഫിറ്റിംഗ്", hiw4D: "വൃത്തിയുള്ള ഇൻസ്റ്റാളേഷൻ",
      hiw5T: "5. പിന്തുണ", hiw5D: "24 x 7 സഹായം",
      secEnquiry: "WhatsApp-ൽ അന്വേഷണം അയയ്ക്കുക",
      lblName: "നിങ്ങളുടെ പേര്", phName: "നിങ്ങളുടെ പേര് നൽകുക",
      lblPhone: "മൊബൈൽ നമ്പർ", phPhone: "10 അക്ക മൊബൈൽ നമ്പർ",
      lblService: "ആവശ്യം", lblPlace: "സ്ഥലത്തിന്റെ തരം",
      lblMsg: "സന്ദേശം (ഓപ്ഷണൽ)", phMsg: "നിങ്ങളുടെ പ്രശ്നമോ വിലാസമോ നൽകുക",
      btnSendWa: "💬 WhatsApp-ൽ അയയ്ക്കുക",
      errName: "ദയവായി നിങ്ങളുടെ പേര് നൽകുക.", errPhone: "ദയവായി ശരിയായ 10 അക്ക മൊബൈൽ നമ്പർ നൽകുക.",
      secContact: "ഞങ്ങളെ ബന്ധപ്പെടുക", lblRegAddr: "രജിസ്റ്റർ ചെയ്ത വിലാസം:", lblShopTime: "കട സമയം:", lblCareTime: "കസ്റ്റമർ കെയർ: 24 x 7",
      footQuick: "ദ്രുത ലിങ്കുകൾ", footHelp: "സഹായം", footSocial: "സോഷ്യൽ മീഡിയ", footCall: "വിളിക്കുക", footOtt: "OTT ആപ്പ് ഇൻസ്റ്റാളേഷൻ",
      footCare: "24 x 7 കസ്റ്റമർ കെയർ", footFault: "🔧 തകരാർ അറിയിക്കുക", footRefit: "🔁 റീഫിറ്റിംഗ് അഭ്യർത്ഥന",
      footNewConn: "📡 പുതിയ കണക്ഷൻ", footEmail: "✉️ ഇമെയിൽ ചെയ്യുക", footAbout: "ℹ️ ഞങ്ങളെക്കുറിച്ച്",
      footPrivacy: "📄 സ്വകാര്യതാ നയം", footTerms: "📜 നിബന്ധനകളും വ്യവസ്ഥകളും",
      copyRight: "DSK Agency. എല്ലാ അവകാശങ്ങളും നിക്ഷിപ്തം.",
      aboutOwner: "ഉടമ", aboutHeroH2: "ഞങ്ങളെക്കുറിച്ച്", aboutHeroP: "Jio, Dish TV, CCTV & നെറ്റ്‌വർക്ക് പരിഹാരങ്ങൾക്കുള്ള നിങ്ങളുടെ വിശ്വസ്ത പങ്കാളി.",
      aboutWhoH2: "ഞങ്ങൾ ആരാണ്", aboutWhoP: "DSK Agency വിരുദ്ധാചലത്തിലെ വീടുകൾക്കും ബിസിനസുകൾക്കും നെറ്റ്‌വർക്ക്, Dish TV, CCTV സേവനങ്ങൾ നൽകുന്ന വിശ്വസ്ത വിതരണക്കാരനാണ്.",
      aboutLi1: "Jio, Dish TV പുതിയ കണക്ഷനുകളും റീചാർജും", aboutLi2: "CCTV, നെറ്റ്‌വർക്ക് & സുരക്ഷാ ഇൻസ്റ്റാളേഷൻ",
      aboutLi3: "റിമോട്ടുകൾ ഉൾപ്പെടെ എല്ലാ ഉൽപ്പന്നങ്ങളും ലഭ്യം", aboutLi4: "നിങ്ങളുടെ സ്ഥലത്ത് വേഗത്തിലുള്ള സേവനം", aboutLi5: "24 x 7 കസ്റ്റമർ സപ്പോർട്ട്",
      aboutS1T: "Jio കണക്ഷനുകൾ", aboutS1P: "പുതിയ കണക്ഷൻ, റീചാർജ്, പിന്തുണ.",
      aboutS2T: "Dish TV", aboutS2P: "പുതിയ കണക്ഷൻ, സെറ്റ്-ടോപ്പ് ബോക്സ്, റിമോട്ടുകൾ.",
      aboutS3T: "CCTV", aboutS3P: "ക്യാമറ ഇൻസ്റ്റാളേഷനും പരിപാലനവും.",
      aboutS4T: "നെറ്റ്‌വർക്ക് സെറ്റപ്പ്", aboutS4P: "വീടിനും ഓഫീസിനും Wi-Fi & വയർഡ് നെറ്റ്‌വർക്ക്.",
      aboutNum1: "വർഷത്തെ പരിചയം", aboutNum2: "സന്തുഷ്ടരായ ഉപഭോക്താക്കൾ", aboutNum3: "പിന്തുണ",
      aboutCtaH2: "പുതിയ കണക്ഷനോ സേവനമോ വേണോ?", aboutCtaP: "ഞങ്ങളെ വിളിക്കുകയോ കട സന്ദർശിക്കുകയോ ചെയ്യുക.",
      termsTitle: "നിബന്ധനകളും വ്യവസ്ഥകളും", termsUpdated: "അവസാനം പുതുക്കിയത്: 18 ഒക്ടോബർ 2026",
      termsLead: "DSK Agency വെബ്‌സൈറ്റോ സേവനങ്ങളോ ഉപയോഗിക്കുന്നതിലൂടെ താഴെയുള്ള നിബന്ധനകൾ നിങ്ങൾ അംഗീകരിക്കുന്നു.",
      t1H: "1. ഞങ്ങളുടെ സേവനങ്ങൾ", t1P: "DSK Agency CCTV, നെറ്റ്‌വർക്ക്, Dish TV / DTH, LED TV, Jio Fiber, Jio SIM, MNP, കേബിളുകൾ, റിമോട്ടുകൾ, ഫിറ്റിംഗ്, റീഫിറ്റിംഗ്, അറ്റകുറ്റപ്പണി സേവനങ്ങൾ നൽകുന്നു.",
      t2H: "2. വിലകളും ബില്ലിംഗും", t2L1: "കാണിക്കുന്നതോ ഫോണിൽ പറയുന്നതോ ആയ വിലകൾ മുന്നറിയിപ്പില്ലാതെ മാറാം.", t2L2: "സ്ഥലവും ആവശ്യവും പരിശോധിച്ച ശേഷമാണ് അന്തിമ വില ഉറപ്പിക്കുക.", t2L3: "വാങ്ങലുകൾക്കും സേവനങ്ങൾക്കും GST ബിൽ നൽകും.",
      t3H: "3. ഇൻസ്റ്റാളേഷനും റീഫിറ്റിംഗും", t3L1: "ഉപഭോക്താവ് ക്വോട്ട് അംഗീകരിച്ച ശേഷമേ ഇൻസ്റ്റാളേഷൻ നടത്തൂ.", t3L2: "സുരക്ഷിത പ്രവേശനവും വൈദ്യുതിയും ഉപഭോക്താവ് നൽകണം.", t3L3: "അധിക കേബിൾ അല്ലെങ്കിൽ സാമഗ്രി ചാർജ് ഉപഭോക്തൃ സമ്മതത്തോടെ മാത്രം.",
      t4H: "4. പുതിയ കണക്ഷനുകളും രേഖകളും", t4L1: "Jio, Dish TV, SIM കണക്ഷനുകൾക്ക് സാധുവായ തിരിച്ചറിയൽ/വിലാസ രേഖ (ആധാർ കാർഡ്) ആവശ്യമാണ്.", t4L2: "ആക്ടിവേഷൻ സേവനദാതാവിന്റെ അംഗീകാരത്തെ ആശ്രയിച്ചിരിക്കുന്നു.", t4L3: "ശരിയായ വിവരങ്ങൾ നൽകണം.",
      t5H: "5. വാറന്റിയും തിരിച്ചെടുക്കലും", t5L1: "ഉൽപ്പന്നങ്ങൾക്ക് നിർമ്മാതാവിന്റെ വാറന്റി മാത്രമാണുള്ളത് (CP Plus, Hikvision).", t5L2: "വെള്ളം, ഇടിമിന്നൽ, പവർ സർജ്, തെറ്റായ ഉപയോഗം എന്നിവയുടെ കേടുപാടുകൾ ഉൾപ്പെടുന്നില്ല.", t5L3: "ഉപയോഗിച്ചതോ തുറന്നതോ കേടായതോ ആയ ഉൽപ്പന്നങ്ങൾ തിരിച്ചെടുക്കില്ല.",
      t6H: "6. റീചാർജും മൂന്നാം കക്ഷി സേവനങ്ങളും", t6P: "റീചാർജ് പ്ലാനുകൾ, ചാനൽ പാക്കുകൾ, OTT ആപ്പുകൾ എന്നിവ Jio, Dish TV തുടങ്ങിയ കമ്പനികൾ നൽകുന്നവയാണ്.",
      t7H: "7. കസ്റ്റമർ കെയർ", t7P: "ഫോണിലൂടെ 24 x 7 കസ്റ്റമർ കെയർ നൽകുന്നു. സന്ദർശന സമയം സ്ഥലത്തെ ആശ്രയിച്ചിരിക്കും.",
      t8H: "8. ബാധ്യതാ പരിധി", t8P: "നെറ്റ്‌വർക്ക്, വൈദ്യുതി തടസ്സം അല്ലെങ്കിൽ ഞങ്ങളുടെ നിയന്ത്രണത്തിന് പുറത്തുള്ള കാരണങ്ങളാലുണ്ടാകുന്ന നഷ്ടങ്ങൾക്ക് DSK Agency ഉത്തരവാദിയല്ല.",
      t9H: "9. നിബന്ധനകളിലെ മാറ്റങ്ങൾ", t9P: "ഈ നിബന്ധനകൾ എപ്പോൾ വേണമെങ്കിലും പുതുക്കാവുന്നതാണ്.",
      t10H: "10. ഞങ്ങളെ ബന്ധപ്പെടുക",
      privTitle: "സ്വകാര്യതാ നയം", privUpdated: "അവസാനം പുതുക്കിയത്: 18 ഒക്ടോബർ 2026",
      privLead: "DSK Agency, വിരുദ്ധാചലം (\"ഞങ്ങൾ\") നിങ്ങളുടെ സ്വകാര്യതയെ മാനിക്കുന്നു.",
      p1H: "1. ഞങ്ങൾ ശേഖരിക്കുന്ന വിവരങ്ങൾ", p1L1: "നിങ്ങളുടെ പേരും മൊബൈൽ നമ്പറും", p1L2: "വിലാസം അല്ലെങ്കിൽ സ്ഥലത്തിന്റെ തരം", p1L3: "ആവശ്യമായ സേവനവും സന്ദേശവും", p1L4: "Jio / Dish TV കണക്ഷന് ആവശ്യമായപ്പോൾ മാത്രം ആധാർ പകർപ്പ് പോലുള്ള രേഖകൾ",
      p2H: "2. വിവരങ്ങൾ ഉപയോഗിക്കുന്ന വിധം", p2L1: "അന്വേഷണത്തിന് മറുപടി നൽകാനും വില അറിയിക്കാനും", p2L2: "CCTV, Dish TV, Jio, നെറ്റ്‌വർക്ക് സേവനങ്ങൾ നൽകാനും", p2L3: "പുതിയ കണക്ഷൻ, SIM, MNP അഭ്യർത്ഥനകൾക്കായി", p2L4: "കസ്റ്റമർ കെയർ പിന്തുണയ്ക്കും",
      p3H: "3. WhatsApp അന്വേഷണം", p3P: "ഫോം വഴി നൽകുന്ന വിവരങ്ങൾ മറുപടി നൽകാൻ WhatsApp നമ്പറിലേക്കാണ് അയയ്ക്കുന്നത്; സെർവറിൽ സൂക്ഷിക്കുന്നില്ല.",
      p4H: "4. വിവരങ്ങൾ പങ്കുവയ്ക്കൽ", p4P: "വ്യക്തിഗത വിവരങ്ങൾ വിൽക്കില്ല. കണക്ഷൻ ആക്ടിവേഷനോ നിയമപരമായ ആവശ്യത്തിനോ മാത്രം പങ്കിടും.",
      p5H: "5. രേഖകളുടെ സുരക്ഷ", p5P: "രേഖകൾ നിങ്ങളുടെ സേവനത്തിന് മാത്രമായി സുരക്ഷിതമായി ഉപയോഗിക്കുന്നു.",
      p6H: "6. മൂന്നാം കക്ഷി ലിങ്കുകൾ", p6P: "Instagram, Facebook, WhatsApp, Google Maps, OTT ആപ്പുകളുടെ സ്വകാര്യതാ നയങ്ങൾക്ക് ഞങ്ങൾ ഉത്തരവാദികളല്ല.",
      p7H: "7. നിങ്ങളുടെ അവകാശങ്ങൾ", p7P: "വിവരങ്ങൾ തിരുത്താനോ നീക്കാനോ എപ്പോൾ വേണമെങ്കിലും ബന്ധപ്പെടാം.",
      p8H: "8. ഞങ്ങളെ ബന്ധപ്പെടുക"
    },

    kn: {
      langMenuHead: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      strip: "💰 ಕಡಿಮೆ ಬೆಲೆ, ಉತ್ತಮ ಸೇವೆ | Low Price, Best Service 💰",
      brandTagline: "ಐಟಿ ಮತ್ತು ಭದ್ರತಾ ಪರಿಹಾರಗಳು",
      navHome: "ಮುಖಪುಟ", navFounders: "ಸ್ಥಾಪಕರು", navSolutions: "ಪರಿಹಾರಗಳು", navServices: "ಸೇವೆಗಳು",
      navProducts: "ಉತ್ಪನ್ನಗಳು", navBrands: "ಬ್ರ್ಯಾಂಡ್‌ಗಳು", navJio: "Jio", navPlaces: "ಸ್ಥಳಗಳು", navContact: "ಸಂಪರ್ಕಿಸಿ",
      callNow: "ಈಗಲೇ ಕರೆ ಮಾಡಿ", backHome: "← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
      heroLeft: "ಉತ್ತಮ ಆಲೋಚನೆಗಳು<br>ನಿಜವಾದ ಫಲಿತಾಂಶಗಳಾಗುವ ಸ್ಥಳ",
      heroRight: "ಸಂಪರ್ಕಿಸಿ • ಸುರಕ್ಷಿತಗೊಳಿಸಿ • ಬೆಳೆಯಿರಿ<br>ನಿಮ್ಮ ತಂತ್ರಜ್ಞಾನ ಪಾಲುದಾರ",
      heroTag: "ಐಟಿ ಮತ್ತು ಭದ್ರತಾ ಪರಿಹಾರಗಳು | Jio & Dish TV ವಿತರಕರು",
      heroH1: "ನಿಮ್ಮ ಭದ್ರತೆಯೇ ನಮ್ಮ ಆದ್ಯತೆ",
      heroSubSlogan: "ಕಡಿಮೆ ಬೆಲೆ, ಉತ್ತಮ ಸೇವೆ",
      heroMotto: "ಸ್ಮಾರ್ಟ್ ಪರಿಹಾರಗಳು | ಸುರಕ್ಷಿತ ನಾಳೆ",
      heroCare: "🕒 24 x 7 ಗ್ರಾಹಕ ಸೇವೆ",
      statusChecking: "ಅಂಗಡಿ ಸಮಯ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
      statusOpen: "🟢 ಅಂಗಡಿ ಈಗ ತೆರೆದಿದೆ",
      statusClosed: "🔴 ಅಂಗಡಿ ಈಗ ಮುಚ್ಚಿದೆ, ಆದರೆ 24 x 7 ಗ್ರಾಹಕ ಸೇವೆ ಲಭ್ಯವಿದೆ",
      hoursText: "ಬೆಳಿಗ್ಗೆ 9:00 - ರಾತ್ರಿ 8:00",
      whatsappBtn: "💬 WhatsApp",
      badgeLowPrice: "💰 ಕಡಿಮೆ ಬೆಲೆ", badgeGst: "✅ GST ಬಿಲ್", badgeFit: "🔧 ಫಿಟ್ಟಿಂಗ್ & ರೀಫಿಟ್ಟಿಂಗ್", badgeDoorstep: "🏠 ಮನೆ ಬಾಗಿಲಿಗೆ ಸೇವೆ",
      f1Role: "ಸ್ಥಾಪಕರು ಮತ್ತು ವಿತರಕರು", f1Small: "Jio ಮತ್ತು Dish TV", f1Call: "ಕರೆ ಮಾಡಿ 7092660026", f1H2: "ಸ್ಥಾಪಕರು ಮತ್ತು ವಿತರಕರು",
      f1Intro: "DSK Agency ವಿರುಧಾಚಲಂನಲ್ಲಿ Jio ಮತ್ತು Dish TV ವಿತರಕರಾದ Sureshkumar D MA, B.Ed ಅವರಿಂದ ನಡೆಯುತ್ತಿದೆ. CCTV, ನೆಟ್‌ವರ್ಕ್, ಡಿಶ್, LED TV, Jio ಸಂಪರ್ಕಗಳು, ಕೇಬಲ್‌ಗಳು, ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್‌ಗಳು ಮತ್ತು ರಿಮೋಟ್‌ಗಳನ್ನು ಕಡಿಮೆ ಬೆಲೆಯಲ್ಲಿ ನೀಡುತ್ತೇವೆ.",
      f1Li1: "Jio ಮತ್ತು Dish TV ವಿತರಕರು", f1Li2: "CCTV, ನೆಟ್‌ವರ್ಕ್ ಮತ್ತು ಐಟಿ ಪರಿಹಾರಗಳು", f1Li3: "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು ಕಡಿಮೆ ಬೆಲೆಯಲ್ಲಿ",
      f1Li4: "ಹೊಸ ಸಂಪರ್ಕ, ರೀಫಿಟ್ಟಿಂಗ್ ಮತ್ತು ದುರಸ್ತಿ", f1Li5: "24 x 7 ಗ್ರಾಹಕ ಸೇವೆ",
      f1KeyHead: "ಪ್ರಮುಖ ಜವಾಬ್ದಾರಿಗಳು",
      f1R1: "ವಿತರಣಾ ನಿರ್ವಹಣೆ: ಗ್ರಾಹಕರು ಮತ್ತು ವ್ಯಾಪಾರಿಗಳಿಗೆ ಉತ್ಪನ್ನಗಳ ವಿತರಣೆಯನ್ನು ನೋಡಿಕೊಳ್ಳುವುದು.",
      f1R2: "ಪೂರೈಕೆದಾರರ ಸಮನ್ವಯ: ತಯಾರಕರು ಮತ್ತು ಪಾಲುದಾರರೊಂದಿಗೆ ಉತ್ತಮ ಸಂಬಂಧ ಕಾಪಾಡುವುದು.",
      f1R3: "ಮಾರಾಟ ಮತ್ತು ಮಾರುಕಟ್ಟೆ: ಹೊಸ ಅವಕಾಶಗಳನ್ನು ಸೃಷ್ಟಿಸಿ ಗ್ರಾಹಕ ಜಾಲವನ್ನು ವಿಸ್ತರಿಸುವುದು.",
      f1R4: "ಆರ್ಡರ್ ಮತ್ತು ಗ್ರಾಹಕ ತೃಪ್ತಿ: ಸಮಯಕ್ಕೆ ಸರಿಯಾದ ವಿತರಣೆ ಮತ್ತು ವಿಶ್ವಾಸಾರ್ಹ ಸೇವೆ ನೀಡುವುದು.",
      f2Role: "ಸ್ಥಾಪಕರು ಮತ್ತು ಸಂಘಟಕರು", f2Small: "Jio ಮತ್ತು Dish TV", f2Call: "9994646304 ಈಗಲೇ ಕರೆ ಮಾಡಿ", f2H2: "ಸ್ಥಾಪಕರು ಮತ್ತು ಸಂಘಟಕರು",
      f2Intro: "ಗ್ರಾಹಕ ತೃಪ್ತಿ, ವ್ಯಾಪಾರ ಅಭಿವೃದ್ಧಿ ಮತ್ತು ಉತ್ತಮ ನಿರ್ವಹಣೆಯಲ್ಲಿ ಅನುಭವ ಹೊಂದಿರುವ ವೃತ್ತಿಪರರು. DSK Agency ಸ್ಥಾಪಕರು ಮತ್ತು ಸಂಘಟಕರಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದ್ದಾರೆ.",
      f2KeyHead: "ಪ್ರಮುಖ ಜವಾಬ್ದಾರಿಗಳು ಮತ್ತು ಶಕ್ತಿಗಳು",
      f2R1: "ವ್ಯವಹಾರ ಯೋಜನೆ ಮತ್ತು ಸಂಸ್ಥೆಯ ಅಭಿವೃದ್ಧಿ.", f2R2: "ಗ್ರಾಹಕ ಸೇವೆ ಮತ್ತು ಸಂಬಂಧ ನಿರ್ವಹಣೆ.",
      f2R3: "ತಂಡದ ಸಮನ್ವಯ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆ ಯೋಜನೆ.", f2R4: "ಸಮಸ್ಯೆ ಪರಿಹಾರ ಮತ್ತು ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವುದು.",
      f2R5: "ವೃತ್ತಿಪರ ಮಾರ್ಗದರ್ಶನ ಮತ್ತು ಗ್ರಾಹಕ ತೃಪ್ತಿ.", f2R6: "ಪಾರದರ್ಶಕ ಸಂವಹನದ ಮೂಲಕ ವಿಶ್ವಾಸ ಬೆಳೆಸುವುದು.",
      secSolutions: "ಭದ್ರತೆ & ಐಟಿ ಪರಿಹಾರಗಳು", secServices: "ನಮ್ಮ ಸೇವೆಗಳು", secCctvBrands: "CCTV ಬ್ರ್ಯಾಂಡ್‌ಗಳು & ವಿಧಗಳು",
      subCamTypes: "CCTV ಕ್ಯಾಮೆರಾ ವಿಧಗಳು", subDishTypes: "Dish TV & ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್ ವಿಧಗಳು",
      secProducts: "ಉತ್ಪನ್ನಗಳು & ಪರಿಕರಗಳು",
      priceLine: "💰 ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು ಕಡಿಮೆ ಬೆಲೆಯಲ್ಲಿ. ಇಂದಿನ ಬೆಲೆ ತಿಳಿಯಲು \"ಬೆಲೆ ಕೇಳಿ\" ಒತ್ತಿರಿ.",
      secBrands: "ಲಭ್ಯವಿರುವ Dish TV, d2h ಬ್ರ್ಯಾಂಡ್‌ಗಳು",
      brandsSub: "ಪ್ರತಿ ಬ್ರ್ಯಾಂಡ್‌ಗೆ ಹೊಸ ಸಂಪರ್ಕ, ರೀಚಾರ್ಜ್ ಸಹಾಯ, ರೀಫಿಟ್ಟಿಂಗ್ ಮತ್ತು ದುರಸ್ತಿ.",
      secJio: "Jio Fiber, Jio SIM & ಸಾಮಗ್ರಿಗಳು", jioSubConn: "Jio ಸಂಪರ್ಕಗಳು",
      jioC1: "Jio Fiber ಬ್ರಾಡ್‌ಬ್ಯಾಂಡ್ (ಹೊಸ ಸಂಪರ್ಕ)", jioC2: "Jio ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್ (Jio Fiber TV)",
      jioC3: "ಹೊಸ Jio SIM ಮತ್ತು ಪೋರ್ಟಿಂಗ್ ಸಹಾಯ", jioC4: "ಹೊಸ MNP ಸಂಪರ್ಕಗಳು", jioC5: "ರೂಟರ್, Wi-Fi ಸೆಟಪ್ ಮತ್ತು ದೋಷ ಸಹಾಯ",
      jioBtn: "💬 Jio Fiber ಬಗ್ಗೆ ಕೇಳಿ", jioSubMat: "ಅಗತ್ಯವಿರುವ ಸಾಮಗ್ರಿಗಳು ಮತ್ತು ಪರಿಕರಗಳು",
      jioDocsHead: "ಅಗತ್ಯ ದಾಖಲೆಗಳು", jioDocsText: "ವಿಳಾಸ ಪುರಾವೆಗಾಗಿ ಆಧಾರ್ ಕಾರ್ಡ್. ದಯವಿಟ್ಟು ಫೋನ್ ಮೂಲಕ ಪಟ್ಟಿಯನ್ನು ದೃಢೀಕರಿಸಿ.",
      fAll: "ಎಲ್ಲಾ", fCctv: "CCTV", fIt: "ನೆಟ್‌ವರ್ಕ್ / ಐಟಿ", fDish: "Dish Tv / DTH", fTv: "LED TV",
      fJio: "Jio/MNP", fRepair: "ದುರಸ್ತಿ / ರೀಫಿಟ್ಟಿಂಗ್", fCare: "24x7 ಸೇವೆ",
      pfCable: "ಕೇಬಲ್‌ಗಳು", pfDish: "ಡಿಶ್ / DTH", pfRemote: "ರಿಮೋಟ್‌ಗಳು", pfAccessory: "ಪರಿಕರಗಳು",
      enquire: "ವಿಚಾರಿಸಿ →", askPrice: "ಬೆಲೆ ಕೇಳಿ →",
      careBandH2: "🕒 24 x 7 ಗ್ರಾಹಕ ಸೇವೆ", careBandP: "ಸಿಗ್ನಲ್ ಇಲ್ಲವೇ? ಕ್ಯಾಮೆರಾ ಬಂದ್ ಆಗಿದೆಯೇ? ಇಂಟರ್ನೆಟ್ ಇಲ್ಲವೇ? ಯಾವಾಗ ಬೇಕಾದರೂ ಕರೆ ಮಾಡಿ.",
      secPlaces: "ನಾವು ಸೇವೆ ನೀಡುವ ಸ್ಥಳಗಳು", secHiw: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      hiw1T: "1. ಕರೆ ಮಾಡಿ", hiw1D: "ನಿಮ್ಮ ಅಗತ್ಯವನ್ನು ತಿಳಿಸಿ",
      hiw2T: "2. ಭೇಟಿ", hiw2D: "ನಾವು ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಪರಿಶೀಲಿಸುತ್ತೇವೆ",
      hiw3T: "3. ಕೋಟ್", hiw3D: "ಕಡಿಮೆ ಬೆಲೆ, ಸ್ಪಷ್ಟ ಬಿಲ್",
      hiw4T: "4. ಫಿಟ್ಟಿಂಗ್", hiw4D: "ಅಚ್ಚುಕಟ್ಟಾದ ಸ್ಥಾಪನೆ",
      hiw5T: "5. ಬೆಂಬಲ", hiw5D: "24 x 7 ಸಹಾಯ",
      secEnquiry: "WhatsApp ನಲ್ಲಿ ವಿಚಾರಣೆ ಕಳುಹಿಸಿ",
      lblName: "ನಿಮ್ಮ ಹೆಸರು", phName: "ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ",
      lblPhone: "ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", phPhone: "10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ",
      lblService: "ಅಗತ್ಯ", lblPlace: "ಸ್ಥಳದ ವಿಧ",
      lblMsg: "ಸಂದೇಶ (ಐಚ್ಛಿಕ)", phMsg: "ನಿಮ್ಮ ಸಮಸ್ಯೆ ಅಥವಾ ವಿಳಾಸವನ್ನು ಬರೆಯಿರಿ",
      btnSendWa: "💬 WhatsApp ನಲ್ಲಿ ಕಳುಹಿಸಿ",
      errName: "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.", errPhone: "ದಯವಿಟ್ಟು ಸರಿಯಾದ 10 ಅಂಕಿಗಳ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ನಮೂದಿಸಿ.",
      secContact: "ಸಂಪರ್ಕಿಸಿ", lblRegAddr: "ನೋಂದಾಯಿತ ವಿಳಾಸ:", lblShopTime: "ಅಂಗಡಿ ಸಮಯ:", lblCareTime: "ಗ್ರಾಹಕ ಸೇವೆ: 24 x 7",
      footQuick: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು", footHelp: "ಸಹಾಯ", footSocial: "ಸಾಮಾಜಿಕ ಮಾಧ್ಯಮ", footCall: "ಕರೆ", footOtt: "OTT ಆಪ್‌ಗಳ ಸ್ಥಾಪನೆ",
      footCare: "24 x 7 ಗ್ರಾಹಕ ಸೇವೆ", footFault: "🔧 ದೋಷವನ್ನು ವರದಿ ಮಾಡಿ", footRefit: "🔁 ರೀಫಿಟ್ಟಿಂಗ್ ವಿನಂತಿ",
      footNewConn: "📡 ಹೊಸ ಸಂಪರ್ಕ", footEmail: "✉️ ಇಮೇಲ್ ಮಾಡಿ", footAbout: "ℹ️ ನಮ್ಮ ಬಗ್ಗೆ",
      footPrivacy: "📄 ಗೌಪ್ಯತಾ ನೀತಿ", footTerms: "📜 ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
      copyRight: "DSK Agency. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
      aboutOwner: "ಮಾಲೀಕರು", aboutHeroH2: "ನಮ್ಮ ಬಗ್ಗೆ", aboutHeroP: "Jio, Dish TV, CCTV ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಪರಿಹಾರಗಳಿಗಾಗಿ ನಿಮ್ಮ ವಿಶ್ವಾಸಾರ್ಹ ಪಾಲುದಾರ.",
      aboutWhoH2: "ನಾವು ಯಾರು", aboutWhoP: "DSK Agency ವಿರುಧಾಚಲಂನಲ್ಲಿ ಮನೆಗಳು ಮತ್ತು ವ್ಯವಹಾರಗಳಿಗೆ ನೆಟ್‌ವರ್ಕ್, Dish TV ಮತ್ತು CCTV ಪರಿಹಾರಗಳನ್ನು ನೀಡುವ ವಿಶ್ವಾಸಾರ್ಹ ವಿತರಕ.",
      aboutLi1: "Jio ಮತ್ತು Dish TV ಹೊಸ ಸಂಪರ್ಕಗಳು & ರೀಚಾರ್ಜ್", aboutLi2: "CCTV, ನೆಟ್‌ವರ್ಕ್ & ಭದ್ರತಾ ಸ್ಥಾಪನೆ",
      aboutLi3: "ರಿಮೋಟ್‌ಗಳು ಸೇರಿದಂತೆ ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು ಲಭ್ಯ", aboutLi4: "ನಿಮ್ಮ ಸ್ಥಳದಲ್ಲೇ ತ್ವರಿತ ಸೇವೆ", aboutLi5: "24 x 7 ಗ್ರಾಹಕ ಬೆಂಬಲ",
      aboutS1T: "Jio ಸಂಪರ್ಕಗಳು", aboutS1P: "ಹೊಸ ಸಂಪರ್ಕ, ರೀಚಾರ್ಜ್ ಮತ್ತು ಬೆಂಬಲ.",
      aboutS2T: "Dish TV", aboutS2P: "ಹೊಸ ಸಂಪರ್ಕ, ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್ ಮತ್ತು ರಿಮೋಟ್‌ಗಳು.",
      aboutS3T: "CCTV", aboutS3P: "ಕ್ಯಾಮೆರಾ ಸ್ಥಾಪನೆ ಮತ್ತು ನಿರ್ವಹಣೆ.",
      aboutS4T: "ನೆಟ್‌ವರ್ಕ್ ಸೆಟಪ್", aboutS4P: "ಮನೆ ಮತ್ತು ಆಫೀಸಿಗೆ Wi-Fi & ವೈರ್ಡ್ ನೆಟ್‌ವರ್ಕ್.",
      aboutNum1: "ವರ್ಷಗಳ ಅನುಭವ", aboutNum2: "ಸಂತೋಷದ ಗ್ರಾಹಕರು", aboutNum3: "ಬೆಂಬಲ",
      aboutCtaH2: "ಹೊಸ ಸಂಪರ್ಕ ಅಥವಾ ಸೇವೆ ಬೇಕೇ?", aboutCtaP: "ನಮಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ.",
      termsTitle: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು", termsUpdated: "ಕೊನೆಯದಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ: 18 ಅಕ್ಟೋಬರ್ 2026",
      termsLead: "DSK Agency ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ನಮ್ಮ ಸೇವೆಗಳನ್ನು ಬಳಸುವ ಮೂಲಕ ನೀವು ಕೆಳಗಿನ ನಿಯಮಗಳಿಗೆ ಒಪ್ಪುತ್ತೀರಿ.",
      t1H: "1. ನಮ್ಮ ಸೇವೆಗಳು", t1P: "DSK Agency CCTV, ನೆಟ್‌ವರ್ಕ್, Dish TV / DTH, LED TV, Jio Fiber, Jio SIM, MNP, ಕೇಬಲ್‌ಗಳು, ರಿಮೋಟ್‌ಗಳು, ಫಿಟ್ಟಿಂಗ್, ರೀಫಿಟ್ಟಿಂಗ್ ಮತ್ತು ದುರಸ್ತಿ ಸೇವೆಗಳನ್ನು ನೀಡುತ್ತದೆ.",
      t2H: "2. ಬೆಲೆಗಳು ಮತ್ತು ಬಿಲ್ಲಿಂಗ್", t2L1: "ತೋರಿಸಿದ ಅಥವಾ ಫೋನ್‌ನಲ್ಲಿ ಹೇಳಿದ ಬೆಲೆಗಳು ಮುನ್ಸೂಚನೆಯಿಲ್ಲದೆ ಬದಲಾಗಬಹುದು.", t2L2: "ನಿಮ್ಮ ಸ್ಥಳ ಮತ್ತು ಅಗತ್ಯವನ್ನು ಪರಿಶೀಲಿಸಿದ ನಂತರ ಅಂತಿಮ ಬೆಲೆ ದೃಢೀಕರಿಸಲಾಗುತ್ತದೆ.", t2L3: "ಖರೀದಿ ಮತ್ತು ಸೇವೆಗಳಿಗೆ GST ಬಿಲ್ ನೀಡಲಾಗುತ್ತದೆ.",
      t3H: "3. ಸ್ಥಾಪನೆ ಮತ್ತು ರೀಫಿಟ್ಟಿಂಗ್", t3L1: "ಗ್ರಾಹಕರು ಕೋಟ್ ಒಪ್ಪಿಕೊಂಡ ನಂತರವೇ ಸ್ಥಾಪನೆ ಮಾಡಲಾಗುತ್ತದೆ.", t3L2: "ಸುರಕ್ಷಿತ ಪ್ರವೇಶ ಮತ್ತು ವಿದ್ಯುತ್ ಪೂರೈಕೆಯನ್ನು ಗ್ರಾಹಕರು ನೀಡಬೇಕು.", t3L3: "ಹೆಚ್ಚುವರಿ ಕೇಬಲ್ ಅಥವಾ ಸಾಮಗ್ರಿ ವೆಚ್ಚವನ್ನು ಗ್ರಾಹಕರ ಒಪ್ಪಿಗೆಯ ನಂತರವೇ ವಿಧಿಸಲಾಗುತ್ತದೆ.",
      t4H: "4. ಹೊಸ ಸಂಪರ್ಕಗಳು ಮತ್ತು ದಾಖಲೆಗಳು", t4L1: "Jio, Dish TV ಮತ್ತು SIM ಸಂಪರ್ಕಗಳಿಗೆ ಮಾನ್ಯ ಗುರುತು ಮತ್ತು ವಿಳಾಸ ಪುರಾವೆ (ಆಧಾರ್ ಕಾರ್ಡ್) ಅಗತ್ಯ.", t4L2: "ಆಕ್ಟಿವೇಶನ್ ಸೇವಾ ಪೂರೈಕೆದಾರರ ಅನುಮೋದನೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.", t4L3: "ಗ್ರಾಹಕರು ಸರಿಯಾದ ಮಾಹಿತಿಯನ್ನು ನೀಡಬೇಕು.",
      t5H: "5. ವಾರಂಟಿ ಮತ್ತು ಹಿಂತಿರುಗಿಸುವಿಕೆ", t5L1: "ಉತ್ಪನ್ನಗಳಿಗೆ ತಯಾರಕರ ವಾರಂಟಿ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ (CP Plus, Hikvision).", t5L2: "ನೀರು, ಮಿಂಚು, ಪವರ್ ಸರ್ಜ್ ಅಥವಾ ತಪ್ಪು ಬಳಕೆಯಿಂದ ಉಂಟಾಗುವ ಹಾನಿ ಒಳಗೊಳ್ಳುವುದಿಲ್ಲ.", t5L3: "ಬಳಸಿದ, ತೆರೆದ ಅಥವಾ ಹಾನಿಗೊಳಗಾದ ಉತ್ಪನ್ನಗಳನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುವುದಿಲ್ಲ.",
      t6H: "6. ರೀಚಾರ್ಜ್ ಮತ್ತು ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಸೇವೆಗಳು", t6P: "ರೀಚಾರ್ಜ್ ಪ್ಲಾನ್‌ಗಳು, ಚಾನೆಲ್ ಪ್ಯಾಕ್‌ಗಳು, OTT ಆಪ್‌ಗಳು ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಸೇವೆಗಳು Jio, Dish TV ಮತ್ತು ಇತರ ಕಂಪನಿಗಳಿಂದ ನೀಡಲ್ಪಡುತ್ತವೆ.",
      t7H: "7. ಗ್ರಾಹಕ ಸೇವೆ", t7P: "ಫೋನ್ ಮೂಲಕ 24 x 7 ಗ್ರಾಹಕ ಸೇವೆ ನೀಡುತ್ತೇವೆ. ಭೇಟಿಯ ಸಮಯವು ಸ್ಥಳ ಮತ್ತು ಸಿಬ್ಬಂದಿ ಲಭ್ಯತೆಯನ್ನು ಅವಲಂಬಿಸಿರುತ್ತದೆ.",
      t8H: "8. ಹೊಣೆಗಾರಿಕೆಯ ಮಿತಿ", t8P: "ನೆಟ್‌ವರ್ಕ್ ಅಥವಾ ವಿದ್ಯುತ್ ವೈಫಲ್ಯ ಅಥವಾ ನಮ್ಮ ನಿಯಂತ್ರಣಕ್ಕೆ ಮೀರಿದ ಕಾರಣಗಳಿಂದಾಗುವ ನಷ್ಟಕ್ಕೆ DSK Agency ಜವಾಬ್ದಾರನಲ್ಲ.",
      t9H: "9. ಈ ನಿಯಮಗಳಲ್ಲಿನ ಬದಲಾವಣೆಗಳು", t9P: "ಈ ನಿಯಮಗಳನ್ನು ನಾವು ಯಾವಾಗ ಬೇಕಾದರೂ ನವೀಕರಿಸಬಹುದು.",
      t10H: "10. ಸಂಪರ್ಕಿಸಿ",
      privTitle: "ಗೌಪ್ಯತಾ ನೀತಿ", privUpdated: "ಕೊನೆಯದಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ: 18 ಅక్ಟೋಬರ್ 2026",
      privLead: "DSK Agency, ವಿರುಧಾಚಲಂ (\"ನಾವು\") ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ಗೌರವಿಸುತ್ತದೆ.",
      p1H: "1. ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ", p1L1: "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಮೊಬೈಲ್ ಸಂಖ್ಯೆ", p1L2: "ವಿಳಾಸ ಅಥವಾ ಸ್ಥಳದ ವಿಧ", p1L3: "ನಿಮಗೆ ಬೇಕಾದ ಸೇವೆ ಮತ್ತು ಸಂದೇಶ", p1L4: "Jio ಅಥವಾ Dish TV ಸಂಪರ್ಕಕ್ಕೆ ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಆಧಾರ್ ಪ್ರತಿಯಂತಹ ದಾಖಲೆಗಳು",
      p2H: "2. ಮಾಹಿತಿಯನ್ನು ನಾವು ಹೇಗೆ ಬಳಸುತ್ತೇವೆ", p2L1: "ವಿಚಾರಣೆಗೆ ಉತ್ತರಿಸಲು ಮತ್ತು ಬೆಲೆ ಕೋಟ್ ನೀಡಲು", p2L2: "CCTV, Dish TV, Jio ಮತ್ತು ನೆಟ್‌ವರ್ಕ್ ಸೇವೆಗಳಿಗಾಗಿ", p2L3: "ಹೊಸ ಸಂಪರ್ಕಗಳು, SIM ಮತ್ತು MNP ವಿನಂತಿಗಳಿಗಾಗಿ", p2L4: "ಗ್ರಾಹಕ ಸೇವೆ ಮತ್ತು ಬೆಂಬಲ ನೀಡಲು",
      p3H: "3. WhatsApp ವಿಚಾರಣೆ", p3P: "ವಿಚಾರಣೆ ಫಾರ್ಮ್ ಮೂಲಕ ನೀಡುವ ವಿವರಗಳು ಉತ್ತರಿಸಲು ನಮ್ಮ WhatsApp ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಲ್ಪಡುತ್ತವೆ; ಸರ್ವರ್‌ನಲ್ಲಿ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",
      p4H: "4. ಮಾಹಿತಿ ಹಂಚಿಕೆ", p4P: "ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ಮಾರಾಟ ಮಾಡುವುದಿಲ್ಲ. ಸಂಪರ್ಕ ಆಕ್ಟಿವೇಶನ್ ಅಥವಾ ಕಾನೂನಿನ ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಹಂಚಿಕೊಳ್ಳುತ್ತೇವೆ.",
      p5H: "5. ದಾಖಲೆಗಳ ಸುರಕ್ಷತೆ", p5P: "ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಸೇವೆಗಾಗಿ ಮಾತ್ರ ಸುರಕ್ಷಿತವಾಗಿ ಬಳಸಲಾಗುತ್ತದೆ.",
      p6H: "6. ಮೂರನೇ ವ್ಯಕ್ತಿಯ ಲಿಂಕ್‌ಗಳು", p6P: "Instagram, Facebook, WhatsApp, Google Maps ಮತ್ತು OTT ಆಪ್‌ಗಳ ಗೌಪ್ಯತಾ ಅಭ್ಯಾಸಗಳಿಗೆ ನಾವು ಜವಾಬ್ದಾರರಲ್ಲ.",
      p7H: "7. ನಿಮ್ಮ ಹಕ್ಕುಗಳು", p7P: "ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಸರಿಪಡಿಸಲು ಅಥವಾ ಅಳಿಸಲು ಯಾವಾಗ ಬೇಕಾದರೂ ಸಂಪರ್ಕಿಸಬಹುದು.",
      p8H: "8. ಸಂಪರ್ಕಿಸಿ"
    }
  };

  /* Dynamic card/list translations keyed by exact English text (from script.js) */
  const TEXT = {
    // Solutions
    "CCTV Surveillance": { ta: "CCTV கண்காணிப்பு", hi: "CCTV निगरानी", te: "CCTV నిఘా", ml: "CCTV നിരീക്ഷണം", kn: "CCTV ನಿಗಾ" },
    "Cameras and recorders for home, shop and school.": { ta: "வீடு, கடை மற்றும் பள்ளிக்கான கேமராக்கள் மற்றும் ரெக்கார்டர்கள்.", hi: "घर, दुकान और स्कूल के लिए कैमरे और रिकॉर्डर।", te: "ఇల్లు, షాప్ మరియు పాఠశాల కోసం కెమెరాలు, రికార్డర్లు.", ml: "വീട്, കട, സ്കൂൾ എന്നിവയ്ക്ക് ക്യാമറകളും റെക്കോർഡറുകളും.", kn: "ಮನೆ, ಅಂಗಡಿ ಮತ್ತು ಶಾಲೆಗಾಗಿ ಕ್ಯಾಮೆರಾ ಮತ್ತು ರೆಕಾರ್ಡರ್‌ಗಳು." },
    "Network Solutions": { ta: "நெட்வொர்க் தீர்வுகள்", hi: "नेटवर्क समाधान", te: "నెట్‌వర్క్ పరిష్కారాలు", ml: "നെറ്റ്‌വർക്ക് പരിഹാരങ്ങൾ", kn: "ನೆಟ್‌ವರ್ಕ್ ಪರಿಹಾರಗಳು" },
    "LAN, Wi-Fi and switch set-up.": { ta: "LAN, Wi-Fi மற்றும் சுவிட்ச் அமைப்பு.", hi: "LAN, Wi-Fi और स्विच सेटअप।", te: "LAN, Wi-Fi మరియు స్విచ్ సెటప్.", ml: "LAN, Wi-Fi, സ്വിച്ച് സജ്ജീകരണം.", kn: "LAN, Wi-Fi ಮತ್ತು ಸ್ವಿಚ್ ಸೆಟಪ್." },
    "Security Systems": { ta: "பாதுகாப்பு அமைப்புகள்", hi: "सुरक्षा प्रणालियाँ", te: "భద్రతా వ్యవస్థలు", ml: "സുരക്ഷാ സംവിധാനങ്ങൾ", kn: "ಭದ್ರತಾ ವ್ಯವಸ್ಥೆಗಳು" },
    "Complete security set-up for your place.": { ta: "உங்கள் இடத்திற்கான முழுமையான பாதுகாப்பு அமைப்பு.", hi: "आपकी जगह के लिए संपूर्ण सुरक्षा सेटअप।", te: "మీ స్థలానికి పూర్తి భద్రతా సెటప్.", ml: "നിങ്ങളുടെ സ്ഥലത്തിനായി സമ്പൂർണ്ണ സുരക്ഷാ സജ്ജീകരണം.", kn: "ನಿಮ್ಮ ಸ್ಥಳಕ್ಕೆ ಸಂಪೂರ್ಣ ಭದ್ರತಾ ಸೆಟಪ್." },
    "IT Solutions": { ta: "ஐடி தீர்வுகள்", hi: "आईटी समाधान", te: "ఐటి పరిష్కారాలు", ml: "ഐടി പരിഹാരങ്ങൾ", kn: "ಐಟಿ ಪರಿಹಾರಗಳು" },
    "Computer, network and IT support.": { ta: "கணினி, நெட்வொர்க் மற்றும் ஐடி ஆதரவு.", hi: "कंप्यूटर, नेटवर्क और आईटी सहायता।", te: "కంప్యూటర్, నెట్‌వర్క్ మరియు ఐటి సపోర్ట్.", ml: "കമ്പ്യൂട്ടർ, നെറ്റ്‌വർക്ക്, ഐടി പിന്തുണ.", kn: "ಕಂಪ್ಯೂಟರ್, ನೆಟ್‌ವರ್ಕ್ ಮತ್ತು ಐಟಿ ಬೆಂಬಲ." },
    "Installation & Support": { ta: "நிறுவல் & ஆதரவு", hi: "इंस्टॉलेशन और सहायता", te: "ఇన్‌స్టాలేషన్ & మద్దతు", ml: "ഇൻസ്റ്റാളേഷനും പിന്തുണയും", kn: "ಸ್ಥಾಪನೆ ಮತ್ತು ಬೆಂಬಲ" },
    "Neat fitting and 24 x 7 support.": { ta: "நேர்த்தியான பொருத்துதல் மற்றும் 24 x 7 ஆதரவு.", hi: "साफ़-सुथरी फिटिंग और 24 x 7 सहायता।", te: "నీట్ ఫిట్టింగ్ మరియు 24 x 7 మద్దతు.", ml: "വൃത്തിയുള്ള ഫിറ്റിംഗും 24 x 7 പിന്തുണയും.", kn: "ಅಚ್ಚುಕಟ್ಟಾದ ಫಿಟ್ಟಿಂಗ್ ಮತ್ತು 24 x 7 ಬೆಂಬಲ." },
    // CCTV brands card text
    "CCTV cameras and DVR/NVR": { ta: "CCTV கேமராக்கள் மற்றும் DVR/NVR", hi: "CCTV कैमरे और DVR/NVR", te: "CCTV కెమెరాలు మరియు DVR/NVR", ml: "CCTV ക്യാമറകളും DVR/NVR ഉം", kn: "CCTV ಕ್ಯಾಮೆರಾಗಳು ಮತ್ತು DVR/NVR" },
    // Services
    "CCTV Camera Fitting": { ta: "CCTV கேமரா பொருத்துதல்", hi: "CCTV कैमरा फिटिंग", te: "CCTV కెమెರಾ ఫిట్టింగ్", ml: "CCTV ക്യാമറ ഫിറ്റിംഗ്", kn: "CCTV ಕ್ಯಾಮೆರಾ ಫಿಟ್ಟಿಂಗ್" },
    "CP Plus and Hikvision dome,@jhua ,bullet, PTZ, IP and Wi-Fi cameras.": { ta: "CP Plus, Hikvision, @jhua டோம், புல்லட், PTZ, IP & Wi-Fi கேமராக்கள்.", hi: "CP Plus, Hikvision, @jhua डोम, बुलेट, PTZ, IP और Wi-Fi कैमरे।", te: "CP Plus, Hikvision, @jhua డోమ్, బుల్లెట్, PTZ, IP & Wi-Fi కెమెరాలు.", ml: "CP Plus, Hikvision, @jhua ഡോം, ബുള്ളറ്റ്, PTZ, IP & Wi-Fi ക്യാമറകൾ.", kn: "CP Plus, Hikvision, @jhua ಡೋಮ್, ಬುಲೆಟ್, PTZ, IP & Wi-Fi ಕ್ಯಾಮೆರಾಗಳು." },
    "DVR / NVR Set-up": { ta: "DVR / NVR அமைப்பு", hi: "DVR / NVR सेटअप", te: "DVR / NVR సెటప్", ml: "DVR / NVR സജ്ജീകരണം", kn: "DVR / NVR ಸೆಟಪ್" },
    "Recorder, hard disk and mobile phone viewing set-up.": { ta: "ரெக்கார்டர், ஹார்ட் டிஸ்க் மற்றும் மொபைல் பார்வை அமைப்பு.", hi: "रिकॉर्डर, हार्ड डिस्क और मोबाइल फोन व्यू सेटअप।", te: "రికార్డర్, హార్డ్ డిస్క్ మరియు మొபைల్ వ్యూ సెటప్.", ml: "റെക്കോർഡർ, ഹാർഡ് ഡിസ്ക്, മൊബൈൽ കാഴ്ച സജ്ജീകരണം.", kn: "ರೆಕಾರ್ಡರ್, ಹಾರ್ಡ್ ಡಿಸ್ಕ್ ಮತ್ತು ಮೊಬೈಲ್ ವೀಕ್ಷಣಾ ಸೆಟಪ್." },
    "Night Vision Camera": { ta: "நைட் விஷன் கேமரா", hi: "नाइट विज़न कैमरा", te: "నైట్ విజన్ కెమెరా", ml: "നൈറ്റ് വിഷൻ ക്യാമറ", kn: "ನೈಟ್ ವಿಷನ್ ಕ್ಯಾಮೆರಾ" },
    "Clear video at night for shops, schools and homes.": { ta: "கடைகள், பள்ளிகள் மற்றும் வீடுகளுக்கு இரவில் தெளிவான வீடியோ.", hi: "दुकानों, स्कूलों और घरों के लिए रात में साफ़ वीडियो।", te: "షాపులు, పాఠశాలలు మరియు ఇళ్లకు రాత్రి స్పష్టమైన వీడియో.", ml: "കടകൾ, സ്കൂളുകൾ, വീടുകൾ എന്നിവയ്ക്ക് രാത്രി വ്യക്തമായ വീഡിയോ.", kn: "ಅಂಗಡಿ, ಶಾಲೆ ಮತ್ತು ಮನೆಗಳಿಗೆ ರಾತ್ರಿಯಲ್ಲಿ ಸ್ಪಷ್ಟ ವೀಡಿಯೊ." },
    "LAN, Wi-Fi, switch and router set-up.": { ta: "LAN, Wi-Fi, சுவிட்ச் மற்றும் ரூட்டர் அமைப்பு.", hi: "LAN, Wi-Fi, स्विच और राउटर सेटअप।", te: "LAN, Wi-Fi, స్విచ్ మరియు రౌటర్ సెటప్.", ml: "LAN, Wi-Fi, സ്വിച്ച്, റൂട്ടർ സജ്ജീകരണം.", kn: "LAN, Wi-Fi, ಸ್ವಿಚ್ ಮತ್ತು ರೂಟರ್ ಸೆಟಪ್." },
    "Computer and network support for shops and offices.": { ta: "கடைகள் மற்றும் அலுவலகங்களுக்கு கணினி & நெட்வொர்க் ஆதரவு.", hi: "दुकानों और ऑफिस के लिए कंप्यूटर व नेटवर्क सहायता।", te: "షాపులు మరియు ఆఫీసులకు కంప్యూటర్, నెట్‌వర్క్ మద్దతు.", ml: "കടകൾക്കും ഓഫീസുകൾക്കും കമ്പ്യൂട്ടർ, നെറ്റ്‌വർക്ക് പിന്തുണ.", kn: "ಅಂಗಡಿ ಮತ್ತು ಕಚೇರಿಗಳಿಗೆ ಕಂಪ್ಯೂಟರ್, ನೆಟ್‌ವರ್ಕ್ ಬೆಂಬಲ." },
    "New DTH Connection": { ta: "புதிய DTH இணைப்பு", hi: "नया DTH कनेक्शन", te: "కొత్త DTH కనెక్షన్", ml: "പുതിയ DTH കണക്ഷൻ", kn: "ಹೊಸ DTH ಸಂಪರ್ಕ" },
    "Dish TV, d2h new connection.": { ta: "Dish TV, d2h புதிய இணைப்பு.", hi: "Dish TV, d2h नया कनेक्शन।", te: "Dish TV, d2h కొత్త కనెక్షన్.", ml: "Dish TV, d2h പുതിയ കണക്ഷൻ.", kn: "Dish TV, d2h ಹೊಸ ಸಂಪರ್ಕ." },
    "DTH Recharge Help": { ta: "DTH ரீசார்ஜ் உதவி", hi: "DTH रिचार्ज सहायता", te: "DTH రీఛార్జ్ సహాయం", ml: "DTH റീചാർജ് സഹായം", kn: "DTH ರೀಚಾರ್ಜ್ ಸಹಾಯ" },
    "Recharge and channel pack help for all DTH brands.": { ta: "அனைத்து DTH பிராண்டுகளுக்கும் ரீசார்ஜ் மற்றும் சேனல் பேக் உதவி.", hi: "सभी DTH ब्रांड के लिए रिचार्ज और चैनल पैक सहायता।", te: "అన్ని DTH బ్రాండ్‌లకు రీఛార్జ్ మరియు ఛానల్ ప్యాక్ సహాయం.", ml: "എല്ലാ DTH ബ്രാൻഡുകൾക്കും റീചാർജ്, ചാനൽ പാക്ക് സഹായം.", kn: "ಎಲ್ಲಾ DTH ಬ್ರ್ಯಾಂಡ್‌ಗಳಿಗೆ ರೀಚಾರ್ಜ್ ಮತ್ತು ಚಾನೆಲ್ ಪ್ಯಾಕ್ ಸಹಾಯ." },
    "Set-Top Box": { ta: "செட்-டாப் பாக்ஸ்", hi: "सेट-टॉप बॉक्स", te: "సెట్-టాప్ బాక్స్", ml: "സെറ്റ്-ടോപ്പ് ബോക്സ്", kn: "ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್" },
    "SD, HD and recording set-top boxes available.": { ta: "SD, HD மற்றும் ரெக்கார்டிங் செட்-டாப் பாக்ஸ்கள் கிடைக்கும்.", hi: "SD, HD और रिकॉर्डिंग सेट-टॉप बॉक्स उपलब्ध।", te: "SD, HD మరియు రికార్డింగ్ సెట్-టాప్ బాక్స్‌లు అందుబాటులో ఉన్నాయి.", ml: "SD, HD, റെക്കോർഡിംഗ് സെറ്റ്-ടോപ്പ് ബോക്സുകൾ ലഭ്യം.", kn: "SD, HD ಮತ್ತು ರೆಕಾರ್ಡಿಂಗ್ ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್‌ಗಳು ಲಭ್ಯ." },
    "Extra Connection": { ta: "கூடுதல் இணைப்பு", hi: "अतिरिक्त कनेक्शन", te: "అదనపు కనెక్షన్", ml: "അധിക കണക്ഷൻ", kn: "ಹೆಚ್ಚುವರಿ ಸಂಪರ್ಕ" },
    "Second TV connection and multi-room set-up.": { ta: "இரண்டாவது TV இணைப்பு மற்றும் பல அறை அமைப்பு.", hi: "दूसरा TV कनेक्शन और मल्टी-रूम सेटअप।", te: "రెండవ TV కనెక్షన్ మరియు మల్టీ-రూమ్ సెటప్.", ml: "രണ്ടാമത്തെ TV കണക്ഷനും മൾട്ടി-റൂം സജ്ജീകരണവും.", kn: "ಎರಡನೇ TV ಸಂಪರ್ಕ ಮತ್ತು ಮಲ್ಟಿ-ರೂಮ್ ಸೆಟಪ್." },
    "LED TV Sales": { ta: "LED TV விற்பனை", hi: "LED TV बिक्री", te: "LED TV విక్రయాలు", ml: "LED TV വിൽപ്പന", kn: "LED TV ಮಾರಾಟ" },
    "All brands LED TV at low price.": { ta: "அனைத்து பிராண்ட் LED TV-க்களும் குறைந்த விலையில்.", hi: "सभी ब्रांड के LED TV कम कीमत पर।", te: "అన్ని బ్రాండ్‌ల LED TVలు తక్కువ ధరలో.", ml: "എല്ലാ ബ്രാൻഡ് LED TV-കളും കുറഞ്ഞ വിലയിൽ.", kn: "ಎಲ್ಲಾ ಬ್ರ್ಯಾಂಡ್‌ಗಳ LED TV ಗಳು ಕಡಿಮೆ ಬೆಲೆಯಲ್ಲಿ." },
    "TV Wall Mounting": { ta: "TV சுவரில் பொருத்துதல்", hi: "TV वॉल माउंटिंग", te: "TV వాల్ మౌంటింగ్", ml: "TV വാൾ മൗണ്ടിംഗ്", kn: "TV ವಾಲ್ ಮೌಂಟಿಂಗ್" },
    "Home and shop TV fitting with neat wiring.": { ta: "வீடு மற்றும் கடைகளுக்கு நேர்த்தியான வயரிங்குடன் TV பொருத்துதல்.", hi: "घर और दुकान में साफ़ वायरिंग के साथ TV फिटिंग।", te: "ఇల్లు, షాప్‌లో నీట్ వైరింగ్‌తో TV ఫిట్టింగ్.", ml: "വീട്ടിലും കടയിലും വൃത്തിയുള്ള വയറിംഗോടെ TV ഫിറ്റിംഗ്.", kn: "ಮನೆ ಮತ್ತು ಅಂಗಡಿಯಲ್ಲಿ ಅಚ್ಚುಕಟ್ಟಾದ ವೈರಿಂಗ್‌ನೊಂದಿಗೆ TV ಫಿಟ್ಟಿಂಗ್." },
    "Jio Fiber Broadband": { ta: "Jio Fiber பிராட்பேண்ட்", hi: "Jio Fiber ब्रॉडबैंड", te: "Jio Fiber బ్రాడ్‌బ్యాండ్", ml: "Jio Fiber ബ്രോഡ്ബാൻഡ്", kn: "Jio Fiber ಬ್ರಾಡ್‌ಬ್ಯಾಂಡ್" },
    "New Jio Fiber connection and router set-up.": { ta: "புதிய Jio Fiber இணைப்பு மற்றும் ரூட்டர் அமைப்பு.", hi: "नया Jio Fiber कनेक्शन और राउटर सेटअप।", te: "కొత్త Jio Fiber కనెక్షన్ మరియు రౌటర్ సెటప్.", ml: "പുതിയ Jio Fiber കണക്ഷനും റൂട്ടർ സജ്ജീകരണവും.", kn: "ಹೊಸ Jio Fiber ಸಂಪರ್ಕ ಮತ್ತು ರೂಟರ್ ಸೆಟಪ್." },
    "Jio Set-Top Box": { ta: "Jio செட்-டாப் பாக்ஸ்", hi: "Jio सेट-टॉप बॉक्स", te: "Jio సెట్-టాప్ బాక్స్", ml: "Jio സെറ്റ്-ടോപ്പ് ബോക്സ്", kn: "Jio ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್" },
    "Jio Fiber set-top box and Jio TV set-up.": { ta: "Jio Fiber செட்-டாப் பாக்ஸ் மற்றும் Jio TV அமைப்பு.", hi: "Jio Fiber सेट-टॉप बॉक्स और Jio TV सेटअप।", te: "Jio Fiber సెట్-టాప్ బాక్స్ మరియు Jio TV సెటప్.", ml: "Jio Fiber സെറ്റ്-ടോപ്പ് ബോക്സും Jio TV സജ്ജീകരണവും.", kn: "Jio Fiber ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್ ಮತ್ತು Jio TV ಸೆಟಪ್." },
    "Jio SIM": { ta: "Jio SIM", hi: "Jio SIM", te: "Jio SIM", ml: "Jio SIM", kn: "Jio SIM" },
    "New Jio SIM activation and porting help.": { ta: "புதிய Jio SIM செயல்பாடு மற்றும் போர்ட்டிங் உதவி.", hi: "नया Jio SIM एक्टिवेशन और पोर्टिंग सहायता।", te: "కొత్త Jio SIM యాక్టివేషన్ మరియు పోర్టింగ్ సహాయం.", ml: "പുതിയ Jio SIM ആക്ടിവേഷനും പോർട്ടിംഗ് സഹായവും.", kn: "ಹೊಸ Jio SIM ಆಕ್ಟಿವೇಶನ್ ಮತ್ತು ಪೋರ್ಟಿಂಗ್ ಸಹಾಯ." },
    "Jio Recharge (Prepaid & Postpaid)": { ta: "Jio ரீசார்ஜ் (Prepaid & Postpaid)", hi: "Jio रिचार्ज (Prepaid & Postpaid)", te: "Jio రీఛార్జ్ (Prepaid & Postpaid)", ml: "Jio റീചാർജ് (Prepaid & Postpaid)", kn: "Jio ರೀಚಾರ್ಜ್ (Prepaid & Postpaid)" },
    "Quick Jio prepaid recharge and postpaid bill payment.": { ta: "விரைவான Jio ப்ரீபெய்ட் ரீசார்ஜ் மற்றும் போஸ்ட்பெய்ட் பில் கட்டணம்.", hi: "तेज़ Jio प्रीपेड रिचार्ज और पोस्टपेड बिल भुगतान।", te: "వేగవంతమైన Jio ప్రీపెయిడ్ రీఛార్జ్ మరియు పోస్ట్‌పెయిడ్ బిల్లు చెల్లింపు.", ml: "വേഗത്തിലുള്ള Jio പ്രീപെയ്ഡ് റീചാർജും പോസ്റ്റ്പെയ്ഡ് ബിൽ പേയ്മെന്റും.", kn: "ವೇಗವಾದ Jio ಪ್ರಿಪೇಯ್ಡ್ ರೀಚಾರ್ಜ್ ಮತ್ತು ಪೋಸ್ಟ್‌ಪೇಯ್ಡ್ ಬಿಲ್ ಪಾವತಿ." },
    "Jio MNP (Port to Jio)": { ta: "Jio MNP (Jio-க்கு போர்ட்)", hi: "Jio MNP (Jio में पोर्ट)", te: "Jio MNP (Jioకి పోర్ట్)", ml: "Jio MNP (Jio-ലേക്ക് പോർട്ട്)", kn: "Jio MNP (Jio ಗೆ ಪೋರ್ಟ್)" },
    "Switch your number to Jio with MNP. New SIM connection, prepaid or postpaid.": { ta: "MNP மூலம் உங்கள் எண்ணை Jio-க்கு மாற்றவும். புதிய SIM, ப்ரீபெய்ட் அல்லது போஸ்ட்பெய்ட்.", hi: "MNP से अपना नंबर Jio में बदलें। नया SIM, प्रीपेड या पोस्टपेड।", te: "MNP ద్వారా మీ నంబర్‌ను Jioకి మార్చండి. కొత్త SIM, ప్రీపెయిడ్ లేదా పోస్ట్‌పెయిడ్.", ml: "MNP വഴി നിങ്ങളുടെ നമ്പർ Jio-ലേക്ക് മാറ്റുക. പുതിയ SIM, പ്രീപെയ്ഡ് അല്ലെങ്കിൽ പോസ്റ്റ്പെയ്ഡ്.", kn: "MNP ಮೂಲಕ ನಿಮ್ಮ ಸಂಖ್ಯೆಯನ್ನು Jio ಗೆ ಬದಲಾಯಿಸಿ. ಹೊಸ SIM, ಪ್ರಿಪೇಯ್ಡ್ ಅಥವಾ ಪೋಸ್ಟ್‌ಪೇಯ್ಡ್." },
    "Refitting": { ta: "மாற்றிப் பொருத்துதல்", hi: "री-फिटिंग", te: "రీఫిట్టింగ్", ml: "റീഫിറ്റിംഗ്", kn: "ರೀಫಿಟ್ಟಿಂಗ್" },
    "Changing house? We remove and refit your dish, CCTV and TV.": { ta: "வீடு மாறுகிறீர்களா? உங்கள் டிஷ், CCTV மற்றும் TV-ஐ அகற்றி மீண்டும் பொருத்தித் தருகிறோம்.", hi: "घर बदल रहे हैं? हम आपका डिश, CCTV और TV उतारकर फिर से फिट करते हैं।", te: "ఇల్లు మారుతున్నారా? మీ డిష్, CCTV మరియు TV తీసి మళ్లీ ఫిట్ చేస్తాము.", ml: "വീട് മാറുകയാണോ? നിങ്ങളുടെ ഡിഷ്, CCTV, TV മാറ്റി വീണ്ടും ഫിറ്റ് ചെയ്യാം.", kn: "ಮನೆ ಬದಲಾಯಿಸುತ್ತಿದ್ದೀರಾ? ನಿಮ್ಮ ಡಿಶ್, CCTV ಮತ್ತು TV ತೆಗೆದು ಮತ್ತೆ ಫಿಟ್ ಮಾಡುತ್ತೇವೆ." },
    "Dish Repair": { ta: "டிஷ் பழுதுபார்ப்பு", hi: "डिश मरम्मत", te: "డిష్ మరమ్మత్తు", ml: "ഡിഷ് അറ്റകുറ്റപ്പണി", kn: "ಡಿಶ್ ದುರಸ್ತಿ" },
    "No signal, no picture and channel problems solved.": { ta: "சிக்னல் இல்லை, படம் இல்லை மற்றும் சேனல் பிரச்சினைகளுக்குத் தீர்வு.", hi: "नो सिग्नल, नो पिक्चर और चैनल समस्याओं का समाधान।", te: "సిగ్నల్ లేకపోవడం, పిక్చర్ రాకపోవడం మరియు ఛానల్ సమస్యలకు పరిష్కారం.", ml: "സിഗ്നൽ ഇല്ലാത്തതും ചിത്രം ഇല്ലാത്തതും ചാനൽ പ്രശ്നങ്ങളും പരിഹരിക്കും.", kn: "ಸಿಗ್ನಲ್ ಇಲ್ಲದ, ಚಿತ್ರ ಬಾರದ ಮತ್ತು ಚಾನೆಲ್ ಸಮಸ್ಯೆಗಳಿಗೆ ಪರಿಹಾರ." },
    "CCTV Repair": { ta: "CCTV பழுதுபார்ப்பு", hi: "CCTV मरम्मत", te: "CCTV మరమ్మత్తు", ml: "CCTV അറ്റകുറ്റപ്പണി", kn: "CCTV ದುರಸ್ತಿ" },
    "Camera not working, DVR problem and cable fault.": { ta: "கேமரா இயங்காமை, DVR கோளாறு மற்றும் கேபிள் பழுது.", hi: "कैमरा काम न करना, DVR समस्या और केबल खराबी।", te: "కెమెరా పనిచేయకపోవడం, DVR సమస్య మరియు కేబుల్ లోపం.", ml: "ക്യാമറ പ്രവർത്തിക്കാത്തത്, DVR പ്രശ്നം, കേബിൾ തകരാർ.", kn: "ಕ್ಯಾಮೆರಾ ಕೆಲಸ ಮಾಡದಿರುವುದು, DVR ಸಮಸ್ಯೆ ಮತ್ತು ಕೇಬಲ್ ದೋಷ." },
    "Jio Fault Support": { ta: "Jio பழுது உதவி", hi: "Jio फॉल्ट सहायता", te: "Jio ఫాల్ట్ సపోర్ట్", ml: "Jio തകരാർ സഹായം", kn: "Jio ದೋಷ ಬೆಂಬಲ" },
    "Slow or no internet problem checked and fixed.": { ta: "மெதுவான அல்லது இணையம் இல்லாத பிரச்சினை சரிசெய்யப்படும்.", hi: "धीमे या बंद इंटरनेट की समस्या जाँचकर ठीक की जाती है।", te: "నెమ్మది లేదా ఇంటర్నెట్ లేని సమస్య తనిఖీ చేసి సరిచేయబడుతుంది.", ml: "വേഗത കുറഞ്ഞതോ ഇല്ലാത്തതോ ആയ ഇന്റർനെറ്റ് പ്രശ്നം പരിഹരിക്കും.", kn: "ನಿಧಾನ ಅಥವಾ ಇಲ್ಲದ ಇಂಟರ್ನೆಟ್ ಸಮಸ್ಯೆ ಸರಿಪಡಿಸಲಾಗುವುದು." },
    "24 x 7 Customer Care": { ta: "24 x 7 வாடிக்கையாளர் சேவை", hi: "24 x 7 ग्राहक सहायता", te: "24 x 7 కస్టమర్ కేర్", ml: "24 x 7 കസ്റ്റമർ കെയർ", kn: "24 x 7 ಗ್ರಾಹಕ ಸೇವೆ" },
    "Call any time for fault and support.": { ta: "பழுது மற்றும் உதவிக்காக எப்போது வேண்டுமானாலும் அழைக்கவும்.", hi: "खराबी और सहायता के लिए कभी भी कॉल करें।", te: "లోపం మరియు సహాయం కోసం ఎప్పుడైనా కాల్ చేయండి.", ml: "തകരാറിനും സഹായത്തിനും എപ്പോൾ വേണമെങ്കിലും വിളിക്കാം.", kn: "ದೋಷ ಮತ್ತು ಸಹಾಯಕ್ಕಾಗಿ ಯಾವಾಗ ಬೇಕಾದರೂ ಕರೆ ಮಾಡಿ." },
    // Places
    "Homes": { ta: "வீடுகள்", hi: "घर", te: "ఇళ్లు", ml: "വീടുകൾ", kn: "ಮನೆಗಳು" },
    "TV, dish, Wi-Fi, CCTV": { ta: "TV, டிஷ், Wi-Fi, CCTV", hi: "TV, डिश, Wi-Fi, CCTV", te: "TV, డిష్, Wi-Fi, CCTV", ml: "TV, ഡിഷ്, Wi-Fi, CCTV", kn: "TV, ಡಿಶ್, Wi-Fi, CCTV" },
    "Shops": { ta: "கடைகள்", hi: "दुकानें", te: "షాపులు", ml: "കടകൾ", kn: "ಅಂಗಡಿಗಳು" },
    "CCTV and internet": { ta: "CCTV மற்றும் இணையம்", hi: "CCTV और इंटरनेट", te: "CCTV మరియు ఇంటర్నెట్", ml: "CCTV & ഇന്റർനെറ്റ്", kn: "CCTV ಮತ್ತು ಇಂಟರ್ನೆಟ್" },
    "Schools": { ta: "பள்ளிகள்", hi: "स्कूल", te: "పాఠశాలలు", ml: "സ്കൂളുകൾ", kn: "ಶಾಲೆಗಳು" },
    "Multi-camera security": { ta: "பல கேமரா பாதுகாப்பு", hi: "मल्टी-कैमरा सुरक्षा", te: "మల్టీ-కెమెరా భద్రత", ml: "മൾട്ടി-ക്യാമറ സുരക്ഷ", kn: "ಮಲ್ಟಿ-ಕ್ಯಾಮೆರಾ ಭದ್ರತೆ" },
    "Colleges": { ta: "கல்லூரிகள்", hi: "कॉलेज", te: "కళాశాలలు", ml: "കോളേജുകൾ", kn: "ಕಾಲೇಜುಗಳು" },
    "Campus CCTV and network": { ta: "வளாக CCTV மற்றும் நெட்வொர்க்", hi: "कैंपस CCTV और नेटवर्क", te: "క్యాంపస్ CCTV మరియు నెట్‌వర్క్", ml: "ക്യാമ്പസ് CCTV & നെറ്റ്‌വർക്ക്", kn: "ಕ್ಯಾಂಪಸ್ CCTV ಮತ್ತು ನೆಟ್‌ವರ್ಕ್" },
    "Hospitals": { ta: "மருத்துவமனைகள்", hi: "अस्पताल", te: "ఆసుపత్రులు", ml: "ആശുപത്രികൾ", kn: "ಆಸ್ಪತ್ರೆಗಳು" },
    "CCTV, TV and Wi-Fi": { ta: "CCTV, TV மற்றும் Wi-Fi", hi: "CCTV, TV और Wi-Fi", te: "CCTV, TV మరియు Wi-Fi", ml: "CCTV, TV, Wi-Fi", kn: "CCTV, TV ಮತ್ತು Wi-Fi" },
    "Offices": { ta: "அலுவலகங்கள்", hi: "ऑफिस", te: "ఆఫీసులు", ml: "ഓഫീസുകൾ", kn: "ಕಚೇರಿಗಳು" },
    "Network and CCTV": { ta: "நெட்வொர்க் மற்றும் CCTV", hi: "नेटवर्क और CCTV", te: "నెట్‌వర్క్ మరియు CCTV", ml: "നെറ്റ്‌വർക്ക് & CCTV", kn: "ನೆಟ್‌ವರ್ಕ್ ಮತ್ತು CCTV" },
    "Hotels & Lodges": { ta: "ஹோட்டல்கள் & லாட்ஜ்கள்", hi: "होटल एवं लॉज", te: "హోటళ్లు & లాడ్జ్‌లు", ml: "ഹോട്ടലുകളും ലോഡ്ജുകളും", kn: "ಹೋಟೆಲ್‌ಗಳು & ಲಾಡ್ಜ್‌ಗಳು" },
    "Room TV and Wi-Fi": { ta: "அறை TV மற்றும் Wi-Fi", hi: "रूम TV और Wi-Fi", te: "రూమ్ TV మరియు Wi-Fi", ml: "റൂം TV & Wi-Fi", kn: "ಕೊಠಡಿ TV ಮತ್ತು Wi-Fi" },
    "Factories": { ta: "தொழிற்சாலைகள்", hi: "फ़ैक्ट्रियाँ", te: "ఫ్యాక్టరీలు", ml: "ഫാക്ടറികൾ", kn: "ಕಾರ್ಖಾನೆಗಳು" },
    "Security cameras": { ta: "பாதுகாப்பு கேமராக்கள்", hi: "सुरक्षा कैमरे", te: "భద్రతా కెమెరాలు", ml: "സുരക്ഷാ ക്യാമറകൾ", kn: "ಭದ್ರತಾ ಕ್ಯಾಮೆರಾಗಳು" },
    "Other Places": { ta: "மற்ற இடங்கள்", hi: "अन्य स्थान", te: "ఇతర ప్రదేశాలు", ml: "മറ്റ് സ്ഥലങ്ങൾ", kn: "ಇತರ ಸ್ಥಳಗಳು" },
    "Other places are also available, contact us": { ta: "மற்ற இடங்களுக்கும் சேவை கிடைக்கும், எங்களைத் தொடர்பு கொள்ளவும்", hi: "अन्य स्थान भी उपलब्ध हैं, संपर्क करें", te: "ఇతర ప్రదేశాలకూ అందుబాటులో ఉంది, సంప్రదించండి", ml: "മറ്റ് സ്ഥലങ്ങളിലും സേവനം ലഭ്യം, ബന്ധപ്പെടുക", kn: "ಇತರ ಸ್ಥಳಗಳಲ್ಲೂ ಲಭ್ಯವಿದೆ, ಸಂಪರ್ಕಿಸಿ" },
    // Product descriptions
    "New Jio prepaid and postpaid SIM activation and porting help.": { ta: "புதிய Jio ப்ரீபெய்ட் & போஸ்ட்பெய்ட் SIM செயல்பாடு மற்றும் போர்ட்டிங் உதவி.", hi: "नया Jio प्रीपेड व पोस्टपेड SIM एक्टिवेशन और पोर्टिंग सहायता।", te: "కొత్త Jio ప్రీపెయిడ్ & పోస్ట్‌పెయిడ్ SIM యాక్టివేషన్ మరియు పోర్టింగ్ సహాయం.", ml: "പുതിയ Jio പ്രീപെയ്ഡ്, പോസ്റ്റ്പെയ്ഡ് SIM ആക്ടിവേഷനും പോർട്ടിംഗ് സഹായവും.", kn: "ಹೊಸ Jio ಪ್ರಿಪೇಯ್ಡ್ & ಪೋಸ್ಟ್‌ಪೇಯ್ಡ್ SIM ಆಕ್ಟಿವೇಶನ್ ಮತ್ತು ಪೋರ್ಟಿಂಗ್ ಸಹಾಯ." },
    // Camera types list
    "Dome Camera (indoor)": { ta: "டோம் கேமரா (உட்புறம்)", hi: "डोम कैमरा (इंडोर)", te: "డోమ్ కెమెరా (ఇండోర్)", ml: "ഡോം ക്യാമറ (ഇൻഡോർ)", kn: "ಡೋಮ್ ಕ್ಯಾಮೆರಾ (ಒಳಾಂಗಣ)" },
    "Bullet Camera (outdoor)": { ta: "புல்லட் கேமரா (வெளிப்புறம்)", hi: "बुलेट कैमरा (आउटडोर)", te: "బుల్లెట్ కెమెరా (అవుట్‌డోర్)", ml: "ബുള്ളറ്റ് ക്യാമറ (ഔട്ട്ഡോർ)", kn: "ಬುಲೆಟ್ ಕ್ಯಾಮೆರಾ (ಹೊರಾಂಗಣ)" },
    "PTZ Camera (rotating)": { ta: "PTZ கேமரா (சுழலும்)", hi: "PTZ कैमरा (घूमने वाला)", te: "PTZ కెమెరా (తిరిగే)", ml: "PTZ ക്യാമറ (കറങ്ങുന്ന)", kn: "PTZ ಕ್ಯಾಮೆರಾ (ತಿರುಗುವ)" },
    "IP Camera (network)": { ta: "IP கேமரா (நெட்வொர்க்)", hi: "IP कैमरा (नेटवर्क)", te: "IP కెమెరా (నెట్‌వర్క్)", ml: "IP ക്യാമറ (നെറ്റ്‌വർക്ക്)", kn: "IP ಕ್ಯಾಮೆರಾ (ನೆಟ್‌ವರ್ಕ್)" },
    "Wi-Fi Camera": { ta: "Wi-Fi கேமரா", hi: "Wi-Fi कैमरा", te: "Wi-Fi కెమెరా", ml: "Wi-Fi ക്യാമറ", kn: "Wi-Fi ಕ್ಯಾಮೆರಾ" },
    "Solar Camera": { ta: "சோலார் கேமரா", hi: "सोलर कैमरा", te: "సోలార్ కెమెరా", ml: "സോളാർ ക്യാമറ", kn: "ಸೋಲಾರ್ ಕ್ಯಾಮೆರಾ" },
    "HD / Analog Camera": { ta: "HD / அனலாக் கேமரா", hi: "HD / एनालॉग कैमरा", te: "HD / అనలాగ్ కెమెరా", ml: "HD / അനലോഗ് ക്യാമറ", kn: "HD / ಅನಲಾಗ್ ಕ್ಯಾಮೆರಾ" },
    "Wireless / 4G SIM Camera": { ta: "வயர்லெஸ் / 4G SIM கேமரா", hi: "वायरलेस / 4G SIM कैमरा", te: "వైర్‌లెస్ / 4G SIM కెమెరా", ml: "വയർലെസ് / 4G SIM ക്യാമറ", kn: "ವೈರ್‌ಲೆಸ್ / 4G SIM ಕ್ಯಾಮೆರಾ" },
    "DVR and NVR Recorder": { ta: "DVR & NVR ரெக்கார்டர்", hi: "DVR और NVR रिकॉर्डर", te: "DVR & NVR రికార్డర్", ml: "DVR & NVR റെക്കോർഡർ", kn: "DVR & NVR ರೆಕಾರ್ಡರ್" },
    "Dahua Camera": { ta: "Dahua கேமரா", hi: "Dahua कैमरा", te: "Dahua కెమెరా", ml: "Dahua ക്യാമറ", kn: "Dahua ಕ್ಯಾಮೆರಾ" },
    // Dish types list
    "DTH Dish Antenna and LNB": { ta: "DTH டிஷ் ஆன்டெனா மற்றும் LNB", hi: "DTH डिश एंटीना और LNB", te: "DTH డిష్ యాంటెనా & LNB", ml: "DTH ഡിഷ് ആന്റിന & LNB", kn: "DTH ಡಿಶ್ ಆಂಟೆನಾ & LNB" },
    "SD Set-Top Box": { ta: "SD செட்-டாப் பாக்ஸ்", hi: "SD सेट-टॉप बॉक्स", te: "SD సెట్-టాప్ బాక్స్", ml: "SD സെറ്റ്-ടോപ്പ് ബോക്സ്", kn: "SD ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್" },
    "HD Set-Top Box": { ta: "HD செட்-டாப் பாக்ஸ்", hi: "HD सेट-टॉप बॉक्स", te: "HD సెట్-టాప్ బాక్స్", ml: "HD സെറ്റ്-ടോപ്പ് ബോക്സ്", kn: "HD ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್" },
    "Recording (PVR) Set-Top Box": { ta: "ரெக்கார்டிங் (PVR) செட்-டாப் பாக்ஸ்", hi: "रिकॉर्डिंग (PVR) सेट-टॉप बॉक्स", te: "రికార్డింగ్ (PVR) సెట్-టాప్ బాక్స్", ml: "റെക്കോർഡിംഗ് (PVR) സെറ്റ്-ടോപ്പ് ബോക്സ്", kn: "ರೆಕಾರ್ಡಿಂಗ್ (PVR) ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್" },
    "DD Free Dish Antenna": { ta: "DD Free Dish ஆன்டெனா", hi: "DD Free Dish एंटीना", te: "DD Free Dish యాంటెనా", ml: "DD Free Dish ആന്റിന", kn: "DD Free Dish ಆಂಟೆನಾ" },
    "Multi-TV / Extra Connection": { ta: "பல TV / கூடுதல் இணைப்பு", hi: "मल्टी-TV / अतिरिक्त कनेक्शन", te: "మల్టీ-TV / అదనపు కనెక్షన్", ml: "മൾട്ടി-TV / അധിക കണക്ഷൻ", kn: "ಮಲ್ಟಿ-TV / ಹೆಚ್ಚುವರಿ ಸಂಪರ್ಕ" },
    "RG-6 Cable and F-type Connector": { ta: "RG-6 கேபிள் & F-type கனெக்டர்", hi: "RG-6 केबल और F-type कनेक्टर", te: "RG-6 కేబుల్ & F-type కనెక్టర్", ml: "RG-6 കേബിൾ & F-type കണക്ടർ", kn: "RG-6 ಕೇಬಲ್ & F-type ಕನೆಕ್ಟರ್" },
    // Jio materials list
    "Thin Fiber-Optic Cables": { ta: "மெல்லிய ஃபைபர்-ஆப்டிக் கேபிள்கள்", hi: "पतली फाइबर-ऑप्टिक केबल", te: "సన్నని ఫైబర్-ఆప్టిక్ కేబుళ్లు", ml: "നേർത്ത ഫൈബർ-ഒപ്റ്റിക് കേബിളുകൾ", kn: "ತೆಳುವಾದ ಫೈಬರ್-ಆಪ್ಟಿಕ್ ಕೇಬಲ್‌ಗಳು" },
    "Jio WiFi Router / Gateway (ONT)": { ta: "Jio WiFi ரூட்டர் / Gateway (ONT)", hi: "Jio WiFi राउटर / Gateway (ONT)", te: "Jio WiFi రౌటర్ / Gateway (ONT)", ml: "Jio WiFi റൂട്ടർ / Gateway (ONT)", kn: "Jio WiFi ರೂಟರ್ / Gateway (ONT)" },
    "LAN / Ethernet Cables": { ta: "LAN / ஈதர்நெட் கேபிள்கள்", hi: "LAN / ईथरनेट केबल", te: "LAN / ఈథర్నెట్ కేబుళ్లు", ml: "LAN / ഇഥർനെറ്റ് കേബിളുകൾ", kn: "LAN / ಈಥರ್ನೆಟ್ ಕೇಬಲ್‌ಗಳು" },
    "HDMI Cables": { ta: "HDMI கேபிள்கள்", hi: "HDMI केबल", te: "HDMI కేబుళ్లు", ml: "HDMI കേബിളുകൾ", kn: "HDMI ಕೇಬಲ್‌ಗಳು" },
    "Power Adapters": { ta: "பவர் அடாப்டர்கள்", hi: "पावर एडॉप्टर", te: "పవర్ అడాప్టర్లు", ml: "പവർ അഡാപ്റ്ററുകൾ", kn: "ಪವರ್ ಅಡಾಪ್ಟರ್‌ಗಳು" },
    "Jio Set-Top Box and Remote": { ta: "Jio செட்-டாப் பாக்ஸ் & ரிமோட்", hi: "Jio सेट-टॉप बॉक्स और रिमोट", te: "Jio సెట్-టాప్ బాక్స్ & రిమోట్", ml: "Jio സെറ്റ്-ടോപ്പ് ബോക്സും റിമോട്ടും", kn: "Jio ಸೆಟ್-ಟಾಪ್ ಬಾಕ್ಸ್ & ರಿಮೋಟ್" },
    "Wall Clips and Cable Nails": { ta: "சுவர் கிளிப்புகள் & கேபிள் ஆணிகள்", hi: "वॉल क्लिप्स और केबल नेल्स", te: "వాల్ క్లిప్స్ & కేబుల్ నెయిల్స్", ml: "വാൾ ക്ലിപ്പുകളും കേബിൾ നെയിലുകളും", kn: "ವಾಲ್ ಕ್ಲಿಪ್ಸ್ & ಕೇಬಲ್ ನೇಲ್ಸ್" }
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGUAGES.some(function (l) { return l.code === saved; })) {
        return saved;
      }
    } catch (e) {}
    return DEFAULT_LANG;
  }

  let currentLang = getSavedLang();

  function t(key) {
    const dict = UI[currentLang] || UI[DEFAULT_LANG];
    if (dict && Object.prototype.hasOwnProperty.call(dict, key)) {
      return dict[key];
    }
    return (UI[DEFAULT_LANG] && UI[DEFAULT_LANG][key]) || key;
  }

  function tText(englishText) {
    if (!englishText || currentLang === "en") return englishText;
    const trimmed = englishText.trim();
    const entry = TEXT[trimmed];
    if (entry && entry[currentLang]) return entry[currentLang];
    return englishText;
  }

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-html");
      if (key) el.innerHTML = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });

    // Update elements that contain an inline SVG call icon + text label
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-label");
      const target = el.querySelector(".call-label");
      if (key && target) target.textContent = t(key);
    });
  }

  function updateAllSwitchers() {
    const meta = LANGUAGES.find(function (l) { return l.code === currentLang; }) || LANGUAGES[0];
    document.querySelectorAll(".lang-switcher").forEach(function (sw) {
      const cur = sw.querySelector(".lang-current");
      if (cur) cur.textContent = meta.native;
      const head = sw.querySelector(".lang-menu-head");
      if (head) head.textContent = t("langMenuHead");
      sw.querySelectorAll(".lang-option").forEach(function (btn) {
        const isSel = btn.getAttribute("data-lang") === currentLang;
        btn.setAttribute("aria-selected", isSel ? "true" : "false");
      });
    });
  }

  function setLang(langCode) {
    if (!LANGUAGES.some(function (l) { return l.code === langCode; })) return;
    currentLang = langCode;
    try { localStorage.setItem(STORAGE_KEY, currentLang); } catch (e) {}
    applyStaticTranslations();
    updateAllSwitchers();
    window.dispatchEvent(new CustomEvent("dsk:langchange", { detail: { lang: currentLang } }));
  }

  function buildSwitcher() {
    const sw = document.createElement("div");
    sw.className = "lang-switcher";

    const globeSvg =
      '<svg class="lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<circle cx="12" cy="12" r="10"/>' +
      '<path d="M2 12h20"/>' +
      '<path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>' +
      '</svg>';

    const chevronSvg =
      '<svg class="lang-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      '<polyline points="6 9 12 15 18 9"/>' +
      '</svg>';

    const optionsHtml = LANGUAGES.map(function (l, idx) {
      const sep = idx === 1 ? '<div class="lang-option-sep" aria-hidden="true"></div>' : '';
      return sep +
        '<button type="button" class="lang-option" role="option" data-lang="' + l.code + '" aria-selected="' + (l.code === currentLang ? "true" : "false") + '">' +
          '<span class="lang-radio" aria-hidden="true"></span>' +
          '<span class="lang-names">' +
            '<span class="lang-native">' + l.native + '</span>' +
            '<span class="lang-sub">' + l.sub + '</span>' +
          '</span>' +
        '</button>';
    }).join("");

    const curMeta = LANGUAGES.find(function (l) { return l.code === currentLang; }) || LANGUAGES[0];
    sw.innerHTML =
      '<button type="button" class="lang-trigger" aria-haspopup="listbox" aria-expanded="false" aria-label="Change language">' +
        globeSvg +
        '<span class="lang-current">' + curMeta.native + '</span>' +
        chevronSvg +
      '</button>' +
      '<div class="lang-menu" role="listbox" aria-label="Languages">' +
        '<div class="lang-menu-head">' + t("langMenuHead") + '</div>' +
        optionsHtml +
      '</div>';

    const trigger = sw.querySelector(".lang-trigger");
    trigger.addEventListener("click", function (e) {
      e.stopPropagation();
      const willOpen = !sw.classList.contains("open");
      document.querySelectorAll(".lang-switcher.open").forEach(function (other) {
        other.classList.remove("open");
        other.querySelector(".lang-trigger").setAttribute("aria-expanded", "false");
      });
      sw.classList.toggle("open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    sw.querySelectorAll(".lang-option").forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        e.stopPropagation();
        const code = btn.getAttribute("data-lang");
        setLang(code);
        sw.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
      });
    });

    return sw;
  }

  function mountSwitchers() {
    document.querySelectorAll(".lang-slot").forEach(function (slot) {
      slot.innerHTML = "";
      slot.appendChild(buildSwitcher());
    });
  }

  // Close open dropdown on outside click or Escape key
  document.addEventListener("click", function () {
    document.querySelectorAll(".lang-switcher.open").forEach(function (sw) {
      sw.classList.remove("open");
      sw.querySelector(".lang-trigger").setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      document.querySelectorAll(".lang-switcher.open").forEach(function (sw) {
        sw.classList.remove("open");
        sw.querySelector(".lang-trigger").setAttribute("aria-expanded", "false");
      });
    }
  });

  // Public API used by script.js
  window.DSK_I18N = {
    getLang: function () { return currentLang; },
    setLang: setLang,
    t: t,
    text: tText,
    languages: LANGUAGES
  };

  function init() {
    mountSwitchers();
    applyStaticTranslations();
    updateAllSwitchers();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
