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
  { id: 'none', unlockType: 'free', cost: 0, icon: '✨', name: 'Bez dodatku', desc: 'Czysty, naturalny urok filcu.' },

  // --- ZA ZŁOTE GUZIKI (7) ---
  { id: 'bow', unlockType: 'buttons', cost: 12, icon: '🎀', name: 'Różowa Kokardka', desc: 'Filcowa kokardka ze środkiem z białego guziczka.' },
  { id: 'crown', unlockType: 'buttons', cost: 15, icon: '👑', name: 'Papierowa Korona', desc: 'Złota korona z tektury falistej dla Królowej Rafy.' },
  { id: 'glasses', unlockType: 'buttons', cost: 18, icon: '🕶️', name: 'Okularki-Guziczki', desc: 'Stylowe okrągłe okularki z błyszczących guzików.' },
  { id: 'pirate', unlockType: 'buttons', cost: 20, icon: '🏴‍☠️', name: 'Piracki Kapelusz', desc: 'Ręcznie złożony kapelusz z gazety z białym ściegiem.' },
  { id: 'scarf', unlockType: 'buttons', cost: 24, icon: '🧣', name: 'Szaliczek z Włóczki', desc: 'Pasiasty szaliczek falujący podczas pływania!' },
  { id: 'beret', unlockType: 'buttons', cost: 28, icon: '🎨', name: 'Filcowy Beret Artysty', desc: 'Puszysty bordowy beret z antenką i złotym guziczkiem.' },
  { id: 'tophat', unlockType: 'buttons', cost: 45, icon: '🎩', name: 'Cylinder z Brystolu', desc: 'Elegancki cylinder ze złotą wstążką i ręcznym ściegiem.' },

  // --- ZA GWIAZDKI Z KAMPANII (6) ---
  { id: 'flower', unlockType: 'stars', cost: 0, starsReq: 3, icon: '🌸', name: 'Kwiat Koralowy', desc: 'Pięciopłatkowy kwiatek z pastelowego filcu z guziczkiem.' },
  { id: 'sailor', unlockType: 'stars', cost: 0, starsReq: 6, icon: '⛵', name: 'Czapka Marynarza', desc: 'Biała papierowa czapka origami z powiewającą tasiemką!' },
  { id: 'snorkel', unlockType: 'stars', cost: 0, starsReq: 12, icon: '🤿', name: 'Maska i Fajka Nurka', desc: 'Okularki nurkowe oraz pasiasta fajka puszczająca bąbelki!' },
  { id: 'headphones', unlockType: 'stars', cost: 0, starsReq: 18, icon: '🎧', name: 'Słuchawki z Pomponów', desc: 'Miękki pałąk i pulsujące w rytm pływania pompony!' },
  { id: 'wizard', unlockType: 'stars', cost: 0, starsReq: 27, icon: '🧙', name: 'Kapelusz Czarodziejki', desc: 'Granatowa czapka z bibułki w migoczące złote gwiazdki.' },
  { id: 'celestial_halo', unlockType: 'stars', cost: 0, starsReq: 36, icon: '👼', name: 'Gwiezdna Aureola 36⭐', desc: 'Złota aureola z wirującymi papierowymi gwiazdkami za komplet 36⭐!' },

  // --- WYŁĄCZNIE ZA OSIĄGNIĘCIA / NASZYWKI (5) ---
  { id: 'abyss_lantern', unlockType: 'badge', cost: 0, badgeId: 'aurora_queen', icon: '🏮', name: 'Latarenka Głębinowa', desc: 'Kołysząca się nad czołem gałązka ze świecącym koralikiem z głębin!' },
  { id: 'royal_cape', unlockType: 'badge', cost: 0, badgeId: 'ocean_empress', icon: '🧥', name: 'Królewska Peleryna', desc: 'Falująca szkarłatna peleryna z futrzanym obszyciem ze ściegu!' },
  { id: 'shark_fin', unlockType: 'badge', cost: 0, badgeId: 'king_chomp', icon: '🦈', name: 'Trofeum Króla Rekinów', desc: 'Cesarska korona z pamiątkową tekturową płetwą i rubinem!' },
  { id: 'prism_wings', unlockType: 'badge', cost: 0, badgeId: 'endless_prestige_2', icon: '🦋', name: 'Tęczowe Skrzydełka', desc: 'Trzepoczące podwójne skrzydełka z opalizującego origami!' },
  { id: 'diamond_tiara', unlockType: 'badge', cost: 0, badgeId: 'flawless_finale', icon: '💎', name: 'Diamentowy Diadem', desc: 'Legendarny diadem z folii lustrzanej z iskrzącym brylantem!' }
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

