/* =========================================================================
   Jain Wedding Invitation — Interactive Experience
   3D Flip Book · Pull-to-Reveal Scroll · 3D Festivities Coverflow ·
   Dynamic Travel & Google Maps · Direct Google Calendar · WhatsApp RSVP
   ========================================================================= */

(function () {
  'use strict';

  // Default host WhatsApp number (auto-overridden by wedding.properties)
  const HOST_WHATSAPP_NUMBER = '919685790871';
  let hostWhatsAppNumber = HOST_WHATSAPP_NUMBER;
  const STORAGE_KEY_BLESSINGS = 'jain_wedding_blessings_v1';

  // Default invitation details (guests cannot edit these; edit wedding.properties to update!)
  // Changing venueName or venueAddress automatically updates Scroll, Reception,
  // Google Maps links & embed, Copy Address, Google Calendar locations, and Travel notes.
  const INVITATION_CONFIG = {
    groomFirst: 'Arihant',
    groomFull: 'Arihant Jain',
    brideFirst: 'Mohini',
    brideFull: 'Mohini Jain',
    groomParentsLine: 'Smt. Meera & Shri Rajesh Doshi',
    brideParentsLine: 'Smt. Sunita & Shri Vikram Kothari',
    grandparents: 'With the eternal blessings of Late Shri Chandrakantbhai & Smt. Shantaben Doshi',
    dateRange: 'February 19 – 20, 2027',
    muhuratDateLabel: 'Saturday, 20 February 2027',
    muhuratDayName: 'Saturday',
    muhuratDayNumber: '20',
    muhuratMonth: 'February',
    muhuratYear: '2027',
    muhuratTimeLabel: '4:30 PM',
    rsvpDeadline: 'January 25, 2027',
    rsvpRefYear: '2027',
    chauviharTime: '5:30 PM',
    venueName: 'Shree Padmavati Marble Haveli',
    venueAddress: 'Fateh Sagar Lake Road, Udaipur, Rajasthan 313001',
    // Leave blank ('') to auto-generate By Air / By Rail notes from venueAddress
    airportNote: '',
    railNote: '',
    muhuratISO: '2027-02-20T16:30',
    footerParivar: 'With Love & Best Compliments — Doshi & Kothari Parivar'
  };

  const DEFAULT_BLESSINGS = [
    {
      name: 'Shri Pravin & Rekha Sanghvi',
      relation: 'Mumbai · Family Elders',
      message: 'Jai Jinendra! May Arihant Bhagwan shower endless peace, right faith, and joyful harmony upon Arihant and Mohini as they walk this sacred path together.'
    },
    {
      name: 'Dr. Kavita & Nilesh Jain',
      relation: 'Ahmedabad · Maternal Uncle & Aunt',
      message: 'Heartiest congratulations to both Doshi and Kothari families. Wishing the lovely couple a lifetime filled with Ahimsa, compassion, and quiet laughter.'
    },
    {
      name: 'Rohan & Pooja Mehta',
      relation: 'Bengaluru · Friends',
      message: 'So honored to celebrate such a serene, meaningful union in Udaipur. Counting down the days to the Snatra Pooja and celebrations!'
    }
  ];

  // Auto-matched Travel presets for major Indian cities
  const TRAVEL_PRESETS = {
    udaipur: {
      air: 'Maharana Pratap Airport, Udaipur (UDR) is approximately 35 minutes away; complimentary shuttle transfers are arranged for arriving guests.',
      rail: 'Udaipur City Railway Station is approximately 20 minutes from the venue.'
    },
    jaipur: {
      air: 'Jaipur International Airport (JAI) serves the city with convenient cab and shuttle access to the venue.',
      rail: 'Jaipur Junction Railway Station connects directly to major cities across India.'
    },
    jodhpur: {
      air: 'Jodhpur Airport (JDH) offers direct flights from major hubs; local taxis are readily available.',
      rail: 'Jodhpur Junction Railway Station is the closest major rail hub to the venue.'
    },
    ahmedabad: {
      air: 'Sardar Vallabhbhai Patel International Airport (AMD) serves Ahmedabad with convenient transfers.',
      rail: 'Ahmedabad Junction (Kalupur) Railway Station offers frequent national rail connections.'
    },
    mumbai: {
      air: 'Chhatrapati Shivaji Maharaj International Airport (BOM) serves Mumbai with 24/7 taxi and cab access.',
      rail: 'Mumbai Central, Dadar, and CSMT stations connect seamlessly across the city.'
    },
    delhi: {
      air: 'Indira Gandhi International Airport (DEL) serves Delhi NCR with Airport Express and cab transfers.',
      rail: 'New Delhi (NDLS) and Hazrat Nizamuddin (NZM) stations connect directly to the city.'
    },
    'new delhi': {
      air: 'Indira Gandhi International Airport (DEL) serves Delhi NCR with Airport Express and cab transfers.',
      rail: 'New Delhi (NDLS) and Hazrat Nizamuddin (NZM) stations connect directly to the city.'
    },
    indore: {
      air: 'Devi Ahilya Bai Holkar Airport (IDR) serves Indore with convenient city transfers to the venue.',
      rail: 'Indore Junction Railway Station is centrally located with easy cab access.'
    },
    bhopal: {
      air: 'Raja Bhoj Airport (BHO) serves Bhopal with convenient taxi transfers to the venue.',
      rail: 'Bhopal Junction and Rani Kamalapati stations offer frequent rail connectivity.'
    },
    surat: {
      air: 'Surat International Airport (STV) connects to major Indian cities with cab access to the venue.',
      rail: 'Surat Railway Station is centrally located with easy transfers to the venue.'
    },
    pune: {
      air: 'Pune International Airport (PNQ) offers convenient transfers across the city.',
      rail: 'Pune Junction Railway Station connects directly to Mumbai and major cities.'
    },
    bengaluru: {
      air: 'Kempegowda International Airport (BLR) connects Bengaluru globally with cab and bus transfers.',
      rail: 'KSR Bengaluru City Junction (SBC) and Yesvantpur Junction serve the city.'
    },
    bangalore: {
      air: 'Kempegowda International Airport (BLR) connects Bengaluru globally with cab and bus transfers.',
      rail: 'KSR Bengaluru City Junction (SBC) and Yesvantpur Junction serve the city.'
    },
    hyderabad: {
      air: 'Rajiv Gandhi International Airport (HYD) serves Hyderabad with Outer Ring Road cab access.',
      rail: 'Secunderabad Junction and Hyderabad Deccan (Nampally) stations serve the city.'
    },
    chennai: {
      air: 'Chennai International Airport (MAA) connects smoothly via metro and cabs to the venue.',
      rail: 'MGR Chennai Central and Egmore stations are the primary rail gateways.'
    },
    kolkata: {
      air: 'Netaji Subhas Chandra Bose International Airport (CCU) serves Kolkata with easy transfers.',
      rail: 'Howrah Junction and Sealdah stations connect the city nationwide.'
    },
    vadodara: {
      air: 'Vadodara Airport (BDQ) offers quick transfers across the city to the venue.',
      rail: 'Vadodara Junction is centrally located with direct trains from major hubs.'
    },
    rajkot: {
      air: 'Rajkot International Airport (HSR) serves the region with convenient road transfers.',
      rail: 'Rajkot Junction Railway Station is the closest rail hub to the venue.'
    },
    nagpur: {
      air: 'Dr. Babasaheb Ambedkar International Airport (NAG) connects Nagpur with easy transfers.',
      rail: 'Nagpur Junction Railway Station is centrally located near major city roads.'
    }
  };

  // Authentic Ashtamangala (Eight Auspicious Jain Symbols)
  const ASHTAMANGALA = [
    {
      id: 'swastika',
      name: 'Swastika',
      deva: 'स्वस्तिक एवं सिद्धशिला',
      blessing: 'Signifies well-being across the four states of existence (gatis), crowned by the three dots of Ratnatraya and the crescent Siddhashila.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="6.5" r="1.8" fill="currentColor" stroke="none"/><path d="M23 11.5c2.6 2.8 5.6 4 9 4s6.4-1.2 9-4"/><circle cx="25.5" cy="19.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="32" cy="19.5" r="1.7" fill="currentColor" stroke="none"/><circle cx="38.5" cy="19.5" r="1.7" fill="currentColor" stroke="none"/><path d="M20 27h12v28h12"/><path d="M44 27v12H16v12"/><path d="M32 27v-3"/><circle cx="25" cy="33" r="1.6" fill="currentColor" stroke="none"/><circle cx="39" cy="33" r="1.6" fill="currentColor" stroke="none"/><circle cx="25" cy="45" r="1.6" fill="currentColor" stroke="none"/><circle cx="39" cy="45" r="1.6" fill="currentColor" stroke="none"/></svg>`
    },
    {
      id: 'shrivatsa',
      name: 'Shrivatsa',
      deva: 'श्रीवत्स',
      blessing: 'The sacred auspicious mark on the Tirthankara’s heart symbolizing pure knowledge (Keval Jnana), radiant compassion, and inner purity.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M32 10l9 14-9 8-9-8 9-14Z"/><path d="M23 24c-6-4-12 2-9 9 2 4 8 6 18 17 10-11 16-13 18-17 3-7-3-13-9-9"/><path d="M32 32v18"/><path d="M20 52h24"/><circle cx="32" cy="23" r="2.2" fill="currentColor" stroke="none"/></svg>`
    },
    {
      id: 'nandyavarta',
      name: 'Nandyavarta',
      deva: 'नन्द्यावर्त',
      blessing: 'A nine-cornered auspicious emblem symbolizing continuity, spiritual stability, and boundless peace in every corner of the home.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 18h14v14H46v14"/><path d="M46 18v14H32v14H18"/><path d="M14 14h22v6M50 14v22h-6M50 50H28v-6M14 50V28h6"/><circle cx="32" cy="32" r="2" fill="currentColor" stroke="none"/></svg>`
    },
    {
      id: 'vardhamanaka',
      name: 'Vardhamanaka',
      deva: 'वर्धमानक',
      blessing: 'A ceremonial earthen vessel symbolizing steady growth of virtues, family goodwill, and spiritual wealth.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 32c0 10 7.2 18 16 18s16-8 16-18H16Z"/><path d="M18 32c1-7 6.8-12 14-12s13 5 14 12"/><path d="M27 20c0-3 2.2-5 5-5s5 2 5 5"/><path d="M22 54h20"/><path d="M19 37h26"/></svg>`
    },
    {
      id: 'bhadrasana',
      name: 'Bhadrasana',
      deva: 'भद्रासन',
      blessing: 'The noble seat of equanimity, honoring dignity, mutual respect, and steadfast serenity within the household.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14 26h36l-3 14H17l-3-14Z"/><path d="M20 26v-6c0-4 5.4-7 12-7s12 3 12 7v6"/><path d="M12 40h40"/><path d="M18 40v11M46 40v11M14 51h36"/><circle cx="32" cy="33" r="2.2"/></svg>`
    },
    {
      id: 'kalasha',
      name: 'Kalasha',
      deva: 'पूर्ण कलश',
      blessing: 'The sacred water vessel crowned with leaves and coconut, symbolizing abundance, purity of heart, and the welcoming warmth of both families.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M24 25c-6 3-10 9-10 15 0 7.5 7 13 18 13s18-5.5 18-13c0-6-4-12-10-15"/><path d="M23 25h18l-2-5H25l-2 5Z"/><path d="M32 10c-4 3-5 6-5 10h10c0-4-1-7-5-10Z"/><path d="M25 20c-5-2-9-1-11 2 4 1 7 2 10 3"/><path d="M39 20c5-2 9-1 11 2-4 1-7 2-10 3"/><path d="M24 53h16"/></svg>`
    },
    {
      id: 'minayugala',
      name: 'Minayugala',
      deva: 'मीनयुगल',
      blessing: 'The pair of graceful fishes swimming in serene waters, signifying harmony between two souls and victory over inner turmoil.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M24 14c-8 10-8 24 0 36 4-8 6-14 6-18s-2-10-6-18Z"/><path d="M40 14c8 10 8 24 0 36-4-8-6-14-6-18s2-10 6-18Z"/><path d="M20 48l-4 6 8-2M44 48l4 6-8-2"/><circle cx="22.5" cy="24" r="1.4" fill="currentColor" stroke="none"/><circle cx="41.5" cy="24" r="1.4" fill="currentColor" stroke="none"/></svg>`
    },
    {
      id: 'darpana',
      name: 'Darpana',
      deva: 'दर्पण',
      blessing: 'The polished mirror that reflects truth clearly, reminding the couple to cherish honesty, self-reflection, and pure love.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="32" cy="26" r="16"/><circle cx="32" cy="26" r="11.5"/><path d="M26 21c2-2.5 5-3.5 8-3"/><path d="M28 42h8l-2 12h-4l-2-12Z"/><path d="M25 54h14"/></svg>`
    }
  ];

  // Carousel Ceremonies (Vibrant Color-Coded Jain Functions)
  const CAROUSEL_EVENTS = [
    {
      id: 'vinayak-vidhan',
      theme: 'theme-beige',
      swatch: '#e8d4b0',
      dateLabel: 'Friday, Feb 19, 2027',
      time: '9:30 AM – 11:30 AM',
      startISO: '20270219T093000',
      endISO: '20270219T113000',
      title: 'Vinayak Sthapana & Manglik',
      deva: 'विनायक स्थापना एवं मांगलिक विधान',
      venue: 'Marble Courtyard Mandapam',
      attire: 'Traditional · Ivory & Beige',
      desc: 'Auspicious opening with Navkar Mantra chanting, Jinendra invocation, and blessings from elders.',
      icon: `<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 4c2.4 3.4 3.5 6.4 3.5 9.2 0 3.2-1.5 5.6-3.5 7-2-1.4-3.5-3.8-3.5-7 0-2.8 1.1-5.8 3.5-9.2Z"/><path d="M6 16c2 2.4 5 4 8 4s6-1.6 8-4"/><circle cx="14" cy="23" r="1.4" fill="currentColor" stroke="none"/></svg>`
    },
    {
      id: 'lagan-mehendi',
      theme: 'theme-mehendi',
      swatch: '#6fa46a',
      dateLabel: 'Friday, Feb 19, 2027',
      time: '2:00 PM – 5:00 PM',
      startISO: '20270219T140000',
      endISO: '20270219T170000',
      title: 'Lagana Lekhan & Mehendi',
      deva: 'लग्न लेखन एवं मेहंदी उत्सव',
      venue: 'Jharokha Garden Terrace',
      attire: 'Wear Green · Sage & Floral',
      desc: 'Writing of the sacred wedding scroll accompanied by joyous henna artistry and sattvic refreshments.',
      icon: `<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 4c-5 5-8 9.5-8 14a8 8 0 0 0 16 0c0-4.5-3-9-8-14Z"/><path d="M14 11v11M14 15l-3.5-2M14 18l3.5-2"/></svg>`
    },
    {
      id: 'bhakti-sandhya',
      theme: 'theme-sangeet',
      swatch: '#d978a6',
      dateLabel: 'Friday, Feb 19, 2027',
      time: '6:45 PM – 9:30 PM',
      startISO: '20270219T184500',
      endISO: '20270219T213000',
      title: 'Bhakti Sandhya & Sangeet',
      deva: 'भक्ति संध्या एवं संगीत उत्सव',
      venue: 'Lakeview Durbar Hall',
      attire: 'Festive Plum, Pink & Gold',
      desc: 'Soulful Jain stavan melodies, gentle devotional music, and joyful family celebrations. Chauvihar at 5:30 PM.',
      icon: `<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 20V7l12-2.5v13"/><circle cx="7.5" cy="20" r="2.8"/><circle cx="19.5" cy="17.5" r="2.8"/></svg>`
    },
    {
      id: 'snatra-pooja',
      theme: 'theme-pooja',
      swatch: '#e88b4b',
      dateLabel: 'Saturday, Feb 20, 2027',
      time: '8:00 AM – 10:00 AM',
      startISO: '20270220T080000',
      endISO: '20270220T100000',
      title: 'Shantidhara & Snatra Pooja',
      deva: 'शांतिधारा एवं स्नात्र पूजा',
      venue: 'Shree Parshwanath Derasar Wing',
      attire: 'Modest Pooja · Saffron & Peach',
      desc: 'Serene morning prayers for universal peace, harmony, and well-being for all living creatures.',
      icon: `<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M10 11c-3 2-4.5 4.5-4.5 7.5 0 3.8 3.5 6.5 8.5 6.5s8.5-2.7 8.5-6.5c0-3-1.5-5.5-4.5-7.5"/><path d="M9.5 11h9l-1-3h-7l-1 3Z"/><path d="M14 3.5c-1.8 1.5-2.2 3-2.2 4.5h4.4c0-1.5-.4-3-2.2-4.5Z"/></svg>`
    },
    {
      id: 'haldi-bhaat',
      theme: 'theme-haldi',
      swatch: '#f0b929',
      dateLabel: 'Saturday, Feb 20, 2027',
      time: '11:00 AM – 1:00 PM',
      startISO: '20270220T110000',
      endISO: '20270220T130000',
      title: 'Pithi (Haldi) & Mayra',
      deva: 'पीठी (हल्दी) एवं मामेरा',
      venue: 'Lotus Pavilion Lawn',
      attire: 'Wear Yellow · Marigold & Cream',
      desc: 'Sunlit turmeric blessings followed by the cherished maternal family ritual honoring love and kinship.',
      icon: `<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="14" cy="14" r="6"/><path d="M14 3v3M14 22v3M3 14h3M22 14h3M6.2 6.2l2.1 2.1M19.7 19.7l2.1 2.1M21.8 6.2l-2.1 2.1M8.3 19.7l-2.1 2.1"/></svg>`
    },
    {
      id: 'vivah-sanskar',
      theme: 'theme-vivah',
      swatch: '#d9a441',
      dateLabel: 'Saturday, Feb 20, 2027',
      time: '4:30 PM · Shubh Muhurat',
      startISO: '20270220T163000',
      endISO: '20270220T183000',
      title: 'Vivah Sanskar & Pheras',
      deva: 'पावन जैन विवाह संस्कार',
      venue: 'Central Reflection Pool Mandap',
      attire: 'Festive · Crimson, Red & Gold',
      desc: 'Varmala, Kanyadaan, Hastamelap, and sacred vows anchored in Ahimsa as the sun sets over the marble domes.',
      icon: `<svg viewBox="0 0 28 28" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 13l9-8 9 8"/><path d="M8 13v10h12V13"/><path d="M11 23v-6a3 3 0 0 1 6 0v6"/></svg>`
    }
  ];

  const RECEPTION_EVENT = {
    id: 'swamivatsalya',
    eyebrow: 'Swamivatsalya & Ashirwad Samaroh',
    deva: 'स्वामीवात्सल्य एवं आशीर्वाद समारोह',
    dateLabel: 'Saturday, February 20, 2027',
    time: 'Early Chauvihar 5:30 PM · Reception 7:30 PM onwards',
    startISO: '20270220T193000',
    endISO: '20270220T220000',
    title: 'Grand Reception',
    venue: 'Grand Courtyard Banquets',
    attire: 'Formal Ethnic & Festive Heritage',
    desc: 'A joyful 100% pure Jain sattvic feast celebrating together with family and friends (zero onion, garlic, or root vegetables).'
  };

  // State
  const config = INVITATION_CONFIG;
  let blessings = loadBlessings();
  let selectedSymbolId = ASHTAMANGALA[0].id;
  let activeCardIndex = 0;
  let scrollRevealed = false;
  let lastWhatsAppMessage = '';
  let burstParticles = [];
  let currentLang = 'en';
  let getSymbolBlessing = (item) => item.blessing;
  let getCardCopy = (ev) => ({
    title: ev.title,
    deva: ev.deva,
    dateLabel: ev.dateLabel,
    time: ev.time,
    venue: ev.venue,
    attire: ev.attire,
    desc: ev.desc
  });
  let translateWeekday = (d) => d;
  let translateMonth = (m) => m;
  let applyLanguage = () => {};
  let renderPaletteChips = () => '';
  let onRsvpSharedBlessing = () => {};
  let renderAllExtraFeatures = () => {};
  let isUpiEnabledHook = () => true;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => toast.classList.remove('is-show'), 2800);
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function loadBlessings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BLESSINGS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      }
    } catch (_) { /* ignore storage errors */ }
    return [...DEFAULT_BLESSINGS];
  }

  function saveBlessings() {
    try {
      localStorage.setItem(STORAGE_KEY_BLESSINGS, JSON.stringify(blessings));
    } catch (_) { /* ignore storage errors */ }
  }

  /* -------------------------------------------------------------------------
     Dynamic Venue, Travel & Google Maps Sync
     ------------------------------------------------------------------------- */
  function splitAddressParts(address) {
    const parts = String(address || '')
      .split(',')
      .map((s) => s.replace(/\b\d{5,6}\b/g, '').trim())
      .filter(Boolean);
    if (parts.length > 1 && /^india$/i.test(parts[parts.length - 1])) {
      parts.pop();
    }
    return parts;
  }

  function extractCityFromAddress(address) {
    const parts = splitAddressParts(address);
    if (parts.length >= 3) return parts[parts.length - 2];
    if (parts.length === 2) return parts[0];
    return parts[0] || 'the city';
  }

  function extractCityState(address) {
    const parts = splitAddressParts(address);
    if (parts.length >= 2) return parts.slice(-2).join(', ');
    return parts[0] || '';
  }

  function getFullVenueLine() {
    return [config.venueName, config.venueAddress].filter(Boolean).join(', ');
  }

  function buildGoogleMapsURL(query) {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
  }

  function buildGoogleMapsEmbedURL(query) {
    return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=14&output=embed`;
  }

  function buildGoogleCalendarURL(eventItem) {
    const title = `${config.groomFirst} & ${config.brideFirst} — ${eventItem.title}`;
    const location = `${eventItem.venue}, ${config.venueName}, ${config.venueAddress}`;
    const details = `${eventItem.desc}\n\nAttire: ${eventItem.attire}\nJai Jinendra — Pure Jain Sattvic Hospitality.`;
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates: `${eventItem.startISO}/${eventItem.endISO}`,
      details,
      location,
      ctz: 'Asia/Kolkata'
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function downloadICS(eventItem) {
    const title = `${config.groomFirst} & ${config.brideFirst} — ${eventItem.title}`;
    const location = `${eventItem.venue}, ${config.venueName}, ${config.venueAddress}`;
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Jain Wedding Invitation//EN',
      'BEGIN:VEVENT',
      `UID:${eventItem.id}-${Date.now()}@jainvivah`,
      `DTSTART:${eventItem.startISO}`,
      `DTEND:${eventItem.endISO}`,
      `SUMMARY:${title}`,
      `DESCRIPTION:${eventItem.desc} (Jai Jinendra — Pure Jain Sattvic Hospitality)`,
      `LOCATION:${location}`,
      'END:VEVENT',
      'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${eventItem.id}.ics`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded .ics invite for ${eventItem.title}`);
  }

  function applyConfigToDOM() {
    const initials = `${(config.groomFirst || 'A').charAt(0).toUpperCase()} & ${(config.brideFirst || 'A').charAt(0).toUpperCase()}`;
    const fullVenueLine = getFullVenueLine();
    const city = extractCityFromAddress(config.venueAddress);
    const cityState = extractCityState(config.venueAddress);
    const shortDate = String(config.dateRange || '').replace('February', 'Feb').replace('September', 'Sep');

    const isHi = currentLang === 'hi';
    const map = {
      ...config,
      muhuratDayName: isHi ? translateWeekday(config.muhuratDayName) : config.muhuratDayName,
      muhuratMonth: isHi ? translateMonth(config.muhuratMonth) : config.muhuratMonth,
      monogram: initials,
      dateCity: city ? `${shortDate} · ${city}` : shortDate,
      venueCity: cityState ? `${config.venueName} · ${cityState}` : config.venueName,
      venueFullLine: fullVenueLine,
      receptionEyebrow: isHi ? 'स्वामीवात्सल्य एवं आशीर्वाद समारोह' : RECEPTION_EVENT.eyebrow,
      receptionTitle: isHi ? 'भव्य प्रीतिभोज (रिसेप्शन)' : RECEPTION_EVENT.title,
      receptionDeva: RECEPTION_EVENT.deva,
      receptionMeta: `${RECEPTION_EVENT.dateLabel}  ·  ${RECEPTION_EVENT.time}`,
      receptionVenue: `${RECEPTION_EVENT.venue} · ${config.venueName}`,
      receptionDesc: isHi
        ? 'परिवार और मित्रों के साथ 100% शुद्ध जैन सात्विक भोजन (बिना प्याज़, लहसुन व जड़ सब्ज़ियों के) का आनंदमय समारोह।'
        : RECEPTION_EVENT.desc,
      receptionAttireLabel: isHi
        ? `परिधान: ${RECEPTION_EVENT.attire}`
        : `DRESS CODE: ${RECEPTION_EVENT.attire}`
    };

    $$('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (map[key] !== undefined) el.textContent = map[key];
    });

    const blessingInput = $('#guest-blessing');
    if (blessingInput) {
      blessingInput.setAttribute(
        'placeholder',
        isHi
          ? `${config.groomFirst} एवं ${config.brideFirst} के लिए अपना आशीर्वाद लिखें...`
          : `Share a heartfelt blessing for ${config.groomFirst} & ${config.brideFirst}...`
      );
    }
    const coverBtn = $('#book-cover-btn');
    if (coverBtn) {
      coverBtn.setAttribute('aria-label', `Tap the book to open ${config.groomFirst} and ${config.brideFirst}'s Jain wedding invitation`);
    }
    const waDefault = $('#whatsapp-rsvp-link');
    const sanitizedHost = String(hostWhatsAppNumber).replace(/\D/g, '');
    if (waDefault && !lastWhatsAppMessage && sanitizedHost) {
      waDefault.setAttribute('href', `https://wa.me/${sanitizedHost}`);
    }

    // Sync Google Maps buttons, inline link & embedded pin
    const mapsURL = buildGoogleMapsURL(fullVenueLine);
    const embedURL = buildGoogleMapsEmbedURL(fullVenueLine);
    ['#google-maps-btn', '#google-maps-directions-link', '#travel-maps-link'].forEach((sel) => {
      const link = $(sel);
      if (link) link.setAttribute('href', mapsURL);
    });
    const mapFrame = $('#venue-map-iframe');
    if (mapFrame && mapFrame.getAttribute('src') !== embedURL) {
      mapFrame.setAttribute('src', embedURL);
    }

    // Auto-update Travel & Attire Notes (By Air / By Rail)
    const preset = TRAVEL_PRESETS[city.toLowerCase()];
    const airEl = $('#travel-air-note');
    const railEl = $('#travel-rail-note');
    if (airEl) {
      airEl.textContent = config.airportNote
        || (preset && preset.air)
        || `Nearest airport serving ${city} — please contact our family for arrival pickup and shuttle coordination to ${config.venueName}.`;
    }
    if (railEl) {
      railEl.textContent = config.railNote
        || (preset && preset.rail)
        || `Nearest railway station in ${city} — local cabs and transfers are readily available to ${config.venueName}.`;
    }

    // Sync main Vivah & Reception Google Calendar links
    const vivahEvent = CAROUSEL_EVENTS.find((e) => e.id === 'vivah-sanskar');
    const heroGcal = $('#hero-gcal-btn');
    if (heroGcal && vivahEvent) heroGcal.setAttribute('href', buildGoogleCalendarURL(vivahEvent));
    const recGcal = $('#reception-gcal-btn');
    if (recGcal) recGcal.setAttribute('href', buildGoogleCalendarURL(RECEPTION_EVENT));

    document.title = isHi
      ? `${config.groomFirst} एवं ${config.brideFirst} — जैन विवाह निमंत्रण | जय जिनेन्द्र`
      : `${config.groomFirst} & ${config.brideFirst} — Jain Wedding Invitation | जय जिनेन्द्र`;
    updateCountdown();
  }

  /* -------------------------------------------------------------------------
     1. Interactive 3D Flip Book Cover
     ------------------------------------------------------------------------- */
  const bookGate = $('#book-gate');
  const bookCoverBtn = $('#book-cover-btn');
  const reopenBookBtn = $('#reopen-book-btn');
  let startAudioSafe = () => {};
  let playButtonClickSFX = () => {};
  let playBookOpenSFX = () => {};
  let playDragTickSFX = () => {};
  let playDateRevealSFX = () => {};
  let playCardSwipeSFX = () => {};
  let playSuccessSFX = () => {};

  function openBook() {
    if (bookGate.classList.contains('is-opening') || bookGate.classList.contains('is-open')) return;
    bookGate.classList.add('is-opening');
    playBookOpenSFX();
    startAudioSafe();
    spawnConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.48, 36);
    window.setTimeout(() => {
      bookGate.classList.add('is-open');
      document.body.classList.remove('book-closed');
    }, 820);
  }

  function closeBook() {
    bookGate.classList.remove('is-open', 'is-opening');
    document.body.classList.add('book-closed');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  bookCoverBtn.addEventListener('click', openBook);
  reopenBookBtn.addEventListener('click', closeBook);

  /* -------------------------------------------------------------------------
     Navigation & Scroll Progress
     ------------------------------------------------------------------------- */
  const nav = $('#site-nav');
  const scrollProgress = $('#scroll-progress');
  const menuToggle = $('#nav-menu-toggle');
  const navLinks = $('#nav-links');

  window.addEventListener('scroll', () => {
    const sy = window.scrollY;
    nav.classList.toggle('is-scrolled', sy > 36);
    if (scrollProgress) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollProgress.style.width = `${Math.min(100, Math.max(0, (sy / maxScroll) * 100)).toFixed(2)}%`;
    }
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* -------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  $$('.reveal').forEach((el) => revealObserver.observe(el));

  /* -------------------------------------------------------------------------
     2. Interactive "Pull to Reveal" Parchment Scroll & Silk Tassel
     ------------------------------------------------------------------------- */
  const scrollWrap = $('#parchment-scroll');
  const scrollBody = $('#scroll-body');
  const tasselHandle = $('#tassel-handle');
  const tasselLabel = $('#tassel-label');
  const scrollInstruction = $('#scroll-instruction');

  function revealDateScroll() {
    if (scrollRevealed) return;
    scrollRevealed = true;
    scrollWrap.classList.add('is-revealed');
    scrollBody.style.maxHeight = '';
    tasselHandle.setAttribute('aria-expanded', 'true');
    const isHi = currentLang === 'hi';
    tasselLabel.textContent = isHi ? 'तिथि खुल चुकी है ✦' : 'Date revealed ✦';
    if (scrollInstruction) {
      scrollInstruction.textContent = isHi
        ? 'सस्नेह एवं आशीर्वाद सहित इस शुभ तिथि को सुरक्षित रखें'
        : 'With love & blessings, save this auspicious date';
    }
    playDateRevealSFX();
    const rect = tasselHandle.getBoundingClientRect();
    spawnConfettiBurst(rect.left + rect.width / 2, Math.max(120, rect.top - 40), 52);
    showToast(isHi ? `शुभ मुहूर्त खुल चुका है — ${config.muhuratDateLabel}` : `Shubh Muhurat revealed — ${config.muhuratDateLabel}`);
  }

  let dragStartY = null;
  let dragged = false;

  tasselHandle.addEventListener('pointerdown', (e) => {
    if (scrollRevealed) return;
    dragStartY = e.clientY;
    dragged = false;
    tasselHandle.setPointerCapture(e.pointerId);
    scrollBody.style.transition = 'none';
    playDragTickSFX(0.05);
  });

  tasselHandle.addEventListener('pointermove', (e) => {
    if (dragStartY === null || scrollRevealed) return;
    const dy = Math.max(0, e.clientY - dragStartY);
    if (dy > 6) dragged = true;
    playDragTickSFX(dy / 56);
    scrollBody.style.maxHeight = `${Math.min(520, 58 + dy * 2.6)}px`;
    if (dy >= 56) {
      dragStartY = null;
      scrollBody.style.transition = '';
      revealDateScroll();
    }
  });

  function endTasselDrag() {
    if (dragStartY === null) return;
    dragStartY = null;
    scrollBody.style.transition = '';
    if (!scrollRevealed) scrollBody.style.maxHeight = '';
  }

  tasselHandle.addEventListener('pointerup', () => {
    const wasTap = !dragged;
    endTasselDrag();
    if (wasTap && !scrollRevealed) revealDateScroll();
  });
  tasselHandle.addEventListener('pointercancel', endTasselDrag);
  tasselHandle.addEventListener('click', (e) => {
    if (!scrollRevealed && e.detail === 0) revealDateScroll(); // keyboard activation
  });

  /* -------------------------------------------------------------------------
     Countdown Timer
     ------------------------------------------------------------------------- */
  let prevSeconds = '';
  function updateCountdown() {
    const targetDate = new Date(config.muhuratISO);
    const now = new Date();
    let diff = targetDate.getTime() - now.getTime();
    if (isNaN(targetDate.getTime()) || diff <= 0) {
      $('#cd-days').textContent = '00';
      $('#cd-hours').textContent = '00';
      $('#cd-minutes').textContent = '00';
      $('#cd-seconds').textContent = '00';
      return;
    }
    const days = Math.floor(diff / 86400000); diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000); diff -= hours * 3600000;
    const mins = Math.floor(diff / 60000); diff -= mins * 60000;
    const secs = Math.floor(diff / 1000);
    const secStr = String(secs).padStart(2, '0');

    $('#cd-days').textContent = String(days).padStart(2, '0');
    $('#cd-hours').textContent = String(hours).padStart(2, '0');
    $('#cd-minutes').textContent = String(mins).padStart(2, '0');
    const secEl = $('#cd-seconds');
    secEl.textContent = secStr;
    if (prevSeconds && prevSeconds !== secStr) {
      secEl.classList.remove('is-tick');
      void secEl.offsetWidth;
      secEl.classList.add('is-tick');
    }
    prevSeconds = secStr;
  }
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* -------------------------------------------------------------------------
     Ashtamangala Interactive Gallery
     ------------------------------------------------------------------------- */
  function renderAshtamangala() {
    $('#ashtamangala-grid').innerHTML = ASHTAMANGALA.map((item) => `
      <button type="button" class="symbol-tile ${item.id === selectedSymbolId ? 'is-selected' : ''}" role="tab" aria-selected="${item.id === selectedSymbolId}" data-symbol-id="${item.id}">
        ${item.svg}
        <h3 class="symbol-name">${escapeHTML(item.name)}</h3>
        <p class="symbol-deva">${escapeHTML(item.deva)}</p>
      </button>
    `).join('');

    const active = ASHTAMANGALA.find((s) => s.id === selectedSymbolId) || ASHTAMANGALA[0];
    $('#symbol-detail-panel').innerHTML = `
      <h3>${escapeHTML(active.name)} <span class="deva" style="font-size:1.05rem; color:var(--gold); font-weight:400;">· ${escapeHTML(active.deva)}</span></h3>
      <p>${escapeHTML(getSymbolBlessing(active))}</p>
    `;

    $$('[data-symbol-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSymbolId = btn.getAttribute('data-symbol-id');
        renderAshtamangala();
      });
    });
  }
  renderAshtamangala();

  /* -------------------------------------------------------------------------
     3. Velvet Farman Scroll Timeline (Sacred Festivities) & Legacy Guard
     ------------------------------------------------------------------------- */
  const cfTrack = $('#coverflow-track');
  const cfDots = $('#cf-dots');
  const velvetTimeline = $('#festivities-timeline');

  function renderCoverflowCards() {
    const isHi = currentLang === 'hi';

    // Render authentic Vertical Royal-Crimson Velvet Farman Scroll Timeline
    if (velvetTimeline) {
      velvetTimeline.innerHTML = CAROUSEL_EVENTS.map((ev, idx) => {
        const copy = getCardCopy(ev);
        const gcalURL = buildGoogleCalendarURL(ev);
        const sideClass = idx % 2 === 0 ? 'is-left' : 'is-right';
        const toneClass = ev.id === 'snatra-pooja' ? 'vt-row-cobalt' : '';
        return `
          <div class="vt-row ${sideClass} ${toneClass}" data-vt-index="${idx}">
            <article class="vt-scroll-card" aria-label="${escapeHTML(copy.title)}">
              <div class="vt-rod" aria-hidden="true"></div>
              <div class="vt-scroll-body">
                <div class="vt-scroll-inner">
                  <h3 class="vt-scroll-title">${escapeHTML(copy.title)}</h3>
                  <p class="vt-scroll-deva">${escapeHTML(copy.deva)}</p>
                  <p class="vt-scroll-venue">✦ ${escapeHTML(copy.venue)}</p>
                  <p class="vt-scroll-desc">${escapeHTML(copy.desc)}</p>
                  <div class="cf-dress-chip">
                    <span class="swatch-dot" style="background:${ev.swatch};"></span>
                    <span>${isHi ? 'परिधान' : 'DRESS CODE'}: ${escapeHTML(copy.attire)}</span>
                  </div>
                  ${renderPaletteChips(idx)}
                  <div class="cf-actions">
                    <a href="${escapeHTML(gcalURL)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" data-gcal-id="${ev.id}">${isHi ? '+ गूगल कैलेंडर' : '+ Google Calendar'}</a>
                    <button type="button" class="btn btn-sm" data-ics-id="${ev.id}" title="Download .ics file">.ics</button>
                  </div>
                </div>
              </div>
              <div class="vt-rod" aria-hidden="true"></div>
              <div class="vt-tassel-drop" aria-hidden="true"></div>
            </article>

            <div class="vt-node" aria-hidden="true">
              <span class="vt-diya-badge">${ev.icon}</span>
            </div>

            <div class="vt-date-side">
              <p class="vt-date-day">${escapeHTML(copy.dateLabel)}</p>
              <p class="vt-date-time">${escapeHTML(copy.time)}</p>
            </div>
          </div>
        `;
      }).join('');
    }

    // Legacy 3D coverflow fallback guard (only runs if #coverflow-track exists)
    if (cfTrack && cfDots) {
      cfTrack.innerHTML = CAROUSEL_EVENTS.map((ev, idx) => {
        const copy = getCardCopy(ev);
        const gcalURL = buildGoogleCalendarURL(ev);
        return `
          <article class="cf-card ${ev.theme}" data-cf-index="${idx}" aria-label="${escapeHTML(copy.title)}">
            <div>
              <div class="cf-icon-badge" aria-hidden="true">${ev.icon}</div>
              <p class="cf-date">${escapeHTML(copy.dateLabel)} · ${escapeHTML(copy.time)}</p>
              <h3 class="cf-title">${escapeHTML(copy.title)}</h3>
              <p class="cf-deva">${escapeHTML(copy.deva)}</p>
              <p class="cf-meta">${escapeHTML(copy.venue)}</p>
              <p class="cf-desc">${escapeHTML(copy.desc)}</p>
            </div>
            <div>
              <div class="cf-dress-chip">
                <span class="swatch-dot" style="background:${ev.swatch};"></span>
                <span>${isHi ? 'परिधान' : 'DRESS CODE'}: ${escapeHTML(copy.attire)}</span>
              </div>
              ${renderPaletteChips(idx)}
              <div class="cf-actions">
                <a href="${escapeHTML(gcalURL)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" data-gcal-id="${ev.id}">${isHi ? '+ गूगल कैलेंडर' : '+ Google Calendar'}</a>
                <button type="button" class="btn btn-sm" data-ics-id="${ev.id}" title="Download .ics file">.ics</button>
              </div>
            </div>
          </article>
        `;
      }).join('');
      cfDots.innerHTML = CAROUSEL_EVENTS.map((ev, idx) => `
        <button type="button" class="cf-dot" data-dot-index="${idx}" aria-label="View ${escapeHTML(ev.title)}"></button>
      `).join('');
      $$('[data-cf-index]').forEach((card) => {
        card.addEventListener('click', (e) => {
          if (e.target.closest('a, button')) return;
          const idx = Number(card.getAttribute('data-cf-index'));
          if (idx !== activeCardIndex) setActiveCard(idx);
        });
      });
      $$('[data-dot-index]').forEach((dot) => {
        dot.addEventListener('click', () => setActiveCard(Number(dot.getAttribute('data-dot-index'))));
      });
      setActiveCard(activeCardIndex);
    }

    // Bind .ics download buttons across timeline or carousel
    $$('[data-ics-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = CAROUSEL_EVENTS.find((ev) => ev.id === btn.getAttribute('data-ics-id'));
        if (item) downloadICS(item);
      });
    });
  }

  function setActiveCard(index) {
    if (!cfTrack) return;
    const n = CAROUSEL_EVENTS.length;
    activeCardIndex = ((index % n) + n) % n;
    const isNarrow = window.innerWidth < 680;
    const stepX = isNarrow ? 115 : 235;
    $$('[data-cf-index]').forEach((card) => {
      const idx = Number(card.getAttribute('data-cf-index'));
      let offset = idx - activeCardIndex;
      if (offset > n / 2) offset -= n;
      if (offset < -n / 2) offset += n;
      const abs = Math.abs(offset);
      const tx = offset * stepX;
      const scale = abs === 0 ? 1 : (abs === 1 ? 0.85 : 0.72);
      const rotY = offset * (isNarrow ? -12 : -22);
      const opacity = abs === 0 ? 1 : (abs === 1 ? 0.88 : (abs === 2 ? 0.48 : 0));
      const z = 10 - abs;
      card.style.transform = `translate(-50%, -50%) translateX(${tx}px) scale(${scale}) rotateY(${rotY}deg)`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(z);
      card.style.pointerEvents = abs <= 2 ? 'auto' : 'none';
      card.style.filter = abs === 0 ? 'none' : 'brightness(0.95)';
    });
    $$('[data-dot-index]').forEach((dot) => {
      const active = Number(dot.getAttribute('data-dot-index')) === activeCardIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  const cfPrevBtn = $('#cf-prev-btn');
  const cfNextBtn = $('#cf-next-btn');
  if (cfPrevBtn) cfPrevBtn.addEventListener('click', () => { playCardSwipeSFX(); setActiveCard(activeCardIndex - 1); });
  if (cfNextBtn) cfNextBtn.addEventListener('click', () => { playCardSwipeSFX(); setActiveCard(activeCardIndex + 1); });
  const recIcsBtn = $('#reception-ics-btn');
  if (recIcsBtn) recIcsBtn.addEventListener('click', () => downloadICS(RECEPTION_EVENT));

  if (cfTrack) {
    let swipeStartX = null;
    cfTrack.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button')) return;
      swipeStartX = e.clientX;
    });
    cfTrack.addEventListener('pointerup', (e) => {
      if (swipeStartX === null) return;
      const dx = e.clientX - swipeStartX;
      swipeStartX = null;
      if (Math.abs(dx) > 42) {
        playCardSwipeSFX();
        setActiveCard(activeCardIndex + (dx < 0 ? 1 : -1));
      }
    });
    cfTrack.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { playCardSwipeSFX(); setActiveCard(activeCardIndex + 1); }
      if (e.key === 'ArrowLeft') { playCardSwipeSFX(); setActiveCard(activeCardIndex - 1); }
    });
    window.addEventListener('resize', () => setActiveCard(activeCardIndex), { passive: true });
  }
  renderCoverflowCards();

  /* -------------------------------------------------------------------------
     3B. Interactive HTML5 Canvas Golden Foil Scratch-Off Card
     ------------------------------------------------------------------------- */
  const scratchWrap = $('#scratch-wrap');
  const scratchCanvas = $('#scratch-canvas');
  const scratchResetBtn = $('#scratch-reset-btn');
  const scratchHint = $('#scratch-hint');
  let scratchCleared = false;
  let scratchDrawing = false;
  let scratchStrokeCount = 0;

  function drawScratchFoil() {
    if (!scratchCanvas) return;
    const ctx = scratchCanvas.getContext('2d');
    if (!ctx) return;
    const w = scratchCanvas.width;
    const h = scratchCanvas.height;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // Rich brushed metallic antique-gold foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#c8942e');
    grad.addColorStop(0.28, '#f6dc90');
    grad.addColorStop(0.52, '#d4a13c');
    grad.addColorStop(0.76, '#fae4a4');
    grad.addColorStop(1, '#a9731d');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle metallic foil shimmer flecks
    for (let i = 0; i < 160; i++) {
      const fx = Math.random() * w;
      const fy = Math.random() * h;
      const fr = Math.random() * 1.9 + 0.5;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,232,0.42)' : 'rgba(122,78,12,0.2)';
      ctx.beginPath();
      ctx.arc(fx, fy, fr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine inner decorative border
    ctx.strokeStyle = 'rgba(102, 13, 23, 0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Centered crisp prompt typography
    const isHi = currentLang === 'hi';
    ctx.fillStyle = '#5c0e17';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 22px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(isHi ? '✦ शुभ तिथि देखने हेतु खुरचें ✦' : '✦ SCRATCH TO REVEAL ✦', w / 2, h / 2 - 12);
    ctx.font = '600 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(92, 14, 23, 0.8)';
    ctx.fillText(isHi ? 'अरिहंत एवं मोहिनी · शुभ विवाह' : 'ARIHANT & MOHINI · SHUBH VIVAAH', w / 2, h / 2 + 18);

    scratchCleared = false;
    scratchStrokeCount = 0;
    if (scratchWrap) scratchWrap.classList.remove('is-cleared');
    if (scratchHint) {
      scratchHint.textContent = isHi
        ? 'तिथि देखने के लिए सुनहरी परत पर उँगली या माउस फेरें!'
        : 'Rub across the golden foil with your finger or cursor to reveal the date!';
    }
  }

  function checkScratchProgress() {
    if (!scratchCanvas || scratchCleared) return;
    const ctx = scratchCanvas.getContext('2d');
    if (!ctx) return;
    const { width, height } = scratchCanvas;
    const imgData = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    let total = 0;
    // Sample every 16th pixel for fast mobile performance
    for (let i = 3; i < imgData.length; i += 64) {
      total++;
      if (imgData[i] < 128) cleared++;
    }
    const pct = total ? cleared / total : 0;
    if (pct >= 0.36) {
      scratchCleared = true;
      if (scratchWrap) scratchWrap.classList.add('is-cleared');
      const isHi = currentLang === 'hi';
      if (scratchHint) {
        scratchHint.textContent = isHi
          ? 'शुभ मुहूर्त खुल चुका है ✦ ऊपर या नीचे से कैलेंडर में जोड़ें!'
          : 'Shubh Muhurat revealed ✦ Save the date to your Google Calendar!';
      }
      playDateRevealSFX();
      const rect = scratchCanvas.getBoundingClientRect();
      spawnConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 44);
      showToast(isHi ? `शुभ तिथि: ${config.muhuratDateLabel}` : `Save the Date: ${config.muhuratDateLabel}`);
    }
  }

  function eraseScratchAt(clientX, clientY) {
    if (!scratchCanvas || scratchCleared) return;
    const ctx = scratchCanvas.getContext('2d');
    if (!ctx) return;
    const rect = scratchCanvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * scratchCanvas.width;
    const y = ((clientY - rect.top) / rect.height) * scratchCanvas.height;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 28, 0, Math.PI * 2);
    ctx.fill();
    scratchStrokeCount++;
    if (scratchStrokeCount % 6 === 0) playDragTickSFX(Math.min(1, scratchStrokeCount / 36));
    if (scratchStrokeCount % 10 === 0) checkScratchProgress();
  }

  if (scratchCanvas) {
    scratchCanvas.addEventListener('pointerdown', (e) => {
      if (scratchCleared) return;
      scratchDrawing = true;
      scratchCanvas.setPointerCapture(e.pointerId);
      eraseScratchAt(e.clientX, e.clientY);
    });
    scratchCanvas.addEventListener('pointermove', (e) => {
      if (!scratchDrawing || scratchCleared) return;
      eraseScratchAt(e.clientX, e.clientY);
    });
    const stopScratch = () => {
      if (!scratchDrawing) return;
      scratchDrawing = false;
      checkScratchProgress();
    };
    scratchCanvas.addEventListener('pointerup', stopScratch);
    scratchCanvas.addEventListener('pointercancel', stopScratch);
    drawScratchFoil();
  }

  if (scratchResetBtn) {
    scratchResetBtn.addEventListener('click', () => {
      drawScratchFoil();
      showToast(currentLang === 'hi' ? 'सुनहरी परत फिर से तैयार है' : 'Golden foil reset — scratch again!');
    });
  }

  /* -------------------------------------------------------------------------
     Copy Address & Print
     ------------------------------------------------------------------------- */
  $('#copy-address-btn').addEventListener('click', async () => {
    const text = getFullVenueLine();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Venue address copied to clipboard');
    } catch (_) {
      showToast(text);
    }
  });
  $('#print-invite-btn').addEventListener('click', () => window.print());

  /* -------------------------------------------------------------------------
     RSVP Form, Single-Host WhatsApp Flow & Ashirwad Wall
     ------------------------------------------------------------------------- */
  function renderBlessings() {
    $('#blessings-list').innerHTML = blessings.map((b) => `
      <article class="blessing-note">
        <p>“${escapeHTML(b.message)}”</p>
        <div class="blessing-author">
          <strong>${escapeHTML(b.name)}</strong>
          <span>${escapeHTML(b.relation || 'Well-wisher')}</span>
        </div>
      </article>
    `).join('');
  }
  renderBlessings();

  const rsvpForm = $('#rsvp-form');
  const eventsGroup = $('#events-group');
  const diningGroup = $('#dining-group');
  const confirmation = $('#rsvp-confirmation');

  $$('input[name="attendance"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const attending = $('input[name="attendance"]:checked').value === 'yes';
      eventsGroup.style.display = attending ? 'flex' : 'none';
      diningGroup.style.display = attending ? 'flex' : 'none';
    });
  });

  function buildWhatsAppRSVPMessage({ name, contact, guests, attending, selectedEvents, dining, blessingText, refCode }) {
    const lines = [
      'Jai Jinendra!',
      `RSVP — ${config.groomFirst} & ${config.brideFirst}'s Wedding`,
      '',
      `Name: ${name}`,
      `Status: ${attending ? 'Joyfully Attending' : 'Sending Blessings from Afar'}`
    ];
    if (attending) {
      lines.push(`Guests: ${guests}`);
      lines.push(`Ceremonies: ${selectedEvents.length ? selectedEvents.join(', ') : 'To be confirmed'}`);
      lines.push(`Dining: ${dining}`);
    }
    lines.push(`Contact: ${contact}`);
    if (blessingText) lines.push(`Ashirwad: ${blessingText}`);
    lines.push(`Ref: ${refCode}`);
    return lines.join('\n');
  }

  rsvpForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#guest-name').value.trim();
    const contact = $('#guest-contact').value.trim();
    const guests = $('#guest-count').value;
    const attending = $('input[name="attendance"]:checked').value === 'yes';
    const selectedEvents = $$('input[name="rsvpEvents"]:checked').map((el) => el.value);
    const dining = $('#dining-pref').value;
    const blessingText = $('#guest-blessing').value.trim();
    if (!name || !contact) return;

    if (blessingText) {
      blessings.unshift({
        name,
        relation: attending ? `Attending · ${guests} Guest${guests === '1' ? '' : 's'}` : 'Sending Blessings from Afar',
        message: blessingText
      });
      saveBlessings();
      renderBlessings();
      onRsvpSharedBlessing(blessings[0]);
    }

    const code = Math.random().toString(36).substring(2, 6).toUpperCase();
    const refYear = String(config.rsvpRefYear || '2027').trim();
    const refCode = `${(config.groomFirst || 'A')[0]}${(config.brideFirst || 'A')[0]}-${refYear}-${code}`;
    lastWhatsAppMessage = buildWhatsAppRSVPMessage({ name, contact, guests, attending, selectedEvents, dining, blessingText, refCode });

    const sanitizedHostPhone = String(hostWhatsAppNumber).replace(/\D/g, '');
    const waURL = `https://wa.me/${sanitizedHostPhone}?text=${encodeURIComponent(lastWhatsAppMessage)}`;

    $('#conf-name').textContent = name;
    $('#conf-ref').textContent = `REF: ${refCode}`;
    $('#conf-message').textContent = attending
      ? `Thank you! Your RSVP for ${guests} guest${guests === '1' ? '' : 's'} is ready to send to our family on WhatsApp.`
      : `Thank you for your heartfelt blessings from afar. Tap below to share your note on WhatsApp.`;
    $('#wa-message-preview').textContent = lastWhatsAppMessage;
    $('#whatsapp-rsvp-link').setAttribute('href', waURL);
    const upiNudge = $('#rsvp-upi-nudge');
    if (upiNudge) upiNudge.style.display = (!attending && isUpiEnabledHook()) ? 'block' : 'none';

    rsvpForm.style.display = 'none';
    confirmation.style.display = 'block';
    playSuccessSFX();
    showToast('RSVP summary prepared for WhatsApp');
  });

  $('#copy-rsvp-btn').addEventListener('click', async () => {
    if (!lastWhatsAppMessage) return;
    try {
      await navigator.clipboard.writeText(lastWhatsAppMessage);
      showToast('RSVP message copied to clipboard');
    } catch (_) {
      showToast('Please select and copy the message preview');
    }
  });

  $('#rsvp-edit-btn').addEventListener('click', () => {
    rsvpForm.reset();
    lastWhatsAppMessage = '';
    eventsGroup.style.display = 'flex';
    diningGroup.style.display = 'flex';
    confirmation.style.display = 'none';
    rsvpForm.style.display = 'block';
  });

  /* -------------------------------------------------------------------------
     Background Music: Navkar Mantra (Instrumental — Santoor, Shehnai & Sitar)
     Official YouTube IFrame Embed API (Video ID: mHrVUBHBnLs)
     Optional: set CUSTOM_AUDIO_URL to a local MP3 (e.g. 'assets/song.mp3') to override.
     ------------------------------------------------------------------------- */
  let youtubeVideoId = 'mHrVUBHBnLs';
  let customAudioUrl = '';
  let musicVolume = 0.7;
  let interactiveSoundsEnabled = true;

  let customAudioEl = null;
  let customAudioFailed = false;
  let ytPlayer = null;
  let ytReady = false;
  let ytFailed = false;
  let pendingYTPlay = false;
  let audioOn = false;
  let userManuallyMuted = false;

  const audioBtn = $('#audio-toggle-btn');
  const audioLabel = $('#audio-label');
  const ytFallbackLink = $('#yt-fallback-link');

  /* -------------------------------------------------------------------------
     Tactile UI Sound Effects Engine (Web Audio API — zero latency!)
     Independent of background music mute: always plays on button clicks,
     book open, tassel drag ticks, scroll reveal, carousel swipe & RSVP submit.
     ------------------------------------------------------------------------- */
  let sfxCtx = null;
  let sfxNoiseBuf = null;
  let lastDragTickAt = 0;

  function ensureSFXContext() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!sfxCtx) {
      sfxCtx = new AC();
      const len = Math.floor(sfxCtx.sampleRate * 0.35);
      sfxNoiseBuf = sfxCtx.createBuffer(1, len, sfxCtx.sampleRate);
      const data = sfxNoiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (sfxCtx.state === 'suspended') sfxCtx.resume().catch(() => {});
    return sfxCtx;
  }

  function sfxAllowed() {
    return interactiveSoundsEnabled;
  }

  // Soft golden chime click on buttons, nav links, tiles & controls
  playButtonClickSFX = () => {
    if (!sfxAllowed()) return;
    const ctx = ensureSFXContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(784, now);
    osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.045);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.09, now + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  };

  // Silk page flip whoosh + warm ascending chord when opening the 3D book
  playBookOpenSFX = () => {
    if (!sfxAllowed()) return;
    const ctx = ensureSFXContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Gentle page-turn air sweep
    const src = ctx.createBufferSource();
    src.buffer = sfxNoiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(520, now);
    bp.frequency.exponentialRampToValueAtTime(1950, now + 0.34);
    bp.Q.setValueAtTime(1.4, now);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.11, now + 0.09);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.4);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.42);

    // Ascending golden santoor flourish
    [587.33, 739.99, 880.0, 1174.66].forEach((freq, i) => {
      const t = now + 0.08 + i * 0.065;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.095, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.65);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.68);
    });
  };

  // Tactile silk/wooden ratchet tick while dragging the tassel downward
  playDragTickSFX = (progress) => {
    if (!sfxAllowed()) return;
    const nowMs = Date.now();
    if (nowMs - lastDragTickAt < 70) return;
    lastDragTickAt = nowMs;

    const ctx = ensureSFXContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const p = Math.max(0, Math.min(1, Number(progress) || 0));
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420 + p * 460, now);
    osc.frequency.exponentialRampToValueAtTime(260 + p * 260, now + 0.035);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.08, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
  };

  // Celebratory shimmering chord when the date scroll finishes unrolling
  playDateRevealSFX = () => {
    if (!sfxAllowed()) return;
    const ctx = ensureSFXContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const over = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      over.type = 'sine';
      over.frequency.setValueAtTime(freq * 2, t);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.025, t);

      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.15);

      osc.connect(g);
      over.connect(og);
      og.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      over.start(t);
      osc.stop(t + 1.2);
      over.stop(t + 1.2);
    });
  };

  // Airy soft card flick sound for carousel navigation
  playCardSwipeSFX = () => {
    if (!sfxAllowed()) return;
    const ctx = ensureSFXContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = sfxNoiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.exponentialRampToValueAtTime(1600, now + 0.09);
    bp.Q.setValueAtTime(2.0, now);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.0001, now);
    ng.gain.exponentialRampToValueAtTime(0.06, now + 0.015);
    ng.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.13);
  };

  // Warm auspicious 3-note chime on RSVP confirmation
  playSuccessSFX = () => {
    if (!sfxAllowed()) return;
    const ctx = ensureSFXContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [587.33, 739.99, 880.0].forEach((freq, i) => {
      const t = now + i * 0.09;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.11, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.85);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.9);
    });
  };

  // Delegated gentle click SFX across interactive buttons & tabs (excluding specialized SFX controls)
  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    const target = e.target.closest('button, a.btn, .nav-links a, .choice-pill, .symbol-tile, .cf-dot');
    if (!target) return;
    if (
      target.id === 'book-cover-btn' ||
      target.id === 'audio-toggle-btn' ||
      target.id === 'tassel-handle' ||
      target.id === 'cf-prev-btn' ||
      target.id === 'cf-next-btn'
    ) return;
    playButtonClickSFX();
  });

  function updateAudioUI() {
    audioBtn.classList.toggle('is-active', audioOn);
    audioBtn.setAttribute('aria-pressed', String(audioOn));
    audioLabel.textContent = audioOn ? 'Music On' : 'Music Off';
  }

  function showYTFallback(reason) {
    ytFailed = true;
    if (ytFallbackLink) ytFallbackLink.style.display = 'inline-flex';
    if (reason) showToast(reason);
  }

  function loadYouTubeAPI() {
    if (customAudioUrl && !customAudioFailed) return;
    if (!youtubeVideoId) return;
    if (ytFallbackLink) {
      ytFallbackLink.setAttribute('href', `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeVideoId)}`);
    }
    if (window.YT && window.YT.Player) {
      initYouTubePlayer();
      return;
    }
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        showYTFallback('Unable to load YouTube player — tap "Listen on YouTube" above');
      };
      document.head.appendChild(tag);
    }
  }

  function initYouTubePlayer() {
    if (ytPlayer || !window.YT || !window.YT.Player || !youtubeVideoId) return;
    try {
      ytPlayer = new window.YT.Player('yt-player-host', {
        height: '200',
        width: '200',
        videoId: youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          loop: 1,
          playlist: youtubeVideoId,
          playsinline: 1,
          modestbranding: 1,
          rel: 0,
          origin: window.location.origin.startsWith('http') ? window.location.origin : undefined
        },
        events: {
          onReady: () => {
            ytReady = true;
            try { ytPlayer.setVolume(Math.round(musicVolume * 100)); } catch (_) {}
            if (pendingYTPlay && audioOn && !userManuallyMuted) {
              pendingYTPlay = false;
              try { ytPlayer.playVideo(); } catch (_) {}
            }
          },
          onStateChange: (ev) => {
            if (ev.data === window.YT.PlayerState.ENDED) {
              try { ytPlayer.seekTo(0); ytPlayer.playVideo(); } catch (_) {}
            } else if (ev.data === window.YT.PlayerState.PLAYING && ytFallbackLink) {
              ytFallbackLink.style.display = 'none';
            }
          },
          onError: () => {
            showYTFallback('Track embedding restricted — tap "Listen on YouTube"');
          }
        }
      });
    } catch (_) {
      showYTFallback('Tap "Listen on YouTube" to play Navkar Mantra');
    }
  }

  // Global callback required by YouTube IFrame API
  window.onYouTubeIframeAPIReady = () => initYouTubePlayer();

  function startMusic(silent) {
    if (interactiveSoundsEnabled) ensureSFXContext();
    audioOn = true;
    updateAudioUI();

    if (customAudioUrl && !customAudioFailed) {
      if (!customAudioEl) {
        customAudioEl = new Audio(customAudioUrl);
        customAudioEl.loop = true;
        customAudioEl.preload = 'auto';
        customAudioEl.addEventListener('error', () => {
          customAudioFailed = true;
          customAudioEl = null;
          if (audioOn && !userManuallyMuted) {
            showToast('Uploaded music file not found — using YouTube fallback');
            pendingYTPlay = true;
            loadYouTubeAPI();
          }
        });
      }
      customAudioEl.muted = false;
      customAudioEl.volume = musicVolume;
      if (ytFallbackLink) ytFallbackLink.style.display = 'none';
      customAudioEl.play().catch(() => {});
      if (!silent) showToast('Wedding music playing');
      return;
    }

    if (ytFailed) {
      showYTFallback('Tap "Listen on YouTube" above to play Navkar Mantra');
      return;
    }

    if (ytReady && ytPlayer && typeof ytPlayer.playVideo === 'function') {
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(Math.round(musicVolume * 100));
        ytPlayer.playVideo();
      } catch (_) {}
    } else {
      pendingYTPlay = true;
      loadYouTubeAPI();
    }
    if (!silent) showToast('Navkar Mantra (Santoor, Shehnai & Sitar) playing');
  }

  function stopMusic() {
    audioOn = false;
    pendingYTPlay = false;
    updateAudioUI();

    if (customAudioEl) {
      customAudioEl.muted = true;
      customAudioEl.pause();
    }
    if (ytReady && ytPlayer) {
      try { ytPlayer.mute(); } catch (_) {}
      try { if (typeof ytPlayer.pauseVideo === 'function') ytPlayer.pauseVideo(); } catch (_) {}
    }
    showToast('Background music muted');
  }

  startAudioSafe = () => { if (!userManuallyMuted) startMusic(true); };
  audioBtn.addEventListener('click', () => {
    playButtonClickSFX();
    if (audioOn) { userManuallyMuted = true; stopMusic(); }
    else { userManuallyMuted = false; startMusic(false); }
  });

  /* -------------------------------------------------------------------------
     Ambient Rose/Jasmine Petals, Gold Flecks & Celebratory Burst Canvas
     ------------------------------------------------------------------------- */
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ambientCanvas = $('#ambient-canvas');

  function spawnConfettiBurst(originX, originY, count) {
    if (prefersReduced || !ambientCanvas) return;
    const tones = ['#e46c94', '#f7b2ca', '#d9a441', '#f3d796', '#fff6f8', '#98183c'];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2 + Math.random() * 6.5;
      burstParticles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        r: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.25,
        alpha: 1,
        tone: tones[i % tones.length]
      });
    }
  }

  if (ambientCanvas && !prefersReduced) {
    const ctx = ambientCanvas.getContext('2d');
    let w = 0, h = 0;
    const petals = Array.from({ length: 24 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 3.5 + Math.random() * 5,
      vy: 0.00045 + Math.random() * 0.00055,
      vx: (Math.random() - 0.5) * 0.0004,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.018,
      sway: Math.random() * Math.PI * 2,
      tone: Math.random() > 0.45
        ? 'rgba(241, 165, 194, 0.72)'
        : (Math.random() > 0.45 ? 'rgba(255, 250, 245, 0.85)' : 'rgba(218, 168, 76, 0.62)')
    }));

    function resize() {
      w = ambientCanvas.width = window.innerWidth;
      h = ambientCanvas.height = window.innerHeight;
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);

      for (const p of petals) {
        p.sway += 0.016;
        p.x += p.vx + Math.sin(p.sway) * 0.00022;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > 1.06) { p.y = -0.06; p.x = Math.random(); }
        if (p.x < -0.06) p.x = 1.06;
        if (p.x > 1.06) p.x = -0.06;
        ctx.save();
        ctx.translate(p.x * w, p.y * h);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.tone;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = burstParticles.length - 1; i >= 0; i--) {
        const b = burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.14;
        b.vx *= 0.985;
        b.rot += b.vr;
        b.alpha -= 0.014;
        if (b.alpha <= 0 || b.y > h + 20) { burstParticles.splice(i, 1); continue; }
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.alpha);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.fillStyle = b.tone;
        ctx.beginPath();
        ctx.ellipse(0, 0, b.r, b.r * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      requestAnimationFrame(frame);
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(frame);
  }

  /* -------------------------------------------------------------------------
     Master Properties File Loader (wedding.properties)
     Reads wedding.properties automatically when hosted over HTTP/HTTPS.
     Falls back smoothly to built-in defaults for offline single-file viewing.
     ------------------------------------------------------------------------- */
  function parseProperties(text) {
    const out = {};
    String(text || '').split(/\r?\n/).forEach((rawLine) => {
      const line = rawLine.trim();
      if (!line || line.startsWith('#') || line.startsWith('!')) return;
      const eqIdx = line.indexOf('=');
      if (eqIdx === -1) return;
      const key = line.slice(0, eqIdx).trim();
      const value = line.slice(eqIdx + 1).trim();
      if (key) out[key] = value;
    });
    return out;
  }

  function hasGuestSavedBlessings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BLESSINGS);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length > 0;
    } catch (_) {
      return false;
    }
  }

  function applyPropertiesMap(props) {
    if (!props || typeof props !== 'object') return;

    if (props.hostWhatsAppNumber) {
      hostWhatsAppNumber = props.hostWhatsAppNumber.replace(/\D/g, '') || hostWhatsAppNumber;
    }

    const configKeys = [
      'groomFirst', 'groomFull', 'brideFirst', 'brideFull',
      'groomParentsLine', 'brideParentsLine', 'grandparents', 'footerParivar',
      'dateRange', 'muhuratDateLabel', 'muhuratISO',
      'muhuratDayName', 'muhuratDayNumber', 'muhuratMonth', 'muhuratYear', 'muhuratTimeLabel',
      'rsvpDeadline', 'rsvpRefYear', 'chauviharTime',
      'venueName', 'venueAddress', 'airportNote', 'railNote'
    ];
    configKeys.forEach((k) => {
      if (Object.prototype.hasOwnProperty.call(props, k)) {
        if (k === 'airportNote' || k === 'railNote' || props[k] !== '') {
          config[k] = props[k];
        }
      }
    });

    // Background Music & Interactive Sound Effects
    if (Object.prototype.hasOwnProperty.call(props, 'backgroundMusicFile')) {
      const nextFile = props.backgroundMusicFile.trim();
      if (nextFile !== customAudioUrl) {
        if (customAudioEl) {
          customAudioEl.pause();
          customAudioEl = null;
        }
        customAudioUrl = nextFile;
        customAudioFailed = false;
      }
    }
    if (props.backgroundMusicVolume !== undefined && props.backgroundMusicVolume !== '') {
      const parsedVol = Number(props.backgroundMusicVolume);
      if (Number.isFinite(parsedVol)) {
        musicVolume = Math.max(0, Math.min(1, parsedVol));
        if (customAudioEl) customAudioEl.volume = musicVolume;
      }
    }
    if (props.youtubeFallbackId !== undefined) {
      youtubeVideoId = props.youtubeFallbackId.trim();
    }
    if (props.enableInteractiveSounds !== undefined && props.enableInteractiveSounds !== '') {
      interactiveSoundsEnabled = !/^(false|0|no|off)$/i.test(props.enableInteractiveSounds.trim());
    }

    // Reception / Swamivatsalya Card
    const recMap = {
      receptionTitle: 'title',
      receptionEyebrow: 'eyebrow',
      receptionDeva: 'deva',
      receptionDateLabel: 'dateLabel',
      receptionTime: 'time',
      receptionStartISO: 'startISO',
      receptionEndISO: 'endISO',
      receptionVenue: 'venue',
      receptionAttire: 'attire',
      receptionDesc: 'desc'
    };
    Object.keys(recMap).forEach((pKey) => {
      if (props[pKey]) RECEPTION_EVENT[recMap[pKey]] = props[pKey];
    });

    // 6 Carousel Ceremony Cards
    CAROUSEL_EVENTS.forEach((ev, idx) => {
      const prefix = `event${idx + 1}`;
      ['Title', 'Deva', 'DateLabel', 'Time', 'StartISO', 'EndISO', 'Venue', 'Attire', 'Desc'].forEach((suffix) => {
        const val = props[prefix + suffix];
        if (val) {
          const targetKey = suffix.charAt(0).toLowerCase() + suffix.slice(1);
          ev[targetKey] = val;
        }
      });
    });

    // Initial Ashirwad Wall blessings (only if guest hasn't saved custom notes locally)
    if (!hasGuestSavedBlessings()) {
      const updated = [];
      for (let i = 1; i <= 5; i++) {
        const name = props[`blessing${i}Name`];
        const message = props[`blessing${i}Message`];
        const relation = props[`blessing${i}Relation`] || 'Well-wisher';
        if (name && message) updated.push({ name, relation, message });
      }
      if (updated.length) {
        blessings = updated;
        renderBlessings();
      }
    }

    applyConfigToDOM();
    renderCoverflowCards();
    if (typeof drawScratchFoil === 'function' && !scratchCleared) drawScratchFoil();
    renderFamilySection();
    renderKidsQuotes();

    // Update fallback link href immediately if YouTube fallback ID changed
    if (ytFallbackLink && youtubeVideoId) {
      ytFallbackLink.setAttribute('href', `https://www.youtube.com/watch?v=${encodeURIComponent(youtubeVideoId)}`);
    }
  }

  /* -------------------------------------------------------------------------
     Full Family Details (Parivar) & Bal Manuhar (Kids' Corner)
     All placeholders are driven live from wedding.properties.
     ------------------------------------------------------------------------- */
  const FAMILY_DETAILS = {
    groomGrandparents: 'Late Shri [Grandfather Name] & Smt. [Grandmother Name] Jain',
    groomSiblings: '[Brother / Sister Name] & [Spouse / Family Name]',
    groomFamilyCity: '[City, State]',
    brideGrandparents: 'Late Shri [Grandfather Name] & Smt. [Grandmother Name] Jain',
    brideSiblings: '[Brother / Sister Name] & [Spouse / Family Name]',
    brideFamilyCity: '[City, State]',
    darshnabhilashi: '[Uncle & Aunt Name], [Uncle & Aunt Name], [Cousins & Entire Jain Parivar]',
    naniyalPaksh: '[Nana-Nani Name], [Mama-Mami Name], [Maternal Family & City]',
    swagatKarta: '[Elder / Host Name], [Host Name] & Entire Parivar',
    vineet: '[Primary Host / Brother Name] · [Phone Number]',
    pratishthan: '[Family Firm / Business Name, City]'
  };

  let KIDS_QUOTES = [
    {
      lang: 'Hindi',
      quote: 'मम्मी-पापा तो बस बहाना हैं, असली मिशन तो शादी में रसगुल्ले उड़ाना है! मेरे अरिहंत भैया की शादी में जलूल-जलूल आना, वरना मेरी पक्की वाली कट्टी!',
      name: '[Kid 1 Name]',
      relation: 'Chhota Bhai / Little Nephew'
    },
    {
      lang: 'Hinglish',
      quote: 'School ka homework gaya vacation par, kyunki ghar mein chal rahi hai grand shaadi! Dance floor pe entry meri reserved hai — jaldi aana aur cheering loud rakhna!',
      name: '[Kid 2 Name]',
      relation: 'Cute Niece / Little Sister'
    },
    {
      lang: 'English',
      quote: 'Pure Jain food, unlimited smiles, and early 5:30 PM Chauvihar — which means double time for games and dessert! Come bless Arihant & Mohini (and bring chocolates).',
      name: '[Kid 3 Name]',
      relation: 'Little Cousin / Squad Captain'
    }
  ];

  function renderFamilySection() {
    const grid = $('#family-grid');
    if (!grid) return;
    const isHi = currentLang === 'hi';

    const cards = [
      {
        eyebrow: isHi ? 'वर पक्ष' : 'Groom’s Family',
        title: isHi ? `${config.groomFirst} का परिवार` : `${config.groomFirst}’s Parivar`,
        deva: 'वर पक्ष',
        entries: [
          { role: isHi ? 'दादा–दादी' : 'Grandparents (Dada–Dadi)', text: FAMILY_DETAILS.groomGrandparents },
          { role: isHi ? 'माता–पिता' : 'Parents', text: config.groomParentsLine },
          { role: isHi ? 'भाई–बहन' : 'Siblings', text: FAMILY_DETAILS.groomSiblings },
          { role: isHi ? 'निवास' : 'From', text: FAMILY_DETAILS.groomFamilyCity }
        ]
      },
      {
        eyebrow: isHi ? 'वधू पक्ष' : 'Bride’s Family',
        title: isHi ? `${config.brideFirst} का परिवार` : `${config.brideFirst}’s Parivar`,
        deva: 'वधू पक्ष',
        entries: [
          { role: isHi ? 'दादा–दादी' : 'Grandparents (Dada–Dadi)', text: FAMILY_DETAILS.brideGrandparents },
          { role: isHi ? 'माता–पिता' : 'Parents', text: config.brideParentsLine },
          { role: isHi ? 'भाई–बहन' : 'Siblings', text: FAMILY_DETAILS.brideSiblings },
          { role: isHi ? 'निवास' : 'From', text: FAMILY_DETAILS.brideFamilyCity }
        ]
      },
      {
        eyebrow: isHi ? 'सादर निवेदक' : 'With Warm Regards',
        title: isHi ? 'दर्शनाभिलाषी एवं ननिहाल' : 'Darshnabhilashi & Naniyal',
        deva: 'दर्शनाभिलाषी एवं ननिहाल पक्ष',
        entries: [
          { role: isHi ? 'दर्शनाभिलाषी' : 'Darshnabhilashi (Eagerly Awaiting)', text: FAMILY_DETAILS.darshnabhilashi },
          { role: isHi ? 'ननिहाल पक्ष' : 'Naniyal Paksh (Maternal Family)', text: FAMILY_DETAILS.naniyalPaksh }
        ]
      },
      {
        eyebrow: isHi ? 'आपकी सेवा में' : 'At Your Service',
        title: isHi ? 'स्वागतकर्ता एवं विनीत' : 'Swagat Karta & Vineet',
        deva: 'स्वागतकर्ता, विनीत एवं प्रतिष्ठान',
        entries: [
          { role: isHi ? 'स्वागतकर्ता' : 'Swagat Karta (Welcoming Hosts)', text: FAMILY_DETAILS.swagatKarta },
          { role: isHi ? 'विनीत / संपर्क' : 'Vineet / Contact', text: FAMILY_DETAILS.vineet },
          { role: isHi ? 'प्रतिष्ठान' : 'Pratishthan (Family Firm)', text: FAMILY_DETAILS.pratishthan }
        ]
      }
    ];

    grid.innerHTML = cards.map((card) => `
      <article class="family-card">
        <p class="family-card-eyebrow">${escapeHTML(card.eyebrow)}</p>
        <h3 class="family-card-title">${escapeHTML(card.title)}</h3>
        <p class="family-card-deva deva">${escapeHTML(card.deva)}</p>
        <div class="family-entry-list">
          ${card.entries.filter((e) => e.text).map((e) => `
            <div class="family-entry">
              <span class="family-role">${escapeHTML(e.role)}</span>
              <p class="family-names">${escapeHTML(e.text)}</p>
            </div>
          `).join('')}
        </div>
      </article>
    `).join('');
  }

  function renderKidsQuotes() {
    const grid = $('#kids-quotes-grid');
    if (!grid) return;

    grid.innerHTML = KIDS_QUOTES.map((item, idx) => {
      const isHindi = /^hindi$/i.test(item.lang);
      const isPlaceholder = String(item.name || '').trim().startsWith('[');
      const cleanInitial = isPlaceholder
        ? String(idx + 1)
        : ((item.name || '').replace(/[^A-Za-zअ-ह]/g, '').charAt(0).toUpperCase() || String(idx + 1));
      return `
        <article class="kid-quote-card">
          <div>
            <span class="kid-lang-badge">✦ ${escapeHTML(item.lang || 'Quote')}</span>
            <p class="kid-quote-text ${isHindi ? 'is-hindi' : ''}">“${escapeHTML(item.quote)}”</p>
          </div>
          <div class="kid-quote-footer">
            <span class="kid-avatar" aria-hidden="true">${escapeHTML(cleanInitial)}</span>
            <div class="kid-author">
              <strong>${escapeHTML(item.name)}</strong>
              <span>${escapeHTML(item.relation)}</span>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function applyFamilyAndKidsProps(props) {
    Object.keys(FAMILY_DETAILS).forEach((k) => {
      if (props[k] !== undefined && props[k] !== '') {
        FAMILY_DETAILS[k] = props[k];
      }
    });
    const parsedKids = [];
    for (let i = 1; i <= 6; i++) {
      const quote = props[`kid${i}Quote`];
      if (!quote) continue;
      parsedKids.push({
        lang: props[`kid${i}Lang`] || 'Fun Note',
        quote,
        name: props[`kid${i}Name`] || `Kid ${i}`,
        relation: props[`kid${i}Relation`] || 'Little Star'
      });
    }
    if (parsedKids.length) KIDS_QUOTES = parsedKids;
  }

  /* -------------------------------------------------------------------------
     English <-> Hindi Language Converter (Zero-Reload & Persistent)
     ------------------------------------------------------------------------- */
  const STORAGE_KEY_LANG = 'jain_wedding_lang_v1';

  const WEEKDAYS_HI = {
    sunday: 'रविवार', monday: 'सोमवार', tuesday: 'मंगलवार',
    wednesday: 'बुधवार', thursday: 'गुरुवार', friday: 'शुक्रवार', saturday: 'शनिवार'
  };
  const MONTHS_HI = {
    january: 'जनवरी', february: 'फ़रवरी', march: 'मार्च', april: 'अप्रैल',
    may: 'मई', june: 'जून', july: 'जुलाई', august: 'अगस्त',
    september: 'सितंबर', october: 'अक्टूबर', november: 'नवंबर', december: 'दिसंबर'
  };

  translateWeekday = (d) => WEEKDAYS_HI[String(d || '').trim().toLowerCase()] || d;
  translateMonth = (m) => MONTHS_HI[String(m || '').trim().toLowerCase()] || m;

  const ASHTAMANGALA_HI = {
    swastika: 'चारों गतियों में सुख-समृद्धि का प्रतीक, जिसके शीर्ष पर रत्नत्रय के तीन बिंदु और सिद्धशिला का अर्धचंद्र विराजमान है।',
    shrivatsa: 'तीर्थंकर प्रभु के हृदय पर स्थित यह पावन चिह्न केवल ज्ञान, करुणा और अंतःकरण की शुद्धता का प्रतीक है।',
    nandyavarta: 'नौ कोनों वाला यह मांगलिक चिह्न निरंतरता, आध्यात्मिक स्थिरता और घर में असीम शांति का संदेश देता है।',
    vardhamanaka: 'यह पारंपरिक मिट्टी का पात्र सद्गुणों, पारिवारिक सौहार्द और आध्यात्मिक समृद्धि में निरंतर वृद्धि का प्रतीक है।',
    bhadrasana: 'समता का यह पावन आसन परिवार में मर्यादा, आपसी सम्मान और अडिग शांति का प्रतीक है।',
    kalasha: 'पत्तों और श्रीफल से सुसज्जित यह मंगल कलश प्रचुरता, हृदय की पवित्रता और दोनों परिवारों के आत्मीय स्वागत का प्रतीक है।',
    minayugala: 'शांत जल में विचरण करती दो सुंदर मछलियाँ दो आत्माओं के सामंजस्य और आंतरिक विजय का प्रतीक हैं।',
    darpana: 'स्वच्छ दर्पण सत्य को स्पष्ट रूप से दर्शाता है, जो दंपति को ईमानदारी, आत्मचिंतन और निश्छल प्रेम की प्रेरणा देता है।'
  };
  getSymbolBlessing = (item) => (currentLang === 'hi' && ASHTAMANGALA_HI[item.id]) ? ASHTAMANGALA_HI[item.id] : item.blessing;

  const EVENT_HI = {
    'vinayak-vidhan': {
      title: 'विनायक स्थापना एवं मांगलिक',
      desc: 'नवकार मंत्र जाप, जिनेंद्र वंदना और बड़े-बुजुर्गों के आशीर्वाद के साथ शुभ कार्यक्रमों का मंगल शुभारंभ।'
    },
    'lagan-mehendi': {
      title: 'लग्न लेखन एवं मेहंदी उत्सव',
      desc: 'पावन लग्न पत्रिका लेखन, आनंदमय मेहंदी की रस्म और शुद्ध सात्विक जलपान।'
    },
    'bhakti-sandhya': {
      title: 'भक्ति संध्या एवं संगीत उत्सव',
      desc: 'मधुर जैन स्तवन, भक्तिमय संगीत और पारिवारिक उत्सव। चौविहार सायं 5:30 बजे।'
    },
    'snatra-pooja': {
      title: 'शांतिधारा एवं स्नात्र पूजा',
      desc: 'विश्व शांति, सौहार्द और समस्त जीवों के कल्याण हेतु पावन प्रातःकालीन पूजा-अर्चना।'
    },
    'haldi-bhaat': {
      title: 'पीठी (हल्दी) एवं मामेरा',
      desc: 'शुभ हल्दी के मंगल आशीर्वाद और ननिहाल पक्ष का स्नेहपूर्ण मामेरा (भात) समारोह।'
    },
    'vivah-sanskar': {
      title: 'पावन जैन विवाह संस्कार एवं फेरे',
      desc: 'वरमाला, कन्यादान, हस्तमेलाप और अहिंसा व समता के पावन संकल्पों के साथ सात फेरे।'
    }
  };
  getCardCopy = (ev) => {
    const hi = currentLang === 'hi' ? EVENT_HI[ev.id] : null;
    if (!hi) {
      return { title: ev.title, deva: ev.deva, dateLabel: ev.dateLabel, time: ev.time, venue: ev.venue, attire: ev.attire, desc: ev.desc };
    }
    return {
      title: hi.title,
      deva: ev.deva,
      dateLabel: ev.dateLabel,
      time: ev.time,
      venue: ev.venue,
      attire: ev.attire,
      desc: hi.desc
    };
  };

  const I18N_HI = {
    coverEyebrow: 'शुभ विवाह',
    coverSub: 'जैन विवाह निमंत्रण पत्रिका',
    coverTap: 'खोलने हेतु टैप करें',
    mangalParinay: 'मंगल परिणय',
    theGroom: 'वर',
    theBride: 'वधू',
    scratchEyebrow: 'स्वर्ण फॉइल स्मृति कार्ड',
    scratchReset: 'फिर से खुरचें',
    scratchHint: 'तिथि देखने के लिए सुनहरी परत पर उँगली या माउस फेरें!',
    festTimelineHint: 'स्वर्णिम धागे के साथ हर पावन कार्यक्रम, परिधान एवं कैलेंडर लिंक देखें',
    coverHint: 'जय जिनेन्द्र · पृष्ठभूमि संगीत एवं इंटरैक्टिव ध्वनियों सहित',
    bookOpening: 'आपका पावन निमंत्रण खुल रहा है…',
    navDate: 'शुभ तिथि',
    navMantra: 'मंत्र',
    navFestivities: 'कार्यक्रम',
    navVenue: 'स्थल',
    navFamily: 'परिवार',
    navRsvp: 'उपस्थिति',
    heroTogether: 'सपरिवार सादर निमंत्रण',
    heroSonOf: 'सुपुत्र',
    heroDaughterOf: 'सुपुत्री',
    heroInviteLine: 'के पावन जैन विवाह समारोह में आपकी गरिमामयी उपस्थिति सादर प्रार्थनीय है',
    scrollCue: 'नीचे देखें',
    stdEyebrow: 'शुभ तिथि सुरक्षित करें',
    stdTitle: 'तिथि देखने हेतु खींचें',
    stdInstruction: 'शुभ विवाह तिथि देखने के लिए रेशमी लटकन को नीचे खींचें या टैप करें',
    scrollDetailPrefix: 'फेरे एवं शुभ मुहूर्त:',
    tasselPull: 'खोलने हेतु खींचें',
    countdownPrefix: 'मिलते हैं',
    cdDays: 'दिन',
    cdHrs: 'घंटे',
    cdMin: 'मिनट',
    cdSec: 'सेकंड',
    addGcal: 'गूगल कैलेंडर में जोड़ें',
    mantraEyebrow: 'परम पावन नवकार महामंत्र',
    mantraMeaning: 'अरिहंतों को नमस्कार, सिद्धों को नमस्कार, आचार्यों को नमस्कार, उपाध्यायों को नमस्कार, और विश्व के सभी साधुओं को नमस्कार।',
    ashtaEyebrow: 'पावन जैन प्रतीक',
    ashtaTitle: 'अष्टमंगल · आठ शुभ प्रतीक',
    ashtaSub: 'वर-वधू के लिए मंगल आशीर्वाद पढ़ने हेतु किसी भी प्रतीक पर टैप करें।',
    festEyebrow: 'उत्सवों की झलक',
    festTitle: 'वैवाहिक मांगलिक कार्यक्रम',
    festHint: 'सभी कार्यक्रम और परिधान देखने हेतु स्वाइप करें या तीर पर क्लिक करें',
    saveGcal: '+ गूगल कैलेंडर में सहेजें',
    locEyebrow: 'विवाह स्थल',
    locTitle: 'कैसे पहुँचें',
    venueBadge: 'शुद्ध सात्विक विवाह स्थल',
    mapPinLabel: 'गूगल मैप्स लोकेशन पिन',
    openMaps: 'मैप्स में खोलें →',
    getDirections: 'दिशा-निर्देश देखें',
    copyAddress: 'पता कॉपी करें',
    kitchenTitle: 'शुद्ध जैन सात्विक रसोई',
    kitchenItem2Label: 'चौविहार (सूर्यास्त पूर्व भोजन):',
    kitchenItem2Before: 'प्रतिदिन सायं',
    kitchenItem2After: 'से विशेष व्यवस्था उपलब्ध है।',
    travelTitle: 'यात्रा एवं परिधान सूचना',
    venueAddrLabel: 'स्थल का पता:',
    viewMaps: 'गूगल मैप्स पर देखें',
    byAirLabel: 'हवाई मार्ग द्वारा:',
    byRailLabel: 'रेल मार्ग द्वारा:',
    famEyebrow: 'स्नेह एवं आशीर्वाद सहित',
    famTitle: 'सपरिवार निमंत्रण',
    famSubBefore: 'दोनों परिवार आपको',
    famSubAfter: 'को आशीर्वाद देने हेतु सस्नेह आमंत्रित करते हैं।',
    kidsEyebrow: 'नन्हे मेहमानों की पुकार',
    kidsTitle: 'बाल मनुहार',
    kidsSub: 'नाच, मिठाई और बिना होमवर्क के उत्सव के लिए नन्हे-मुन्नों की प्यारी गुज़ारिश!',
    rsvpEyebrow: 'कृपया सूचित करें',
    rsvpTitle: 'क्या आप पधार रहे हैं?',
    rsvpSubBefore: 'कृपया',
    rsvpSubAfter: 'तक अपनी उपस्थिति की पुष्टि करें, ताकि हम आपके आवास और सात्विक भोजन की उत्तम व्यवस्था कर सकें।',
    rsvpNameLabel: 'पूरा नाम / परिवार का नाम *',
    rsvpContactLabel: 'ईमेल या मोबाइल नंबर *',
    rsvpCountLabel: 'अतिथियों की संख्या',
    opt1Guest: '1 अतिथि',
    opt2Guests: '2 अतिथि',
    opt3Guests: '3 अतिथि',
    opt4Guests: '4 अतिथि',
    opt5Guests: '5+ परिवार सदस्य',
    rsvpAttendLabel: 'क्या आप समारोह में सम्मिलित होंगे?',
    optYes: 'सपरिवार हर्ष सहित पधार रहे हैं',
    optNo: 'दूर से हार्दिक आशीर्वाद भेज रहे हैं',
    rsvpCeremoniesLabel: 'वे कार्यक्रम जिनमें आप पधारेंगे',
    evPill1: 'मांगलिक एवं मेहंदी',
    evPill2: 'भक्ति संध्या',
    evPill3: 'स्नात्र पूजा',
    evPill4: 'विवाह एवं रिसेप्शन',
    rsvpDiningLabel: 'जैन भोजन एवं नियम प्राथमिकता',
    dineOpt1: 'शुद्ध जैन सात्विक (बिना प्याज़ / लहसुन / ज़मीकंद)',
    dineOpt2: 'चौविहार / सूर्यास्त पूर्व भोजन (सायं 5:30 बजे)',
    dineOpt3: 'उपवास व्यवस्था (गर्म उबला जल)',
    dineOpt4: 'बिना जड़ सब्ज़ी + वीगन / डेयरी-मुक्त',
    rsvpBlessingLabel: 'आपका आशीर्वाद / शुभकामना संदेश',
    rsvpSubmit: 'व्हाट्सएप RSVP पर आगे बढ़ें',
    confThanks: 'धन्यवाद',
    waReadyLabel: 'व्हाट्सएप पर भेजने के लिए तैयार',
    waSendBtn: 'व्हाट्सएप पर RSVP भेजें',
    copyMsg: 'संदेश कॉपी करें',
    submitAnother: 'एक और उत्तर भरें',
    wallTitle: 'आशीर्वाद दीवार · शुभकामनाएँ',
    wallSub: 'प्रियजनों के स्नेहपूर्ण आशीर्वाद एवं शुभकामनाएँ (इसी डिवाइस पर सुरक्षित)।',
    printBtn: 'प्रिंट करें',
    replayBtn: 'कवर फिर से देखें',
    backTop: 'ऊपर जाएँ ↑',
    viewAlbumBtn: 'शादी का एल्बम देखें',
    watchFilmBtn: 'विवाह वीडियो देखें',
    pushpBtn: 'आशीर्वाद दें · पुष्प वर्षा',
    storyEyebrow: 'हमारी पावन शुरुआत',
    storyTitle: 'हमारी कहानी',
    galEyebrow: 'सुनहरी यादें',
    galTitle: 'फ़ोटो गैलरी · यादों की झलक',
    galSub: 'बड़ी फ़ोटो देखने के लिए किसी भी चित्र पर टैप करें।',
    hashEyebrow: 'ख़ुशियाँ साझा करें',
    hashSub: 'अपनी फ़ोटो व रील टैग करें या सीधे हमारे साझा पारिवारिक एल्बम में अपलोड करें।',
    copyHashtag: 'हैशटैग कॉपी करें',
    uploadAlbumBtn: 'शादी की फ़ोटो अपलोड करें',
    stayEyebrow: 'आवास एवं तैयारी',
    stayTitle: 'ठहरने एवं मौसम की जानकारी',
    deskEyebrow: 'त्वरित सहायता',
    deskTitle: 'अतिथि सहायता केंद्र · संपर्क सूत्र',
    deskSub: 'किसी भी सहायता के लिए हमारे परिवार सदस्यों को कॉल या व्हाट्सएप करें।',
    quizEyebrow: 'खेलें और मुस्कुराएँ',
    quizTitle: 'आप हमें कितना जानते हैं?',
    quizSub: 'शादी से पहले एक मज़ेदार 4-सवालों का मिनी-क्विज़!',
    faqEyebrow: 'महत्वपूर्ण जानकारी',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न',
    qrEyebrow: 'स्कैन करके पत्रिका खोलें',
    qrNote: 'लोकेशन मैप, कार्यक्रम व RSVP के लिए यह QR कोड प्रिंट या स्कैन करें।',
    upiBadge: 'ऐच्छिक · दूर से आशीर्वाद भेजें',
    upiTitle: 'शगुन एवं जीवदया',
    upiSub: 'आपकी उपस्थिति और हार्दिक आशीर्वाद ही सबसे बड़ा उपहार है। यदि आप किसी कारणवश पधार नहीं पा रहे हैं और फिर भी शगुन या जीवदया में सहयोग करना चाहते हैं, तो नीचे दिए गए ऐच्छिक UPI विवरण का उपयोग कर सकते हैं।',
    upiQrPlaceholderTitle: 'UPI QR तैयार',
    upiQrPlaceholderSub: 'wedding.properties में upiId लिखें या assets/upi-qr.png अपलोड करें',
    upiScanNote: 'GPay, PhonePe, Paytm या BHIM से स्कैन करें',
    upiPayeeLabel: 'प्राप्तकर्ता का नाम',
    upiIdLabel: 'UPI आईडी',
    copyUpiBtn: 'UPI कॉपी करें',
    upiAmountLabel: 'ऐच्छिक राशि (₹)',
    upiAmtAny: 'कोई भी',
    upiPayBtn: 'UPI ऐप से भेजें',
    upiSoftNote: 'पूर्णतः ऐच्छिक — आपकी दुआएँ और आशीर्वाद हमारे लिए सर्वोपरि हैं।',
    rsvpUpiNudge: 'दूर से आशीर्वाद भेज रहे हैं? ऐच्छिक शगुन / जीवदया (UPI) ↓'
  };

  const I18N_HTML_HI = {
    mantraQuote: '“सभी आत्माएँ एक-दूसरे की सेवा करती हैं।” — <em>तत्त्वार्थ सूत्र</em>',
    kitchenItem1: '<strong>100% शुद्ध जैन शाकाहारी:</strong> बिना प्याज़, लहसुन और जड़ सब्ज़ियों के शुद्ध रूप से निर्मित।',
    kitchenItem3: '<strong>उपवास एवं तपस्या व्यवस्था:</strong> गर्म उबला जल एवं सात्विक फलाहार अनुरोध पर उपलब्ध।',
    kitchenItem4: '<strong>जीवदया एवं सादगीपूर्ण सजावट:</strong> प्राकृतिक पुष्प, न्यूनतम प्लास्टिक एवं करुणामय आतिथ्य।',
    templeEtiquette: '<strong>मंदिर मर्यादा:</strong> प्रातःकालीन <em>स्नात्र पूजा</em> के समय मर्यादित पारंपरिक परिधान अपेक्षित हैं।',
    waHint: 'ऊपर टैप करने पर व्हाट्सएप संदेश पहले से भरा हुआ खुलेगा—कृपया पुष्टि हेतु <strong>Send</strong> दबाएँ।',
    footerNote: 'आपकी उपस्थिति और हार्दिक आशीर्वाद ही हमारे लिए सबसे बड़ा उपहार है। कृपया उपहार न लाएँ; <em>जीवदया</em> के निमित्त एक छोटा योगदान सराहनीय रहेगा।'
  };

  const I18N_PLACEHOLDER_HI = {
    rsvpNamePh: 'उदा., श्री अमित एवं कविता शाह'
  };

  // Capture original English strings losslessly once on boot
  const I18N_EN = {};
  const I18N_HTML_EN = {};
  const I18N_PLACEHOLDER_EN = {};
  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (I18N_EN[key] === undefined) I18N_EN[key] = el.textContent;
  });
  $$('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (I18N_HTML_EN[key] === undefined) I18N_HTML_EN[key] = el.innerHTML;
  });
  $$('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (I18N_PLACEHOLDER_EN[key] === undefined) I18N_PLACEHOLDER_EN[key] = el.getAttribute('placeholder') || '';
  });

  applyLanguage = (lang, announce) => {
    currentLang = lang === 'hi' ? 'hi' : 'en';
    const isHi = currentLang === 'hi';
    document.documentElement.lang = currentLang;
    document.body.classList.toggle('lang-hi', isHi);

    try { localStorage.setItem(STORAGE_KEY_LANG, currentLang); } catch (_) {}

    // Sync active pill highlights on both book & nav toggles
    $$('[data-lang-opt]').forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === currentLang);
    });

    $$('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const next = isHi ? (I18N_HI[key] ?? I18N_EN[key]) : I18N_EN[key];
      if (next !== undefined) el.textContent = next;
    });

    $$('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const next = isHi ? (I18N_HTML_HI[key] ?? I18N_HTML_EN[key]) : I18N_HTML_EN[key];
      if (next !== undefined) el.innerHTML = next;
    });

    $$('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const next = isHi ? (I18N_PLACEHOLDER_HI[key] ?? I18N_PLACEHOLDER_EN[key]) : I18N_PLACEHOLDER_EN[key];
      if (next !== undefined) el.setAttribute('placeholder', next);
    });

    if (scrollRevealed) {
      if (tasselLabel) tasselLabel.textContent = isHi ? 'तिथि खुल चुकी है ✦' : 'Date revealed ✦';
      if (scrollInstruction) {
        scrollInstruction.textContent = isHi
          ? 'सस्नेह एवं आशीर्वाद सहित इस शुभ तिथि को सुरक्षित रखें'
          : 'With love & blessings, save this auspicious date';
      }
    }

    applyConfigToDOM();
    renderAshtamangala();
    renderCoverflowCards();
    renderFamilySection();
    renderKidsQuotes();
    renderAllExtraFeatures();

    if (announce) {
      showToast(isHi ? 'भाषा हिंदी में बदल गई है' : 'Language switched to English');
    }
  };

  $$('[data-lang-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(currentLang === 'hi' ? 'en' : 'hi', true);
    });
  });

  // Restore guest's last selected language if saved
  try {
    const savedLang = localStorage.getItem(STORAGE_KEY_LANG);
    if (savedLang === 'hi') currentLang = 'hi';
  } catch (_) {}

  /* -------------------------------------------------------------------------
     MODULAR ENGAGEMENT FEATURES (Every feature toggleable in wedding.properties)
     ------------------------------------------------------------------------- */
  const FEATURE_FLAGS = {
    enableGuestGreeting: true,
    enableStoryTimeline: true,
    enablePhotoGallery: true,
    enableHashtagAlbum: true,
    enablePushpVarsha: true,
    enableCoupleQuiz: true,
    enableDressColorSwatches: true,
    enableOgPreview: true,
    enableHelpDesk: true,
    enableStayWeather: true,
    enableFaq: true,
    enableQrKeepsake: true,
    enableFamilySection: true,
    enableBalManuhar: true,
    enableUpiShagun: true,
    enableSparkleTrail: true,
    enableParallaxMotion: true,
    enableAmbientPetals: true,
    enableSharedBlessings: false,
    postWeddingMode: false
  };

  const EXTRA_DATA = {
    guestGreetingPrefix: 'Saadar Aamantran',
    guestGreetingPrefixHi: 'सादर आमंत्रण',
    weddingHashtag: '#ArihantWedsMohini',
    sharedAlbumURL: 'https://photos.google.com/',
    sharedAlbumLabel: 'Upload Wedding Photos',
    pushpVarshaStartCount: 108,
    qrTargetURL: 'https://jarihant130.github.io/jain-wedding-invitation/',
    ogImageURL: 'https://jarihant130.github.io/jain-wedding-invitation/assets/og-preview.jpg',
    sharedBlessingsEndpoint: '',
    upiId: 'YOUR_UPI_ID@upi',
    upiPayeeName: 'Arihant Jain',
    upiNote: 'Shagun / Jivdaya Blessings - Arihant & Mohini Wedding',
    upiQrImage: '',
    postWeddingTitle: 'Happily Married · Thank You!',
    postWeddingMessage: 'Our hearts are overflowing with gratitude for your love, laughter, and sacred blessings. Relive our favorite moments below!',
    weddingAlbumURL: 'https://photos.google.com/',
    weddingFilmURL: 'https://www.youtube.com/',
    weatherTemp: '26°C / 12°C',
    weatherSummary: 'Pleasant sunny days & crisp, cool February evenings',
    weatherTip: 'Pack a light shawl or jacket for evening events, and modest traditional attire with easy-to-remove footwear for morning Snatra Pooja at the Derasar.',
    palettes: [
      'Ivory:#f4ead6|Champagne:#e8d4b0|Antique Gold:#cfa24d',
      'Sage:#89b084|Emerald:#3f6e49|Blush:#f3c6d3',
      'Royal Plum:#7a2654|Rose Pink:#e48db2|Gold:#d9a441',
      'Saffron:#eb914e|Peach:#f7c8a5|Ivory:#fbf3e4',
      'Marigold:#f2b724|Turmeric:#e89d1c|Cream:#fcf5e1',
      'Crimson:#98183c|Ruby:#680b26|Gold:#ebd08c'
    ],
    paletteReception: 'Wine:#5a0c23|Champagne:#e8d2a9|Pearl:#f8f1e7',
    story: [
      { year: 'Chapter I', title: 'First Introduction', text: 'Two families met over warm tea and gentle conversation — and instantly felt a familiar warmth and shared Jain values.' },
      { year: 'Chapter II', title: 'Growing Bond', text: 'Shared laughter, temple visits, and endless kaju katli debates turned a thoughtful introduction into something truly special.' },
      { year: 'Chapter III', title: 'Roka & Blessings', text: 'With the blessings of elders from both Parivars, Arihant and Mohini promised to walk life’s path rooted in Ahimsa and love.' },
      { year: 'Feb 2027', title: 'The Sacred Union', text: 'Now we joyfully invite you to celebrate two unforgettable days of prayers, music, sattvic feasts, and togetherness!' }
    ],
    gallery: [
      { src: 'assets/couple-illustration.jpg', caption: 'Arihant & Mohini — Royal Arch Portrait' },
      { src: 'assets/hero-archway.jpg', caption: 'Sacred Temple Courtyard Inspiration' },
      { src: 'assets/mandap-venue.jpg', caption: 'Evening Mandap Under the Stars' },
      { src: 'assets/lotus-crest.jpg', caption: 'Sacred Lotus & Jain Heritage Emblem' }
    ],
    quiz: [
      { q: 'Who said "Jai Jinendra" first on the very first call?', opts: ['Arihant', 'Mohini', 'Both together!', 'Parents beat them to it'], ans: 2 },
      { q: 'Who finishes the kaju katli box faster?', opts: ['Arihant', 'Mohini', 'Definitely the kids!', 'It’s a tie'], ans: 1 },
      { q: 'What time does early sunset (Chauvihar) dinner begin?', opts: ['4:00 PM', '5:30 PM', '7:00 PM', '8:30 PM'], ans: 1 },
      { q: 'What is the couple’s favorite wedding highlight?', opts: ['Snatra Pooja', 'Bhakti & Sangeet', 'Swamivatsalya Feast', 'Celebrating with all of you!'], ans: 3 }
    ],
    coords: [
      { role: 'Travel & Airport Pickup', name: '[Coordinator 1 Name]', phone: '919685790871' },
      { role: 'Hotel & Room Check-In', name: '[Coordinator 2 Name]', phone: '919685790871' },
      { role: 'Chauvihar & Upvas Care', name: '[Coordinator 3 Name]', phone: '919685790871' }
    ],
    hotels: [
      { name: '[Recommended Hotel 1 Name]', distance: '~5 mins from venue · Check-in 2:00 PM', note: 'Mention "Arihant & Mohini Wedding" at the desk for blocked family rooms.' },
      { name: '[Recommended Hotel 2 Name]', distance: '~10 mins from venue · Shuttle arranged', note: 'Pure vegetarian breakfast and warm boiled water available on request.' }
    ],
    faqs: [
      { q: 'Is 100% pure Jain food (no onion, garlic, or root vegetables) served at every event?', a: 'Yes! Every single meal and refreshment is freshly prepared in a dedicated pure Jain sattvic kitchen with zero onion, garlic, or root vegetables.' },
      { q: 'What time is Chauvihar / early sunset seating?', a: 'Dedicated early dinner (Chauvihar) seating starts at 5:30 PM daily, alongside Upvas / boiled water care on request.' },
      { q: 'Is parking and valet service available at the venue?', a: 'Yes, complimentary parking and valet assistance are available at the main gate for all guests.' },
      { q: 'Should I wear anything specific for the morning Snatra Pooja?', a: 'Modest traditional Indian attire in saffron, peach, ivory, or pastel tones is warmly appreciated inside the Derasar.' }
    ]
  };

  const DEFAULT_QR_URL = 'https://jarihant130.github.io/jain-wedding-invitation/';
  const STORAGE_KEY_PUSHP = 'jain_wedding_pushp_v1';
  let pushpCount = EXTRA_DATA.pushpVarshaStartCount;
  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;
  let sharedWallLoaded = false;

  try {
    const savedPushp = Number(localStorage.getItem(STORAGE_KEY_PUSHP));
    if (Number.isFinite(savedPushp) && savedPushp > pushpCount) pushpCount = savedPushp;
  } catch (_) {}

  function parseBoolProp(val, fallback) {
    if (val === undefined || val === '') return fallback;
    return !/^(false|0|no|off)$/i.test(String(val).trim());
  }

  function parsePaletteStr(str) {
    return String(str || '')
      .split('|')
      .map((pair) => pair.trim())
      .filter(Boolean)
      .map((pair) => {
        const [name, hex] = pair.split(':').map((s) => (s || '').trim());
        return name && /^#[0-9a-fA-F]{3,8}$/.test(hex || '') ? { name, hex } : null;
      })
      .filter(Boolean);
  }

  function buildPaletteHTML(str) {
    if (!FEATURE_FLAGS.enableDressColorSwatches) return '';
    const items = parsePaletteStr(str);
    if (!items.length) return '';
    return `<div class="palette-row" aria-label="Suggested color shades">${items.map((c) => `
      <button type="button" class="palette-chip" data-shade-name="${escapeHTML(c.name)}" data-shade-hex="${escapeHTML(c.hex)}" style="background:${escapeHTML(c.hex)};" title="${escapeHTML(c.name)} (${escapeHTML(c.hex)})" aria-label="${escapeHTML(c.name)}"></button>
    `).join('')}</div>`;
  }

  renderPaletteChips = (idx) => buildPaletteHTML(EXTRA_DATA.palettes[idx] || '');

  // Global delegate for outfit palette swatch taps
  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    const chip = e.target.closest('.palette-chip');
    if (!chip) return;
    e.stopPropagation();
    const name = chip.getAttribute('data-shade-name');
    const hex = chip.getAttribute('data-shade-hex');
    showToast(currentLang === 'hi' ? `सुझाया गया रंग: ${name} (${hex})` : `Suggested shade: ${name} (${hex})`);
  });

  function applyExtraProps(props) {
    Object.keys(FEATURE_FLAGS).forEach((flag) => {
      if (Object.prototype.hasOwnProperty.call(props, flag)) {
        FEATURE_FLAGS[flag] = parseBoolProp(props[flag], FEATURE_FLAGS[flag]);
      }
    });

    ['guestGreetingPrefix', 'guestGreetingPrefixHi', 'weddingHashtag', 'sharedAlbumURL', 'sharedAlbumLabel',
     'qrTargetURL', 'ogImageURL', 'sharedBlessingsEndpoint', 'postWeddingTitle', 'postWeddingMessage',
     'weddingAlbumURL', 'weddingFilmURL', 'weatherTemp', 'weatherSummary', 'weatherTip', 'paletteReception',
     'upiId', 'upiPayeeName', 'upiNote', 'upiQrImage'
    ].forEach((k) => {
      if (props[k] !== undefined && (k === 'sharedBlessingsEndpoint' || k === 'upiQrImage' || props[k] !== '')) {
        EXTRA_DATA[k] = props[k];
      }
    });

    if (props.pushpVarshaStartCount) {
      const base = Number(props.pushpVarshaStartCount);
      if (Number.isFinite(base) && base >= 0) {
        EXTRA_DATA.pushpVarshaStartCount = base;
        if (pushpCount < base) pushpCount = base;
      }
    }

    for (let i = 1; i <= 6; i++) {
      if (props[`palette${i}`]) EXTRA_DATA.palettes[i - 1] = props[`palette${i}`];
    }

    const stories = [];
    for (let i = 1; i <= 6; i++) {
      const title = props[`story${i}Title`];
      const text = props[`story${i}Text`];
      if (title && text) stories.push({ year: props[`story${i}Year`] || `Chapter ${i}`, title, text });
    }
    if (stories.length) EXTRA_DATA.story = stories;

    const gal = [];
    for (let i = 1; i <= 8; i++) {
      const src = props[`gallery${i}Image`];
      if (src) gal.push({ src, caption: props[`gallery${i}Caption`] || '' });
    }
    if (gal.length) EXTRA_DATA.gallery = gal;

    const qz = [];
    for (let i = 1; i <= 8; i++) {
      const q = props[`quiz${i}Question`];
      const optStr = props[`quiz${i}Options`];
      if (q && optStr) {
        const opts = optStr.split('|').map((s) => s.trim()).filter(Boolean);
        const ans = Math.max(0, Math.min(opts.length - 1, Number(props[`quiz${i}Answer`]) || 0));
        if (opts.length >= 2) qz.push({ q, opts, ans });
      }
    }
    if (qz.length) EXTRA_DATA.quiz = qz;

    const cr = [];
    for (let i = 1; i <= 6; i++) {
      const role = props[`coord${i}Role`];
      const name = props[`coord${i}Name`];
      const phone = props[`coord${i}Phone`];
      if (role && name) cr.push({ role, name, phone: String(phone || '').replace(/\D/g, '') });
    }
    if (cr.length) EXTRA_DATA.coords = cr;

    const ht = [];
    for (let i = 1; i <= 4; i++) {
      const name = props[`hotel${i}Name`];
      if (name) ht.push({ name, distance: props[`hotel${i}Distance`] || '', note: props[`hotel${i}Note`] || '' });
    }
    if (ht.length) EXTRA_DATA.hotels = ht;

    const fq = [];
    for (let i = 1; i <= 8; i++) {
      const q = props[`faq${i}Q`];
      const a = props[`faq${i}A`];
      if (q && a) fq.push({ q, a });
    }
    if (fq.length) EXTRA_DATA.faqs = fq;
  }

  function showEl(sel, visible, displayVal) {
    const el = $(sel);
    if (!el) return;
    el.style.display = visible ? (displayVal || '') : 'none';
  }

  function applyFeatureVisibility() {
    showEl('#our-story', FEATURE_FLAGS.enableStoryTimeline);
    showEl('#gallery-block', FEATURE_FLAGS.enablePhotoGallery);
    showEl('#hashtag-album-card', FEATURE_FLAGS.enableHashtagAlbum);
    showEl('#gallery', FEATURE_FLAGS.enablePhotoGallery || FEATURE_FLAGS.enableHashtagAlbum);
    showEl('#pushp-varsha-btn', FEATURE_FLAGS.enablePushpVarsha, 'inline-flex');
    showEl('#couple-quiz', FEATURE_FLAGS.enableCoupleQuiz);
    showEl('#reception-palette-row', FEATURE_FLAGS.enableDressColorSwatches, 'flex');
    showEl('#stay-weather-block', FEATURE_FLAGS.enableStayWeather);
    showEl('#help-desk-block', FEATURE_FLAGS.enableHelpDesk);
    showEl('#guest-info', FEATURE_FLAGS.enableStayWeather || FEATURE_FLAGS.enableHelpDesk);
    showEl('#faq', FEATURE_FLAGS.enableFaq);
    showEl('#qr-keepsake', FEATURE_FLAGS.enableQrKeepsake, 'inline-flex');
    showEl('#family', FEATURE_FLAGS.enableFamilySection);
    const famNav = $('a[href="#family"]');
    if (famNav && famNav.parentElement) {
      famNav.parentElement.style.display = FEATURE_FLAGS.enableFamilySection ? '' : 'none';
    }
    showEl('#bal-manuhar', FEATURE_FLAGS.enableBalManuhar);
    showEl('#shagun-upi', FEATURE_FLAGS.enableUpiShagun);
    if (ambientCanvas) ambientCanvas.style.display = FEATURE_FLAGS.enableAmbientPetals ? '' : 'none';
    if (!FEATURE_FLAGS.enableUpiShagun) showEl('#rsvp-upi-nudge', false);

    // Post-Wedding Thank You Mode toggles countdown <-> banner
    showEl('#post-wedding-banner', FEATURE_FLAGS.postWeddingMode, 'block');
    showEl('.countdown-heading', !FEATURE_FLAGS.postWeddingMode);
    showEl('#countdown', !FEATURE_FLAGS.postWeddingMode, 'grid');
    showEl('#hero-gcal-btn', !FEATURE_FLAGS.postWeddingMode, 'inline-flex');

    // Dynamic OG preview meta tags
    if (!FEATURE_FLAGS.enableOgPreview) {
      $$('meta[property^="og:"], meta[name="twitter:card"]').forEach((m) => m.remove());
    } else if (EXTRA_DATA.ogImageURL) {
      const ogImg = $('meta[property="og:image"]');
      if (ogImg) ogImg.setAttribute('content', EXTRA_DATA.ogImageURL);
    }
  }

  function renderGuestGreeting() {
    const coverPill = $('#cover-guest-pill');
    const heroPill = $('#hero-guest-pill');
    if (!FEATURE_FLAGS.enableGuestGreeting) {
      if (coverPill) coverPill.style.display = 'none';
      if (heroPill) heroPill.style.display = 'none';
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const rawName = (params.get('guest') || params.get('to') || '').trim().slice(0, 64);
    if (!rawName) {
      if (coverPill) coverPill.style.display = 'none';
      if (heroPill) heroPill.style.display = 'none';
      return;
    }
    const prefix = currentLang === 'hi' ? EXTRA_DATA.guestGreetingPrefixHi : EXTRA_DATA.guestGreetingPrefix;
    const label = `${prefix}: ${rawName}`;
    [coverPill, heroPill].forEach((el) => {
      if (!el) return;
      el.textContent = label;
      el.style.display = 'inline-block';
    });
  }

  function renderStoryTimeline() {
    const el = $('#story-timeline');
    if (!el || !FEATURE_FLAGS.enableStoryTimeline) return;
    el.innerHTML = EXTRA_DATA.story.map((s) => `
      <article class="story-card">
        <span class="story-chapter">${escapeHTML(s.year)}</span>
        <h3>${escapeHTML(s.title)}</h3>
        <p>${escapeHTML(s.text)}</p>
      </article>
    `).join('');
  }

  function renderPhotoGallery() {
    const el = $('#photo-gallery-grid');
    if (!el || !FEATURE_FLAGS.enablePhotoGallery) return;
    el.innerHTML = EXTRA_DATA.gallery.map((g, idx) => `
      <button type="button" class="gallery-tile" data-gal-idx="${idx}" aria-label="${escapeHTML(g.caption || 'View photo')}">
        <img src="${escapeHTML(g.src)}" alt="${escapeHTML(g.caption || 'Wedding memory')}" loading="lazy" />
        ${g.caption ? `<span class="gallery-caption-bar">${escapeHTML(g.caption)}</span>` : ''}
      </button>
    `).join('');

    $$('[data-gal-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = EXTRA_DATA.gallery[Number(btn.getAttribute('data-gal-idx'))];
        if (!item) return;
        const modal = $('#lightbox-modal');
        const img = $('#lightbox-img');
        const cap = $('#lightbox-caption');
        if (!modal || !img) return;
        img.src = item.src;
        img.alt = item.caption || '';
        if (cap) cap.textContent = item.caption || '';
        modal.style.display = 'flex';
      });
    });
  }

  // Lightbox close handlers
  const lbModal = $('#lightbox-modal');
  const lbClose = $('#lightbox-close');
  if (lbClose && lbModal) {
    lbClose.addEventListener('click', () => { lbModal.style.display = 'none'; });
    lbModal.addEventListener('click', (e) => {
      if (e.target === lbModal) lbModal.style.display = 'none';
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lbModal.style.display === 'flex') lbModal.style.display = 'none';
    });
  }

  function renderHashtagAndAlbum() {
    const tagEl = $('#wedding-hashtag-text');
    const albumLink = $('#shared-album-link');
    if (tagEl) tagEl.textContent = EXTRA_DATA.weddingHashtag;
    if (albumLink) {
      albumLink.setAttribute('href', EXTRA_DATA.sharedAlbumURL);
      if (currentLang === 'en' && EXTRA_DATA.sharedAlbumLabel) {
        albumLink.textContent = EXTRA_DATA.sharedAlbumLabel;
      }
    }
  }

  const copyTagBtn = $('#copy-hashtag-btn');
  if (copyTagBtn) {
    copyTagBtn.addEventListener('click', async () => {
      const tag = EXTRA_DATA.weddingHashtag;
      try {
        await navigator.clipboard.writeText(tag);
        showToast(currentLang === 'hi' ? `हैशटैग कॉपी हुआ: ${tag}` : `Copied hashtag: ${tag}`);
      } catch (_) {
        showToast(tag);
      }
    });
  }

  // Pushp Varsha button
  const pushpBtn = $('#pushp-varsha-btn');
  function updatePushpBadge() {
    const badge = $('#pushp-count-badge');
    if (badge) badge.textContent = String(pushpCount);
  }
  if (pushpBtn) {
    pushpBtn.addEventListener('click', () => {
      pushpCount += 1;
      updatePushpBadge();
      try { localStorage.setItem(STORAGE_KEY_PUSHP, String(pushpCount)); } catch (_) {}
      const rect = pushpBtn.getBoundingClientRect();
      spawnConfettiBurst(rect.left + rect.width / 2, rect.top, 64);
      spawnConfettiBurst(window.innerWidth * 0.25, window.innerHeight * 0.3, 30);
      spawnConfettiBurst(window.innerWidth * 0.75, window.innerHeight * 0.3, 30);
      showToast(currentLang === 'hi' ? 'जय जिनेन्द्र! आपके स्नेहपूर्ण पुष्प आशीर्वाद के लिए धन्यवाद।' : 'Jai Jinendra! Thank you for showering your blessings.');
    });
  }

  function renderReceptionPalette() {
    const el = $('#reception-palette-row');
    if (!el || !FEATURE_FLAGS.enableDressColorSwatches) return;
    el.innerHTML = parsePaletteStr(EXTRA_DATA.paletteReception).map((c) => `
      <button type="button" class="palette-chip" data-shade-name="${escapeHTML(c.name)}" data-shade-hex="${escapeHTML(c.hex)}" style="background:${escapeHTML(c.hex)};" title="${escapeHTML(c.name)} (${escapeHTML(c.hex)})" aria-label="${escapeHTML(c.name)}"></button>
    `).join('');
  }

  function renderStayWeather() {
    const el = $('#stay-weather-grid');
    if (!el || !FEATURE_FLAGS.enableStayWeather) return;
    const isHi = currentLang === 'hi';
    const hotelCards = EXTRA_DATA.hotels.map((h, i) => `
      <article class="stay-card">
        <p class="family-card-eyebrow">${isHi ? `सुझावित होटल ${i + 1}` : `Recommended Stay ${i + 1}`}</p>
        <h3>${escapeHTML(h.name)}</h3>
        <p class="stay-meta">${escapeHTML(h.distance)}</p>
        <p>${escapeHTML(h.note)}</p>
      </article>
    `).join('');
    const weatherCard = `
      <article class="stay-card">
        <p class="family-card-eyebrow">${isHi ? 'मौसम एवं पैकिंग टिप' : 'Weather & Packing'}</p>
        <div class="weather-temp">${escapeHTML(EXTRA_DATA.weatherTemp)}</div>
        <p class="stay-meta">${escapeHTML(EXTRA_DATA.weatherSummary)}</p>
        <p>${escapeHTML(EXTRA_DATA.weatherTip)}</p>
      </article>
    `;
    el.innerHTML = hotelCards + weatherCard;
  }

  function renderHelpDesk() {
    const el = $('#help-desk-grid');
    if (!el || !FEATURE_FLAGS.enableHelpDesk) return;
    const isHi = currentLang === 'hi';
    el.innerHTML = EXTRA_DATA.coords.map((c) => {
      const digits = c.phone.replace(/\D/g, '');
      return `
        <article class="coord-card">
          <p class="family-card-eyebrow">${escapeHTML(c.role)}</p>
          <h3>${escapeHTML(c.name)}</h3>
          <div class="coord-actions">
            ${digits ? `<a href="tel:+${escapeHTML(digits)}" class="btn btn-outline-crimson btn-sm">${isHi ? 'कॉल करें' : 'Call'}</a>` : ''}
            ${digits ? `<a href="https://wa.me/${escapeHTML(digits)}" target="_blank" rel="noopener noreferrer" class="btn btn-crimson-pill btn-sm">WhatsApp</a>` : ''}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderCoupleQuiz() {
    const el = $('#quiz-card');
    if (!el || !FEATURE_FLAGS.enableCoupleQuiz || !EXTRA_DATA.quiz.length) return;
    const isHi = currentLang === 'hi';

    if (quizIndex >= EXTRA_DATA.quiz.length) {
      el.innerHTML = `
        <p class="quiz-progress">${isHi ? 'परिणाम' : 'Quiz Complete'}</p>
        <div class="quiz-score-num">${quizScore} / ${EXTRA_DATA.quiz.length}</div>
        <p style="color:var(--text-secondary); margin:0 0 1.25rem;">
          ${quizScore === EXTRA_DATA.quiz.length
            ? (isHi ? 'वाह! आप तो अरिहंत और मोहिनी को सबसे बेहतर जानते हैं!' : 'Perfect score! You know Arihant & Mohini inside out!')
            : (isHi ? 'शानदार कोशिश! शादी में मिलकर और मस्ती करेंगे!' : 'Awesome try! Come celebrate and make more memories together!')}
        </p>
        <button type="button" id="quiz-replay-btn" class="btn btn-crimson-pill">${isHi ? 'फिर से खेलें' : 'Play Again'}</button>
      `;
      $('#quiz-replay-btn').addEventListener('click', () => {
        quizIndex = 0; quizScore = 0; quizAnswered = false;
        renderCoupleQuiz();
      });
      return;
    }

    const item = EXTRA_DATA.quiz[quizIndex];
    el.innerHTML = `
      <p class="quiz-progress">${isHi ? `प्रश्न ${quizIndex + 1} / ${EXTRA_DATA.quiz.length}` : `Question ${quizIndex + 1} of ${EXTRA_DATA.quiz.length}`}</p>
      <h3 class="quiz-question">${escapeHTML(item.q)}</h3>
      <div class="quiz-options">
        ${item.opts.map((opt, idx) => `<button type="button" class="quiz-opt-btn" data-qopt="${idx}">${escapeHTML(opt)}</button>`).join('')}
      </div>
    `;

    $$('[data-qopt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(btn.getAttribute('data-qopt'));
        const correct = chosen === item.ans;
        if (correct) {
          quizScore += 1;
          btn.classList.add('is-correct');
          const r = btn.getBoundingClientRect();
          spawnConfettiBurst(r.left + r.width / 2, r.top, 26);
        } else {
          btn.classList.add('is-wrong');
          const rightBtn = $(`[data-qopt="${item.ans}"]`);
          if (rightBtn) rightBtn.classList.add('is-correct');
        }
        $$('[data-qopt]').forEach((b) => { b.disabled = true; });
        window.setTimeout(() => {
          quizIndex += 1;
          quizAnswered = false;
          renderCoupleQuiz();
          if (quizIndex >= EXTRA_DATA.quiz.length) {
            spawnConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.4, 52);
          }
        }, 900);
      });
    });
  }

  function renderFaq() {
    const el = $('#faq-list');
    if (!el || !FEATURE_FLAGS.enableFaq) return;
    el.innerHTML = EXTRA_DATA.faqs.map((item, idx) => `
      <div class="faq-item ${idx === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-q" aria-expanded="${idx === 0 ? 'true' : 'false'}">
          <span>${escapeHTML(item.q)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-a" style="${idx === 0 ? 'max-height:240px;' : ''}">
          <p>${escapeHTML(item.a)}</p>
        </div>
      </div>
    `).join('');

    $$('.faq-q').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const ans = item.querySelector('.faq-a');
        const opening = !item.classList.contains('is-open');
        item.classList.toggle('is-open', opening);
        btn.setAttribute('aria-expanded', String(opening));
        ans.style.maxHeight = opening ? `${ans.scrollHeight + 16}px` : '0px';
      });
    });
  }

  function renderQrKeepsake() {
    const img = $('#qr-code-img');
    if (!img || !FEATURE_FLAGS.enableQrKeepsake) return;
    const target = (EXTRA_DATA.qrTargetURL || DEFAULT_QR_URL).trim();
    if (target && target !== DEFAULT_QR_URL) {
      img.setAttribute('src', `https://api.qrserver.com/v1/create-qr-code/?size=240x240&color=6d102a&bgcolor=fffaf4&data=${encodeURIComponent(target)}`);
    } else {
      img.setAttribute('src', 'assets/invite-qr.png');
    }
  }

  function renderPostWeddingBanner() {
    const titleEl = $('#post-wedding-title');
    const msgEl = $('#post-wedding-message');
    const albumEl = $('#post-album-link');
    const filmEl = $('#post-film-link');
    if (titleEl) titleEl.textContent = EXTRA_DATA.postWeddingTitle;
    if (msgEl) msgEl.textContent = EXTRA_DATA.postWeddingMessage;
    if (albumEl) albumEl.setAttribute('href', EXTRA_DATA.weddingAlbumURL);
    if (filmEl) filmEl.setAttribute('href', EXTRA_DATA.weddingFilmURL);
  }

  async function loadSharedBlessingsOnce() {
    if (!FEATURE_FLAGS.enableSharedBlessings || !EXTRA_DATA.sharedBlessingsEndpoint) return;
    const sub = $('#wall-sub-text');
    if (sub) {
      sub.textContent = currentLang === 'hi'
        ? 'सभी अतिथियों के साझा आशीर्वाद एवं शुभकामनाएँ (लाइव सिंक)।'
        : 'Shared live blessings from family & friends everywhere.';
    }
    if (sharedWallLoaded) return;
    sharedWallLoaded = true;
    try {
      const res = await fetch(EXTRA_DATA.sharedBlessingsEndpoint, { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      const rows = Array.isArray(data) ? data : (Array.isArray(data.blessings) ? data.blessings : []);
      if (rows.length) {
        blessings = rows.map((r) => ({
          name: r.name || 'Guest',
          relation: r.relation || 'Well-wisher',
          message: r.message || ''
        })).filter((r) => r.message);
        renderBlessings();
      }
    } catch (_) {
      // Fall back silently to local Ashirwad Wall
    }
  }

  onRsvpSharedBlessing = (entry) => {
    if (!FEATURE_FLAGS.enableSharedBlessings || !EXTRA_DATA.sharedBlessingsEndpoint || !entry) return;
    // text/plain avoids CORS preflight OPTIONS so Google Apps Script Web Apps accept POSTs directly
    fetch(EXTRA_DATA.sharedBlessingsEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(entry)
    }).catch(() => {});
  };


  isUpiEnabledHook = () => Boolean(FEATURE_FLAGS.enableUpiShagun);
  let selectedUpiAmount = '';

  function isRealUpiId(id) {
    const clean = String(id || '').trim();
    return Boolean(clean) && !/YOUR_UPI_ID/i.test(clean) && /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(clean);
  }

  function buildUpiURI() {
    const params = new URLSearchParams({
      pa: String(EXTRA_DATA.upiId || '').trim(),
      pn: String(EXTRA_DATA.upiPayeeName || config.groomFull || 'Arihant Jain').trim(),
      tn: String(EXTRA_DATA.upiNote || 'Wedding Blessings').trim(),
      cu: 'INR'
    });
    if (selectedUpiAmount) params.set('am', selectedUpiAmount);
    return `upi://pay?${params.toString()}`;
  }

  function renderUpiShagun() {
    if (!FEATURE_FLAGS.enableUpiShagun) return;
    const payeeEl = $('#upi-payee-name');
    const idEl = $('#upi-id-text');
    const qrImg = $('#upi-qr-img');
    const qrPh = $('#upi-qr-placeholder');
    const payLink = $('#upi-pay-link');
    const upiId = String(EXTRA_DATA.upiId || '').trim();
    const customQr = String(EXTRA_DATA.upiQrImage || '').trim();
    const hasValidUpi = isRealUpiId(upiId);

    if (payeeEl) payeeEl.textContent = EXTRA_DATA.upiPayeeName || config.groomFull;
    if (idEl) idEl.textContent = upiId || 'YOUR_UPI_ID@upi';

    if (payLink) {
      if (hasValidUpi) {
        payLink.setAttribute('href', buildUpiURI());
      } else {
        payLink.setAttribute('href', '#shagun-upi');
      }
    }

    if (qrImg && qrPh) {
      if (customQr) {
        qrImg.setAttribute('src', customQr);
        qrImg.style.display = 'block';
        qrPh.style.display = 'none';
      } else if (hasValidUpi) {
        const upiUri = buildUpiURI();
        qrImg.setAttribute(
          'src',
          `https://api.qrserver.com/v1/create-qr-code/?size=280x280&color=6d102a&bgcolor=fffaf4&data=${encodeURIComponent(upiUri)}`
        );
        qrImg.style.display = 'block';
        qrPh.style.display = 'none';
      } else {
        qrImg.removeAttribute('src');
        qrImg.style.display = 'none';
        qrPh.style.display = 'flex';
      }
    }
  }

  $$('.upi-amt-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      selectedUpiAmount = chip.getAttribute('data-upi-amt') || '';
      $$('.upi-amt-chip').forEach((c) => c.classList.toggle('is-active', c === chip));
      renderUpiShagun();
    });
  });

  const copyUpiBtn = $('#copy-upi-btn');
  if (copyUpiBtn) {
    copyUpiBtn.addEventListener('click', async () => {
      const upiId = String(EXTRA_DATA.upiId || '').trim();
      if (!isRealUpiId(upiId)) {
        showToast(currentLang === 'hi'
          ? 'कृपया पहले wedding.properties में अपना असली UPI ID जोड़ें।'
          : 'Please set your real upiId in wedding.properties first.');
        return;
      }
      try {
        await navigator.clipboard.writeText(upiId);
        showToast(currentLang === 'hi' ? `UPI ID कॉपी हुआ: ${upiId}` : `Copied UPI ID: ${upiId}`);
      } catch (_) {
        showToast(upiId);
      }
    });
  }

  const upiPayLink = $('#upi-pay-link');
  if (upiPayLink) {
    upiPayLink.addEventListener('click', (e) => {
      if (!isRealUpiId(EXTRA_DATA.upiId)) {
        e.preventDefault();
        showToast(currentLang === 'hi'
          ? 'कृपया पहले wedding.properties में अपना असली UPI ID सेट करें।'
          : 'Please update upiId in wedding.properties to enable instant UPI apps.');
      }
    });
  }


  /* -------------------------------------------------------------------------
     LUXURY ANIMATION CHOREOGRAPHY
     Staggered card entrances · Active nav underline · Scroll parallax ·
     Touch/click gold dust shimmer (all toggleable via wedding.properties)
     ------------------------------------------------------------------------- */
  const staggerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-stagger-in');
        staggerObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

  function applyStaggeredEntrances() {
    const selectors = [
      '#festivities-timeline .vt-scroll-card',
      '#story-timeline .story-card',
      '#photo-gallery-grid .gallery-tile',
      '#family-grid .family-card',
      '#kids-quotes-grid .kid-quote-card',
      '#stay-weather-grid .stay-card',
      '#help-desk-grid .coord-card',
      '#faq-list .faq-item'
    ];
    selectors.forEach((sel) => {
      $$(sel).forEach((el, idx) => {
        el.style.setProperty('--stagger-i', String(Math.min(idx, 6)));
        el.classList.add('stagger-item');
        const rect = el.getBoundingClientRect();
        if (prefersReduced || rect.top < window.innerHeight * 0.96) {
          el.classList.add('is-stagger-in');
        } else {
          staggerObserver.observe(el);
        }
      });
    });
  }

  // Active Navbar section highlight
  const navSectionIds = ['save-the-date', 'blessings', 'events', 'hospitality', 'family', 'rsvp'];
  function updateActiveNavLink() {
    const sy = window.scrollY + 140;
    let activeId = '';
    navSectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && sec.style.display !== 'none' && sec.offsetTop <= sy) {
        activeId = id;
      }
    });
    $$('#nav-links a').forEach((a) => {
      a.classList.toggle('is-active', Boolean(activeId) && a.getAttribute('href') === `#${activeId}`);
    });
  }

  // Subtle GPU-composited scroll parallax on Hero Arch & corner garlands
  let parallaxTicking = false;
  const heroArchImg = $('.arch-photo-bg img');
  const cornerGarlands = $('.corner-garlands');

  function runParallaxFrame() {
    parallaxTicking = false;
    updateActiveNavLink();
    if (!FEATURE_FLAGS.enableParallaxMotion || prefersReduced) {
      if (heroArchImg) heroArchImg.style.transform = '';
      if (cornerGarlands) cornerGarlands.style.transform = '';
      return;
    }
    const sy = window.scrollY;
    if (heroArchImg && sy < 900) {
      heroArchImg.style.transform = `translate3d(0, ${(sy * 0.08).toFixed(1)}px, 0) scale(1.06)`;
    }
    if (cornerGarlands) {
      cornerGarlands.style.transform = `translate3d(0, ${Math.min(24, sy * 0.03).toFixed(1)}px, 0)`;
    }
  }

  window.addEventListener('scroll', () => {
    if (!parallaxTicking) {
      parallaxTicking = true;
      requestAnimationFrame(runParallaxFrame);
    }
  }, { passive: true });
  updateActiveNavLink();

  // Touch / Click Gold Dust Sparkle Shimmer
  let lastSparkleAt = 0;
  function spawnSparkleShimmer(x, y) {
    if (!FEATURE_FLAGS.enableSparkleTrail || prefersReduced) return;
    const now = Date.now();
    if (now - lastSparkleAt < 65) return;
    lastSparkleAt = now;
    if (document.querySelectorAll('.sparkle-dot').length > 26) return;

    for (let i = 0; i < 6; i++) {
      const dot = document.createElement('span');
      dot.className = 'sparkle-dot';
      const angle = (Math.PI * 2 * i) / 6 + Math.random() * 0.5;
      const dist = 16 + Math.random() * 26;
      dot.style.left = `${x}px`;
      dot.style.top = `${y}px`;
      dot.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
      dot.style.setProperty('--dy', `${(Math.sin(angle) * dist - 8).toFixed(1)}px`);
      document.body.appendChild(dot);
      window.setTimeout(() => dot.remove(), 740);
    }
  }

  document.addEventListener('pointerdown', (e) => {
    if (typeof e.clientX === 'number' && typeof e.clientY === 'number') {
      spawnSparkleShimmer(e.clientX, e.clientY);
    }
  }, { passive: true });

  renderAllExtraFeatures = () => {
    applyFeatureVisibility();
    renderGuestGreeting();
    renderStoryTimeline();
    renderPhotoGallery();
    renderHashtagAndAlbum();
    updatePushpBadge();
    renderReceptionPalette();
    renderStayWeather();
    renderHelpDesk();
    renderCoupleQuiz();
    renderFaq();
    renderQrKeepsake();
    renderPostWeddingBanner();
    renderUpiShagun();
    applyStaggeredEntrances();
    updateActiveNavLink();
    loadSharedBlessingsOnce();
  };

  async function loadPropertiesFile() {
    if (window.location.protocol === 'file:' || typeof fetch !== 'function') {
      loadYouTubeAPI();
      return;
    }
    try {
      const res = await fetch(`wedding.properties?t=${Date.now()}`, { cache: 'no-store' });
      if (res.ok) {
        const text = await res.text();
        const parsed = parseProperties(text);
        applyFamilyAndKidsProps(parsed);
        applyExtraProps(parsed);
        applyPropertiesMap(parsed);
        applyLanguage(currentLang, false);
      }
    } catch (_) {
      // Offline / standalone fallback uses built-in defaults
    } finally {
      if (customAudioUrl && !customAudioFailed) {
        if (audioOn && !userManuallyMuted) startMusic(true);
      } else {
        loadYouTubeAPI();
      }
    }
  }

  // Initialize dynamic config bindings immediately, apply saved language, then sync wedding.properties
  applyLanguage(currentLang, false);
  loadPropertiesFile();
})();
