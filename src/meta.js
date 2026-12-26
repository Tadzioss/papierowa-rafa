// Meta-Game Catalog: 5 Playable Craft Heroes, 5 Animated Accessories, 17 Atlas Entries & 20 Felt Badges

export const HERO_SKINS = [
  {
    id: 'clownfish',
    name: 'Błazenek z Filcu',
    cost: 0,
    assetKey: 'paper_hero',
    scaleMult: 1.00,
    perkLabel: 'Zbalansowany',
    perkDesc: 'Klasyczna, zwinna rybka ze ściegami — świetna na każdą rafę.',
    eyePos: { x: 0.275, y: -0.055 },
    hatAnchor: { x: 0.16, y: -0.34 },
    scarfAnchor: { x: 0.12, y: 0.08 },
    stats: { maxHearts: 3, surgeDurationMult: 1.0, dashCdMult: 1.0, turnMult: 1.0, passiveMagnet: 0 }
  },
  {
    id: 'betta',
    name: 'Bojownik z Bibułki',
    cost: 25,
    assetKey: 'paper_hero_betta',
    scaleMult: 0.99,
    perkLabel: '+30% Złota Fala',
    perkDesc: 'Złota i Tęczowa Fala trwają aż o 30% dłużej! Falujące płetwy z bibułki.',
    eyePos: { x: 0.34, y: -0.05 },
    hatAnchor: { x: 0.24, y: -0.26 },
    scarfAnchor: { x: 0.19, y: 0.08 },
    stats: { maxHearts: 3, surgeDurationMult: 1.3, dashCdMult: 1.0, turnMult: 1.05, passiveMagnet: 0 }
  },
  {
    id: 'whale',
    name: 'Wielorybek z Pluszu',
    cost: 45,
    assetKey: 'paper_hero_whale',
    scaleMult: 1.09,
    perkLabel: '4 Serduszka ♥♥♥♥',
    perkDesc: 'Zaczynasz z 4 serduszkami zamiast 3! Mięciutki pluszak ze sztruksowym brzuszkiem.',
    eyePos: { x: 0.24, y: -0.01 },
    hatAnchor: { x: 0.14, y: -0.38 },
    scarfAnchor: { x: 0.08, y: 0.14 },
    stats: { maxHearts: 4, surgeDurationMult: 1.0, dashCdMult: 1.04, turnMult: 0.96, passiveMagnet: 0 }
  },
  {
    id: 'bead',
    name: 'Rybka-Koralik',
    cost: 55,
    assetKey: 'paper_hero_bead',
    scaleMult: 0.97,
    perkLabel: '🧲 Stały Magnes',
    perkDesc: 'Ręcznie wyszywana koralikami! Delikatnie przyciąga Złote Guziki, bąbelki i Świetliki + jaśniejszy blask w głębinach!',
    eyePos: { x: 0.26, y: -0.04 },
    hatAnchor: { x: 0.15, y: -0.44 },
    scarfAnchor: { x: 0.05, y: 0.14 },
    stats: { maxHearts: 3, surgeDurationMult: 1.1, dashCdMult: 0.95, turnMult: 1.08, passiveMagnet: 185, lightBonus: 1.18 }
  },
  {
    id: 'ninja',
    name: 'Origami-Ninja',
    cost: 65,
    assetKey: 'paper_hero_ninja',
    scaleMult: 1.12,
    perkLabel: 'Zryw -30% CD',
    perkDesc: 'Zryw ładuje się o 30% szybciej, a skręty są błyskawiczne jak składanie papieru!',
    eyePos: { x: 0.31, y: -0.02 },
    hatAnchor: { x: 0.18, y: -0.30 },
    scarfAnchor: { x: 0.18, y: 0.10 },
    stats: { maxHearts: 3, surgeDurationMult: 1.05, dashCdMult: 0.70, turnMult: 1.24, passiveMagnet: 0 }
  }
];

