/* =========================================================================
   Jain Wedding Invitation — Interactive Experience
   3D Flip Book · Pull-to-Reveal Scroll · 3D Festivities Coverflow ·
   Dynamic Travel & Google Maps · Direct Google Calendar · WhatsApp RSVP
   ========================================================================= */

(function () {
  'use strict';

  // Replace with the host's WhatsApp number (country code + number, digits only recommended)
  const HOST_WHATSAPP_NUMBER = '919685790871';
  const STORAGE_KEY_BLESSINGS = 'jain_wedding_blessings_v1';

  // Fixed invitation details (guests cannot edit these)
  // Changing venueName or venueAddress automatically updates Hero, Scroll, Reception,
  // Google Maps links & embed, Copy Address, Google Calendar locations, and Travel notes.
  const INVITATION_CONFIG = Object.freeze({
    groomFirst: 'Aarav',
    groomFull: 'Aarav Doshi',
    brideFirst: 'Ananya',
    brideFull: 'Ananya Kothari',
    groomParentsLine: 'Smt. Meera & Shri Rajesh Doshi',
    brideParentsLine: 'Smt. Sunita & Shri Vikram Kothari',
    grandparents: 'With the eternal blessings of Late Shri Chandrakantbhai & Smt. Shantaben Doshi',
    dateRange: 'February 19 – 20, 2027',
    muhuratDateLabel: 'Saturday, 20 February 2027',
    venueName: 'Shree Padmavati Marble Haveli',
    venueAddress: 'Fateh Sagar Lake Road, Udaipur, Rajasthan 313001',
    // Leave blank ('') to auto-generate By Air / By Rail notes from venueAddress
    airportNote: '',
    railNote: '',
    muhuratISO: '2027-02-20T16:30',
    footerParivar: 'With Love & Best Compliments — Doshi & Kothari Parivar'
  });

  const DEFAULT_BLESSINGS = [
    {
      name: 'Shri Pravin & Rekha Sanghvi',
      relation: 'Mumbai · Family Elders',
      message: 'Jai Jinendra! May Arihant Bhagwan shower endless peace, right faith, and joyful harmony upon Aarav and Ananya as they walk this sacred path together.'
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
    dateLabel: 'Saturday, Feb 20, 2027',
    time: '5:30 PM Early Chauvihar · 7:30 PM Reception',
    startISO: '20270220T193000',
    endISO: '20270220T220000',
    title: 'Swamivatsalya & Grand Reception',
    venue: 'Grand Courtyard Banquets',
    attire: 'Formal Ethnic & Festive Heritage',
    desc: 'A 100% pure Jain sattvic feast celebrating together with family and friends (zero onion, garlic, or root vegetables).'
  };

  // State
  const config = INVITATION_CONFIG;
  let blessings = loadBlessings();
  let selectedSymbolId = ASHTAMANGALA[0].id;
  let activeCardIndex = 0;
  let scrollRevealed = false;
  let lastWhatsAppMessage = '';
  let burstParticles = [];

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
  function extractCityFromAddress(address) {
    const parts = String(address || '')
      .split(',')
      .map((s) => s.replace(/\b\d{5,6}\b/g, '').trim())
      .filter(Boolean);
    if (parts.length >= 3) return parts[parts.length - 2];
    if (parts.length === 2) return parts[0];
    return parts[0] || 'the city';
  }

  function extractCityState(address) {
    const parts = String(address || '')
      .split(',')
      .map((s) => s.replace(/\b\d{5,6}\b/g, '').trim())
      .filter(Boolean);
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

    const map = {
      ...config,
      monogram: initials,
      dateCity: city ? `${shortDate} · ${city}` : shortDate,
      venueCity: cityState ? `${config.venueName} · ${cityState}` : config.venueName,
      venueFullLine: fullVenueLine,
      receptionVenue: `${RECEPTION_EVENT.venue} · ${config.venueName}`
    };

    $$('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (map[key] !== undefined) el.textContent = map[key];
    });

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

    document.title = `${config.groomFirst} & ${config.brideFirst} — Jain Wedding Invitation | जय जिनेन्द्र`;
    updateCountdown();
  }

  /* -------------------------------------------------------------------------
     1. Interactive 3D Flip Book Cover
     ------------------------------------------------------------------------- */
  const bookGate = $('#book-gate');
  const bookCoverBtn = $('#book-cover-btn');
  const reopenBookBtn = $('#reopen-book-btn');
  let startAudioSafe = () => {};

  function openBook() {
    if (bookGate.classList.contains('is-opening') || bookGate.classList.contains('is-open')) return;
    bookGate.classList.add('is-opening');
    startAudioSafe();
    spawnConfettiBurst(window.innerWidth * 0.5, window.innerHeight * 0.48, 36);
    window.setTimeout(() => {
      bookGate.classList.add('is-open');
      document.body.classList.remove('book-closed');
    }, 680);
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
    tasselLabel.textContent = 'Date revealed ✦';
    if (scrollInstruction) scrollInstruction.textContent = 'With love & blessings, save this auspicious date';
    const rect = tasselHandle.getBoundingClientRect();
    spawnConfettiBurst(rect.left + rect.width / 2, Math.max(120, rect.top - 40), 52);
    showToast('Shubh Muhurat revealed — Saturday, 20 February 2027');
  }

  let dragStartY = null;
  let dragged = false;

  tasselHandle.addEventListener('pointerdown', (e) => {
    if (scrollRevealed) return;
    dragStartY = e.clientY;
    dragged = false;
    tasselHandle.setPointerCapture(e.pointerId);
    scrollBody.style.transition = 'none';
  });

  tasselHandle.addEventListener('pointermove', (e) => {
    if (dragStartY === null || scrollRevealed) return;
    const dy = Math.max(0, e.clientY - dragStartY);
    if (dy > 6) dragged = true;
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
      <p>${escapeHTML(active.blessing)}</p>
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
     3. 3D Coverflow Festivities Carousel
     ------------------------------------------------------------------------- */
  const cfTrack = $('#coverflow-track');
  const cfDots = $('#cf-dots');

  function renderCoverflowCards() {
    cfTrack.innerHTML = CAROUSEL_EVENTS.map((ev, idx) => {
      const gcalURL = buildGoogleCalendarURL(ev);
      return `
        <article class="cf-card ${ev.theme}" data-cf-index="${idx}" aria-label="${escapeHTML(ev.title)}">
          <div>
            <div class="cf-icon-badge" aria-hidden="true">${ev.icon}</div>
            <p class="cf-date">${escapeHTML(ev.dateLabel)} · ${escapeHTML(ev.time)}</p>
            <h3 class="cf-title">${escapeHTML(ev.title)}</h3>
            <p class="cf-deva">${escapeHTML(ev.deva)}</p>
            <p class="cf-meta">${escapeHTML(ev.venue)}</p>
            <p class="cf-desc">${escapeHTML(ev.desc)}</p>
          </div>
          <div>
            <div class="cf-dress-chip">
              <span class="swatch-dot" style="background:${ev.swatch};"></span>
              <span>DRESS CODE: ${escapeHTML(ev.attire)}</span>
            </div>
            <div class="cf-actions">
              <a href="${escapeHTML(gcalURL)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm" data-gcal-id="${ev.id}">+ Google Calendar</a>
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

    $$('[data-ics-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = CAROUSEL_EVENTS.find((ev) => ev.id === btn.getAttribute('data-ics-id'));
        if (item) downloadICS(item);
      });
    });

    setActiveCard(activeCardIndex);
  }

  function setActiveCard(index) {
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

  $('#cf-prev-btn').addEventListener('click', () => setActiveCard(activeCardIndex - 1));
  $('#cf-next-btn').addEventListener('click', () => setActiveCard(activeCardIndex + 1));
  $('#reception-ics-btn').addEventListener('click', () => downloadICS(RECEPTION_EVENT));

  // Touch / Mouse swipe on coverflow track
  let swipeStartX = null;
  cfTrack.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button')) return;
    swipeStartX = e.clientX;
  });
  cfTrack.addEventListener('pointerup', (e) => {
    if (swipeStartX === null) return;
    const dx = e.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(dx) > 42) setActiveCard(activeCardIndex + (dx < 0 ? 1 : -1));
  });
  cfTrack.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') setActiveCard(activeCardIndex + 1);
    if (e.key === 'ArrowLeft') setActiveCard(activeCardIndex - 1);
  });

  window.addEventListener('resize', () => setActiveCard(activeCardIndex), { passive: true });
  renderCoverflowCards();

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
    }

    const code = Math.random().toString(36).substring(2, 6).toUpperCase();
    const refCode = `${(config.groomFirst || 'A')[0]}${(config.brideFirst || 'A')[0]}-2027-${code}`;
    lastWhatsAppMessage = buildWhatsAppRSVPMessage({ name, contact, guests, attending, selectedEvents, dining, blessingText, refCode });

    const sanitizedHostPhone = String(HOST_WHATSAPP_NUMBER).replace(/\D/g, '');
    const waURL = `https://wa.me/${sanitizedHostPhone}?text=${encodeURIComponent(lastWhatsAppMessage)}`;

    $('#conf-name').textContent = name;
    $('#conf-ref').textContent = `REF: ${refCode}`;
    $('#conf-message').textContent = attending
      ? `Thank you! Your RSVP for ${guests} guest${guests === '1' ? '' : 's'} is ready to send to our family on WhatsApp.`
      : `Thank you for your heartfelt blessings from afar. Tap below to share your note on WhatsApp.`;
    $('#wa-message-preview').textContent = lastWhatsAppMessage;
    $('#whatsapp-rsvp-link').setAttribute('href', waURL);

    rsvpForm.style.display = 'none';
    confirmation.style.display = 'block';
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
     Unique Energetic Indian Wedding Soundtrack ("Utsav — Festive Santoor & Dholak")
     116 BPM · D Major / Raag Khamaj · Dholak, Ghungroo, Bass, Chords & Santoor
     Optional: set CUSTOM_AUDIO_URL to an MP3 path (e.g. 'assets/song.mp3') to override.
     ------------------------------------------------------------------------- */
  const CUSTOM_AUDIO_URL = '';

  let customAudioEl = null;
  let audioCtx = null;
  let masterGain = null;
  let compressor = null;
  let fxSend = null;
  let noiseBuffer = null;
  let seqTimer = null;
  let stepIndex = 0;
  let audioOn = false;
  let userManuallyMuted = false;

  const audioBtn = $('#audio-toggle-btn');
  const audioLabel = $('#audio-label');
  audioBtn.setAttribute('title', 'Toggle festive wedding music (Utsav Groove)');

  // 116 BPM 16th-note duration (ms) with subtle joyful Indian swing feel
  const BPM = 116;
  const SIXTEENTH_SEC = 60 / BPM / 4;

  // Note frequencies (D Major / Raag Khamaj celebratory palette)
  const N = {
    D2: 73.42, E2: 82.41, Fs2: 92.50, G2: 98.00, A2: 110.00, B2: 123.47,
    D3: 146.83, E3: 164.81, Fs3: 185.00, G3: 196.00, A3: 220.00, B3: 246.94, Cs4: 277.18,
    D4: 293.66, E4: 329.63, Fs4: 369.99, G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25, Cs5: 554.37,
    D5: 587.33, E5: 659.25, Fs5: 739.99, G5: 783.99, A5: 880.00
  };

  // 4-bar celebratory chord progression: Dadd9 -> Gmaj7 -> A7sus4 -> D (1 bar each, 16 steps/bar)
  const CHORDS = [
    [N.D3, N.Fs3, N.A3, N.E4], // Dadd9
    [N.G3, N.B3, N.D4, N.Fs4], // Gmaj7
    [N.A3, N.D4, N.E4, N.G4],  // A7sus4
    [N.D3, N.Fs3, N.A3, N.D4]  // D
  ];

  // Infectious 16-step dholak groove patterns (velocity 0 = rest)
  const DHOLAK_BASS = [1.0, 0, 0, 0.55, 0, 0, 0.85, 0, 0.95, 0, 0.65, 0, 0, 0.5, 0.8, 0];
  const DHOLAK_TREB = [0, 0, 0.6, 0, 0.95, 0, 0.45, 0.75, 0, 0.55, 0, 0.85, 0.9, 0, 0.5, 0.65];
  const GHUNGROO    = [0.7, 0.3, 0.55, 0.35, 0.75, 0.3, 0.6, 0.4, 0.7, 0.35, 0.55, 0.4, 0.8, 0.35, 0.65, 0.45];

  // Energetic bassline per bar (16 steps)
  const BASS_BARS = [
    [N.D2, 0, 0, N.A2, 0, 0, N.D2, 0, N.D2, 0, N.Fs2, 0, N.A2, 0, N.G2, 0],
    [N.G2, 0, 0, N.D3, 0, 0, N.G2, 0, N.G2, 0, N.B2, 0, N.D3, 0, N.A2, 0],
    [N.A2, 0, 0, N.E2, 0, 0, N.A2, 0, N.A2, 0, N.Cs4 / 2, 0, N.E2, 0, N.Fs2, 0],
    [N.D2, 0, 0, N.A2, 0, 0, N.D2, 0, N.Fs2, 0, N.A2, 0, N.D3, 0, N.A2, 0]
  ];

  // Sparkling Santoor Lead Hook (8 bars: uplifting Section A + soaring Section B!)
  const LEAD_BARS = [
    // Bar 0 — D: bouncy joyous hook
    [N.D5, 0, N.Fs5, 0, N.A5, N.G5, N.Fs5, 0, N.E5, 0, N.Fs5, 0, N.D5, 0, N.A4, 0],
    // Bar 1 — G: rising celebration
    [N.G4, 0, N.B4, 0, N.D5, 0, N.Fs5, 0, N.G5, N.Fs5, N.E5, 0, N.D5, 0, N.B4, 0],
    // Bar 2 — A: anticipation lift
    [N.A4, 0, N.Cs5, 0, N.E5, 0, N.G5, 0, N.Fs5, 0, N.E5, N.D5, N.Cs5, 0, N.E5, 0],
    // Bar 3 — D: joyful resolution + murki sparkle
    [N.D5, 0, N.Fs5, N.E5, N.D5, 0, N.A4, 0, N.D5, N.E5, N.Fs5, 0, N.D5, 0, 0, 0],
    // Bar 4 — D (B section: higher ecstatic sangeet energy!)
    [N.A5, 0, N.A5, N.G5, N.Fs5, 0, N.D5, 0, N.E5, N.Fs5, N.G5, 0, N.Fs5, 0, N.E5, 0],
    // Bar 5 — G (Khamaj festive sweet flat-7th C5 flourish!)
    [N.B4, 0, N.D5, 0, N.G5, 0, N.Fs5, N.E5, N.D5, 0, N.C5, 0, N.B4, 0, N.D5, 0],
    // Bar 6 — A (building climax run)
    [N.E5, 0, N.Fs5, 0, N.G5, 0, N.A5, 0, N.G5, N.Fs5, N.E5, 0, N.Fs5, 0, N.E5, 0],
    // Bar 7 — D (grand joyful hook landing)
    [N.D5, N.Fs5, N.A5, 0, N.A5, 0, N.G5, N.Fs5, N.E5, 0, N.D5, 0, N.D5, 0, N.A4, N.B4]
  ];

  function createNoiseBuffer(ctx) {
    const len = ctx.sampleRate * 0.5;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return buf;
  }

  function ensureAudioGraph() {
    if (CUSTOM_AUDIO_URL) {
      if (!customAudioEl) {
        customAudioEl = new Audio(CUSTOM_AUDIO_URL);
        customAudioEl.loop = true;
        customAudioEl.volume = 0.65;
      }
      return true;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!audioCtx) {
      audioCtx = new AC();

      compressor = audioCtx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-16, audioCtx.currentTime);
      compressor.knee.setValueAtTime(14, audioCtx.currentTime);
      compressor.ratio.setValueAtTime(4, audioCtx.currentTime);
      compressor.attack.setValueAtTime(0.004, audioCtx.currentTime);
      compressor.release.setValueAtTime(0.14, audioCtx.currentTime);

      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);

      compressor.connect(masterGain);
      masterGain.connect(audioCtx.destination);

      // Rhythmic dotted-8th stereo-style echo for sparkling santoor
      fxSend = audioCtx.createDelay(1.0);
      fxSend.delayTime.setValueAtTime(SIXTEENTH_SEC * 3, audioCtx.currentTime);
      const fb = audioCtx.createGain();
      fb.gain.setValueAtTime(0.28, audioCtx.currentTime);
      const lp = audioCtx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2800, audioCtx.currentTime);

      fxSend.connect(lp);
      lp.connect(fb);
      fb.connect(fxSend);
      lp.connect(compressor);

      noiseBuffer = createNoiseBuffer(audioCtx);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return true;
  }

  // Punchy warm Dholak bass (Dha / Ge)
  function playDholakBass(time, vel) {
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(138, time);
    osc.frequency.exponentialRampToValueAtTime(62, time + 0.085);
    osc.frequency.exponentialRampToValueAtTime(52, time + 0.22);

    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.55 * vel, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.26);

    osc.connect(g);
    g.connect(compressor);
    osc.start(time);
    osc.stop(time + 0.28);
  }

  // Woody rhythmic Dholak treble / tabla rim (Na / Tin)
  function playDholakTreble(time, vel) {
    const osc = audioCtx.createOscillator();
    const og = audioCtx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, time);
    osc.frequency.exponentialRampToValueAtTime(295, time + 0.06);
    og.gain.setValueAtTime(0.0001, time);
    og.gain.exponentialRampToValueAtTime(0.2 * vel, time + 0.004);
    og.gain.exponentialRampToValueAtTime(0.0001, time + 0.11);
    osc.connect(og);
    og.connect(compressor);
    osc.start(time);
    osc.stop(time + 0.12);

    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const bp = audioCtx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, time);
    bp.Q.setValueAtTime(2.6, time);
    const ng = audioCtx.createGain();
    ng.gain.setValueAtTime(0.0001, time);
    ng.gain.exponentialRampToValueAtTime(0.18 * vel, time + 0.002);
    ng.gain.exponentialRampToValueAtTime(0.0001, time + 0.055);
    src.connect(bp);
    bp.connect(ng);
    ng.connect(compressor);
    src.start(time);
    src.stop(time + 0.07);
  }

  // Sparkling ankle bells / ghungroo shaker
  function playGhungroo(time, vel) {
    const src = audioCtx.createBufferSource();
    src.buffer = noiseBuffer;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(6800, time);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.065 * vel, time + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
    src.connect(hp);
    hp.connect(g);
    g.connect(compressor);
    src.start(time);
    src.stop(time + 0.06);
  }

  // Warm punchy acoustic bass pluck
  function playBass(time, freq) {
    const osc = audioCtx.createOscillator();
    const lp = audioCtx.createBiquadFilter();
    const g = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(480, time);
    lp.frequency.exponentialRampToValueAtTime(160, time + 0.24);
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.24, time + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.28);
    osc.connect(lp);
    lp.connect(g);
    g.connect(compressor);
    osc.start(time);
    osc.stop(time + 0.3);
  }

  // Uplifting rhythmic harmonium / keyboard chord stab
  function playChordStab(time, freqs, dur) {
    const lp = audioCtx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1850, time);
    lp.frequency.exponentialRampToValueAtTime(900, time + dur);
    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.075, time + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    lp.connect(g);
    g.connect(compressor);
    g.connect(fxSend);

    freqs.forEach((f) => {
      const osc = audioCtx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, time);
      osc.connect(lp);
      osc.start(time);
      osc.stop(time + dur + 0.05);
    });
  }

  // Sparkling plucked Santoor melody (double-string sympathetic shimmer!)
  function playSantoor(time, freq) {
    const detunes = [-4, 4]; // authentic dual-course hammered santoor richness
    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(4800, time);
    filter.frequency.exponentialRampToValueAtTime(1250, time + 0.42);

    const g = audioCtx.createGain();
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(0.16, time + 0.005);
    g.gain.exponentialRampToValueAtTime(0.045, time + 0.14);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.52);

    filter.connect(g);
    g.connect(compressor);
    g.connect(fxSend);

    detunes.forEach((cents) => {
      const osc = audioCtx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, time);
      osc.detune.setValueAtTime(cents, time);
      osc.connect(filter);
      osc.start(time);
      osc.stop(time + 0.55);
    });

    // Subtle crisp metallic hammer harmonic
    const over = audioCtx.createOscillator();
    const og = audioCtx.createGain();
    over.type = 'sine';
    over.frequency.setValueAtTime(freq * 2, time);
    og.gain.setValueAtTime(0.0001, time);
    og.gain.exponentialRampToValueAtTime(0.055, time + 0.003);
    og.gain.exponentialRampToValueAtTime(0.0001, time + 0.14);
    over.connect(og);
    og.connect(filter);
    over.start(time);
    over.stop(time + 0.16);
  }

  // Celebratory rising flourish when the 3D book opens
  function playOpeningFanfare() {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;
    [N.D4, N.Fs4, N.A4, N.D5, N.Fs5, N.A5].forEach((f, i) => {
      playSantoor(now + i * 0.055, f);
    });
  }

  function runSequencerStep() {
    if (!audioOn || !audioCtx) return;
    const now = audioCtx.currentTime + 0.01;
    const bar = Math.floor(stepIndex / 16) % 8;
    const chordBar = bar % 4;
    const s = stepIndex % 16;

    // Subtle infectious festive swing on odd 16th notes
    const swingOffset = s % 2 === 1 ? 0.016 : 0;
    const t = now + swingOffset;

    if (DHOLAK_BASS[s]) playDholakBass(t, DHOLAK_BASS[s]);
    if (DHOLAK_TREB[s]) playDholakTreble(t, DHOLAK_TREB[s]);
    if (GHUNGROO[s]) playGhungroo(t, GHUNGROO[s]);

    const bassNote = BASS_BARS[chordBar][s];
    if (bassNote) playBass(t, bassNote);

    // Off-beat joyful chord stabs on beats 1, 2&, 4
    if (s === 0 || s === 6 || s === 12) {
      playChordStab(t, CHORDS[chordBar], s === 0 ? 0.36 : 0.24);
    }

    const leadNote = LEAD_BARS[bar][s];
    if (leadNote) playSantoor(t, leadNote);

    // Bright celebratory chime accent at start of each 4-bar phrase
    if (bar % 4 === 0 && s === 0) {
      playSantoor(t, N.D5);
      playSantoor(t + 0.02, N.A5);
    }

    stepIndex += 1;
    seqTimer = window.setTimeout(runSequencerStep, SIXTEENTH_SEC * 1000);
  }

  function updateAudioUI() {
    audioBtn.classList.toggle('is-active', audioOn);
    audioBtn.setAttribute('aria-pressed', String(audioOn));
    audioLabel.textContent = audioOn ? 'Music On' : 'Music Off';
  }

  function startMusic(silent) {
    if (!ensureAudioGraph() || audioOn) return;
    audioOn = true;
    updateAudioUI();

    if (CUSTOM_AUDIO_URL && customAudioEl) {
      customAudioEl.play().catch(() => {});
      if (!silent) showToast('Wedding music playing');
      return;
    }

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.46, now + 0.35);

    stepIndex = 0;
    playOpeningFanfare();
    seqTimer = window.setTimeout(runSequencerStep, 280);
    if (!silent) showToast('Utsav — Festive Santoor & Dholak playing');
  }

  function stopMusic() {
    audioOn = false;
    updateAudioUI();
    if (CUSTOM_AUDIO_URL && customAudioEl) {
      customAudioEl.pause();
      showToast('Wedding music muted');
      return;
    }
    window.clearTimeout(seqTimer);
    seqTimer = null;
    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    }
    showToast('Wedding music muted');
  }

  startAudioSafe = () => { if (!userManuallyMuted) startMusic(true); };
  audioBtn.addEventListener('click', () => {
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

  // Initialize dynamic config bindings
  applyConfigToDOM();
})();