// Helper: count how many species have been eaten at least once or sum eaten counts
const _eaten = (d, id) => d.atlas?.[id]?.eaten || 0;
const _totalEaten = (d) => {
  const fromTotals = d.totals?.totalFishEaten || 0;
  const fromAtlas = Object.values(d.atlas || {}).reduce((acc, e) => acc + (e?.eaten || 0), 0);
  return Math.max(fromTotals, fromAtlas);
};
const _bestEndlessScore = (d) => d.endlessTop5?.[0]?.score || 0;
const _bestEndlessWave = (d) => Math.max(
  d.totals?.bestEndlessWave || 0,
  ...(d.endlessTop5 || []).map((r) => r.wave || 0)
);
const _bestEndlessPrestige = (d) => Math.max(
  d.totals?.bestEndlessPrestige || 1,
  ...(d.endlessTop5 || []).map((r) => r.prestige || 1)
);
const _completedLevelsCount = (d) => Object.values(d.levels || {}).filter((lv) => lv?.completed).length;

export const CRAFT_RANKS = [
  { min: 0,  id: 'apprentice',  icon: '🪡', name: 'Czeladniczka Igły' },
  { min: 10, id: 'stitcher',    icon: '🧵', name: 'Krawcowa Rafy' },
  { min: 22, id: 'artisan',     icon: '✂️', name: 'Artystka Wycinanek' },
  { min: 36, id: 'master',      icon: '🌟', name: 'Mistrzyni Filcu' },
  { min: 52, id: 'grandmaster', icon: '👑', name: 'Arcymistrzyni Dioramy' },
  { min: 66, id: 'legend',      icon: '💎', name: 'Legenda Papierowego Oceanu' }
];

export function getCraftRank(earnedCount) {
  let res = CRAFT_RANKS[0];
  for (const r of CRAFT_RANKS) {
    if (earnedCount >= r.min) res = r;
  }
  return res;
}

