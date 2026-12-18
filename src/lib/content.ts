// All site copy lives here, in Tamil (ta) and English (en).
// Edit this file to change any text, contact detail or product on the website.

export type Lang = "ta" | "en";
export type T = { ta: string; en: string };

export const contact = {
  phoneDisplay: "90433 95411",
  phoneIntl: "919043395411",
  email: "pasuthaaiviboothi@gmail.com",
  handle: "pasuthaaiviboothi",
  gstin: "33DAEPK4068K3ZI",
  business: "Palani Mayil Marketing",
  address: {
    ta: "பழனி மயில் மார்க்கெட்டிங், தேவர் நகர், மானூர், பழனி – 624 618, திண்டுக்கல் மாவட்டம், தமிழ்நாடு.",
    en: "Palani Mayil Marketing, Devar Nagar, Manoor, Palani – 624 618, Dindigul District, Tamil Nadu.",
  },
  // Check these profile links match the real accounts.
  socials: {
    instagram: "https://www.instagram.com/pasuthaaiviboothi",
    facebook: "https://www.facebook.com/pasuthaaiviboothi",
    twitter: "https://x.com/pasuthaaiviboothi",
  },
  mapEmbed: "https://www.google.com/maps?q=Devar+Nagar,+Manoor,+Palani,+Tamil+Nadu+624618&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Devar+Nagar+Manoor+Palani+624618",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${contact.phoneIntl}?text=${encodeURIComponent(message)}`;
}

export const nav: { id: string; label: T }[] = [
  { id: "home", label: { ta: "முகப்பு", en: "Home" } },
  { id: "story", label: { ta: "மரபு", en: "Our Story" } },
  { id: "products", label: { ta: "தயாரிப்புகள்", en: "Products" } },
  { id: "process", label: { ta: "செய்முறை", en: "Process" } },
  { id: "ritual", label: { ta: "அணியும் முறை", en: "How to Wear" } },
  { id: "contact", label: { ta: "தொடர்பு", en: "Contact" } },
];

export const ui = {
  brand: { ta: "பசுத்தாய் விபூதி", en: "Pasuthaai Viboothi" },
  orderNow: { ta: "ஆர்டர் செய்ய", en: "Order Now" },
  orderOnWhatsapp: { ta: "வாட்ஸ்அப்பில் ஆர்டர்", en: "Order on WhatsApp" },
  explore: { ta: "மேலும் அறிய", en: "Discover More" },
  callUs: { ta: "அழைக்க", en: "Call Us" },
  scroll: { ta: "கீழே உருட்டவும்", en: "Scroll" },
  whatsappMsg: {
    ta: "வணக்கம்! பசுத்தாய் விபூதி ஆர்டர் செய்ய விரும்புகிறேன்.",
    en: "Hello! I would like to order Pasuthaai Viboothi.",
  },
};

export const hero = {
  eyebrow: { ta: "பழனியிலிருந்து, பக்தியுடன்", en: "From Palani, with devotion" },
  line1: { ta: "இயற்கையின் தூய்மை...", en: "The purity of nature..." },
  line2: { ta: "பாரம்பரியத்தின் பெருமை...", en: "The pride of tradition..." },
  line3: { ta: "ஆயிரம் ஆண்டுகளாக மாறாத மரபு...", en: "A heritage unchanged for a thousand years..." },
  tagline: { ta: "நாட்டு பசு சாணத்தினால் தயாரிக்கப்பட்டது", en: "Made from original native cow dung" },
  body: {
    ta: "நாட்டு பசுவின் சாணத்தை பாரம்பரிய முறையில் எரித்து தயாரிக்கப்பட்ட தூய திருநீறு — உங்கள் தினசரி வழிபாட்டிற்காக.",
    en: "Pure holy ash made the traditional way from the dung of native cows, for your daily worship.",
  },
  badges: [
    { value: "100%", label: { ta: "இயற்கை", en: "Natural" } },
    { value: "நாட்டு", label: { ta: "பசு சாணம்", en: "Native cow" } },
    { value: "∞", label: { ta: "பாரம்பரியம்", en: "Tradition" } },
  ],
};

export const marquee: T[] = [
  { ta: "100% இயற்கை", en: "100% Natural" },
  { ta: "நாட்டு பசு சாணம்", en: "Native Cow Dung" },
  { ta: "பாரம்பரிய முறை", en: "Traditional Method" },
  { ta: "பழனியிலிருந்து", en: "From Palani" },
  { ta: "தூய திருநீறு", en: "Pure Holy Ash" },
  { ta: "பக்தியுடன் தயாரிப்பு", en: "Made with Devotion" },
];

export const story = {
  kicker: { ta: "எங்கள் மரபு", en: "Our Heritage" },
  title: { ta: "ஆயிரம் ஆண்டுகளாக மாறாத மரபு", en: "A tradition unchanged for a thousand years" },
  p1: {
    ta: "தமிழர் இல்லங்களிலும் கோவில்களிலும் நூற்றாண்டுகளாக பக்தியின் அடையாளமாக திருநீறு அணியப்படுகிறது. சிவபெருமானையும் முருகப்பெருமானையும் நினைவூட்டும் அந்த மூன்று வெண்கோடுகள் நம் வாழ்வின் ஒரு பகுதி.",
    en: "In Tamil homes and temples, thiruneeru has been worn for centuries as a mark of devotion. The three white lines that call Lord Shiva and Lord Murugan to mind are part of everyday life.",
  },
  p2: {
    ta: "'பசுத்தாய்' — தாய் போல் நம்மைக் காக்கும் பசுவைப் போற்றும் பெயர். ஒவ்வொரு ஜாடியும் நாட்டு பசுவின் சாணத்தில் தொடங்கி, நம் முன்னோர் செய்த அதே முறையில் தயாராகிறது.",
    en: "'Pasuthaai' means Mother Cow, a name that honours the cow who cares for us like a mother. Every jar begins with the dung of native cows and is prepared the same way our elders made it.",
  },
  quote: {
    ta: "பக்தியுடன் பாரம்பரியம் இணைந்திட...",
    en: "Where devotion meets tradition...",
  },
};

export const showcase = {
  kicker: { ta: "ஜாடியை அறிவோம்", en: "Meet the Jar" },
  title: { ta: "இரு முகங்கள், ஒரே தூய்மை", en: "Two faces, one purity" },
  points: [
    {
      title: { ta: "தங்க முத்திரை", en: "The golden seal" },
      body: {
        ta: "திரிபுண்டரமும் தங்கச் சித்திரமும் கொண்ட எங்கள் அடையாளம்.",
        en: "Our emblem: the sacred tripundra set in an ornate golden frame.",
      },
    },
    {
      title: { ta: "தெளிவான ஜாடி", en: "A clear jar" },
      body: {
        ta: "உள்ளே இருக்கும் மென்மையான சாம்பலை நேரடியாகக் காணலாம்.",
        en: "See the soft, fine ash inside before you open it.",
      },
    },
    {
      title: { ta: "முழு விவரங்கள்", en: "Every detail printed" },
      body: {
        ta: "முகவரி, GST எண், தொடர்பு விவரங்கள் — அனைத்தும் ஜாடியிலேயே.",
        en: "Address, GST number and contact details, all printed on the jar.",
      },
    },
  ],
};

export const features = {
  kicker: { ta: "ஏன் பசுத்தாய்?", en: "Why Pasuthaai?" },
  title: { ta: "தூய்மையின் அடையாளம்", en: "A mark of purity" },
  items: [
    {
      icon: "leaf",
      title: { ta: "100% இயற்கை", en: "100% Natural" },
      body: { ta: "நாட்டு பசு சாணத்தின் சாம்பல் மட்டுமே.", en: "Nothing but the ash of native cow dung." },
    },
    {
      icon: "cow",
      title: { ta: "நாட்டு பசு", en: "Native Cows" },
      body: {
        ta: "நாட்டு பசுக்களின் சாணத்தால் மட்டுமே தயாரிக்கப்படுகிறது.",
        en: "Made only from the dung of native (naattu) cows.",
      },
    },
    {
      icon: "flame",
      title: { ta: "பாரம்பரிய முறை", en: "Traditional Method" },
      body: {
        ta: "நம் முன்னோர் பின்பற்றிய பழமையான முறையில் தயாரிப்பு.",
        en: "Prepared the age-old way our elders followed.",
      },
    },
    {
      icon: "sparkle",
      title: { ta: "மென்மையான பொடி", en: "Soft, Fine Powder" },
      body: {
        ta: "நெற்றியில் மென்மையாக பூசும் வகையில் நன்கு சலிக்கப்பட்டது.",
        en: "Finely sieved so it spreads smoothly on the forehead.",
      },
    },
    {
      icon: "jar",
      title: { ta: "பாதுகாப்பான ஜாடி", en: "Sturdy Lidded Jar" },
      body: {
        ta: "ஈரம் படாமல் சுத்தமாக வைக்க உறுதியான மூடி.",
        en: "A firm lid keeps the ash dry and clean.",
      },
    },
    {
      icon: "temple",
      title: { ta: "பழனியிலிருந்து", en: "From Palani" },
      body: {
        ta: "முருகப்பெருமானின் அறுபடை வீடுகளில் ஒன்றான பழனியிலிருந்து.",
        en: "From Palani, one of the six sacred abodes of Lord Murugan.",
      },
    },
  ],
};

export const process = {
  kicker: { ta: "செய்முறை", en: "The Process" },
  title: { ta: "பசுவிலிருந்து பூஜை அறை வரை", en: "From the cow to your pooja room" },
  steps: [
    {
      title: { ta: "சேகரிப்பு", en: "Gather" },
      body: { ta: "நாட்டு பசுக்களிடமிருந்து சாணம் சேகரிக்கப்படுகிறது.", en: "Dung is gathered from native cows." },
    },
    {
      title: { ta: "உலர்த்துதல்", en: "Sun-dry" },
      body: { ta: "வறட்டிகளாகத் தட்டி வெயிலில் உலர்த்தப்படுகிறது.", en: "It is shaped into cakes (varatti) and dried in the sun." },
    },
    {
      title: { ta: "எரித்தல்", en: "Burn" },
      body: {
        ta: "பாரம்பரிய முறையில் மெதுவாக எரித்து தூய சாம்பலாக்கப்படுகிறது.",
        en: "The cakes are slow-burned the traditional way until only pure ash remains.",
      },
    },
    {
      title: { ta: "சலித்தல்", en: "Sieve" },
      body: { ta: "மென்மையான பொடியாக மீண்டும் மீண்டும் சலிக்கப்படுகிறது.", en: "The ash is sieved again and again into a fine powder." },
    },
    {
      title: { ta: "பொதி செய்தல்", en: "Pack" },
      body: { ta: "ஜாடிகளில் அடைத்து உங்கள் இல்லத்திற்கு அனுப்பப்படுகிறது.", en: "It is sealed in jars and sent to your home." },
    },
  ],
};

// Add size / weight / price when known, e.g. size: "250 g", price: "₹120".
export const products = {
  kicker: { ta: "எங்கள் தயாரிப்புகள்", en: "Our Products" },
  title: { ta: "உங்களுக்கான ஜாடியைத் தேர்ந்தெடுங்கள்", en: "Choose your jar" },
  note: {
    ta: "எடை மற்றும் விலை விவரங்களுக்கு வாட்ஸ்அப்பில் தொடர்பு கொள்ளுங்கள்.",
    en: "Message us on WhatsApp for weights and prices.",
  },
  items: [
    {
      id: "large",
      name: { ta: "பெரிய ஜாடி", en: "Large Jar" },
      desc: { ta: "குடும்பத்திற்கும் கோவில் பயன்பாட்டிற்கும் ஏற்றது.", en: "Ideal for families and temple use." },
      front: "/images/jar-tall-front.webp",
      back: "/images/jar-tall-back.webp",
      size: "",
      price: "",
    },
    {
      id: "regular",
      name: { ta: "சிறிய ஜாடி", en: "Regular Jar" },
      desc: { ta: "தினசரி பூஜைக்கும் பரிசளிக்கவும் ஏற்றது.", en: "Perfect for daily pooja and for gifting." },
      front: "/images/jar-small-front.webp",
      back: "/images/jar-small-back.webp",
      size: "",
      price: "",
    },
  ],
};

export const ritual = {
  kicker: { ta: "திருநீறு அணியும் முறை", en: "How to Wear Thiruneeru" },
  title: { ta: "மூன்று கோடுகள், ஒரு பக்தி", en: "Three lines, one devotion" },
  steps: [
    {
      title: { ta: "எடுத்தல்", en: "Take" },
      body: {
        ta: "வலது கையின் மூன்று விரல்களால் சிறிது திருநீறு எடுக்கவும்.",
        en: "Take a pinch of viboothi with three fingers of your right hand.",
      },
    },
    {
      title: { ta: "தியானம்", en: "Pray" },
      body: { ta: "'ஓம் நமசிவாய' என்று மனதார உச்சரிக்கவும்.", en: "Chant 'Om Namah Shivaya' with a calm mind." },
    },
    {
      title: { ta: "பூசுதல்", en: "Apply" },
      body: {
        ta: "நெற்றியில் இடமிருந்து வலமாக மூன்று கோடுகளாக பூசவும்.",
        en: "Draw three horizontal lines across your forehead, from left to right.",
      },
    },
    {
      title: { ta: "பொட்டு", en: "Bindi" },
      body: { ta: "நடுவில் குங்குமப் பொட்டு வைத்து நிறைவு செய்யவும்.", en: "Finish with a dot of kumkumam at the centre." },
    },
  ],
};

export const gallery = {
  kicker: { ta: "காட்சியகம்", en: "Gallery" },
  title: { ta: "அருகில் இருந்து பாருங்கள்", en: "Take a closer look" },
  images: [
    { src: "/images/jar-tall-front.webp", alt: { ta: "பெரிய ஜாடி – முன்புறம்", en: "Large jar, front" }, w: 1000, h: 1982 },
    { src: "/images/lid-photo.webp", alt: { ta: "ஜாடி மூடி – பசு மற்றும் கன்று", en: "Jar lid with the cow and calf" }, w: 1100, h: 1650 },
    { src: "/images/jar-small-back.webp", alt: { ta: "சிறிய ஜாடி – பின்புறம்", en: "Regular jar, back" }, w: 1000, h: 1446 },
    { src: "/images/poster.webp", alt: { ta: "பசுத்தாய் விபூதி விளம்பரம்", en: "Pasuthaai Viboothi poster" }, w: 1200, h: 1600 },
    { src: "/images/jar-small-front.webp", alt: { ta: "சிறிய ஜாடி – முன்புறம்", en: "Regular jar, front" }, w: 1000, h: 1448 },
    { src: "/images/jar-tall-back.webp", alt: { ta: "பெரிய ஜாடி – பின்புறம்", en: "Large jar, back" }, w: 1000, h: 1966 },
  ],
};

export const order = {
  line1: { ta: "பக்தியுடன் பாரம்பரியம் இணைந்திட", en: "Bring devotion and tradition together" },
  line2: { ta: "இன்றே ஆர்டர் செய்யுங்கள்....", en: "Order yours today..." },
};

export const contactSection = {
  kicker: { ta: "தொடர்பு கொள்ள", en: "Get in Touch" },
  title: { ta: "உங்கள் அழைப்பிற்காக காத்திருக்கிறோம்", en: "We would love to hear from you" },
  phone: { ta: "தொலைபேசி / வாட்ஸ்அப்", en: "Phone / WhatsApp" },
  email: { ta: "மின்னஞ்சல்", en: "Email" },
  address: { ta: "முகவரி", en: "Address" },
  follow: { ta: "எங்களைப் பின்தொடருங்கள்", en: "Follow us" },
  directions: { ta: "வழி காட்டு", en: "Get directions" },
};

export const footer = {
  rights: { ta: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.", en: "All rights reserved." },
  made: { ta: "பழனியில் பக்தியுடன் தயாரிக்கப்பட்டது", en: "Made with devotion in Palani" },
};
