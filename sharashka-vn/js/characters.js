// Personnel Files, Backgrounds, Items, Event CGs & Endings Metadata for OBJECT-404 (4-Season Complete Edition)

window.BACKGROUNDS = {
  lab: {
    url: "assets/bg/lab.jpg",
    title: "Monastery Isotope Hall 'Bimba-1'",
    particles: "cherenkov"
  },
  office: {
    url: "assets/bg/office.jpg",
    title: "Major Voronova's NKVD Office",
    particles: "dust"
  },
  courtyard: {
    url: "assets/bg/courtyard.jpg",
    title: "Object-404 Monastery Courtyard",
    particles: "snow"
  },
  boiler: {
    url: "assets/bg/boiler.jpg",
    title: "Sub-Basement Boiler Speakeasy & Press",
    particles: "embers"
  },
  town: {
    url: "assets/bg/town.jpg",
    title: "Closed Town 'Zarechny-404' Boulevard",
    particles: "snow"
  },
  cafeteria: {
    url: "assets/bg/cafeteria.jpg",
    title: "Combine Stolovaya No. 1 (Canteen)",
    particles: "dust"
  },
  barracks: {
    url: "assets/bg/barracks.jpg",
    title: "Dissident Dormitory & 312th Battalion Stove",
    particles: "embers"
  },
  kitchen: {
    url: "assets/bg/kitchen.jpg",
    title: "Monastery Back-Kitchen & Bread Ovens",
    particles: "embers"
  },
  cafe: {
    url: "assets/bg/cafe.jpg",
    title: "Café 'Morozhenoye' (Zarechny-404)",
    particles: "dust"
  },
  cinema: {
    url: "assets/bg/cinema.jpg",
    title: "Dom Kultury Velvet Cinema Hall",
    particles: "dust"
  },
  parade: {
    url: "assets/bg/parade.jpg",
    title: "Zarechny-404 Holiday Parade Square",
    particles: "snow"
  },
  catacombs: {
    url: "assets/bg/catacombs.jpg",
    title: "1775 Sub-Monastery Church Catacombs",
    particles: "cherenkov"
  },
  river: {
    url: "assets/bg/river.jpg",
    title: "Chusovaya Mountain River (Summer Arc)",
    particles: "dust"
  },
  banya: {
    url: "assets/bg/banya.jpg",
    title: "Traditional Cedar Steam Banya",
    particles: "dust"
  },
  kupala_bg: {
    url: "assets/bg/kupala_bg.jpg",
    title: "Ivana Kupala Midsummer Riverbank",
    particles: "embers"
  }
};

window.ITEMS_CATALOG = {
  salo: {
    id: "salo",
    title: "Ukrainian Salo, Garlic & Rye",
    img: "assets/items/salo.jpg",
    desc: "Snowy-white cured Poltava-style pork fatback seasoned with black peppercorns, coarse salt, raw garlic cloves, scallions, and dark monastery rye."
  },
  oranges: {
    id: "oranges",
    title: "Contraband Abkhazian Tangerines",
    img: "assets/items/oranges.jpg",
    desc: "A frost-kissed pine crate of fragrant New Year & Christmas citrus smuggled past three Ural checkpoints."
  },
  dishes: {
    id: "dishes",
    title: "Sviatyi Vechir Kutia & Varenyky",
    img: "assets/items/dishes.jpg",
    desc: "Golden wheatberry kutia with poppy seeds, walnuts, and honey alongside buttered crescent varenyky and ruby dried-fruit uzvar on an embroidered rushnyk."
  },
  ribs: {
    id: "ribs",
    title: "X-Ray 'Bone Music', Slide Rule & Tea",
    img: "assets/items/ribs.jpg",
    desc: "Petro Bolbochan's signature sharashka toolkit: a 78-RPM jazz record etched onto a clinic chest X-ray, Kravchuk's brass slide rule, and hot tea in a silver podstakannik."
  }
};

window.CG_CATALOG = {
  cover_art: {
    id: "cover_art",
    title: "Key Visual: Heroes & Heroines of Object-404",
    img: "assets/cg/cover_art.jpg",
    desc: "Dr. Petro Bolbochan flanked by Valeria, Sofiya, Darya, Marta, and Klava before the glowing cyan Bimba-1 monastery cylinder."
  },
  cg_christmas: {
    id: "cg_christmas",
    title: "Candlelight Sviatyi Vechir Supper",
    img: "assets/cg/cg_christmas.jpg",
    desc: "Sharing twelve secret Ukrainian Christmas Eve dishes and a golden wheat didukh together while Ural snow falls outside."
  },
  cg_banya_boys: {
    id: "cg_banya_boys",
    title: "Banya Brotherhood With the Boys",
    img: "assets/cg/cg_banya_boys.jpg",
    desc: "105°C cedar steam, green birch veniki, tin mugs of cold kvass, and unshakeable mustache dignity with Starshina Chumak and Prof. Ostap."
  },
  cg_kupala: {
    id: "cg_kupala",
    title: "Ivana Kupala Bonfire & River Wreaths",
    img: "assets/cg/cg_kupala.jpg",
    desc: "Midsummer night along the Ural river—wildflower vinky crowns, candlelit wreaths on moonlit water, and sparks rising to the stars."
  }
};