export const ACCESSORIES = [
  { id: 'none', name: 'Bez dodatku', cost: 0, icon: '✨', desc: 'Czysty, naturalny urok filcu.' },
  { id: 'bow', name: 'Różowa Kokardka', cost: 12, icon: '🎀', desc: 'Filcowa kokardka ze środkiem z białego guziczka.' },
  { id: 'crown', name: 'Papierowa Korona', cost: 15, icon: '👑', desc: 'Złota korona z tektury falistej dla Królowej Rafy.' },
  { id: 'glasses', name: 'Okularki-Guziczki', cost: 18, icon: '🕶️', desc: 'Stylowe okrągłe okularki z błyszczących guzików.' },
  { id: 'pirate', name: 'Piracki Kapelusz', cost: 20, icon: '🏴‍☠️', desc: 'Ręcznie złożony kapelusz z gazety z białym ściegiem.' },
  { id: 'scarf', name: 'Szaliczek z Włóczki', cost: 24, icon: '🧣', desc: 'Pasiasty szaliczek falujący podczas pływania!' }
];

export const ATLAS_SPECIES = [
  {
    id: 'origami',
    name: 'Ławica Origami',
    assetKey: 'paper_origami_pink',
    tierLabel: 'Etap 1+',
    canEat: true,
    funFact: 'Złożone z kolorowego papieru kwadraciki — w ławicy czują się bezpiecznie, ale świetne na przekąskę!'
  },
  {
    id: 'angelfish',
    name: 'Kartonowy Skalar',
    assetKey: 'paper_angelfish',
    tierLabel: 'Etap 2+',
    canEat: true,
    funFact: 'Elegancki brystol w paski z delikatnym ściegiem. Ucieka, gdy urośniesz do Etapu 2.'
  },
  {
    id: 'puffer',
    name: 'Rozdymka z Pomponu',
    assetKey: 'paper_puffer_calm',
    tierLabel: 'Etap 2+ (spokojna)',
    canEat: true,
    funFact: 'Gdy się zdenerwuje, nadyma się jak włóczkowy pompon z papierowymi kolcami — wtedy trzymaj dystans!'
  },
  {
    id: 'barracuda',
    name: 'Filcowa Barakuda',
    assetKey: 'paper_barracuda',
    tierLabel: 'Etap 3',
    canEat: true,
    funFact: 'Smukła, szybka i głodna na Etapie 1–2, ale jako Królowa Rafy chrupiesz ją bez wahania!'
  },
  {
    id: 'crab',
    name: 'Krab-Spinacz',
    assetKey: 'paper_crab',
    tierLabel: 'Etap 3 (+2 🟡)',
    canEat: true,
    funFact: 'Maszeruje po dnie i podskakuje z drewnianymi spinaczami zamiast szczypiec. Na Etapie 3 wart 2 Złote Guziki!'
  },
  {
    id: 'shark',
    name: 'Wielorybi Rekin',
    assetKey: 'paper_shark',
    tierLabel: 'Unikaj!',
    canEat: false,
    funFact: 'Olbrzym z niebieskiego filcu w białe guziki-kropki. Zawsze zwiastuje go czerwony wykrzyknik „!”.'
  },
  {
    id: 'hammerhead',
    name: 'Kartonowy Rekin-Młot',
    assetKey: 'paper_hammerhead',
    tierLabel: 'Unikaj!',
    canEat: false,
    funFact: 'Błyskawiczny turkusowy drapieżnik Poziomu 3 i Wiecznej Uczty — reaguj natychmiast na turkusowe „!”.'
  },
  {
    id: 'jellyfish',
    name: 'Szydełkowa Meduza',
    assetKey: 'paper_jellyfish',
    tierLabel: 'Paraliżuje!',
    canEat: false,
    funFact: 'Nie odbiera serduszka, ale jej włóczkowe macki chwilowo Cię paraliżują. Tarcza chroni przed prądem!'
  },
  {
    id: 'clam',
    name: 'Papierowa Małża',
    assetKey: 'paper_clam_open',
    tierLabel: 'Skarb!',
    canEat: false,
    funFact: 'Skrywa Białą (+3 🟡) lub Złotą Perłę (+6 🟡 i Złota Fala!). Gdy zaczyna drżeć — uciekaj zanim klapnie!'
  },
  {
    id: 'chest',
    name: 'Skrzynia Skarbów',
    assetKey: 'paper_chest_open',
    tierLabel: 'Skarb!',
    canEat: false,
    funFact: 'Tekturowa skrzynia z guzikowym zamkiem. Otwiera się z hukiem i wyrzuca fontannę 6 Złotych Guzików!'
  },
  {
    id: 'eel',
    name: 'Węgorz-Sznurówka',
    assetKey: 'paper_eel',
    tierLabel: 'Etap 3 (+2 🟡)',
    canEat: true,
    funFact: 'Czai się w bulajach wraku — najpierw mrugają jego żółte guzikowe oczka, a potem wyskakuje jak sznurówka!'
  },
  {
    id: 'mine',
    name: 'Mina z Kłębka Włóczki',
    assetKey: 'paper_mine',
    tierLabel: 'Wybucha!',
    canEat: false,
    funFact: 'Kłębek włóczki naszpikowany szpilkami na papierowym łańcuszku — przy dotyku wybucha chmurą konfetti!'
  },
  {
    id: 'manta',
    name: 'Manta-Latawiec',
    assetKey: 'paper_manta',
    tierLabel: 'Etap 3 (+2 🟡)',
    canEat: true,
    funFact: 'Dostojna płaszczka z szarego papieru i drewnianych listewek. Na ogonie powiewają kolorowe kokardki!'
  },
  {
    id: 'octopus',
    name: 'Ośmiornica z Rękawiczki',
    assetKey: 'paper_octopus',
    tierLabel: 'Etap 3 (+3 🟡)',
    canEat: true,
    funFact: 'Kapitan wraku z fioletowej włóczki! Puszcza zasłony dymne z czarnej bibułki — rozwiejesz je Zrywem!'
  },
  {
    id: 'firefly',
    name: 'Origami-Świetlik',
    assetKey: 'paper_firefly',
    tierLabel: 'Etap 1+ (Blask!)',
    canEat: true,
    funFact: 'Składana z neonowej bibułki rybka-latarenka! Po zjedzeniu poszerza Twój krąg światła w ciemnych głębinach!'
  },
  {
    id: 'angler',
    name: 'Żabnica-Latarenka',
    assetKey: 'paper_angler',
    tierLabel: 'Etap 3 (+3 🟡)',
    canEat: true,
    funFact: 'Wabi w mroku dyndającą żarówką z koralika i szarżuje z kłapnięciem — ale na Etapie 3 zjesz ją za 3 Złote Guziki!'
  },
  {
    id: 'glow_jelly',
    name: 'Meduza-Lampka',
    assetKey: 'paper_glow_jelly',
    tierLabel: 'Świeci i razi!',
    canEat: false,
    funFact: 'Plisowana lampka z neonowej bibułki i koralików! Rozświetla welurową głębię, ale jej wstążki paraliżują!'
  },
  {
    id: 'koi',
    name: 'Złoty Origami-Karp',
    assetKey: 'paper_koi',
    tierLabel: 'Etap 1+ (🟡 Bonus)',
    canEat: true,
    funFact: 'Złożony ze złotej folii i papieru czerpanego! Co trzeci zjedzony karp sypie dodatkowym Złotym Guzikiem!'
  },
  {
    id: 'lace_jelly',
    name: 'Koronkowa Meduza',
    assetKey: 'paper_lace_jelly',
    tierLabel: 'Pałacowa!',
    canEat: false,
    funFact: 'Szydełkowana z kremowej koronki ze złotymi gwiazdkami — piękna jak królewski żyrandol, ale lepiej jej nie dotykać!'
  },
  {
    id: 'swordfish',
    name: 'Kryształowy Miecznik',
    assetKey: 'paper_swordfish',
    tierLabel: 'Etap 3 (+3 🟡)',
    canEat: true,
    funFact: 'Lśniąca szpada z papierowej folii i witrażowej płetwy! Robi błyskawiczne szarże, a na Etapie 3 wart jest +3 Guziki!'
  },
  {
    id: 'shark_king',
    name: 'Król Rekinów w Koronie',
    assetKey: 'paper_shark_king',
    tierLabel: 'BOSS • Etap 4! 👑',
    canEat: true,
    funFact: 'Władca głębin z szafirowego filcu i złotej korony! Tylko GIGANTYCZNA CESARZOWA OCEANU (Etap 4 w Poziomie 12) potrafi go schrupać!'
  }
];

