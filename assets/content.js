/* ==========================================================================
   Everything personal on the site lives here. Edit this file and every page
   updates. Entries marked  // PLACEHOLDER  are guesses or stand-ins — swap
   them for the real thing.
   ========================================================================== */
window.KP = {
  name: 'Kshetradnya Patole',
  first: 'KSHETRADNYA',
  last: 'PATOLE',
  deva: 'क्षेत्रज्ञ पाटोले',
  role: 'Student · Makes things for fun',
  intro: 'I\'m a student who just likes creating things for fun: a digital library for students, posters and graphics, and STEM projects with kids at Sparks. Somewhere in between I was World Topper in IGCSE Checkpoint, with a distinction in every subject.',
  /* links left as '#' stay hidden on the site until you fill them in */
  contact: {
    email: 'mailto:kshetradnyap@gmail.com',
    instagram: '#',                              // PLACEHOLDER
    linkedin: 'https://www.linkedin.com/in/kshetradnya-patole-80535825b/',
    github: 'https://github.com/Kshetradnya'
  },
  sparks: 'https://kshetradnya.github.io/Sparks/',
  stats: [
    ['500+', 'kids across 2 STEM sessions'],
    ['200+', 'kids taught in Sparks STEM workshops'],
    ['1', 'digital library built'],
    ['5', 'certificates, for fun']
  ],

  /* ---------- Certificates (listed in the About section) ---------- */
  certs: [
    { name: 'Programming for Everybody (Python)', by: 'University of Michigan', link: 'https://coursera.org/share/5fe10e8d703bd8ff581af87e5218d1bd' },
    { name: 'Foundations of AI & Machine Learning', by: 'Microsoft', link: 'https://coursera.org/share/b60fbb97e6a5456db8acb0e2de9ed7db' },
    { name: 'Generative AI Fundamentals', by: 'IBM', link: 'https://www.coursera.org/account/accomplishments/verify/U34D7NOIABYF' },
    { name: 'Preparing Data for Analysis with Excel', by: 'Microsoft', link: 'https://www.coursera.org/account/accomplishments/records/ZXRS0PYO6QFM' },
    { name: 'Innovating with Google Cloud AI', by: 'Google Cloud', link: 'https://www.coursera.org/account/accomplishments/records/LVQQ4ER0KK63' }
  ],

  /* ---------- What I've built (the curved gallery) ----------
     code = the short label on each card and in the big scrambling title. */
  built: [
    { name: 'The Digital Library', code: 'DGT LIB', tab: 'LIBRARY', stat: 'Textbook solutions · every subject',
      text: 'A digital library where students can find textbook solutions across subjects, all in one place.', link: '' },
    { name: 'Perfectly Sorted', code: 'SRT IDX', tab: 'INDEX', stat: 'Every solution in its place',
      text: 'Every solution sorted, so the answer you need is never more than a few clicks away.', link: '' },
    { name: 'The Scoring System', code: 'SCR SYS', tab: 'SCORES', stat: 'Points for every problem solved',
      text: 'A scoring system that turns practice into progress you can actually see, problem by problem.', link: '' },
    { name: 'Quizzes', code: 'QZ ENG', tab: 'QUIZ', stat: 'Revision, but as a game',
      text: 'Short quizzes that check what stuck, built right into the library so studying and testing live side by side.', link: '' },
    { name: 'STEM Session 01', code: 'STM 01', tab: 'STEM 01', stat: 'Hands-on projects with kids',
      text: 'A room full of curious kids, a table full of parts, and STEM projects built with their own hands.', link: '' },
    { name: 'STEM Session 02', code: 'STM 02', tab: 'STEM 02', stat: '500+ kids across both sessions',
      text: 'Round two. Across the two sessions, more than 500 kids got hands-on with STEM.', link: '' },
    { name: 'Sparks Workshops', code: 'SPK NGO', tab: 'SPARKS', stat: '200+ kids taught STEM',
      text: 'I\'m part of Sparks, an NGO that runs hands-on STEM workshops for young people. Through its workshops I\'ve taught STEM to more than 200 kids.', link: 'https://kshetradnya.github.io/Sparks/' }
  ],

  /* ---------- My favourite things to do (VHS shelf) ----------
     cat must be one of: BUILD, TEACH, PLAY, REST (the tabs above the shelf).
     scheme: ink | ember | cream | clay | rust     icon: see art.js ICONS      */
  things: [
    { id:'vibe',    title:'Vibecoding',      lines:['VIBE','CODING'],      roman:'VIBE CODING',    deva:'व्हाइब कोडिंग',  cat:'BUILD', note:'Idea first, code second',
      text:'Describe it, build it, fix it, and keep going until it feels right.', scheme:'ink', icon:'code', link:'built.html', linkLabel:'See what I built' },
    { id:'teach',   title:'Teaching STEM',   lines:['TEACHING','STEM'],    roman:'SHIKAVANE',      deva:'शिकवणे',       cat:'TEACH', note:'500+ kids so far',
      text:'Watching a kid realise that a battery, two wires and a motor can be anything they want.', scheme:'ember', icon:'bulb', link:'built.html', linkLabel:'See the sessions' },
    { id:'ngo',     title:'Volunteering',    lines:['VOLUN-','TEERING'],   roman:'SAMAJSEVA',      deva:'समाजसेवा',     cat:'TEACH', note:'With Sparks · 200+ kids',
      text:'STEM workshops with Sparks, an NGO for young people. More than 200 kids so far, and I learn just as much from them.', scheme:'cream', icon:'hands', link:'https://kshetradnya.github.io/Sparks/', linkLabel:'Visit Sparks' },
    { id:'design',  title:'Graphic Design',  lines:['GRAPHIC','DESIGN'],   roman:'RACHANA',        deva:'रचना',          cat:'BUILD', note:'3+ years',
      text:'Logos, posters and infographics: the debate team\'s branding, and the climate and voting campaigns at school.', scheme:'clay', icon:'pencil' },
    { id:'chess',   title:'Chess',           lines:['CHESS'],              roman:'BUDDHIBAL',      deva:'बुद्धिबळ',       cat:'PLAY',  note:'Your move',
      text:'Sixty-four squares, and always one more game.', scheme:'clay', icon:'pawn' },
    { id:'football', title:'Football',       lines:['FOOTBALL'],           roman:'FOOTBALL',       deva:'फुटबॉल',         cat:'PLAY',  note:'Full time',
      text:'A ball, some space and enough people for two teams.', scheme:'rust', icon:'football' },
    { id:'music',   title:'Music on Repeat', lines:['MUSIC ON','REPEAT'],  roman:'SANGEET',        deva:'संगीत',         cat:'REST',  note:'Always',
      text:'Headphones in, no skips.', scheme:'ember', icon:'note', link:'songs.html', linkLabel:'Hear the songs' },
    { id:'fits',    title:'Putting Fits Together', lines:['FITS'],          roman:'PEHRAV',         deva:'पेहराव',        cat:'PLAY',  note:'Every morning',
      text:'Ten pieces in rotation and an opinion about every one of them.', scheme:'cream', icon:'hanger', link:'fits.html', linkLabel:'See the rail' }
  ],

  /* ---------- My fits (garments on the rail) ----------
     The garment photos come from one shared sprite sheet (see fits.html).
     Swap the sheet URL for photos of your own pieces when you have them.   */
  fits: [
    { name:'Winged Skull Tee',        note:'Heavy rotation' },          // PLACEHOLDER notes
    { name:'Heavy Blank Tee — Black', note:'Goes with everything' },
    { name:'Heavy Blank Tee — White', note:'Handle with care' },
    { name:'Logo Longsleeve',         note:'Cold mornings' },
    { name:'Rose & Chain Tee',        note:'Saved for Fridays' },
    { name:'Varsity Jacket',          note:'The one people ask about' },
    { name:'Slogan Longsleeve',       note:'Layer piece' },
    { name:'Arch Logo Hoodie',        note:'Library sessions' },
    { name:'Barbed Heart Tee',        note:'Weekend wear' },
    { name:'Black Zip Hoodie',        note:'Never off the chair' }
  ],

  /* ---------- My favourite songs (the record wall) ----------
     PLACEHOLDER — every record below is a stand-in from the design so the wall
     has something on it. Replace them with your own favourites.
       title, artist, year, color (spine colour), track (song to show playing),
       cover  (optional square image URL; without one a sleeve is drawn),
       link   (optional Spotify / YouTube link; shows a "Listen" button)
     The ones with a cover also appear in the row of covers on the wall.       */
  songs: [
    { title:"Cautionary Bloom", artist:"Odessa Vale", year:2017, color:"#f2d312", track:"Moth Season", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090400_76b6c330-8f70-4c36-835d-34f2bb31b76c.png&w=800&q=85" },
    { title:"Salt Arcade", artist:"The Paper Moths", year:2011, color:"#d8ccb0", track:"Low Tide Hymn", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091108_3bedfa0b-da92-44d1-88ea-c2f3a8693981.png&w=800&q=85" },
    { title:"Mesa Hours", artist:"Lumen Kato", year:2019, color:"#2c8c84", track:"Dry Lightning", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090438_64a26b3b-b0ef-47e6-90e6-d972bca28c84.png&w=800&q=85" },
    { title:"Slow Orbit", artist:"Wren Halloway", year:2021, color:"#e7c2c3", track:"Apogee", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090504_0e399c06-9148-4e0c-bbd5-5535103f5ca0.png&w=800&q=85" },
    { title:"Third Summer", artist:"Kid Meridian", year:2016, color:"#ee4f4d", track:"Blue Jacket", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090544_acb269ad-4031-4c64-8d4b-ab755b86cec1.png&w=800&q=85" },
    { title:"Profile in Grey", artist:"Imani Rhodes", year:2014, color:"#18181a", track:"Upturned", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091343_6b4e429d-c76b-47ba-b24a-32e075a56f13.png&w=800&q=85" },
    { title:"Kaleido", artist:"Sable Arcade", year:2009, color:"#d65f2a", track:"Diamond Eyes", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090724_281119a3-bfb3-43e1-b1d9-115c6464875b.png&w=800&q=85" },
    { title:"Night Swim", artist:"Nova Tern", year:2022, color:"#222a6c", track:"Portal", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090751_d9ffd9d8-0b0c-4024-b6a5-b6eb642138a0.png&w=800&q=85" },
    { title:"Soft Machines", artist:"Halcyon Dept", year:2018, color:"#d61f5b", track:"Bloomfilter", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_090846_980d0c2a-fb8e-4042-b673-c450a322bbbd.png&w=800&q=85" },
    { title:"Field Recordings", artist:"Marlo Finch", year:2013, color:"#b6995c", track:"Bare Tree", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091235_e3b77c94-f495-40b5-b2bb-949a99ba064a.png&w=800&q=85" },
    { title:"Red Room", artist:"Ottoline", year:2020, color:"#c5141d", track:"Eyes Closed", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091006_ee5809cd-2a07-4a43-b98a-09c8250bb061.png&w=800&q=85" },
    { title:"Static Bloom", artist:"Glass Canyon", year:2015, color:"#0d0d0f", track:"Carrier Wave", link:"",
      cover:"https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261130_091037_9f5d0ca4-8c4a-4348-85da-85a2153b2c61.png&w=800&q=85" },
    { title:"Harbour Lights", artist:"Tessa Quill", year:1998, color:"#3d6b8e", track:"Side A", link:"" },
    { title:"Paper Planets", artist:"Moss & Ivory", year:1999, color:"#8a9a5b", track:"Opening Track", link:"" },
    { title:"Good Static", artist:"Rue Calder", year:2000, color:"#e08a2e", track:"First Light", link:"" },
    { title:"Lowlands", artist:"The Fennel Club", year:2001, color:"#5c4a3d", track:"Intro", link:"" },
    { title:"Undertow", artist:"Mira Sol", year:2002, color:"#1f4e5f", track:"Track One", link:"" },
    { title:"Golden Hour Tapes", artist:"Bo Lindqvist", year:2003, color:"#d9a441", track:"Overture", link:"" },
    { title:"After the Parade", artist:"June Okafor", year:2004, color:"#b23a48", track:"Window Seat", link:"" },
    { title:"Small Engines", artist:"Pilot Year", year:2005, color:"#6c757d", track:"Warm Up", link:"" },
    { title:"Velvet Static", artist:"Anouk Vey", year:2006, color:"#6a3d9a", track:"Side A", link:"" },
    { title:"Northern Rooms", artist:"Hollis Park", year:2007, color:"#3a5a40", track:"Opening Track", link:"" },
    { title:"Saltwater Hymns", artist:"Dune Choir", year:2008, color:"#7fb7be", track:"First Light", link:"" },
    { title:"Plain Language", artist:"Ada Brandt", year:2009, color:"#e9e2d0", track:"Intro", link:"" },
    { title:"Long Division", artist:"Kestrel Hours", year:2010, color:"#c1440e", track:"Track One", link:"" },
    { title:"Second Light", artist:"Yuki Marrow", year:2011, color:"#f0a6ca", track:"Overture", link:"" },
    { title:"Night Buses", artist:"Tom Ferrant", year:2012, color:"#14213d", track:"Window Seat", link:"" },
    { title:"Green Room", artist:"Sunday Static", year:2013, color:"#2a9d8f", track:"Warm Up", link:"" },
    { title:"Loose Change", artist:"Petra Vale", year:2014, color:"#9c6644", track:"Side A", link:"" },
    { title:"Halfway Houses", artist:"The Quiet Sea", year:2015, color:"#577590", track:"Opening Track", link:"" },
    { title:"Tangerine Sky", artist:"Lola Beck", year:2016, color:"#f3722c", track:"First Light", link:"" },
    { title:"Open Windows", artist:"Arlo Senn", year:2017, color:"#a7c957", track:"Intro", link:"" },
    { title:"Minor Planets", artist:"Odd Numbers", year:2018, color:"#4a4e69", track:"Track One", link:"" },
    { title:"Paper Tigers", artist:"Ines Roux", year:2019, color:"#e63946", track:"Overture", link:"" },
    { title:"Slow Dissolve", artist:"Hana Whit", year:2020, color:"#cdb4db", track:"Window Seat", link:"" },
    { title:"Bright Corners", artist:"Field Day", year:2021, color:"#ffb703", track:"Warm Up", link:"" },
    { title:"Cold Harbour", artist:"Elias Rook", year:2022, color:"#264653", track:"Side A", link:"" },
    { title:"Sugar Glass", artist:"Mono Lake", year:2023, color:"#ff8fab", track:"Opening Track", link:"" },
    { title:"The Long Way", artist:"Cass Arden", year:2024, color:"#606c38", track:"First Light", link:"" },
    { title:"Quiet Riot Act", artist:"Vera Lune", year:2025, color:"#22223b", track:"Intro", link:"" },
    { title:"Tin Roof", artist:"Delta Fold", year:2026, color:"#bc6c25", track:"Track One", link:"" },
    { title:"Swimmers", artist:"Oslo Fern", year:2027, color:"#48cae4", track:"Overture", link:"" },
    { title:"Homecoming", artist:"Nell Travers", year:2028, color:"#7f5539", track:"Window Seat", link:"" },
    { title:"Parallels", artist:"Atlas Minor", year:2029, color:"#e5e5e5", track:"Warm Up", link:"" }
  ]
};