window.CHARACTERS = {
  bolbochan: {
    id: "bolbochan",
    name: "Dr. Petro Bolbochan",
    shortName: "Bolbochan",
    title: "Chief Prisoner-Physicist (#0404-Kyiv)",
    archetype: "Aristocratic Deadpan Dissident",
    color: "#d8b26e",
    glow: "rgba(216, 178, 110, 0.55)",
    img: "assets/chars/bolbochan.jpg",
    romanceable: false,
    bio: "Modeled after and sharing his surname with Colonel Petro Bolbochan, Petro studied theoretical physics in Kyiv under Academician Mykhailo Kravchuk. Cut off by censorship and military cordons in 1932–33, he learned too late that his mother starved in the Holodomor; his railwayman father Mykola was exiled to Kolyma. Leading 'Project Yadriona Bimba' across four seasons in Object-404, he keeps everyone warm and alive while locking Bimba-1 behind a secret Kyiv mathematical key."
  },
  valeria: {
    id: "valeria",
    name: "Major Valeria Voronova",
    shortName: "Valeria",
    title: "NKVD Facility Overseer",
    archetype: "Commanding Tsundere in Power",
    color: "#ff6b7a",
    glow: "rgba(230, 57, 70, 0.55)",
    img: "assets/chars/valeria.jpg",
    romanceable: true,
    bio: "The terrifyingly punctual 26-year-old NKVD State Security Major overseeing Object-404 and Zarechny-404. Threatens Bolbochan with Arctic exile four times daily—yet burns informant reports in her samovar stove, panics at catacomb ghosts, and blushes furiously under her summer river parasol."
  },
  sofiya: {
    id: "sofiya",
    name: "Dr. Sofiya Vyshnevska",
    shortName: "Sofiya",
    title: "Senior Radiochemist (#0412)",
    archetype: "Yamato Nadeshiko Scientist",
    color: "#f4c095",
    glow: "rgba(244, 192, 149, 0.55)",
    img: "assets/chars/sofiya.jpg",
    romanceable: true,
    bio: "A serene, warm-hearted Kharkiv radiochemist and witness to the 1937 UFTI purge. She mends scorched cuffs with stitched cornflowers, cooks secret Christmas kutia and midnight varenyky, weaves Kupala wildflower crowns, and quietly safeguards Bimba-1."
  },
  darya: {
    id: "darya",
    name: "Sgt. Darya 'Dasha' Gromova",
    shortName: "Darya",
    title: "Personal Bodyguard Escort",
    archetype: "Muscular Tomboy Guard",
    color: "#ff9f43",
    glow: "rgba(255, 159, 67, 0.55)",
    img: "assets/chars/darya.jpg",
    romanceable: true,
    bio: "Six feet of Red Army muscle reassigned from Stalingrad after punching a greedy commissar. Bench-presses 80kg lead bricks, climbs greased Maslianytsia prize poles in four seconds, dives off summer river cliffs, and melts into a stammering tomato whenever treated like a lady."
  },
  marta: {
    id: "marta",
    name: "Marta 'Frau Blitz' Lindemann",
    shortName: "Marta",
    title: "High-Energy Prodigy (#0477)",
    archetype: "Chuunibyou Mad-Scientist Genius",
    color: "#a29bfe",
    glow: "rgba(162, 155, 254, 0.55)",
    img: "assets/chars/marta.jpg",
    romanceable: true,
    bio: "A caffeine-powered 22-year-old Prague clockmaker's daughter locked up because NKVD censors mistook her Greek Sigmas for runes. Hunts ghosts in the church catacombs with homemade ectoplasm meters, tests wind-up river torpedoes, and overheats in the banya in three minutes flat."
  },
  klava: {
    id: "klava",
    name: "Klavdiya 'Klava' Zaitseva",
    shortName: "Klava",
    title: "Chief Quartermaster & Radio Smuggler",
    archetype: "Teasing Onee-san Smuggler",
    color: "#2ed573",
    glow: "rgba(46, 213, 115, 0.55)",
    img: "assets/chars/klava.jpg",
    romanceable: true,
    bio: "An unstoppable Odessa smuggler who runs the sub-basement boiler speakeasy, cuts jazz onto skull X-rays, mischievously mixes up the banya schedule clock, grills summer river shashlik, and tracks Kolyma rail dispatches to rescue Petro's father."
  },
  ostap: {
    id: "ostap",
    name: "Prof. Ostap Kovalenko",
    shortName: "Prof. Ostap",
    title: "Inmate Archivist & 'Slovo' Poet (#0319)",
    archetype: "Ukrainian Dissident Elder",
    color: "#82ccdd",
    glow: "rgba(130, 204, 221, 0.45)",
    img: "assets/chars/ostap.jpg",
    romanceable: false,
    bio: "A gentle, unbowed 56-year-old scholar from Kharkiv's 'Slovo' Writers' House. Deciphers 1775 Zaporozhian Cossack carvings in the church catacombs, recites Executed Renaissance poetry by the barracks stove, and wields a mean birch venik in the banya."
  },
  taras: {
    id: "taras",
    name: "Starshina Taras Chumak",
    shortName: "Starshina Chumak",
    title: "First Sergeant, 312th Ural Guard Battalion",
    archetype: "Frontline Ukrainian Veteran NCO",
    color: "#e58e26",
    glow: "rgba(229, 142, 38, 0.45)",
    img: "assets/chars/taras.jpg",
    romanceable: false,
    bio: "A grizzled Poltava-born Red Army Starshina and survivor of the 1943 Dnipro crossings. Commands the 312th Guard Battalion in Zarechny-404, slices legendary peppered salo after 105°C banya sessions, and backs Bolbochan to the hilt."
  },
  krutov: {
    id: "krutov",
    name: "Academician Arkady Krutov",
    shortName: "Academician Krutov",
    title: "Moscow Special Audit Envoy",
    archetype: "Rival Saboteur Careerist",
    color: "#c56cf0",
    glow: "rgba(197, 108, 240, 0.45)",
    img: "assets/chars/krutov.jpg",
    romanceable: false,
    bio: "A venomous Moscow careerist who arrives in January 1944 to sabotage Bimba-1 and turn neglected staff against Bolbochan—only to get haunted in the church catacombs and steamed out of the boys' banya."
  }
};