export const BADGES = [
  // ========== CAMPAIGN & WORLDS (16) ==========
  {
    id: 'first_bite',
    tier: 'bronze',
    cat: 'campaign',
    icon: '🐠',
    name: 'Pierwsze Chapnięcie',
    desc: 'Zjedz pierwszą rybkę Origami.',
    reward: 5,
    progress: (d) => [Math.min(1, d.totals?.origami || 0), 1],
    check: (d) => (d.totals?.origami || 0) >= 1
  },
  {
    id: 'sun_queen',
    tier: 'bronze',
    cat: 'campaign',
    icon: '☀️',
    name: 'Królowa Słonecznej Rafy',
    desc: 'Ukończ Poziom 1.',
    reward: 8,
    check: (d) => !!d.levels?.level1?.completed
  },
  {
    id: 'ribbon_rider',
    tier: 'bronze',
    cat: 'campaign',
    icon: '🎀',
    name: 'Ujeżdżaczka Wstążek',
    desc: 'Ukończ Poziom 2.',
    reward: 10,
    check: (d) => !!d.levels?.level2?.completed
  },
  {
    id: 'reef_legend',
    tier: 'bronze',
    cat: 'campaign',
    icon: '🏆',
    name: 'Legenda Świata 1',
    desc: 'Ukończ Poziom 3.',
    reward: 15,
    check: (d) => !!d.levels?.level3?.completed
  },
  {
    id: 'wreck_captain',
    tier: 'bronze',
    cat: 'campaign',
    icon: '🏴‍☠️',
    name: 'Kapitan Wraku',
    desc: 'Ukończ Poziom 4: Pokład Wraku.',
    reward: 12,
    check: (d) => !!d.levels?.level4?.completed
  },
  {
    id: 'yarn_sapper',
    tier: 'bronze',
    cat: 'campaign',
    icon: '🧶',
    name: 'Saperka Włóczki',
    desc: 'Ukończ Poziom 5: Kotwicowisko Włóczki.',
    reward: 15,
    check: (d) => !!d.levels?.level5?.completed
  },
  {
    id: 'octopus_tamer',
    tier: 'silver',
    cat: 'campaign',
    icon: '🐙',
    name: 'Pogromczyni Ośmiornicy',
    desc: 'Ukończ Poziom 6: Kajuta Ośmiornicy.',
    reward: 20,
    check: (d) => !!d.levels?.level6?.completed
  },
  {
    id: 'abyss_diver',
    tier: 'bronze',
    cat: 'campaign',
    icon: '🌌',
    name: 'Nurek Głębin',
    desc: 'Ukończ Poziom 7: Bibułkowy Jar.',
    reward: 14,
    check: (d) => !!d.levels?.level7?.completed
  },
  {
    id: 'lantern_dodger',
    tier: 'silver',
    cat: 'campaign',
    icon: '🏮',
    name: 'Pogromczyni Latarni',
    desc: 'Ukończ Poziom 8: Latarnie Żabnic.',
    reward: 16,
    check: (d) => !!d.levels?.level8?.completed
  },
  {
    id: 'aurora_queen',
    tier: 'silver',
    cat: 'campaign',
    icon: '✨',
    name: 'Królowa Zorzy Głębin',
    desc: 'Ukończ Poziom 9: Zorza Głębin.',
    reward: 24,
    check: (d) => !!d.levels?.level9?.completed
  },
  {
    id: 'castle_guest',
    tier: 'silver',
    cat: 'campaign',
    icon: '🏰',
    name: 'Gość Złotego Zamku',
    desc: 'Ukończ Poziom 10: Złoty Dziedziniec.',
    reward: 16,
    check: (d) => !!d.levels?.level10?.completed
  },
  {
    id: 'stained_glass_dancer',
    tier: 'silver',
    cat: 'campaign',
    icon: '🪟',
    name: 'Tancerka Witraży',
    desc: 'Ukończ Poziom 11: Witrażowa Galeria.',
    reward: 18,
    check: (d) => !!d.levels?.level11?.completed
  },
  {
    id: 'ocean_empress',
    tier: 'gold',
    cat: 'campaign',
    icon: '👑',
    name: 'Cesarzowa Oceanu!',
    desc: 'Ukończ Poziom 12: Wielki Finał Papierowej Rafy!',
    reward: 35,
    check: (d) => !!d.levels?.level12?.completed
  },
  {
    id: 'star_collector',
    tier: 'bronze',
    cat: 'campaign',
    icon: '⭐',
    name: 'Gwiazdkowy Skarbiec',
    desc: 'Zdobądź łącznie 6 gwiazdek w kampanii.',
    reward: 12,
    progress: (d, st) => [st.getTotalStars(), 6],
    check: (d, st) => st.getTotalStars() >= 6
  },
  {
    id: 'perfectionist',
    tier: 'silver',
    cat: 'campaign',
    icon: '🌟',
    name: 'Mistrzyni Filcu',
    desc: 'Zdobądź łącznie co najmniej 12 gwiazdek.',
    reward: 25,
    progress: (d, st) => [st.getTotalStars(), 12],
    check: (d, st) => st.getTotalStars() >= 12
  },
  {
    id: 'star_24',
    tier: 'gold',
    cat: 'campaign',
    icon: '💫',
    name: 'Złoty Gwiazdozbiór',
    desc: 'Zdobądź łącznie 24 gwiazdki w kampanii.',
    reward: 35,
    progress: (d, st) => [st.getTotalStars(), 24],
    check: (d, st) => st.getTotalStars() >= 24
  },
  {
    id: 'star_36_all',
    tier: 'diamond',
    cat: 'campaign',
    icon: '💎',
    name: 'Absolutna Perfekcja 36⭐',
    desc: 'Zdobądź komplet 36/36 gwiazdek we wszystkich 12 poziomach!',
    reward: 80,
    progress: (d, st) => [st.getTotalStars(), 36],
    check: (d, st) => st.getTotalStars() >= 36
  },
  {
    id: 'all_worlds_cleared',
    tier: 'gold',
    cat: 'campaign',
    icon: '🗺️',
    name: 'Podróżniczka 4 Światów',
    desc: 'Ukończ wszystkie 12 poziomów kampanii.',
    reward: 40,
    progress: (d) => [_completedLevelsCount(d), 12],
    check: (d) => _completedLevelsCount(d) >= 12
  },

  // ========== SKILL, COMBO & HUNTER CHALLENGES (20) ==========
  {
    id: 'ink_buster',
    tier: 'bronze',
    cat: 'skill',
    icon: '💨',
    name: 'Wiatr w Płetwach',
    desc: 'Rozwiej Zrywem 3 chmury tuszu z bibułki.',
    reward: 14,
    progress: (d) => [d.totals?.inkCleared || 0, 3],
    check: (d) => (d.totals?.inkCleared || 0) >= 3
  },
  {
    id: 'ink_hurricane',
    tier: 'gold',
    cat: 'skill',
    icon: '🌪️',
    name: 'Tajfun z Bibułki',
    desc: 'Rozwiej Zrywem łącznie 25 chmur tuszu.',
    reward: 30,
    progress: (d) => [d.totals?.inkCleared || 0, 25],
    check: (d) => (d.totals?.inkCleared || 0) >= 25
  },
  {
    id: 'rainbow_wave',
    tier: 'bronze',
    cat: 'skill',
    icon: '🌈',
    name: 'Tęczowa Fala!',
    desc: 'Rozpędź kombo aż do Tęczowej Fali x3.',
    reward: 10,
    progress: (d) => [d.totals?.rainbowWaves || 0, 1],
    check: (d) => (d.totals?.rainbowWaves || 0) >= 1
  },
  {
    id: 'rainbow_master',
    tier: 'gold',
    cat: 'skill',
    icon: '🎇',
    name: 'Tęczowa Burza',
    desc: 'Uruchom Tęczową Falę x3 łącznie 15 razy.',
    reward: 32,
    progress: (d) => [d.totals?.rainbowWaves || 0, 15],
    check: (d) => (d.totals?.rainbowWaves || 0) >= 15
  },
  {
    id: 'combo_15',
    tier: 'silver',
    cat: 'skill',
    icon: '🔥',
    name: 'Gorąca Seria x15',
    desc: 'Osiągnij serię 15 chrupnięć pod rząd (Combo x15).',
    reward: 20,
    progress: (d) => [d.totals?.bestCombo || 0, 15],
    check: (d) => (d.totals?.bestCombo || 0) >= 15
  },
  {
    id: 'combo_30',
    tier: 'gold',
    cat: 'skill',
    icon: '⚡',
    name: 'Niepowstrzymana x30',
    desc: 'Osiągnij obłędną serię 30 chrupnięć pod rząd (Combo x30)!',
    reward: 40,
    progress: (d) => [d.totals?.bestCombo || 0, 30],
    check: (d) => (d.totals?.bestCombo || 0) >= 30
  },
  {
    id: 'combo_50',
    tier: 'diamond',
    cat: 'skill',
    icon: '☄️',
    name: 'Kometa Oceanu x50',
    desc: 'Utrzymaj nieprzerwane Combo aż do x50 w jednej grze!',
    reward: 70,
    progress: (d) => [d.totals?.bestCombo || 0, 50],
    check: (d) => (d.totals?.bestCombo || 0) >= 50
  },
  {
    id: 'near_miss_5',
    tier: 'bronze',
    cat: 'skill',
    icon: '😅',
    name: 'O Włos!',
    desc: 'Wykonaj 5 uników Near-Miss („UFF!”) tuż przy drapieżniku lub minie.',
    reward: 12,
    progress: (d) => [d.totals?.nearMisses || 0, 5],
    check: (d) => (d.totals?.nearMisses || 0) >= 5
  },
  {
    id: 'near_miss_25',
    tier: 'silver',
    cat: 'skill',
    icon: '🩰',
    name: 'Baletnica wśród Rekinów',
    desc: 'Wykonaj łącznie 25 uników Near-Miss.',
    reward: 25,
    progress: (d) => [d.totals?.nearMisses || 0, 25],
    check: (d) => (d.totals?.nearMisses || 0) >= 25
  },
  {
    id: 'near_miss_75',
    tier: 'diamond',
    cat: 'skill',
    icon: '🕶️',
    name: 'Kaskaderka Rafy',
    desc: 'Wykonaj łącznie 75 uników Near-Miss — stalowe nerwy!',
    reward: 60,
    progress: (d) => [d.totals?.nearMisses || 0, 75],
    check: (d) => (d.totals?.nearMisses || 0) >= 75
  },
  {
    id: 'near_miss_run_8',
    tier: 'gold',
    cat: 'skill',
    icon: '🎯',
    name: 'Taniec na Krawędzi',
    desc: 'Zrób co najmniej 8 uników Near-Miss w jednej grze.',
    reward: 35,
    progress: (d) => [d.totals?.bestNearMissRun || 0, 8],
    check: (d) => (d.totals?.bestNearMissRun || 0) >= 8
  },
  {
    id: 'flawless_1',
    tier: 'silver',
    cat: 'skill',
    icon: '🛡️',
    name: 'Bez Draśnięcia',
    desc: 'Ukończ dowolny poziom kampanii bez utraty ani jednego serduszka!',
    reward: 22,
    progress: (d) => [d.totals?.flawlessWins || 0, 1],
    check: (d) => (d.totals?.flawlessWins || 0) >= 1
  },
  {
    id: 'flawless_6',
    tier: 'gold',
    cat: 'skill',
    icon: '🪽',
    name: 'Nietykalna Płetwa',
    desc: 'Wygraj 6 poziomów kampanii bez utraty serduszka.',
    reward: 45,
    progress: (d) => [d.totals?.flawlessWins || 0, 6],
    check: (d) => (d.totals?.flawlessWins || 0) >= 6
  },
  {
    id: 'flawless_finale',
    tier: 'diamond',
    cat: 'skill',
    icon: '👑',
    name: 'Nieskazitelna Cesarzowa',
    desc: 'Ukończ Poziom 12 (Wielki Finał) bez utraty ani jednego serduszka!',
    reward: 75,
    progress: (d) => [d.totals?.flawlessFinale || 0, 1],
    check: (d) => (d.totals?.flawlessFinale || 0) >= 1
  },
  {
    id: 'king_chomp',
    tier: 'gold',
    cat: 'skill',
    icon: '🦈',
    name: 'Korona dla Zwyciężczyni',
    desc: 'Schrup Króla Rekinów w Koronie na Etapie 4!',
    reward: 30,
    progress: (d) => [d.totals?.kingChomps || 0, 1],
    check: (d) => (d.totals?.kingChomps || 0) >= 1
  },
  {
    id: 'king_slayer_5',
    tier: 'diamond',
    cat: 'skill',
    icon: '⚔️',
    name: 'Detronizatorka Królów',
    desc: 'Schrup Króla Rekinów łącznie 5 razy (w Finale lub Wiecznej Uczcie)!',
    reward: 75,
    progress: (d) => [d.totals?.kingChomps || 0, 5],
    check: (d) => (d.totals?.kingChomps || 0) >= 5
  },
  {
    id: 'crab_feast',
    tier: 'bronze',
    cat: 'skill',
    icon: '🦀',
    name: 'Krabowa Uczta',
    desc: 'Zjedz 3 Kraby-Spinacze na Etapie 3.',
    reward: 12,
    progress: (d) => [Math.max(d.totals?.crabs || 0, _eaten(d, 'crab')), 3],
    check: (d) => Math.max(d.totals?.crabs || 0, _eaten(d, 'crab')) >= 3
  },
  {
    id: 'crab_banquet',
    tier: 'silver',
    cat: 'skill',
    icon: '🦞',
    name: 'Bankiet ze Spinaczy',
    desc: 'Zjedz łącznie 20 Krabów-Spinaczy.',
    reward: 25,
    progress: (d) => [Math.max(d.totals?.crabs || 0, _eaten(d, 'crab')), 20],
    check: (d) => Math.max(d.totals?.crabs || 0, _eaten(d, 'crab')) >= 20
  },
  {
    id: 'predator_eater_eel',
    tier: 'silver',
    cat: 'skill',
    icon: '🐍',
    name: 'Supłaczka Węgorzy',
    desc: 'Schrup łącznie 8 Węgorzy-Sznurówek na Etapie 3+.',
    reward: 24,
    progress: (d) => [Math.max(d.totals?.eels || 0, _eaten(d, 'eel')), 8],
    check: (d) => Math.max(d.totals?.eels || 0, _eaten(d, 'eel')) >= 8
  },
  {
    id: 'predator_eater_sword',
    tier: 'gold',
    cat: 'skill',
    icon: '🗡️',
    name: 'Szermierka z Folii',
    desc: 'Schrup łącznie 10 Kryształowych Mieczników.',
    reward: 32,
    progress: (d) => [Math.max(d.totals?.swordfish || 0, _eaten(d, 'swordfish')), 10],
    check: (d) => Math.max(d.totals?.swordfish || 0, _eaten(d, 'swordfish')) >= 10
  },
  {
    id: 'predator_eater_angler',
    tier: 'gold',
    cat: 'skill',
    icon: '🔦',
    name: 'Pogromczyni Głębinowych Latarni',
    desc: 'Schrup łącznie 10 Żabnic-Latarenek.',
    reward: 32,
    progress: (d) => [Math.max(d.totals?.anglers || 0, _eaten(d, 'angler')), 10],
    check: (d) => Math.max(d.totals?.anglers || 0, _eaten(d, 'angler')) >= 10
  },
  {
    id: 'predator_eater_octo',
    tier: 'silver',
    cat: 'skill',
    icon: '🧤',
    name: 'Łowczyni Ośmiornic',
    desc: 'Schrup łącznie 8 Ośmiornic z Rękawiczki.',
    reward: 26,
    progress: (d) => [Math.max(d.totals?.octopuses || 0, _eaten(d, 'octopus')), 8],
    check: (d) => Math.max(d.totals?.octopuses || 0, _eaten(d, 'octopus')) >= 8
  },
  {
    id: 'shark_eater_empress',
    tier: 'gold',
    cat: 'skill',
    icon: '🦷',
    name: 'Postrach Rekinów',
    desc: 'Jako Cesarzowa (Etap 4) schrup łącznie 6 Rekinów lub Rekinów-Młotów!',
    reward: 40,
    progress: (d) => [Math.max(d.totals?.sharks || 0, _eaten(d, 'shark') + _eaten(d, 'hammerhead')), 6],
    check: (d) => Math.max(d.totals?.sharks || 0, _eaten(d, 'shark') + _eaten(d, 'hammerhead')) >= 6
  },

  // ========== ENDLESS 2.0 ENDGAME (10) ==========
  {
    id: 'endless_survivor',
    tier: 'bronze',
    cat: 'endless',
    icon: '♾️',
    name: 'Długa Fala',
    desc: 'Zdobądź co najmniej 3 000 pkt w Wiecznej Uczcie.',
    reward: 15,
    progress: (d) => [_bestEndlessScore(d), 3000],
    check: (d) => _bestEndlessScore(d) >= 3000
  },
  {
    id: 'endless_10k',
    tier: 'silver',
    cat: 'endless',
    icon: '🌊',
    name: 'Weteranka Fal (10k)',
    desc: 'Zdobądź 10 000 pkt w jednej Wiecznej Uczcie.',
    reward: 28,
    progress: (d) => [_bestEndlessScore(d), 10000],
    check: (d) => _bestEndlessScore(d) >= 10000
  },
  {
    id: 'endless_25k',
    tier: 'gold',
    cat: 'endless',
    icon: '🔱',
    name: 'Władczyni Bezmiaru (25k)',
    desc: 'Zdobądź 25 000 pkt w jednej Wiecznej Uczcie!',
    reward: 45,
    progress: (d) => [_bestEndlessScore(d), 25000],
    check: (d) => _bestEndlessScore(d) >= 25000
  },
  {
    id: 'endless_50k',
    tier: 'diamond',
    cat: 'endless',
    icon: '🌌',
    name: 'Bóstwo Papierowego Oceanu (50k)',
    desc: 'Przekrocz legendarne 50 000 pkt w Wiecznej Uczcie!',
    reward: 90,
    progress: (d) => [_bestEndlessScore(d), 50000],
    check: (d) => _bestEndlessScore(d) >= 50000
  },
  {
    id: 'endless_wave_5',
    tier: 'bronze',
    cat: 'endless',
    icon: '✨',
    name: 'Zanurzenie w Głębiny',
    desc: 'Dotrzyj do Fali 5 (Świecące Głębiny) w Wiecznej Uczcie.',
    reward: 16,
    progress: (d) => [_bestEndlessWave(d), 5],
    check: (d) => _bestEndlessWave(d) >= 5
  },
  {
    id: 'endless_wave_8',
    tier: 'silver',
    cat: 'endless',
    icon: '🏰',
    name: 'Okrążenie 4 Biomów',
    desc: 'Dotrzyj aż do Fali 8 (Królewski Zamek + Boss) w Wiecznej Uczcie.',
    reward: 30,
    progress: (d) => [_bestEndlessWave(d), 8],
    check: (d) => _bestEndlessWave(d) >= 8
  },
  {
    id: 'endless_wave_12',
    tier: 'gold',
    cat: 'endless',
    icon: '🚀',
    name: 'Turbo Pętla (Fala 12)',
    desc: 'Przetrwaj do Fali 12 w przyspieszonej II Pętli Wiecznej Uczty!',
    reward: 50,
    progress: (d) => [_bestEndlessWave(d), 12],
    check: (d) => _bestEndlessWave(d) >= 12
  },
  {
    id: 'endless_wave_16',
    tier: 'diamond',
    cat: 'endless',
    icon: '🌠',
    name: 'Wieczna Legenda (Fala 16)',
    desc: 'Przetrwaj aż do Fali 16 w Wiecznej Uczcie — czysty kunszt!',
    reward: 85,
    progress: (d) => [_bestEndlessWave(d), 16],
    check: (d) => _bestEndlessWave(d) >= 16
  },
  {
    id: 'endless_prestige_2',
    tier: 'gold',
    cat: 'endless',
    icon: '♻️',
    name: 'Odrodzenie Prestiżu ×2',
    desc: 'Osiągnij Cykl Prestiżu ×2 w Wiecznej Uczcie (napełnij Etap 4)!',
    reward: 38,
    progress: (d) => [_bestEndlessPrestige(d), 2],
    check: (d) => _bestEndlessPrestige(d) >= 2
  },
  {
    id: 'endless_prestige_3',
    tier: 'diamond',
    cat: 'endless',
    icon: '💠',
    name: 'Nieskończony Cykl ×3',
    desc: 'Wbij aż Cykl Prestiżu ×3 w jednej rozgrywce Wiecznej Uczty!',
    reward: 80,
    progress: (d) => [_bestEndlessPrestige(d), 3],
    check: (d) => _bestEndlessPrestige(d) >= 3
  },

  // ========== COLLECTION, WORKSHOP & LONG-TERM MASTERY (14) ==========
  {
    id: 'firefly_feast',
    tier: 'bronze',
    cat: 'collection',
    icon: '💡',
    name: 'Świetlikowa Uczta',
    desc: 'Zjedz łącznie 15 Origami-Świetlików.',
    reward: 15,
    progress: (d) => [d.totals?.fireflies || 0, 15],
    check: (d) => (d.totals?.fireflies || 0) >= 15
  },
  {
    id: 'koi_harvester',
    tier: 'silver',
    cat: 'collection',
    icon: '🎏',
    name: 'Złote Żniwa Karpi',
    desc: 'Zjedz łącznie 30 Złotych Origami-Karpi.',
    reward: 24,
    progress: (d) => [d.totals?.koi || 0, 30],
    check: (d) => (d.totals?.koi || 0) >= 30
  },
  {
    id: 'pearl_hunter',
    tier: 'bronze',
    cat: 'collection',
    icon: '🦪',
    name: 'Łowczyni Pereł',
    desc: 'Zbierz łącznie 5 pereł z małży.',
    reward: 10,
    progress: (d) => [d.totals?.pearls || 0, 5],
    check: (d) => (d.totals?.pearls || 0) >= 5
  },
  {
    id: 'pearl_baroness',
    tier: 'gold',
    cat: 'collection',
    icon: '📿',
    name: 'Królowa Naszyjników',
    desc: 'Zbierz łącznie 25 pereł z małży.',
    reward: 35,
    progress: (d) => [d.totals?.pearls || 0, 25],
    check: (d) => (d.totals?.pearls || 0) >= 25
  },
  {
    id: 'gold_pearl_5',
    tier: 'gold',
    cat: 'collection',
    icon: '🟡',
    name: 'Złoty Blask Małży',
    desc: 'Zdobądź łącznie 5 rzadkich Złotych Pereł.',
    reward: 35,
    progress: (d) => [d.totals?.goldPearls || 0, 5],
    check: (d) => (d.totals?.goldPearls || 0) >= 5
  },
  {
    id: 'feast_150',
    tier: 'silver',
    cat: 'collection',
    icon: '🍽️',
    name: 'Wielki Apetyt (150)',
    desc: 'Zjedz łącznie 150 stworzeń we wszystkich trybach.',
    reward: 18,
    progress: (d) => [_totalEaten(d), 150],
    check: (d) => _totalEaten(d) >= 150
  },
  {
    id: 'feast_500',
    tier: 'gold',
    cat: 'collection',
    icon: '🐋',
    name: 'Nienasycona Rafa (500)',
    desc: 'Zjedz łącznie 500 stworzeń — prawdziwa uczta!',
    reward: 40,
    progress: (d) => [_totalEaten(d), 500],
    check: (d) => _totalEaten(d) >= 500
  },
  {
    id: 'feast_1500',
    tier: 'diamond',
    cat: 'collection',
    icon: '🌌',
    name: 'Pożeraczka Papieru (1500)',
    desc: 'Zjedz łącznie 1 500 wycinanek — absolutna legenda!',
    reward: 85,
    progress: (d) => [_totalEaten(d), 1500],
    check: (d) => _totalEaten(d) >= 1500
  },
  {
    id: 'fashion_fish',
    tier: 'bronze',
    cat: 'collection',
    icon: '🎀',
    name: 'Rybka z Klasą',
    desc: 'Odblokuj nową rybkę lub ozdobę w Pracowni.',
    reward: 8,
    check: (d, st) => (d.unlockedHeroes?.length || 1) > 1 || countUnlockedAccessories(d, st) >= 1
  },
  {
    id: 'all_heroes',
    tier: 'gold',
    cat: 'collection',
    icon: '🐠',
    name: 'Pełna Ławica Bohaterów',
    desc: 'Odblokuj wszystkie 5 grywalnych rybek w Pracowni.',
    reward: 40,
    progress: (d) => [d.unlockedHeroes?.length || 1, HERO_SKINS.length],
    check: (d) => (d.unlockedHeroes?.length || 1) >= HERO_SKINS.length
  },
  {
    id: 'all_accessories',
    tier: 'silver',
    cat: 'collection',
    icon: '🎩',
    name: 'Królewska Garderoba',
    desc: 'Odblokuj co najmniej 10 z 18 animowanych ozdób w Pracowni.',
    reward: 35,
    progress: (d, st) => [countUnlockedAccessories(d, st), 10],
    check: (d, st) => countUnlockedAccessories(d, st) >= 10
  },
  {
    id: 'hero_mastery_all',
    tier: 'diamond',
    cat: 'collection',
    icon: '🎭',
    name: 'Mistrzyni Wszystkich Rybek',
    desc: 'Wygraj co najmniej 1 poziom kampanii każdą z 5 grywalnych rybek!',
    reward: 65,
    progress: (d) => [(d.totals?.heroesWonWith || []).length, HERO_SKINS.length],
    check: (d) => (d.totals?.heroesWonWith || []).length >= HERO_SKINS.length
  },
  {
    id: 'atlas_keeper',
    tier: 'gold',
    cat: 'collection',
    icon: '📖',
    name: 'Kustoszka Atlasu',
    desc: 'Odkryj wszystkie 21 wpisów w Atlasie Wycinanek.',
    reward: 35,
    progress: (d) => [ATLAS_SPECIES.filter((sp) => !!d.atlas?.[sp.id]?.seen).length, ATLAS_SPECIES.length],
    check: (d) => ATLAS_SPECIES.every((sp) => !!d.atlas?.[sp.id]?.seen)
  },
  {
    id: 'atlas_gourmet',
    tier: 'diamond',
    cat: 'collection',
    icon: '🍽️',
    name: 'Smakoszka 100% Atlasu',
    desc: 'Spróbuj (zjedz co najmniej raz) KAŻDEGO z 13 jadalnych gatunków w Atlasie!',
    reward: 75,
    progress: (d) => [
      ATLAS_SPECIES.filter((sp) => sp.canEat && (d.atlas?.[sp.id]?.eaten || 0) > 0).length,
      ATLAS_SPECIES.filter((sp) => sp.canEat).length
    ],
    check: (d) => ATLAS_SPECIES.filter((sp) => sp.canEat).every((sp) => (d.atlas?.[sp.id]?.eaten || 0) > 0)
  },
  {
    id: 'veteran_30_runs',
    tier: 'silver',
    cat: 'collection',
    icon: '🧭',
    name: 'Stara Wyjadaczka (30 wypraw)',
    desc: 'Rozegraj łącznie 30 wypraw (w kampanii lub Wiecznej Uczcie).',
    reward: 25,
    progress: (d) => [d.totals?.runs || 0, 30],
    check: (d) => (d.totals?.runs || 0) >= 30
  }
];

export function getHeroById(id) {
  return HERO_SKINS.find((h) => h.id === id) || HERO_SKINS[0];
}

export function getAccessoryById(id) {
  return ACCESSORIES.find((a) => a.id === id) || ACCESSORIES[0];
}

export function getBadgeById(id) {
  return BADGES.find((b) => b.id === id) || null;
}

export function isAccessoryUnlocked(acc, data, store = null) {
  if (!acc || acc.id === 'none' || acc.unlockType === 'free') return true;
  if (data?.unlockedAccessories?.includes(acc.id)) return true;
  if (acc.unlockType === 'stars') {
    const stars = store
      ? store.getTotalStars()
      : Object.values(data?.levels || {}).reduce((s, lv) => s + (lv?.stars || 0), 0);
    return stars >= (acc.starsReq || 0);
  }
  if (acc.unlockType === 'badge') {
    return !!data?.badges?.[acc.badgeId];
  }
  return false;
}

export function countUnlockedAccessories(data, store = null) {
  return ACCESSORIES.reduce((acc, item) => (
    item.id !== 'none' && isAccessoryUnlocked(item, data, store) ? acc + 1 : acc
  ), 0);
}
