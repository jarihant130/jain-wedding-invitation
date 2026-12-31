/* =========================================================================
   Jain Wedding Invitation — Interactive Experience & Personalization
   ========================================================================= */

(function () {
  'use strict';

  // Replace with the host's WhatsApp number (country code + number, digits only recommended)
  const HOST_WHATSAPP_NUMBER = '919685790871';
  const STORAGE_KEY_BLESSINGS = 'jain_wedding_blessings_v1';

  // Fixed invitation details (guests cannot edit these)
  // Changing venueName or venueAddress automatically updates Hero city, Google Maps,
  // Directions links, Copy Address, Calendar locations, and Travel & Attire Notes.
  const INVITATION_CONFIG = Object.freeze({
    groomFirst: 'Aarav',
    groomFull: 'Aarav Doshi',
    brideFirst: 'Ananya',
    brideFull: 'Ananya Kothari',
    hostParents: 'Smt. Meera & Shri Rajesh Doshi',
    grandparents: 'With the eternal blessings of Late Shri Chandrakantbhai & Smt. Shantaben Doshi',
    groomParents: 'Son of Smt. Meera & Shri Rajesh Doshi\nAhmedabad & Mumbai',
    brideParents: 'Daughter of Smt. Sunita & Shri Vikram Kothari\nUdaipur, Rajasthan',
    dateRange: 'February 19 – 20, 2027',
    venueName: 'Shree Padmavati Marble Haveli',
    venueAddress: 'Fateh Sagar Lake Road, Udaipur, Rajasthan 313001',
    // Leave blank ('') to auto-generate By Air / By Rail notes from venueAddress
    airportNote: '',
    railNote: '',
    muhuratISO: '2027-02-20T16:30',
    hindiSubtitle: 'आरव एवं अनन्या का पावन परिणय उत्सव',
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

  // Authentic Ashtamangala (Eight Auspicious Symbols of Jainism)
  const ASHTAMANGALA = [
    {
      id: 'swastika',
      name: 'Swastika',
      deva: 'स्वस्तिक एवं सिद्धशिला',
      blessing: 'Signifies well-being and peace across the four states of existence (gatis), crowned by the three dots of Ratnatraya (Right Faith, Knowledge, Conduct) and the crescent Siddhashila—the abode of liberated souls.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="32" cy="6.5" r="1.8" fill="currentColor" stroke="none"/>
              <path d="M23 11.5c2.6 2.8 5.6 4 9 4s6.4-1.2 9-4"/>
              <circle cx="25.5" cy="19.5" r="1.7" fill="currentColor" stroke="none"/>
              <circle cx="32" cy="19.5" r="1.7" fill="currentColor" stroke="none"/>
              <circle cx="38.5" cy="19.5" r="1.7" fill="currentColor" stroke="none"/>
              <path d="M20 27h12v28h12"/>
              <path d="M44 27v12H16v12"/>
              <path d="M32 27v-3"/>
              <circle cx="25" cy="33" r="1.6" fill="currentColor" stroke="none"/>
              <circle cx="39" cy="33" r="1.6" fill="currentColor" stroke="none"/>
              <circle cx="25" cy="45" r="1.6" fill="currentColor" stroke="none"/>
              <circle cx="39" cy="45" r="1.6" fill="currentColor" stroke="none"/>
            </svg>`
    },
    {
      id: 'shrivatsa',
      name: 'Shrivatsa',
      deva: 'श्रीवत्स',
      blessing: 'The sacred auspicious mark adorning the heart of the Tirthankara, symbolizing infinite pure knowledge (Keval Jnana), radiant compassion, and inner purity for the newlyweds.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M32 10l9 14-9 8-9-8 9-14Z"/>
              <path d="M23 24c-6-4-12 2-9 9 2 4 8 6 18 17 10-11 16-13 18-17 3-7-3-13-9-9"/>
              <path d="M32 32v18"/>
              <path d="M20 52h24"/>
              <circle cx="32" cy="23" r="2.2" fill="currentColor" stroke="none"/>
            </svg>`
    },
    {
      id: 'nandyavarta',
      name: 'Nandyavarta',
      deva: 'नन्द्यावर्त',
      blessing: 'An intricate nine-cornered labyrinth emblem symbolizing auspicious continuity, spiritual stability, and boundless joy in every direction of a shared home.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 18h14v14H46v14"/>
              <path d="M46 18v14H32v14H18"/>
              <path d="M14 14h22v6M50 14v22h-6M50 50H28v-6M14 50V28h6"/>
              <circle cx="32" cy="32" r="2" fill="currentColor" stroke="none"/>
            </svg>`
    },
    {
      id: 'vardhamanaka',
      name: 'Vardhamanaka',
      deva: 'वर्धमानक',
      blessing: 'A ceremonial earthen vessel or plate whose upper dome rests over the lower, representing steady growth of virtues, family goodwill, and spiritual wealth.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 32c0 10 7.2 18 16 18s16-8 16-18H16Z"/>
              <path d="M18 32c1-7 6.8-12 14-12s13 5 14 12"/>
              <path d="M27 20c0-3 2.2-5 5-5s5 2 5 5"/>
              <path d="M22 54h20"/>
              <path d="M19 37h26"/>
            </svg>`
    },
    {
      id: 'bhadrasana',
      name: 'Bhadrasana',
      deva: 'भद्रासन',
      blessing: 'The noble lion-throne and seat of equanimity, honoring dignified grace, mutual respect, and steadfast serenity within the household.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 26h36l-3 14H17l-3-14Z"/>
              <path d="M20 26v-6c0-4 5.4-7 12-7s12 3 12 7v6"/>
              <path d="M12 40h40"/>
              <path d="M18 40v11M46 40v11M14 51h36"/>
              <circle cx="32" cy="33" r="2.2"/>
            </svg>`
    },
    {
      id: 'kalasha',
      name: 'Kalasha',
      deva: 'पूर्ण कलश',
      blessing: 'The sacred water vessel crowned with tender leaves and a coconut, symbolizing auspicious abundance, purity of heart, and the welcoming warmth of both families.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M24 25c-6 3-10 9-10 15 0 7.5 7 13 18 13s18-5.5 18-13c0-6-4-12-10-15"/>
              <path d="M23 25h18l-2-5H25l-2 5Z"/>
              <path d="M32 10c-4 3-5 6-5 10h10c0-4-1-7-5-10Z"/>
              <path d="M25 20c-5-2-9-1-11 2 4 1 7 2 10 3"/>
              <path d="M39 20c5-2 9-1 11 2-4 1-7 2-10 3"/>
              <path d="M24 53h16"/>
            </svg>`
    },
    {
      id: 'minayugala',
      name: 'Minayugala',
      deva: 'मीनयुगल',
      blessing: 'The pair of graceful fishes swimming effortlessly in serene waters, signifying harmony between two souls, adaptability, and victory over inner turmoil.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M24 14c-8 10-8 24 0 36 4-8 6-14 6-18s-2-10-6-18Z"/>
              <path d="M40 14c8 10 8 24 0 36-4-8-6-14-6-18s2-10 6-18Z"/>
              <path d="M20 48l-4 6 8-2M44 48l4 6-8-2"/>
              <circle cx="22.5" cy="24" r="1.4" fill="currentColor" stroke="none"/>
              <circle cx="41.5" cy="24" r="1.4" fill="currentColor" stroke="none"/>
            </svg>`
    },
    {
      id: 'darpana',
      name: 'Darpana',
      deva: 'दर्पण',
      blessing: 'The polished mirror that reflects truth clearly without distortion, reminding the couple to cherish honesty, self-reflection, and pure love.',
      svg: `<svg class="symbol-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="32" cy="26" r="16"/>
              <circle cx="32" cy="26" r="11.5"/>
              <path d="M26 21c2-2.5 5-3.5 8-3"/>
              <path d="M28 42h8l-2 12h-4l-2-12Z"/>
              <path d="M25 54h14"/>
            </svg>`
    }
  ];

  // Wedding Ceremonies Schedule
  const EVENTS = [
    {
      id: 'vinayak-vidhan',
      day: 'day1',
      dateLabel: 'Friday, Feb 19, 2027',
      time: '9:30 AM – 11:30 AM',
      startISO: '20270219T093000',
      endISO: '20270219T113000',
      title: 'Vinayak Sthapana & Manglik Vidhan',
      deva: 'विनायक स्थापना एवं मांगलिक विधान',
      venue: 'Marble Courtyard Mandapam',
      attire: 'Ivory & Pastel Traditional',
      desc: 'Auspicious inauguration of the wedding festivities with Navkar Mantra chanting, Jinendra invocation, and blessings from elders for a peaceful celebration.',
      featured: false
    },
    {
      id: 'lagan-mehendi',
      day: 'day1',
      dateLabel: 'Friday, Feb 19, 2027',
      time: '2:00 PM – 5:00 PM',
      startISO: '20270219T140000',
      endISO: '20270219T170000',
      title: 'Lagana Lekhan & Mehendi Utsav',
      deva: 'लग्न लेखन एवं मेहंदी उत्सव',
      venue: 'Jharokha Garden Terrace',
      attire: 'Sage, Pistachio & Floral Hues',
      desc: 'Formal signing of the sacred wedding scroll accompanied by joyous henna artistry, folk songs, and wholesome sattvic afternoon refreshments.',
      featured: false
    },
    {
      id: 'bhakti-sandhya',
      day: 'day1',
      dateLabel: 'Friday, Feb 19, 2027',
      time: '6:45 PM – 9:30 PM',
      startISO: '20270219T184500',
      endISO: '20270219T213000',
      title: 'Bhakti Sandhya & Sangeet',
      deva: 'भक्ति संध्या एवं संगीत उत्सव',
      venue: 'Lakeview Durbar Hall',
      attire: 'Antique Gold & Festive Silk',
      desc: 'A soulful evening uniting classical Jain stavan melodies, gentle devotional music, and joyful family performances. Early Chauvihar dinner seating at 5:30 PM.',
      featured: false
    },
    {
      id: 'snatra-pooja',
      day: 'day2',
      dateLabel: 'Saturday, Feb 20, 2027',
      time: '8:00 AM – 10:00 AM',
      startISO: '20270220T080000',
      endISO: '20270220T100000',
      title: 'Shantidhara & Snatra Pooja',
      deva: 'शांतिधारा, अभिषेक एवं स्नात्र पूजा',
      venue: 'Shree Parshwanath Derasar Wing',
      attire: 'Modest Traditional (Pooja Attire)',
      desc: 'A tranquil morning ceremony offering prayers of universal peace, harmony, and well-being for all living creatures before the union.',
      featured: false
    },
    {
      id: 'haldi-bhaat',
      day: 'day2',
      dateLabel: 'Saturday, Feb 20, 2027',
      time: '11:00 AM – 1:00 PM',
      startISO: '20270220T110000',
      endISO: '20270220T130000',
      title: 'Pithi (Haldi) & Bhaat / Mayra',
      deva: 'पीठी (हल्दी) एवं मामेरा / मायरा',
      venue: 'Lotus Pavilion Lawn',
      attire: 'Kesariya, Marigold & Cream',
      desc: 'Sunlit turmeric blessings bestowed by loved ones followed by the cherished maternal family ritual honoring love, kinship, and heritage.',
      featured: false
    },
    {
      id: 'vivah-sanskar',
      day: 'day2',
      dateLabel: 'Saturday, Feb 20, 2027',
      time: '4:30 PM (Shubh Muhurat)',
      startISO: '20270220T163000',
      endISO: '20270220T183000',
      title: 'Jain Vivah Sanskar & Pheras',
      deva: 'पावन जैन विवाह संस्कार एवं शुभ मुहूर्त',
      venue: 'Central Reflection Pool Mandap',
      attire: 'Royal Heritage (Crimson / Gold / Ivory)',
      desc: 'The sacred wedding ceremony including Varmala, Kanyadaan, Hastamelap, and sacred vows anchored in Ahimsa, trust, and mutual reverence as the sun sets softly over the marble domes.',
      featured: true
    },
    {
      id: 'swamivatsalya',
      day: 'day2',
      dateLabel: 'Saturday, Feb 20, 2027',
      time: '5:30 PM Early · 7:30 PM Reception',
      startISO: '20270220T193000',
      endISO: '20270220T220000',
      title: 'Swamivatsalya & Ashirwad Samaroh',
      deva: 'स्वामीवात्सल्य एवं आशीर्वाद समारोह',
      venue: 'Grand Courtyard Banquets',
      attire: 'Formal Ethnic',
      desc: 'A pure sattvic Jain celebratory feast (zero onion, garlic, or root vegetables). Traditional Chauvihar sunset dining is lovingly served from 5:30 PM onwards.',
      featured: false
    }
  ];

  // State
  const config = INVITATION_CONFIG;
  let blessings = loadBlessings();
  let selectedSymbolId = ASHTAMANGALA[0].id;
  let currentFilter = 'all';
  let lastWhatsAppMessage = '';

  // DOM helpers
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-show');
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => toast.classList.remove('is-show'), 3000);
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

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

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
      venueFullLine: fullVenueLine
    };

    $$('[data-bind]').forEach((el) => {
      const key = el.getAttribute('data-bind');
      if (map[key] !== undefined) {
        if (key === 'groomParents' || key === 'brideParents') {
          el.innerHTML = escapeHTML(map[key]).replace(/\n/g, '<br />');
        } else {
          el.textContent = map[key];
        }
      }
    });

    // Sync Google Maps links & embedded map pin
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

    // Automatically derive Travel & Attire Notes (By Air / By Rail) from venueAddress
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

    document.title = `${config.groomFirst} & ${config.brideFirst} — Jain Wedding Invitation | जय जिनेन्द्र`;
    updateCountdown();
  }

  /* -------------------------------------------------------------------------
     Welcome Gate
     ------------------------------------------------------------------------- */
  const gate = $('#invitation-gate');
  const openGateBtn = $('#open-invitation-btn');
  const reopenGateBtn = $('#reopen-gate-btn');

  let startAudioSafe = () => {};

  function openGate() {
    gate.classList.add('is-open');
    document.body.classList.remove('gate-locked');
    startAudioSafe();
  }

  function closeGate() {
    gate.classList.remove('is-open');
    document.body.classList.add('gate-locked');
  }

  openGateBtn.addEventListener('click', openGate);
  reopenGateBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(closeGate, 250);
  });

  // Escape key closes the welcome gate
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !gate.classList.contains('is-open')) {
      openGate();
    }
  });

  /* -------------------------------------------------------------------------
     Navigation, Scroll Progress & Scroll State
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
      const pct = Math.min(100, Math.max(0, (sy / maxScroll) * 100));
      scrollProgress.style.width = `${pct.toFixed(2)}%`;
    }
  }, { passive: true });

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  /* -------------------------------------------------------------------------
     Scroll Reveal
     ------------------------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal').forEach((el) => revealObserver.observe(el));

  /* -------------------------------------------------------------------------
     Live Countdown Timer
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

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * 1000 * 60 * 60 * 24;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * 1000 * 60 * 60;
    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * 1000 * 60;
    const seconds = Math.floor(diff / 1000);
    const secStr = String(seconds).padStart(2, '0');

    $('#cd-days').textContent = String(days).padStart(2, '0');
    $('#cd-hours').textContent = String(hours).padStart(2, '0');
    $('#cd-minutes').textContent = String(minutes).padStart(2, '0');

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
    const grid = $('#ashtamangala-grid');
    grid.innerHTML = ASHTAMANGALA.map((item) => `
      <button
        type="button"
        class="symbol-tile ${item.id === selectedSymbolId ? 'is-selected' : ''}"
        role="tab"
        aria-selected="${item.id === selectedSymbolId}"
        data-symbol-id="${item.id}"
      >
        ${item.svg}
        <h3 class="symbol-name">${escapeHTML(item.name)}</h3>
        <p class="symbol-deva">${escapeHTML(item.deva)}</p>
      </button>
    `).join('');

    const active = ASHTAMANGALA.find((s) => s.id === selectedSymbolId) || ASHTAMANGALA[0];
    const panel = $('#symbol-detail-panel');
    panel.innerHTML = `
      <h3>${escapeHTML(active.name)} <span class="deva" style="font-size:1.05rem; color:var(--gold); font-weight:400;">· ${escapeHTML(active.deva)}</span></h3>
      <p>${escapeHTML(active.blessing)}</p>
    `;
    panel.classList.remove('is-swap');
    void panel.offsetWidth;
    panel.classList.add('is-swap');

    $$('[data-symbol-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedSymbolId = btn.getAttribute('data-symbol-id');
        renderAshtamangala();
      });
    });
  }

  renderAshtamangala();

  /* -------------------------------------------------------------------------
     Events Timeline & .ics Calendar Download
     ------------------------------------------------------------------------- */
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
    showToast(`Calendar invite downloaded for ${eventItem.title}`);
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

  function renderEvents() {
    const container = $('#events-timeline');
    const filtered = currentFilter === 'all'
      ? EVENTS
      : EVENTS.filter((ev) => ev.day === currentFilter);

    container.innerHTML = filtered.map((ev) => {
      const gcalURL = buildGoogleCalendarURL(ev);
      return `
      <article class="timeline-item ${ev.featured ? 'is-featured' : ''}">
        <span class="timeline-dot" aria-hidden="true"></span>
        <div class="event-top">
          <span class="event-date-tag">${escapeHTML(ev.dateLabel)} · ${escapeHTML(ev.time)}</span>
          ${ev.featured ? '<span class="event-date-tag" style="color:var(--kumkum);">★ Shubh Muhurat</span>' : ''}
        </div>
        <h3 class="event-title">${escapeHTML(ev.title)}</h3>
        <p class="event-deva">${escapeHTML(ev.deva)}</p>
        <p class="event-desc">${escapeHTML(ev.desc)}</p>
        <div class="event-meta">
          <div class="event-meta-items">
            <span class="event-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              ${escapeHTML(ev.venue)}
            </span>
            <span class="event-meta-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.38 3.46L16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z"/></svg>
              ${escapeHTML(ev.attire)}
            </span>
          </div>
          <div class="event-calendar-actions">
            <a
              href="${escapeHTML(gcalURL)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-outline btn-sm"
              data-gcal-id="${ev.id}"
            >+ Save to Google Calendar</a>
            <button type="button" class="btn btn-outline btn-sm" data-ics-id="${ev.id}" title="Download .ics file for Apple or Outlook Calendar">.ics</button>
          </div>
        </div>
      </article>
    `;
    }).join('');

    $$('[data-ics-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = EVENTS.find((e) => e.id === btn.getAttribute('data-ics-id'));
        if (item) downloadICS(item);
      });
    });
  }

  $$('.tab-btn[data-filter]').forEach((tab) => {
    tab.addEventListener('click', () => {
      currentFilter = tab.getAttribute('data-filter');
      $$('.tab-btn[data-filter]').forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      renderEvents();
    });
  });

  renderEvents();

  /* -------------------------------------------------------------------------
     Copy Address & Print
     ------------------------------------------------------------------------- */
  $('#copy-address-btn').addEventListener('click', async () => {
    const text = `${config.venueName}, ${config.venueAddress}`;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Venue address copied to clipboard');
    } catch (_) {
      showToast(text);
    }
  });

  $('#print-invite-btn').addEventListener('click', () => window.print());

  /* -------------------------------------------------------------------------
     RSVP Form & Ashirwad Guestbook
     ------------------------------------------------------------------------- */
  function renderBlessings() {
    const list = $('#blessings-list');
    list.innerHTML = blessings.map((b) => `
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
    if (blessingText) {
      lines.push(`Ashirwad: ${blessingText}`);
    }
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
    lastWhatsAppMessage = buildWhatsAppRSVPMessage({
      name,
      contact,
      guests,
      attending,
      selectedEvents,
      dining,
      blessingText,
      refCode
    });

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
      showToast('Unable to copy automatically — please select the preview text');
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

  applyConfigToDOM();

  /* -------------------------------------------------------------------------
     Serene Jain Devotional Instrumental Music (Web Audio API)
     Tanpura Drone (D3–A3–D4) + Bhupali Bansuri Melody + Temple Bell Chime
     ------------------------------------------------------------------------- */
  let audioCtx = null;
  let masterGain = null;
  let delayNode = null;
  let delayFeedback = null;
  let droneNodes = [];
  let melodyTimer = null;
  let bellTimer = null;
  let melodyStep = 0;
  let audioOn = false;
  let userManuallyMuted = false;

  const audioBtn = $('#audio-toggle-btn');
  const audioLabel = $('#audio-label');

  // Peaceful Raag Bhupali pentatonic scale in D (Sa Re Ga Pa Dha Sa')
  const MELODY_SEQ = [
    { f: 293.66, d: 2.2 }, // D4 (Sa)
    { f: 329.63, d: 1.6 }, // E4 (Re)
    { f: 369.99, d: 2.4 }, // F#4 (Ga)
    { f: 440.00, d: 2.8 }, // A4 (Pa)
    { f: 493.88, d: 1.8 }, // B4 (Dha)
    { f: 587.33, d: 3.0 }, // D5 (Sa')
    { f: 493.88, d: 1.8 }, // B4
    { f: 440.00, d: 2.2 }, // A4
    { f: 369.99, d: 2.4 }, // F#4
    { f: 329.63, d: 1.6 }, // E4
    { f: 293.66, d: 3.4 }, // D4 (rest resolution)
    { f: 0, d: 1.8 }       // peaceful breath pause
  ];

  function ensureAudioGraph() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    if (!audioCtx) {
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.connect(audioCtx.destination);

      // Gentle courtyard echo for spaciousness
      delayNode = audioCtx.createDelay(1.0);
      delayNode.delayTime.setValueAtTime(0.42, audioCtx.currentTime);
      delayFeedback = audioCtx.createGain();
      delayFeedback.gain.setValueAtTime(0.32, audioCtx.currentTime);
      const echoFilter = audioCtx.createBiquadFilter();
      echoFilter.type = 'lowpass';
      echoFilter.frequency.setValueAtTime(1600, audioCtx.currentTime);

      delayNode.connect(echoFilter);
      echoFilter.connect(delayFeedback);
      delayFeedback.connect(delayNode);
      delayNode.connect(masterGain);
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return true;
  }

  function startDrone() {
    if (!audioCtx || droneNodes.length) return;
    const now = audioCtx.currentTime;
    // Warm D-A-D tanpura drone with gentle low-pass warmth
    const tones = [
      { freq: 146.83, type: 'triangle', gain: 0.14 },
      { freq: 220.00, type: 'sine', gain: 0.085 },
      { freq: 293.66, type: 'sine', gain: 0.055 }
    ];

    const lpf = audioCtx.createBiquadFilter();
    lpf.type = 'lowpass';
    lpf.frequency.setValueAtTime(420, now);
    lpf.Q.setValueAtTime(1.2, now);
    lpf.connect(masterGain);

    // Subtle slow breathing LFO on filter cutoff
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    lfo.frequency.setValueAtTime(0.14, now);
    lfoGain.gain.setValueAtTime(120, now);
    lfo.connect(lfoGain);
    lfoGain.connect(lpf.frequency);
    lfo.start(now);
    droneNodes.push(lfo);

    tones.forEach((t) => {
      const osc = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      osc.type = t.type;
      osc.frequency.setValueAtTime(t.freq, now);
      g.gain.setValueAtTime(t.gain, now);
      osc.connect(g);
      g.connect(lpf);
      osc.start(now);
      droneNodes.push(osc);
    });
  }

  function stopDrone() {
    droneNodes.forEach((n) => {
      try { n.stop(); } catch (_) { /* already stopped */ }
    });
    droneNodes = [];
  }

  function playBansuriNote(freq, dur) {
    if (!audioCtx || !audioOn || freq <= 0) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const over = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq * 0.992, now);
    osc.frequency.exponentialRampToValueAtTime(freq, now + 0.16);

    over.type = 'triangle';
    over.frequency.setValueAtTime(freq * 2, now);

    const overGain = audioCtx.createGain();
    overGain.gain.setValueAtTime(0.018, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.16, now + 0.28);
    g.gain.exponentialRampToValueAtTime(0.11, now + dur * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.45);

    osc.connect(filter);
    over.connect(overGain);
    overGain.connect(filter);
    filter.connect(g);
    g.connect(masterGain);
    g.connect(delayNode);

    osc.start(now);
    over.start(now);
    osc.stop(now + dur + 0.55);
    over.stop(now + dur + 0.55);
  }

  function playSoftBell() {
    if (!audioCtx || !audioOn) return;
    const now = audioCtx.currentTime;
    const freqs = [293.66, 587.33, 880.00, 1174.66];
    freqs.forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      const peak = 0.095 / (i + 1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 4.2 - i * 0.45);
      osc.connect(gain);
      gain.connect(masterGain);
      gain.connect(delayNode);
      osc.start(now);
      osc.stop(now + 4.4);
    });
  }

  function scheduleMelody() {
    if (!audioOn) return;
    const note = MELODY_SEQ[melodyStep % MELODY_SEQ.length];
    melodyStep += 1;
    playBansuriNote(note.f, note.d);
    melodyTimer = window.setTimeout(scheduleMelody, note.d * 1000);
  }

  function updateAudioUI() {
    audioBtn.classList.toggle('is-active', audioOn);
    audioBtn.setAttribute('aria-pressed', String(audioOn));
    audioLabel.textContent = audioOn ? 'Music On' : 'Music Off';
  }

  function startMusic(silentToast) {
    if (!ensureAudioGraph()) {
      showToast('Audio is not supported in this browser');
      return;
    }
    if (audioOn) return;
    audioOn = true;
    updateAudioUI();

    const now = audioCtx.currentTime;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
    masterGain.gain.exponentialRampToValueAtTime(0.32, now + 0.85);

    startDrone();
    playSoftBell();
    scheduleMelody();
    bellTimer = window.setInterval(playSoftBell, 11000);
    if (!silentToast) showToast('Serene Jain temple music playing');
  }

  function stopMusic() {
    audioOn = false;
    updateAudioUI();
    window.clearTimeout(melodyTimer);
    window.clearInterval(bellTimer);
    melodyTimer = null;
    bellTimer = null;

    if (audioCtx && masterGain) {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);
      window.setTimeout(() => {
        if (!audioOn) stopDrone();
      }, 500);
    }
    showToast('Temple music muted');
  }

  // Triggered smoothly when the guest clicks "Open Invitation"
  startAudioSafe = () => {
    if (!userManuallyMuted) startMusic(true);
  };

  audioBtn.addEventListener('click', () => {
    if (audioOn) {
      userManuallyMuted = true;
      stopMusic();
    } else {
      userManuallyMuted = false;
      startMusic(false);
    }
  });

  /* -------------------------------------------------------------------------
     Floating Jasmine Petals & Golden Diya Sparkles (Welcome Gate + Hero)
     ------------------------------------------------------------------------- */
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initPetalSparkleCanvas(canvasEl, petalCount, sparkleCount) {
    if (!canvasEl || prefersReduced) return;
    const ctx = canvasEl.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;

    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 3.5 + Math.random() * 5.2,
      vy: 0.00045 + Math.random() * 0.00055,
      vx: (Math.random() - 0.5) * 0.00038,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.018,
      sway: Math.random() * Math.PI * 2,
      tone: Math.random() > 0.35
        ? 'rgba(255, 251, 242, 0.82)'
        : (Math.random() > 0.5 ? 'rgba(235, 189, 168, 0.65)' : 'rgba(229, 180, 96, 0.5)')
    }));

    const sparkles = Array.from({ length: sparkleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2.4,
      vy: -(0.00018 + Math.random() * 0.00028),
      phase: Math.random() * Math.PI * 2,
      speed: 0.02 + Math.random() * 0.025
    }));

    function resize() {
      const parent = canvasEl.parentElement || document.body;
      const rect = parent.getBoundingClientRect();
      w = canvasEl.width = Math.max(1, rect.width);
      h = canvasEl.height = Math.max(1, rect.height);
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);

      // Drifting petals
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

      // Gently rising warm golden diya sparkles
      for (const s of sparkles) {
        s.phase += s.speed;
        s.y += s.vy;
        if (s.y < -0.04) { s.y = 1.04; s.x = Math.random(); }
        const alpha = 0.22 + 0.58 * (0.5 + 0.5 * Math.sin(s.phase));
        const px = s.x * w;
        const py = s.y * h;
        const grad = ctx.createRadialGradient(px, py, 0, px, py, s.r * 2.8);
        grad.addColorStop(0, `rgba(244, 198, 98, ${alpha.toFixed(2)})`);
        grad.addColorStop(1, 'rgba(244, 198, 98, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, s.r * 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });
    requestAnimationFrame(frame);
  }

  initPetalSparkleCanvas($('#gate-canvas'), 22, 18);
  initPetalSparkleCanvas($('#petal-canvas'), 20, 14);
})();