window.ENDINGS_CATALOG = {
  valeria_end: {
    title: "Protocol of Mutual Defection",
    heroine: "Major Valeria Voronova",
    summary: "After Ivana Kupala's bonfire vow, two forged diplomatic passes carried you and your blushing ex-NKVD Major south to freedom—still arguing over who holds the marriage passport."
  },
  sofiya_end: {
    title: "Chestnut Blossoms & Kupala Starlight",
    heroine: "Dr. Sofiya Vyshnevska",
    summary: "A harmless emerald Cherenkov smoke-miracle staged your 'quantum vaporization,' letting you and Sofiya slip away with Prof. Ostap's samizdat poems to plant sour-cherry trees in peace."
  },
  darya_end: {
    title: "Carry Me Across the Urals",
    heroine: "Sgt. Darya Gromova",
    summary: "Backed by Starshina Chumak's 312th Battalion, Darya ripped your cell bars off their stone hinges, bridal-carried you onto a locomotive, and opened the world's happiest muscular bakery."
  },
  marta_end: {
    title: "The Caffeinated Singularity",
    heroine: "Marta Lindemann",
    summary: "You turned Bimba-1's summer trial into a fifty-mile artificial aurora that convinced Moscow the Urals entered the Fourth Dimension—escaping via Sweden toward Prague and Vienna coffee."
  },
  klava_end: {
    title: "Odessa Jazz & Signal North",
    heroine: "Klavdiya Zaitseva",
    summary: "Armed with forged quartermaster seals and crates of X-ray swing records, you hijacked the Junction 19 prisoner train, rescued your father Mykola Bolbochan, and sailed out across the Black Sea."
  },
  harem_end: {
    title: "Grand Syndicate of the Eternal Bimba",
    heroine: "All Object-404 Comrades",
    summary: "Quarantined behind your secret Kyiv key and guarded by the 312th Battalion, Object-404 and Zarechny-404 became an untouchable four-season paradise of river swims, banya steam, samizdat, and five devoted women."
  },
  bad_kolyma: {
    title: "Chief Snow-Thermodynamicist of Kolyma",
    heroine: "Comrade Polar Bear",
    summary: "NKVD Suspicion hit 100%, shipping you to Arctic Weather Hut #19—where three attentive polar bears attend your Tuesday quantum lectures and your mustache gleams with walrus tallow."
  }
};

window.STORY_SCENES = {};
