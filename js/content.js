/* ------------------------------------------------------------------
   ALL TEXT LIVES HERE. Edit, save, refresh.
   MEDIA: which pictures and clips each project shows, in order.
   CONTENT: the words.
------------------------------------------------------------------- */
window.SHARED = {
  email: 'faramawy03@gmail.com',
  phones: [['01147738097', 'https://wa.me/201147738097'], ['01039930888', 'https://wa.me/201039930888']],
  timezone: 'Africa/Cairo',
  social: [['Instagram', 'https://www.instagram.com/_faramawy_/'], ['LinkedIn', 'https://www.linkedin.com/in/abdelrahman-el-faramawy-10a77a342/'], ['Vimeo', 'https://vimeo.com/showcase/12332339']],
  loaderPics: ['T6', 'M7', 'D25', 'P1'],
  lensPics: ['T6', 'D3', 'P5', 'H3', 'V4', 'Q2'],
  pilePics: ['D3', 'H2', 'T1', 'Q2', 'P8', 'D14', 'H5'],
  aboutPics: ['F4', 'F5', 'F11', 'F2'],
  menuPics: ['D25', 'V2a', 'P5', 'F8', 'F9'],
  archiveTiles: ['D14', 'H3', 'T5', 'P5', 'M2', 'Q1', 'V3', 'A1', 'D1', 'H1', 'P4', 'T8', 'F4', 'F10'],
  reel: 'tram-reel'
};
/* pos: which part of a tall cover stays in view. */
window.MEDIA = {
  'raml-tram': { cover: 'T6', alt: 'T1', picks: 'T1 T11 T13', rest: 'T4 T5 T2 T3 T8 T10 T9 T12 T7 T14', clips: [['tram-film', 'T8', 'sound', 'tram-reel']] },
  maad: { cover: 'M7', alt: 'M2', picks: 'M10 M8', steps: 'M1 M2 M3 M4', clips: [['maad-word', 'M7']], rest: 'M5 M9 M13 M11 M6 M12' },
  darak: { cover: 'D25', alt: 'D3', pos: '50% 56%', picks: 'D3 D8', steps: 'D38 D39 D40 D41 D43 D44', rest: 'D11 D18 D27 D1 D5 D7 D19 D24 D14 D4 D13 D28 D9 D15 D22 D17 D12 D26 D29 D30 D31 D34 D23 D2 D36 D21 D6 D10 D16 D20 D32 D33 D35 D37 D42' },
  mahabah: { cover: 'H0', alt: 'H1', picks: 'H1 H2 H3', rest: 'H5 H4 H6 H9 H10 H7 H8 H11' },
  'park-side': { cover: 'P1', alt: 'P8', picks: 'P5 P8 P4', rest: 'P2 P3 P6 P7 P9 P10 P11' },
  made: { cover: 'A5', alt: 'A1', picks: 'A9 A1', steps: 'A6 A7 A8 A11', clips: [['made-mark', 'A5']], rest: 'A2 A3 A4 A10 A12 A13' },
  'quick-power': { cover: 'Q3', alt: 'Q2', pos: '50% 46%', picks: 'Q2 Q1 Q4', rest: '' }
};
/* His own order. Each opens on Vimeo. */
/* Pictures that roll while the film is on screen, then its Vimeo number. */
window.FILMS = [['V1 V1a V1b V1c', '1210967619'], ['V2a V2 V2b', '1212968235'], ['V3 V3a', '1212968216'], ['V4 V4a V4b V4c', '1212968222'], ['V5 V5a V5b V5c', '1212970803'], ['V6', '1212968431'], ['V7', '1212968549'], ['V8', '1212968231'], ['V9', '1212971585']];