export const BADGES = [
  {
    id: 'first_bite',
    icon: '🐠',
    name: 'Pierwsze Chapnięcie',
    desc: 'Zjedz pierwszą rybkę Origami.',
    reward: 5,
    check: (d) => (d.totals?.origami || 0) >= 1
  },
  {
    id: 'sun_queen',
    icon: '☀️',
    name: 'Królowa Słonecznej Rafy',
    desc: 'Ukończ Poziom 1.',
    reward: 8,
    check: (d) => !!d.levels?.level1?.completed
  },
  {
    id: 'ribbon_rider',
    icon: '🎀',
    name: 'Ujeżdżaczka Wstążek',
    desc: 'Ukończ Poziom 2.',
    reward: 10,
    check: (d) => !!d.levels?.level2?.completed
  },
  {
    id: 'reef_legend',
    icon: '🏆',
    name: 'Legenda Świata 1',
    desc: 'Ukończ Poziom 3.',
    reward: 15,
    check: (d) => !!d.levels?.level3?.completed
  },
  {
    id: 'wreck_captain',
    icon: '🏴‍☠️',
    name: 'Kapitan Wraku',
    desc: 'Ukończ Poziom 4: Pokład Wraku.',
    reward: 12,
    check: (d) => !!d.levels?.level4?.completed
  },
  {
    id: 'yarn_sapper',
    icon: '🧶',
    name: 'Saperka Włóczki',
    desc: 'Ukończ Poziom 5: Kotwicowisko Włóczki.',
    reward: 15,
    check: (d) => !!d.levels?.level5?.completed
  },
  {
    id: 'octopus_tamer',
    icon: '🐙',
    name: 'Pogromczyni Ośmiornicy',
    desc: 'Ukończ Poziom 6: Kajuta Ośmiornicy.',
    reward: 20,
    check: (d) => !!d.levels?.level6?.completed
  },
  {
    id: 'ink_buster',
    icon: '💨',
    name: 'Wiatr w Płetwach',
    desc: 'Rozwiej Zrywem 3 chmury tuszu z bibułki.',
    reward: 14,
    check: (d) => (d.totals?.inkCleared || 0) >= 3
  },
  {
    id: 'abyss_diver',
    icon: '🌌',
    name: 'Nurek Głębin',
    desc: 'Ukończ Poziom 7: Bibułkowy Jar.',
    reward: 14,
    check: (d) => !!d.levels?.level7?.completed
  },
  {
    id: 'lantern_dodger',
    icon: '🏮',
    name: 'Pogromczyni Latarni',
    desc: 'Ukończ Poziom 8: Latarnie Żabnic.',
    reward: 16,
    check: (d) => !!d.levels?.level8?.completed
  },
  {
    id: 'aurora_queen',
    icon: '✨',
    name: 'Królowa Zorzy Głębin',
    desc: 'Ukończ Poziom 9: Zorza Głębin.',
    reward: 24,
    check: (d) => !!d.levels?.level9?.completed
  },
  {
    id: 'firefly_feast',
    icon: '💡',
    name: 'Świetlikowa Uczta',
    desc: 'Zjedz łącznie 15 Origami-Świetlików.',
    reward: 15,
    check: (d) => (d.totals?.fireflies || 0) >= 15
  },
  {
    id: 'castle_guest',
    icon: '🏰',
    name: 'Gość Złotego Zamku',
    desc: 'Ukończ Poziom 10: Złoty Dziedziniec.',
    reward: 16,
    check: (d) => !!d.levels?.level10?.completed
  },
  {
    id: 'stained_glass_dancer',
    icon: '🪟',
    name: 'Tancerka Witraży',
    desc: 'Ukończ Poziom 11: Witrażowa Galeria.',
    reward: 18,
    check: (d) => !!d.levels?.level11?.completed
  },
  {
    id: 'ocean_empress',
    icon: '👑',
    name: 'Cesarzowa Oceanu!',
    desc: 'Ukończ Poziom 12: Wielki Finał Papierowej Rafy!',
    reward: 35,
    check: (d) => !!d.levels?.level12?.completed
  },
  {
    id: 'king_chomp',
    icon: '🦈',
    name: 'Korona dla Zwyciężczyni',
    desc: 'Schrup Króla Rekinów w Koronie na Etapie 4!',
    reward: 30,
    check: (d) => (d.totals?.kingChomps || 0) >= 1
  },
  {
    id: 'star_collector',
    icon: '⭐',
    name: 'Gwiazdkowy Skarbiec',
    desc: 'Zdobądź łącznie 6 gwiazdek w kampanii.',
    reward: 12,
    check: (d, st) => st.getTotalStars() >= 6
  },
  {
    id: 'perfectionist',
    icon: '🌟',
    name: 'Mistrzyni Filcu',
    desc: 'Zdobądź łącznie co najmniej 12 gwiazdek.',
    reward: 25,
    check: (d, st) => st.getTotalStars() >= 12
  },
  {
    id: 'rainbow_wave',
    icon: '🌈',
    name: 'Tęczowa Fala!',
    desc: 'Rozpędź kombo aż do Tęczowej Fali x3.',
    reward: 10,
    check: (d) => (d.totals?.rainbowWaves || 0) >= 1
  },
  {
    id: 'pearl_hunter',
    icon: '🦪',
    name: 'Łowczyni Pereł',
    desc: 'Zbierz łącznie 5 pereł z małży.',
    reward: 10,
    check: (d) => (d.totals?.pearls || 0) >= 5
  },
  {
    id: 'crab_feast',
    icon: '🦀',
    name: 'Krabowa Uczta',
    desc: 'Zjedz 3 Kraby-Spinacze na Etapie 3.',
    reward: 12,
    check: (d) => (d.totals?.crabs || 0) >= 3
  },
  {
    id: 'fashion_fish',
    icon: '🎀',
    name: 'Rybka z Klasą',
    desc: 'Odblokuj nową rybkę lub dodatek w Pracowni.',
    reward: 8,
    check: (d) => (d.unlockedHeroes?.length || 1) > 1 || (d.unlockedAccessories?.length || 1) > 1
  },
  {
    id: 'endless_survivor',
    icon: '♾️',
    name: 'Długa Fala',
    desc: 'Zdobądź co najmniej 3 000 pkt w Wiecznej Uczcie.',
    reward: 15,
    check: (d) => (d.endlessTop5?.[0]?.score || 0) >= 3000
  },
  {
    id: 'atlas_keeper',
    icon: '📖',
    name: 'Kustoszka Atlasu',
    desc: 'Odkryj wszystkie 21 wpisów w Atlasie Wycinanek.',
    reward: 35,
    check: (d) => ATLAS_SPECIES.every((sp) => !!d.atlas?.[sp.id]?.seen)
  }
];

export function getHeroById(id) {
  return HERO_SKINS.find((h) => h.id === id) || HERO_SKINS[0];
}

export function getAccessoryById(id) {
  return ACCESSORIES.find((a) => a.id === id) || ACCESSORIES[0];
}
