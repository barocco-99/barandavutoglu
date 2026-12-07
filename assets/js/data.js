/* ==========================================================================
   SITE CONTENT — Baran Davutoğlu, Creative Producer
   Everything on the site lives here. Edit text, add work, swap links.
   Anything containing "TBC" shows with a dotted underline until replaced.

   ADD A VIDEO
   1. bash tools/make-previews.sh <id> <path/to/file.mov> [start-second]
      → media/<id>/poster.jpg, preview.mp4, full.mp4
   2. Fill `video` for that project:
      video: { poster: "media/<id>/poster.jpg", preview: "media/<id>/preview.mp4", src: "media/<id>/full.mp4" }
      or with Vimeo:  video: { poster: "...", preview: "...", vimeo: "123456789" }
   Until then `link` points to the video on the current barandavutoglu.de site.
   ========================================================================== */

window.SITE = {
  person: {
    name: "Baran Davutoğlu",
    alias: "Baroć",
    role: "Creative Producer",
    email: "barandavutoglu@outlook.com",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/baroc___/" }
    ]
  },

  series: {
    cinematic:  { en: "Cinematic",  de: "Cinematic" },
    commercial: { en: "Commercial", de: "Commercial" },
    motion:     { en: "Motion",     de: "Motion" }
  },

  /* ---- WORK ---- first three lead the list */
  work: [
    {
      id: "bengi", title: "Ben-gi", series: "cinematic",
      type: { en: "Short film, 20 min", de: "Kurzfilm, 20 Min." },
      role: "Production Supervisor",
      text: {
        en: "Short film directed by Selen Terzi Öztekin, shot in Hatay/Antakya. Winner of the “İlk Deneyler” (First Experiments) award at the 6th Istanbul International Experimental Film Festival, selected for the Panorama section of the Oscar-qualifying International İzmir Short Film Festival.",
        de: "Kurzfilm von Selen Terzi Öztekin, gedreht in Hatay/Antakya. Ausgezeichnet mit dem „İlk Deneyler“-Preis (First Experiments) beim 6. Istanbul International Experimental Film Festival, ausgewählt für die Panorama-Sektion des Oscar-qualifizierenden International İzmir Short Film Festival."
      },
      facts: [["Producer", "FOK Productions"], ["Director", "Selen Terzi Öztekin"], ["Location", "Hatay / Antakya"], ["Budget", "€30K+"], ["Award", "İlk Deneyler — 6th Istanbul Intl. Experimental Film Festival"], ["Selection", "Panorama — Intl. İzmir Short Film Festival"]],
      tone: ["#efe6e2", "#c4848a", "#e6d0b4"],
      link: "https://www.barandavutoglu.de/works-1-3/v/30-minute-bedtime-unwind-zgfew-9aj2a-2x4mx",
      video: { poster: "media/bengi/poster.jpg", preview: "media/bengi/preview.mp4", src: "media/bengi/full.mp4" }
    },
    {
      id: "lifeline", title: "Lifeline", series: "cinematic",
      type: { en: "Documentary, 20 min", de: "Dokumentarfilm, 20 Min." },
      role: "Production Supervisor",
      text: {
        en: "Documentary on a special programme by LC Waikiki supporting children in the earthquake-affected Hatay region through sport.",
        de: "Dokumentarfilm über ein Sonderprogramm von LC Waikiki, das Kinder in der vom Erdbeben betroffenen Region Hatay durch Sport unterstützt."
      },
      facts: [["Producer", "FOK Productions"], ["Client", "LC Waikiki"], ["Region", "Hatay"], ["Programme", "€70K+"]],
      tone: ["#ede7e3", "#b07d86", "#e9dcc6"],
      link: "https://www.barandavutoglu.de/works-1-3/v/5-tips-for-beginners-ygxdc-65axm-pnthf",
      video: { poster: "media/lifeline/poster.jpg", preview: "media/lifeline/preview.mp4", src: "media/lifeline/full.mp4" }
    },
    {
      id: "ozan-tekin", title: "Ozan Tekin", series: "cinematic",
      type: { en: "Music video", de: "Musikvideo" },
      role: "Production Supervisor",
      text: {
        en: "Pre- and post-production and locations for the music video.",
        de: "Pre- und Postproduktion sowie Locations für das Musikvideo."
      },
      facts: [["Producer", "FOK Productions"], ["Artist", "Ozan Tekin"], ["Views", "10K+"]],
      tone: ["#ece4e1", "#7d3a45", "#e7cdb7"],
      link: "https://www.barandavutoglu.de/works-1-3/v/ozan-tekin-music-video",
      video: { poster: "media/ozan-tekin/poster.jpg", preview: "media/ozan-tekin/preview.mp4", src: "media/ozan-tekin/full.mp4" }
    },
    {
      id: "cavlas", title: "Cavlas", series: "cinematic",
      type: { en: "Music video", de: "Musikvideo" },
      role: "Executive Producer",
      text: {
        en: "Music video for Cavlas, a rock band from Istanbul. Executive producer, from concept to delivery on a €5K budget.",
        de: "Musikvideo für Cavlas, eine Rockband aus Istanbul. Executive Producer, vom Konzept bis zur Abgabe, mit einem Budget von €5K."
      },
      facts: [["Artist", "Cavlas — rock band, Istanbul"], ["Budget", "€5K"]],
      tone: ["#ebe4e2", "#8a3a44", "#d9cfc6"],
      video: { poster: "media/cavlas/poster.jpg", preview: "media/cavlas/preview.mp4", src: "media/cavlas/full.mp4" }
    },
    {
      id: "mubi-tuborg", title: "Mubi × Tuborg", series: "motion",
      type: { en: "Motion / animation", de: "Motion / Animation" },
      role: "Production Supervisor",
      text: {
        en: "Handled brand communication and was the production link between the brand and the animation team, guiding each piece through revisions to final delivery.",
        de: "Markenkommunikation und Bindeglied zwischen Marke und Animationsteam: jedes Stück durch die Revisionen bis zur finalen Abgabe geführt."
      },
      facts: [["Producer", "FOK Productions"], ["Agency", "Planner.Co"], ["Client", "Mubi · Tuborg"]],
      tone: ["#ece5e7", "#9e5d6b", "#ecd5c8"],
      link: "https://www.barandavutoglu.de/works-1-3/v/tips-for-better-focus-pmwhb-bpkt6-dczlp",
      video: { poster: "media/mubi-tuborg/poster.jpg", preview: "media/mubi-tuborg/preview.mp4", src: "media/mubi-tuborg/full.mp4" }
    },
    {
      id: "nivogo", title: "Nivogo", series: "commercial",
      type: { en: "TV commercial", de: "TV-Spot" },
      role: "Production Supervisor",
      text: {
        en: "TV spot for Turkey’s first and largest circular fashion and renewal venture. Managed location and cast coordination, pre- and post-production and the full on-set production.",
        de: "TV-Spot für das erste und größte Circular-Fashion- und Renewal-Unternehmen der Türkei. Location- und Cast-Koordination, Pre- und Postproduktion und die komplette Produktion am Set."
      },
      facts: [["Producer", "FOK Productions"], ["Agency", "Planner.Co"], ["Client", "Nivogo"], ["Scope", "Locations · Cast · Pre/Post · On-set"]],
      tone: ["#f0e8e3", "#d49c8f", "#dcc7cb"],
      link: "https://www.barandavutoglu.de/works-1-3/v/practicing-mindfulness-w8lwn-rbz8f-nxlsj",
      video: { poster: "media/nivogo/poster.jpg", preview: "media/nivogo/preview.mp4", src: "media/nivogo/full.mp4" }
    },
    {
      id: "philips", title: "Philips — Istanbul Coffee Festival", series: "commercial",
      type: { en: "Photo & video production", de: "Foto- & Videoproduktion" },
      role: "Production Supervisor",
      text: {
        en: "Led the photo and video team for Philips at the festival, coordinated with the brand and ran the operation.",
        de: "Leitung des Foto- und Videoteams für Philips auf dem Festival, Abstimmung mit der Marke und Organisation vor Ort."
      },
      facts: [["Producer", "FOK Productions"], ["Agency", "Planner.Co"], ["Client", "Philips"], ["Event", "Istanbul Coffee Festival"]],
      tone: ["#efe7e1", "#c99a7e", "#e2d1d3"],
      link: "https://www.barandavutoglu.de/works-1-3/v/philips-istanbul-coffee-festival",
      video: { poster: "media/philips/poster.jpg", preview: "media/philips/preview.mp4", src: "media/philips/full.mp4" }
    },
    {
      id: "adidas-besiktas", title: "Adidas × Beşiktaş", series: "commercial",
      type: { en: "Social / Reels", de: "Social / Reels" },
      role: "Production Supervisor",
      text: {
        en: "Produced a Reels video for the collaboration, from planning to delivery, on a lean single-camera shoot.",
        de: "Reels-Video für die Kollaboration produziert, von der Planung bis zur Abgabe, als schlanker Ein-Kamera-Dreh."
      },
      facts: [["Producer", "FOK Productions"], ["Agency", "Planner.Co"], ["Client", "Adidas · Beşiktaş"]],
      tone: ["#ebe7e5", "#8e5a63", "#ddd2c4"],
      link: "https://www.barandavutoglu.de/works-1-3/v/adidas-x-beikta",
      video: { poster: "media/adidas-besiktas/poster.jpg", preview: "media/adidas-besiktas/preview.mp4", src: "media/adidas-besiktas/full.mp4", vertical: true }
    },
    {
      id: "barbie-toyzz", title: "Barbie × Toyzz Shop", series: "commercial",
      type: { en: "Brand campaign", de: "Markenkampagne" },
      role: "Production Supervisor",
      text: {
        en: "Supervised production from planning to delivery and handled cast communication.",
        de: "Produktion von der Planung bis zur Abgabe betreut, Kommunikation mit dem Cast."
      },
      facts: [["Producer", "FOK Productions"], ["Agency", "Planner.Co"], ["Client", "Barbie · Toyzz Shop"]],
      tone: ["#f1e6e6", "#e0a3aa", "#e8d8c3"],
      link: "https://www.barandavutoglu.de/works-1-3/v/barbie-x-toyzz-shop",
      video: { poster: "media/barbie-toyzz/poster.jpg", preview: "media/barbie-toyzz/preview.mp4", src: "media/barbie-toyzz/full.mp4", vertical: true }
    },
    {
      id: "decathlon", title: "Decathlon in the City", series: "commercial",
      type: { en: "Brand campaign", de: "Markenkampagne" },
      role: "Production Supervisor",
      text: {
        en: "Managed the full production from pre to post. Coordinated cast and brand communication and led the shooting crew.",
        de: "Gesamte Produktion von Pre bis Post verantwortet. Cast- und Markenkommunikation koordiniert, Drehteam geleitet."
      },
      facts: [["Producer", "FOK Productions"], ["Agency", "Planner.Co"], ["Client", "Decathlon"]],
      tone: ["#ede8e4", "#b8766f", "#d9cfd3"],
      link: "https://www.barandavutoglu.de/works-1-3/v/decathlon",
      video: { poster: "media/decathlon/poster.jpg", preview: "media/decathlon/preview.mp4", src: "media/decathlon/full.mp4" }
    },
    {
      id: "broken-reflections", title: "Broken Reflections", series: "cinematic",
      type: { en: "Short film, 1 min", de: "Kurzfilm, 1 Min." },
      role: "Producer / Director",
      text: {
        en: "A one-minute short about the effects of the earthquake. Written, produced and directed; submitted to festivals.",
        de: "Ein einminütiger Kurzfilm über die Folgen des Erdbebens. Produziert und inszeniert; bei Festivals eingereicht."
      },
      facts: [["Status", "Festival submission"]],
      tone: ["#e9e5e5", "#8f6b72", "#dfd0c9"],
      link: "https://www.barandavutoglu.de/works-1-3/v/broken-reflections",
      video: { poster: "media/broken-reflections/poster.jpg", preview: "media/broken-reflections/preview.mp4", src: "media/broken-reflections/full.mp4" }
    },
    {
      id: "decathlon-motion", title: "Decathlon Limits", series: "motion",
      type: { en: "Motion / animation", de: "Motion / Animation" },
      role: "Production Supervisor",
      text: {
        en: "Brand communication and the production link between the brand and the animation team, through revisions to final delivery.",
        de: "Markenkommunikation und Bindeglied zwischen Marke und Animationsteam, durch die Revisionen bis zur Abgabe."
      },
      facts: [["Producer", "FOK Productions"], ["Agency", "Planner.Co"], ["Client", "Decathlon"]],
      tone: ["#eee7e3", "#c48a7a", "#d8cdd6"],
      link: "https://www.barandavutoglu.de/works-1-3/v/decathlonnn",
      video: { poster: "media/decathlon-motion/poster.jpg", preview: "media/decathlon-motion/preview.mp4", src: "media/decathlon-motion/full.mp4" }
    }
  ],

  /* ---- KOF PROJECT ---- */
  kof: {
    years: "2022 — 2026",
    youtube: "https://www.youtube.com/@kof.project",
    instagram: "https://www.instagram.com/kofproject/",
    videos: [
      { id: "kof-mahalle-mix", title: "Mahalle Mix — 1/3", who: "Olmeca — Pernod Ricard",
        type: { en: "Neighbourhood mix series", de: "Neighbourhood-Mix-Serie" },
        text: { en: "Episode one of the three-part mix series produced for Olmeca.", de: "Folge eins der dreiteiligen Mix-Serie für Olmeca." } },
      { id: "kof-instore", title: "In-Store Sessions — 1/2", who: "Analog Kültür",
        type: { en: "Live session", de: "Live-Session" },
        text: { en: "DJ sets recorded inside the Analog Kültür record store.", de: "DJ-Sets, aufgenommen im Plattenladen Analog Kültür." } },
      { id: "kof-garden", title: "Garden Sessions", who: "KOF Project",
        type: { en: "Outdoor session", de: "Outdoor-Session" },
        text: { en: "Open-air DJ sets recorded in a garden.", de: "Open-Air-DJ-Sets, aufgenommen in einem Garten." } }
    ],
    stats: [
      { value: 4,   suffix: "",  label: { en: "Years", de: "Jahre" } },
      { value: 300, suffix: "+", label: { en: "Artists curated & managed", de: "Artists kuratiert & betreut" } },
      { value: 266, suffix: "",  label: { en: "Videos on YouTube", de: "Videos auf YouTube" } },
      { value: 50,  prefix: "€", suffix: "K+", label: { en: "Mix series for Olmeca", de: "Mix-Serie für Olmeca" } }
    ],
    highlights: [
      { what: "Mahalle Mix", who: "Olmeca — Pernod Ricard",
        en: "Three-part neighbourhood mix series, produced end to end. Valued at €50K+.",
        de: "Dreiteilige Neighbourhood-Mix-Serie, komplett produziert. Wert: €50K+." },
      { what: { en: "Main sponsor 2025", de: "Hauptsponsor 2025" }, who: "Olmeca — via The Others Agency",
        en: "A recurring monthly partnership. 20+ DJ sets booked for Olmeca-sponsored events.",
        de: "Monatliche Partnerschaft. 20+ DJ-Sets für Olmeca-Events gebucht." },
      { what: { en: "Bookings, Video Production & Commercial Events", de: "Bookings, Videoproduktion & Commercial Events" }, who: "Olmeca · Ballantine’s · Efes",
        en: "Curation, DJ booking and video production for brand and hospitality events.",
        de: "Kuration, DJ-Booking und Videoproduktion für Brand- und Hospitality-Events." },
      { what: "Sıra Nights", who: "Şahika",
        en: "An event series produced by KOF.",
        de: "Eine von KOF produzierte Eventreihe." },
      { what: { en: "KOF Stage", de: "KOF Stage" }, who: "Istanbul Coffee Festival",
        en: "A stage programmed by KOF at the festival.",
        de: "Eine von KOF kuratierte Bühne auf dem Festival." },
      { what: "In-Store Sessions", who: "Analog Kültür",
        en: "Live sessions produced inside the record store.",
        de: "Live-Sessions, produziert im Plattenladen." },
      { what: "KOF × Berlin", who: "Zemin Berlin",
        en: "First KOF event in Berlin.",
        de: "Erstes KOF-Event in Berlin." }
    ],
    brands: ["Pernod Ricard", "Olmeca", "The Others Agency", "Planner.Co", "Nebula Agency", "Soho House Istanbul", "Grand Hyatt", "Istanbul Coffee Festival", "Analog Kültür", "Kahve Dünyası", "Zemin Berlin"]
  },

  /* ---- NOW: What Tempo? ---- */
  now: {
    title: "What Tempo?",
    episode: "ep.01 — soft affair",
    date: "2026-12-15T18:00:00+01:00",
    time: "18:00 – 00:00",
    venue: "Secret Location",
    exhibition: ["Angel Schneider-Reuter", "Elly Pugh", "Elizaveta Bogachova", "Deniz Cınbıl", "Petra Huberova", "Selin Tahtakılıç"],
    djs: ["NicoFiftyfour", "Ima b2b Ossios"],
    link: "https://luma.com/qx7m9acf"
  },

  /* ---- SERVICES ---- */
  services: {
    en: ["Creative Strategy & Concept Development", "Project & Production Management", "Video & Content Production", "Event & Experience Production", "Location Scouting & Curation", "Artist Booking & Talent Relations", "Brand Partnerships & Sponsorship Management"],
    de: ["Kreativstrategie & Konzeptentwicklung", "Projekt- & Produktionsmanagement", "Video- & Content-Produktion", "Event- & Experience-Produktion", "Location-Scouting & Kuration", "Artist-Booking & Talent Relations", "Brand-Partnerschaften & Sponsoring-Management"]
  },

  /* ---- CV ---- */
  cv: {
    /* Each entry: years, title, role, place, a one-line summary (en/de),
       optional `points` (duties, en/de lists) and `projects` (selected work). */
    experience: [
      { years: "2026 —", title: "What Tempo?", role: { en: "Creator & Producer", de: "Creator & Producer" }, place: "Berlin",
        en: "Conceived and produce a Berlin series pairing a mini exhibition with a listening session. Ep.01: nine artists, curated by Lory Stefl; I own concept, partners, budget and production.",
        de: "Konzipiert und produziert: eine Berliner Reihe aus Mini-Ausstellung und Listening-Session. Ep.01: neun Artists, kuratiert von Lory Stefl; Konzept, Partner, Budget und Produktion liegen bei mir." },
      { years: "2022 — 2026", title: "KOF Project", role: { en: "Founder / Creative Director", de: "Gründer / Creative Director" }, place: "Istanbul",
        en: "Founded and led Istanbul’s first independent electronic music platform for four years: strategy, team, partnerships and P&L.",
        de: "Istanbuls erste unabhängige Plattform für elektronische Musik gegründet und vier Jahre geleitet: Strategie, Team, Partnerschaften und Budgetverantwortung." ,
        points: {
          en: [
            "Secured Olmeca (Pernod Ricard) as 2025 main sponsor via The Others Agency and ran the partnership monthly: 20+ DJ sets booked and delivered for sponsored events",
            "Executive-produced the three-part Mahalle Mix series for Olmeca, €50K+: concept, crew, locations, artists and delivery under one budget",
            "Built and led the team across booking, video, concept and events; set priorities, hired freelancers and signed off every release",
            "Curated and managed 300+ artists; built a 266-set YouTube archive that became the reference for the city’s electronic scene",
            "Delivered bookings, video and commercial events for Olmeca, Ballantine’s and Efes; DJ curation for Soho House Istanbul and Grand Hyatt",
            "Launched formats with partners: KOF stage at Istanbul Coffee Festival, in-store sessions at Analog Kültür, Sıra Nights, and the first KOF night in Berlin",
            "Full commercial ownership: pitches, budgets, artist fees, contracts and timelines"
          ],
          de: [
            "Olmeca (Pernod Ricard) über The Others Agency als Hauptsponsor 2025 gewonnen und die Partnerschaft monatlich geführt: 20+ DJ-Sets für Sponsoren-Events gebucht und umgesetzt",
            "Die dreiteilige Mahalle-Mix-Serie für Olmeca als Executive Producer verantwortet, €50K+: Konzept, Crew, Locations, Artists und Abgabe in einem Budget",
            "Team für Booking, Video, Konzept und Events aufgebaut und geleitet; Prioritäten gesetzt, Freelancer engagiert, jede Veröffentlichung freigegeben",
            "300+ Artists kuratiert und betreut; ein Archiv aus 266 Sets auf YouTube aufgebaut, die Referenz für die elektronische Szene der Stadt",
            "Bookings, Video und Commercial Events für Olmeca, Ballantine’s und Efes umgesetzt; DJ-Kuration für Soho House Istanbul und Grand Hyatt",
            "Formate mit Partnern gestartet: KOF-Bühne beim Istanbul Coffee Festival, In-Store-Sessions bei Analog Kültür, Sıra Nights und die erste KOF-Nacht in Berlin",
            "Volle kaufmännische Verantwortung: Pitches, Budgets, Artist-Gagen, Verträge und Zeitpläne"
          ]
        } },
      { years: "2021 — 2026", title: "FOK Productions", role: { en: "Production Supervisor", de: "Production Supervisor" }, place: "Istanbul",
        en: "Led productions end to end across short film, documentary, commercials, music videos and digital content, from first brief to final delivery.",
        de: "Produktionen von Anfang bis Ende geleitet: Kurzfilm, Dokumentarfilm, Werbung, Musikvideos und digitale Inhalte, vom ersten Briefing bis zur finalen Abgabe.",
        points: {
          en: [
            "Managed budgets up to €70K+ (Lifeline, documentary programme for LC Waikiki) and €30K+ (Ben-gi, award-winning short film)",
            "Wrote the proposals, treatments and cost estimates behind agency pitches, mostly with Planner.Co, for Adidas, Philips, Decathlon and Mubi × Tuborg",
            "Built and led a freelance crew for each production; owned schedule, logistics and on-set decisions",
            "Single point of contact for agencies and clients from first call to final cut; Executive Producer on the Cavlas music video"
          ],
          de: [
            "Budgets bis €70K+ (Lifeline, Dokumentarprogramm für LC Waikiki) und €30K+ (Ben-gi, preisgekrönter Kurzfilm) verantwortet",
            "Angebote, Treatments und Kalkulationen für Agentur-Pitches erstellt, meist mit Planner.Co, für Adidas, Philips, Decathlon und Mubi × Tuborg",
            "Für jede Produktion eine Freelance-Crew zusammengestellt und geführt; verantwortlich für Zeitplan, Logistik und Entscheidungen am Set",
            "Zentraler Ansprechpartner für Agenturen und Kund*innen vom ersten Call bis zum finalen Schnitt; Executive Producer beim Musikvideo von Cavlas"
          ]
        },
        projects: ["Ben-gi", "Lifeline", "Ozan Tekin — “Life Blooms In Concrete”", "Mubi × Tuborg", "Nivogo", "Philips", "Adidas × Beşiktaş", "Barbie × Toyzz Shop", "Decathlon", "Doğruluk Payı — “How to Calculate Unemployment?”", "Denebunu Awards"] },
      { years: "2019 — 2021", title: "Geometric Event Solutions", role: { en: "Project Manager", de: "Projektmanager" }, place: "Istanbul",
        en: "Owned brand events and campaigns from marketing plan to post-event report.",
        de: "Brand-Events und Kampagnen verantwortet, vom Marketingplan bis zum Abschlussbericht.",
        points: {
          en: [
            "Ran brand activations and campaigns for clients including Nike, from plan and budget to on-site delivery",
            "Directed art direction and design suppliers to brief, brand guidelines and deadline",
            "Led post-event reviews with clients and turned the results into the next brief"
          ],
          de: [
            "Brand-Aktivierungen und Kampagnen für Kunden wie Nike umgesetzt, von Plan und Budget bis zur Umsetzung vor Ort",
            "Art Direction und Design-Dienstleister nach Briefing, Markenrichtlinien und Deadline gesteuert",
            "Nachbereitung mit Kund*innen geleitet und die Ergebnisse in das nächste Briefing überführt"
          ]
        },
        projects: ["Nike — Hope Alkazar × Esra Gülmen", "Blok Maçka", "Crossfingers × Piknik Works", "Calling Mag", "Chillout Festival"] }
    ],
    awards: {
      en: ["Best Creative Networking CEO 2023, Turkey — Middle East CEO of the Year Awards, MEA Markets", "“İlk Deneyler” award — 6th Istanbul Intl. Experimental Film Festival (Ben-gi)", "Panorama selection — Intl. İzmir Short Film Festival (Ben-gi)"],
      de: ["Best Creative Networking CEO 2023, Türkei — Middle East CEO of the Year Awards, MEA Markets", "„İlk Deneyler“-Preis — 6. Istanbul Intl. Experimental Film Festival (Ben-gi)", "Panorama-Auswahl — Intl. İzmir Short Film Festival (Ben-gi)"]
    },
    music: { title: "Baroć", years: "2019 —", role: { en: "DJ & Music Producer", de: "DJ & Music Producer" }, place: "Istanbul / Berlin" },
    tools: ["Adobe Photoshop", "Adobe Premiere Pro", "Ableton Live", "Canva", "Edits", "Microsoft Excel", "Claude Code — AI agents & automation"],
    languages: {
      en: ["Turkish — native", "English — C1", "German — A2", "Arabic — A2"],
      de: ["Türkisch — Muttersprache", "Englisch — C1", "Deutsch — A2", "Arabisch — A2"]
    }
  },

  /* ---- VINYL: the little record on the intro. Tap = one of these, shuffled. From Baroć's Jazzoć 2 + Jazzoć 3 crates.
     url = a direct YouTube link; otherwise it opens a YouTube search for q (or artist + title). ---- */
  vinyl: {
    tracks: [
      { a: "Ahmed Malek", t: "Maya" },
      { a: "Akalé Wubé", t: "Kidus à Cent Dix" },
      { a: "Al Massrieen", t: "Betebki Leh" },
      { a: "Al Massrieen", t: "Men Awel Deqiqa" },
      { a: "Al Massrieen", t: "Sah" },
      { a: "Ali Omar", t: "Love (500 Grams of Hashish)" },
      { a: "Alípio Martins", t: "Velho Zuza" },
      { a: "Antena", t: "Bye Bye Papaye" },
      { a: "Antena", t: "Camino Del Sol" },
      { a: "Antena", t: "Sissexa" },
      { a: "Archie James Cavanaugh", t: "Foolin’" },
      { a: "Mikail Geleyn", t: "Aynı (Edit)", q: "Aynı Mikail Geleyn Edit" },
      { a: "Daniel Forestal Et Sa Guitare", t: "Disques Debs International Vol. 1", q: "Daniel Forestal Et Sa Guitare" },
      { a: "Derya Yıldırım & Grup Şimşek", t: "Ayşe Halam Arıyor" },
      { a: "Derya Yıldırım & Grup Şimşek", t: "Bal" },
      { a: "Derya Yıldırım & Grup Şimşek", t: "Darıldım Darıldım" },
      { a: "Dhaima", t: "Don’t Feel No Way" },
      { a: "Dhaima", t: "Surrender" },
      { a: "Gabriels", t: "Remember Me (Discomack Edit)", q: "Discomack Gabriels Remember Me" },
      { a: "Sounds of Blackness", t: "Soul Holiday (Discomack Edit)", q: "Discomack Sounds of Blackness Soul Holiday" },
      { a: "DjeuhDjoah & Lieutenant Nicholson", t: "Tout le monde" },
      { a: "Fontaines D.C.", t: "A Hero’s Death" },
      { a: "Gaudi + Savona", t: "Chan Chan In Dub (ft. Buena Vista Social Club)" },
      { a: "Genesis Owusu", t: "Waitin’ On Ya" },
      { a: "Girma Bèyènè & Akalé Wubé", t: "Bèmèlkesh Aydèlèm" },
      { a: "Girma Bèyènè & Akalé Wubé", t: "Enkèn Yèlélèbesh" },
      { a: "Girma Bèyènè & Akalé Wubé", t: "Muziqawi Silt" },
      { a: "Guy Conquette", t: "Assez Fait Cancan" },
      { a: "Bay City Rollers", t: "Just a Little Love" },
      { a: "Koumbit", t: "Lagé Yo" },
      { a: "Kyle Krone", t: "Vanilla Sun" },
      { a: "Lamanite Generation", t: "Friendship Fire" },
      { a: "Lewis OfMan", t: "Siesta Freestyle (feat. Alicia Te Quiero)" },
      { a: "Mark Hawkins", t: "Time & Space" },
      { a: "Mo Kolours", t: "Kochirakoso" },
      { a: "Mo Kolours", t: "Magic Momentum" },
      { a: "Dennis Edwards", t: "Don’t Look Any Further (Perugino Edit)", q: "Perugino Dennis Edwards Don't look any further" },
      { a: "Pan Ron & Korn Phnao", t: "Pnhaeu Samnieng" },
      { a: "Popa", t: "Io Lei e Tu" },
      { a: "Roberto Carlos", t: "O Calhambeque" },
      { a: "Rupa", t: "Aaj Shanibar" },
      { a: "Rupa", t: "East West Shuffle" },
      { a: "PH feat. Stevie Wonder", t: "Edit", q: "PH Stevie Wonder edit" },
      { a: "The Bongo Hop", t: "L’Autre Quai" },
      { a: "Barry White & Stevie Wonder", t: "Take Me Away (Edit)", url: "https://youtu.be/bDycq1cCZzg" },
      { a: "The Emperor Machine", t: "S-S-S Single Bed" },
      { a: "Talking Heads", t: "This Must Be the Place (Naive Melody)" },
      { a: "Evinha", t: "Esperar Pra Ver" },
      { a: "Al Kent", t: "Nice To Be" },
      { a: "SB Editz", t: "Debbie Does Delay", q: "Jad & The Debbie Does Delay SB Editz" },
      { a: "Zohra", t: "Badala Zamana" },
      { a: "Freedom", t: "Vem var han" },
      { a: "Vulfmon", t: "Got To Be Mine" },
      { a: "Yves Simon", t: "Au pays des merveilles de Juliet" },
      { a: "Letta Mbulu", t: "Kilimanjaro" },
      { a: "Milton Hamilton", t: "We Have All The Time" },
      { a: "2raumwohnung", t: "Ich und Elaine (2raum Club)" },
      { a: "Delegation", t: "Oh Honey" },
      { a: "Blue Six", t: "I’ve Given Enough" },
      { a: "Culture Beat feat. Jo van Nelsen", t: "Der Erdbeermund" },
      { a: "Lisa Ono", t: "Bésame Mucho" },
      { a: "Micromecha", t: "On The Lookout" },
      { a: "Mr. Oizo & Phra", t: "Sylvie" },
      { a: "Music For Dreams", t: "Fühl Dich Frei (Basso’s Maxi Version)", q: "Music For Dreams Fühl Dich Frei Basso" },
      { a: "Oracle Sisters", t: "Blue Left Hand" },
      { a: "Pedro Mizutani & Skinshape", t: "Eu Pensei" },
      { a: "Sade", t: "Smooth Operator" },
      { a: "Sade", t: "The Sweetest Taboo" },
      { a: "Sade", t: "Paradise" },
      { a: "Sade", t: "Nothing Can Come Between Us" },
      { a: "Samba Touré", t: "Chiri Hari" },
      { a: "Soulstance feat. Lo Greco Bros", t: "Genesi" }
    ]
  },

  /* ---- INTERFACE TEXT ---- */
  i18n: {
    en: {
      "nav.info": "Info", "nav.work": "Work", "nav.kof": "KOF Project", "nav.now": "Now", "nav.cv": "CV", "nav.contact": "Contact", "nav.menu": "Menu", "nav.close": "Close",
      "intro.1": "Hey, it’s Baran, a Berlin-based",
      "intro.2": "Creative Producer", "intro.3": "Project Manager", "intro.4": "Below is a selection of productions I was part of.", "intro.5": "Always ready for what’s not on the call sheet.", "pass.band": "Crew · All areas",
      "vinyl.hint": "tap for a track", "vinyl.lbl": "Baroć recommends", "vinyl.listen": "Listen", "vinyl.next": "another one", "vinyl.aria": "Record: get a song recommendation",
      "work.all": "All", "work.title": "Works", "work.reel": "Showreel", "work.view": "View project", "work.watch": "Watch on current site",
      "p.close": "Close", "p.back": "Back", "p.prev": "Prev", "p.next": "Next", "p.pending": "Video coming soon", "p.role": "Role", "p.type": "Format",
      "kof.sub": "Founder / Creative Director · Istanbul",
      "kof.intro": "Istanbul’s first independent electronic music platform. I built it with my team in 2022, and for four years we archived the city’s electronic music, backed its artists and held a safe space for the scene, through artist booking, video and concept production, and events.",
      "kof.hl": "Selected", "kof.watch": "Watch", "kof.with": "Worked with", "kof.yt": "YouTube archive", "kof.ig": "Instagram",
      "now.lbl": "Now — Berlin", "now.role": "Creator & Producer", "now.curator": "Curator",
      "now.text": "A new series I’m producing in Berlin: a mini exhibition and a listening session in one evening. Nine artists in the first episode.",
      "now.exhibition": "Exhibition", "now.djs": "DJs", "now.date": "Date", "now.rsvp": "RSVP on Luma", "now.venue": "Venue",
      "now.in": "In {n} days", "now.tomorrow": "Tomorrow", "now.today": "Tonight", "now.past": "Past episode",
      "info.lbl": "Info",
      "info.1": "Creative producer & project manager with a background in Industrial Engineering, working for the creative scene.",
      "info.2": "I come from inside the scene: as Baroć, I’ve been DJing and producing music since 2019, so I live the culture I produce for. With KOF Project I curated and managed 300+ artists and ran brand collaborations with Pernod Ricard, Soho House Istanbul and Grand Hyatt. I’ve worked in production on short films, brand campaigns and music videos, including an award-winning short film.",
      "info.3": "Working with me means production from someone fully inside the culture, with the structure of a producer who delivers. Now based in Berlin, bringing the same approach to new cities, partners and cultural contexts.",
      "info.services": "Services",
      "cv.lbl": "CV", "cv.download": "Download CV (PDF)", "cv.exp": "Experience", "cv.skills": "Services", "cv.awards": "Awards & selections", "cv.clients": "Brands & partners", "cv.lang": "Languages", "cv.tools": "Tools", "cv.music": "Music", "cv.contact": "Contact",
      "contact.lbl": "For projects and requests", "contact.copy": "Copy address", "contact.copied": "Copied", "contact.time": "Berlin",
      "foot.imprint": "Impressum", "foot.privacy": "Datenschutz", "foot.top": "Back to top"
    },
    de: {
      "nav.info": "Info", "nav.work": "Arbeiten", "nav.kof": "KOF Project", "nav.now": "Jetzt", "nav.cv": "CV", "nav.contact": "Kontakt", "nav.menu": "Menü", "nav.close": "Schließen",
      "intro.1": "Hey, ich bin Baran, in Berlin als",
      "intro.2": "Creative Producer", "intro.3": "Projektmanager", "intro.4": "Unten eine Auswahl an Produktionen, an denen ich beteiligt war.", "intro.5": "Immer bereit für das, was nicht im Drehplan steht.", "pass.band": "Crew · Alle Bereiche",
      "vinyl.hint": "tipp für einen Track", "vinyl.lbl": "Baroć empfiehlt", "vinyl.listen": "Anhören", "vinyl.next": "noch einer", "vinyl.aria": "Platte: Song-Empfehlung",
      "work.all": "Alle", "work.title": "Arbeiten", "work.reel": "Showreel", "work.view": "Projekt ansehen", "work.watch": "Auf der aktuellen Seite ansehen",
      "p.close": "Schließen", "p.back": "Zurück", "p.prev": "Vorheriges", "p.next": "Weiter", "p.pending": "Video folgt", "p.role": "Rolle", "p.type": "Format",
      "kof.sub": "Gründer / Creative Director · Istanbul",
      "kof.intro": "Istanbuls erste unabhängige Plattform für elektronische Musik. 2022 mit meinem Team gegründet. Vier Jahre lang haben wir die elektronische Musik der Stadt archiviert, ihre Artists unterstützt und der Szene einen sicheren Raum gegeben, mit Artist-Booking, Video- und Konzeptproduktion und Events.",
      "kof.hl": "Auswahl", "kof.watch": "Ansehen", "kof.with": "Zusammenarbeit mit", "kof.yt": "YouTube-Archiv", "kof.ig": "Instagram",
      "now.lbl": "Jetzt — Berlin", "now.role": "Creator & Producer", "now.curator": "Kuration",
      "now.text": "Eine neue Reihe, die ich in Berlin produziere: eine Mini-Ausstellung und eine Listening Session an einem Abend. Neun Artists in der ersten Folge.",
      "now.exhibition": "Ausstellung", "now.djs": "DJs", "now.date": "Datum", "now.rsvp": "Anmelden auf Luma", "now.venue": "Ort",
      "now.in": "In {n} Tagen", "now.tomorrow": "Morgen", "now.today": "Heute Abend", "now.past": "Vergangene Folge",
      "info.lbl": "Info",
      "info.1": "Creative Producer & Projektmanager mit Hintergrund im Wirtschaftsingenieurwesen, tätig für die Kreativszene.",
      "info.2": "Ich komme aus der Szene: Als Baroć lege ich seit 2019 auf und produziere Musik, ich lebe also die Kultur, für die ich produziere. Mit KOF Project habe ich 300+ Artists kuratiert und betreut und Brand-Kollaborationen mit Pernod Ricard, Soho House Istanbul und Grand Hyatt umgesetzt. In der Produktion habe ich an Kurzfilmen, Kampagnen und Musikvideos gearbeitet, darunter ein preisgekrönter Kurzfilm.",
      "info.3": "Mit mir arbeiten heißt: Produktion von jemandem, der mitten in der Kultur steht, mit der Struktur eines Producers, der liefert. Jetzt in Berlin, mit demselben Ansatz für neue Städte, Partner und Kontexte.",
      "info.services": "Leistungen",
      "cv.lbl": "CV", "cv.download": "CV herunterladen (PDF)", "cv.exp": "Erfahrung", "cv.skills": "Leistungen", "cv.awards": "Preise & Auswahl", "cv.clients": "Marken & Partner", "cv.lang": "Sprachen", "cv.tools": "Tools", "cv.music": "Musik", "cv.contact": "Kontakt",
      "contact.lbl": "Für Projekte und Anfragen", "contact.copy": "Adresse kopieren", "contact.copied": "Kopiert", "contact.time": "Berlin",
      "foot.imprint": "Impressum", "foot.privacy": "Datenschutz", "foot.top": "Nach oben"
    }
  }
};