window.CONTENT = {
  name: 'Faramawy', full: 'Abdelrahman El-Faramawy', dir: 'ltr',
  tagline: 'I make things people come back to.',
  menu: [['work', 'Work'], ['films', 'Films'], ['services', 'Services'], ['about', 'About'], ['contact', 'Contact']],
  ui: { work: 'Work', all: 'All work', selected: ['Selected', 'Work'], services: 'Services', more: 'Read more', contact: 'Contact', menu: 'Menu', close: 'Close', views: ['Grid', 'Gallery', 'List'], year: 'Year', project: 'Project', category: 'Category',
    intro: 'The project', role: 'My part', did: 'What I did', before: 'Before', made: 'What we did', stays: 'What stays', steps: 'How it got there', rest: 'The rest of it', next: 'Next project', matters: 'Picked up on the way', touch: 'Get in touch.', caps: 'What it covers', see: 'See it in', talk: 'Start a conversation', top: 'Back to top', view: 'View project', drag: 'Drag', archive: 'Archive',
    films: 'Films', filmsAll: 'All films', watch: 'Watch on Vimeo', dock: 'Have a story?', dockGo: 'WhatsApp me',
    first: 'First name', last: 'Last name', email: 'Email', subject: 'Subject', message: 'Message', send: 'Write the email', whats: 'Or on WhatsApp',
    bad: 'Please fill in the marked fields.', sent: 'Your mail app should open with the message ready to send. If it does not, write to', hello: 'Hello' },
  home: {
    lines: ['I make *', 'people come', 'back to'], words: ['names', 'films', 'brands', 'places'],
    left: 'Abdelrahman El-Faramawy, creative director', right: 'A poet who picked up a camera, then a team',
    intro: ['Messy desk,', 'clear direction'], introText: 'Raml Tram, Alexandria, 2026. Shot from inside the fence.',
    statement: 'A good line gets read twice. A good place gets a second visit. I look for the reason people return, and I build the whole thing on it.',
    notes: [['The poet', 'I hear a name before I see it. If it does not sound right out loud, it goes.'], ['The engineer', 'Every idea has to carry weight. I ask what holds it up before I ask what it looks like.']],
    noteLink: 'How I got here',
    filmsLine: 'Written, shot and cut, sometimes all by the same pair of hands.',
    recognition: 'Rooms I learned in.', recognitionNotes: ['Control rooms, edit suites, building sites. Since 2021.'],
    awards: ['UNFCCC Secretariat, Master Control Room, COP27', 'Creative Director, since 2025', 'Nabra E, Kuwait', 'PIMX, Dubai', 'Brain Buzz', 'GMind', 'Civil Engineering, Alexandria University']
  },
  projects: [
    { slug: 'raml-tram', name: 'Raml Tram', tags: 'Documentary film · Photography', cat: 'Film', year: '2026, ongoing',
      line: 'The tram will be back. I film the wait.',
      intro: 'The visual record of the Raml Tram works in Alexandria. Chapter one runs from Bolkly to Ibrahimia.',
      role: 'Director, camera and edit. For the Ministry of Transport and the National Authority for Tunnels, through the company that markets the project.',
      did: ['Direction', 'Filming', 'Photography', 'Editing', 'Titles'],
      before: 'Alexandria remembers the old tram and is waiting for the new one. In between there is mud, steel and a lot of early mornings, and nobody keeps those.',
      made: 'So I went inside the fence. I look for the hand on the lever, the man reading the level, the sparks at noon. One day someone will ask how it was built, and there will be something to show them.',
      stays: 'The city gets its tram. The people who built it get their picture.', clips: ['Chapter one, with sound.'] },
    { slug: 'maad', name: 'Ma’ad', tags: 'Naming · Identity direction', cat: 'Naming', year: '2026',
      line: 'A name about return, drawn as a letter that returns.',
      intro: 'A residential project in Makkah, for the Saudi developer Balance.', role: 'Creative direction and naming. Identity designed with the VII29 team.',
      did: ['Naming', 'Creative direction', 'Identity direction', 'Motion direction'],
      before: 'It was called Jiwar. A fine word, and you can find it on a building in almost any city. Makkah is a place people ache to go back to. The name had to know that.',
      made: 'I closed the list of names and opened the script. Thuluth, the hand on the cloth of the Kaaba, took me to the Quran, and the word was already there, in a promise of return (Al-Qasas, 85).',
      stays: 'One letter. It leaves, turns, and comes home.',
      steps: ['First try. The whole name in Thuluth, measured in dots.', 'Then one letter alone. The Meem goes down, turns, and comes back up.', 'The reason behind it: every road leads here.', 'Drawn clean, with the size it can never go below.'], clips: ['The name, writing itself.'] },
    { slug: 'darak', name: 'Darak', tags: 'Campaign · Rebranding · Film treatment', cat: 'Campaign', year: '2026',
      line: 'Part of the building was missing. We drew it.',
      intro: 'An Egyptian developer. Rebranding, a launch campaign, and a brand film on paper.', role: 'Creative direction and the director’s treatment, with the VII29 team. Outdoor and print images are mockups.',
      did: ['Rebranding', 'Launch campaign', 'Creative direction', 'Director’s treatment', 'Events'],
      before: 'Property ads show you the finished picture while you stand in front of bare concrete. People notice.',
      made: 'We left the concrete as it was and drew the rest over it in white. Then a line for summer: the way we loved it. Then a film where every door opens on a home you once lived in: the beach house, the family flat, the first place of your own, the room abroad.',
      stays: 'You move out of a home. It never quite moves out of you.',
      steps: ['The treatment opens with a chair, a microphone and why I want to tell this.', 'Summer home. Salt, watermelon, wet feet.', 'Home abroad. The same boy, colder light.', 'Home, together.', 'The camera stays at the door, like someone unsure whether to come in.', 'The light warms up as he gets closer to home.'] },
    { slug: 'mahabah', name: 'Mahabah', tags: 'Campaign · Content', cat: 'Campaign', year: '2026',
      line: 'You can’t see a scent. You can’t smell an ad.',
      intro: 'A Saudi house of oud and perfume.', role: 'Creative direction of the campaign and content, with the VII29 team. The brand identity is not my work.',
      did: ['Campaign direction', 'Content direction', 'Art direction'],
      before: 'So what do you put in the picture? Most perfume brands put a bottle and a pretty face.',
      made: 'We put the person who just walked past. A hand on the banister. A car door left open. A bag on an empty seat. You never see his face, and you know exactly who he is. The line says it: your presence has mahabah, the quiet kind of awe.',
      stays: 'He leaves. The room still smells of him.' },
    { slug: 'park-side', name: 'Park Side', tags: 'Naming · Brand identity', cat: 'Brand', year: '2026',
      line: 'Curtain first. Building second.',
      intro: 'A residence in Riyadh. Architecture ready, investors waiting.', role: 'Creative direction, with the VII29 team. Images are from the brand guidelines.',
      did: ['Naming', 'Creative direction', 'Brand identity', 'Investor presentation'],
      before: 'Four days. Drawings on the table, no name, no brand, and a meeting that would not move.',
      made: 'We treated it like opening night. A number you can say to a driver, 52. A burgundy curtain. A key on a velvet cushion. By the time the investors saw the building, they had already been let in.',
      stays: 'Say it once: 52. You will remember it tomorrow.' },
    { slug: 'made', name: 'Made', tags: 'Rebranding', cat: 'Brand', year: '2026',
      line: 'A square with a piece missing. The piece is the product.',
      intro: 'Made assesses, trains and places accountants.', role: 'Creative direction, with the VII29 team. Images are from the rebranding pitch.',
      did: ['Rebranding', 'Creative direction', 'Digital and offline marketing'],
      before: 'A company needs an accountant. The recruiter sends whoever is free. A few months later, the search starts again.',
      made: 'Made sends the one that fits. So we drew exactly that: a square with a gap, and the small square that belongs in it. The same two shapes build the posters, the walls and the screens.',
      stays: 'Look at it once and your hand wants to finish it.',
      steps: ['What Made does, in four words.', 'One unit, and the piece that completes it.', 'Every edge sits on a grid.', 'The gap can hold anything. It is still Made.'], clips: ['The missing piece, moving.'] },
    { slug: 'quick-power', name: 'Quick Power', tags: 'Brand identity · Website', cat: 'Brand', year: '2026',
      line: 'Down, up, and down again.',
      intro: 'Petroleum services: fuel delivery, station setup, soil testing.', role: 'Creative direction for the brand and website, with the VII29 team. Images are mockups.',
      did: ['Creative direction', 'Brand identity', 'Website direction', 'Social media direction'],
      before: 'Trucks, stations, laboratories. Three jobs that look like three companies.',
      made: 'We watched the pump. It goes down, comes up, and never gets bored of it. That stroke became the mark, and everything else follows its rhythm.',
      stays: 'The same movement every day, from the well to the road.' }
  ],
  films: [
    ['AZUR x Darak', 'The day two companies became one story.', '1:00'], ['Ittihad SC x Afsha', 'You know who it is before the light comes on.', '0:40'], ['LAMAR Farm', 'A morning at the farm, at a child’s height.', '1:30'], ['Duleec', 'Egyptian hands, close enough to hear them.', '0:49'], ['Al Asdekaa', 'A new branch opens its doors in Sheikh Zayed.', '0:53'],
    ['Oryka Resort', 'Ethiopia', ''], ['Jawhara Square', 'Saudi Arabia', ''], ['Bushair Resort', 'Oman', ''], ['Architecture showreel', '2025', '']],
  services: {
    title: ['What I', 'can do'], label: 'For brands, developers, and anyone with something worth saying twice', intro: 'Bring me the story, even if it is still a mess. That is usually the best time.',
    items: [
      { name: 'Creative Direction', short: 'One idea everyone in the room can repeat.', img: 'D3', label: 'The idea and the people', body: ['I find the idea, say it in one line, and lead the designers, writers and crew who make it real.', 'I stay until it is out. If something is not working, you hear it from me early.'], list: ['Concept', 'Campaigns', 'Art direction', 'Team leadership', 'Presentation'], project: 2 },
      { name: 'Naming & Writing', short: 'Names you say once and keep.', img: 'M2', label: 'Where I started', body: ['I came from poetry, so I listen to a word before I look at it.', 'The story comes first. The name comes out of it.'], list: ['Naming', 'Taglines', 'Brand story', 'Scripts', 'Arabic and English'], project: 1 },
      { name: 'Brand Identity', short: 'I direct it, designers draw it, and it all comes from one idea.', img: 'P4', label: 'The look that holds the story', body: ['The mark, the type and the colour should all be answers to the same question.', 'We try it on real things before anyone signs.'], list: ['Identity direction', 'Rebranding', 'Guidelines', 'Launch material'], project: 4 },
      { name: 'Film', short: 'Treatment, camera, edit. A full crew, or just me.', img: 'V4', label: 'From the page to the cut', body: ['I write the treatment, I direct it, and when it needs me I shoot it and cut it.', 'Resorts, farms, factories, football and building sites, in Egypt and abroad.'], list: ['Director’s treatment', 'Directing', 'Shooting and lighting', 'Editing', 'Documentary'], project: 0 }
    ],
    processTitle: ['How we', 'get there'],
    process: [['You talk.', 'I listen for the thing you say by accident. It is usually the brief.'], ['I disappear.', 'For a few days I read, walk around the place, and write bad lines until a good one shows up.'], ['I come back with one.', 'One direction and the reason for it. If it is wrong, we both know the same day.'], ['We make it.', 'I lead the team, and I pick up the camera or the edit when it needs me.']],
    seeTitle: 'See it in practice', seeLabel: 'A camera, a letter and a drawing.', see: [0, 1, 2]
  },
  about: {
    title: ['I went in', 'front of the', 'camera.'], words: ['I came back behind it.'], small: 1,
    unLine: 'COP27, Sharm El-Sheikh, 2022.', panelLabel: 'Abdelrahman El-Faramawy, creative director', panel: 'The first time I walked into a TV studio, I was there to sit in front of the camera. I spent the day looking at the people behind it. On the way out I told myself: I’ll be back, on the other side.',
    side: ['Creative director.', 'Alexandria, Egypt.'],
    text: 'I was already writing by then. Poetry, in an Arabic that sits between the book and the street. When people started reading less, I learned to edit, then to shoot, then to light, mostly because I had ideas and nobody free to film them. Then, at a workshop, Amr Salama said a director is someone who knows a little of everything and is very good at putting it together. I went home that day with a job title.',
    values: [['Engineering', 'Structure, facts, numbers. And the habit of getting up after a bad day.'], ['COP27', 'UNFCCC Secretariat, Master Control Room, Sharm El-Sheikh. I ran the live feed from inside, with the halls, the ICT team, the ministry and the broadcast truck all on the line.']],
    clientsTitle: 'Been there', clientsSince: 'Since 2021', clientsLabel: 'Brands, places and films I have led, shot or cut.',
    clients: ['Raml Tram', 'Balance', 'Darak', 'Mahabah', 'Park Side', 'Made', 'Quick Power', 'Al Asdekaa', 'Feteer Al Asdekaa', 'Ittihad SC x Afsha', 'LAMAR', 'Duleec', 'Groove & Grind', 'FreshLink', 'Pyrai', 'U Valley', 'Oryka Resort, Ethiopia', 'Bushair Resort, Oman', 'Jawhara Square, Saudi Arabia']
  },
  contact: { title: 'Tell me the story', lead: 'Start anywhere. The messy version is fine.', img: 'F9', subjects: ['Brand or campaign', 'Film', 'Naming', 'Partnership or role', 'Something else'] },
  archive: { title: 'More frames' },
  footer: { lead: 'Still here? Then you’ll be back.', label: 'Alexandria, Egypt', button: 'Tell me the story' }
};
CONTENT.projects.forEach(p => { const m = MEDIA[p.slug]; p.img = m.cover; p.alt = m.alt; });
window.SITE = { ...SHARED, ...CONTENT };
