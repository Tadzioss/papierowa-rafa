// Bilingual i18n Engine (Polish 'pl' & English 'en') with automatic device locale detection

export function detectDeviceLang() {
  if (typeof navigator === 'undefined') return 'en';
  const primary = (Array.isArray(navigator.languages) && navigator.languages.length > 0)
    ? navigator.languages[0]
    : (navigator.language || navigator.userLanguage || 'en');
  return String(primary || 'en').toLowerCase().startsWith('pl') ? 'pl' : 'en';
}

export function resolveLang(prefLang) {
  if (prefLang === 'pl' || prefLang === 'en') return prefLang;
  return detectDeviceLang();
}

let currentLang = detectDeviceLang();

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = lang === 'pl' ? 'pl' : 'en';
  if (typeof document !== 'undefined') {
    if (document.documentElement) document.documentElement.lang = currentLang;
    document.title = t('app.docTitle');
  }
  return currentLang;
}

const STRINGS = {
  pl: {
    'app.docTitle': 'Papierowa Rafa — Filcowa Uczta',
    'app.title': 'Papierowa Rafa',
    'hud.pts': 'PKT',
    'hud.levelShort': 'P{num}',
    'hud.waveShort': '∞ F{wave}',
    'hud.goldenWave': 'ZŁOTA FALA',
    'hud.goldenWaveX2': 'ZŁOTA FALA x2!',
    'hud.rainbowWaveX3': 'TĘCZOWA FALA x3!',
    'hud.combo': 'KOMBO x{n}',
    'hud.growthTitle': 'Postęp wzrostu',
    'hud.surgeTitle': 'Pasek Złotej Fali',
    'hud.stopMotionTitle': 'Tryb 60 FPS / Stop-motion',
    'hud.musicTitle': 'Muzyka WŁ/WYŁ',
    'hud.sfxTitle': 'Dźwięki WŁ/WYŁ',
    'hud.pauseTitle': 'Pauza (P / Esc)',
    'hud.shield': '🛡️ Tarcza',
    'hud.current': '💨 Prąd!',
    'hud.dashTop': 'ZRYW',
    'hud.dashSub': 'DASH',
    'hud.joyAria': 'Joystick sterowania',
    'hud.dashAria': 'Zryw',

    'hub.starsTitle': 'Zdobyte gwiazdki',
    'hub.buttonsTitle': 'Zebrane Złote Guziki',
    'hub.options': '⚙️ Opcje',
    'hub.langSwitchTitle': 'Zmień język (PL / EN)',
    'hub.hapticsLabel': '📳 Wibracje: {state}',
    'hub.leftHandedFull': '✋ Układ leworęczny: {state}',
    'hub.leftHandedShort': '✋ Leworęczny: {state}',
    'hub.langPref': '🌐 Język: {label}',
    'hub.langName': 'Polski',
    'hub.on': 'WŁ',
    'hub.off': 'WYŁ',
    'hub.settingsHint': 'Układ leworęczny przenosi Joystick na prawą stronę, a przycisk ZRYW na lewą.',
    'hub.worldTabAria': 'Wybór świata',
    'hub.mapAria': 'Interaktywna Mapa Kampanii',
    'hub.nodesAria': 'Lokacje na mapie',
    'hub.workshop': '✂️ Pracownia',
    'hub.atlas': '📖 Atlas & 🏅',
    'hub.endless': '♾️ Wieczna Uczta',
    'hub.controlsHint': 'Kliknij punkt na mapie, żeby podpłynąć • Telefon: <strong>Joystick</strong> + <strong>ZRYW</strong>',
    'hub.checkUpdate': '↻ Sprawdź aktualizacje',
    'hub.creditsBtn': '👑 Napisy Finałowe',
    'hub.dockLocked': '🔒 Ukończ Poziom {prev}',
    'hub.dockBest': '🏆 Rekord: {score} pkt',
    'hub.dockNew': '✨ Nowa lokacja',
    'hub.playLocked': '🔒 Zablokowany',
    'hub.playLevel': '▶ Płyń — Poziom {num}',
    'hub.playLevelNew': '▶ Płyń — Poziom {num}!',
    'hub.lockedSuffix': ' (zablokowany)',
    'hub.unlockPrevToast': 'UKOŃCZ NAJPIERW POZIOM {prev}!',

    'workshop.title': '✂️ Pracownia Rękodzieła',
    'workshop.sub': 'Odblokowuj rybki i 18 animowanych ozdób za Guziki, Gwiazdki i Naszywki!',
    'workshop.tabHeroes': '🐠 Rybki (5)',
    'workshop.tabAccessories': '👑 Ozdoby (18)',
    'workshop.filterAll': 'Wszystkie',
    'workshop.filterButtons': '🟡 Za Guziki',
    'workshop.filterStars': '⭐ Za Gwiazdki',
    'workshop.filterBadge': '🏅 Za Naszywki',
    'workshop.heroEquipped': '✓ Wybrana rybka',
    'workshop.heroEquip': 'Załóż rybkę',
    'workshop.heroBuy': '🟡 {cost} — Uszyj!',
    'workshop.accEquipped': '✓ Założone',
    'workshop.accEquip': 'Załóż',
    'workshop.accBuy': '🟡 {cost} — Kup!',
    'workshop.free': 'Darmowe',
    'workshop.starReqPill': '⭐ Wymaga {req} gwiazdek',
    'workshop.starUnlockedPill': '⭐ Odblokowane ({req}⭐)',
    'workshop.badgeReqPill': '🏅 Naszywka: {name}',
    'workshop.badgeUnlockedPill': '🏅 Zdobyte za naszywkę!',
    'workshop.lockStarsBtn': '🔒 {cur}/{req} ⭐',
    'workshop.lockBadgeBtn': '🔒 Tylko za Naszywkę',
    'workshop.tryOnBtn': '👁️ Przymierz',
    'workshop.tryingBanner': '👁️ Podgląd ozdoby: {name}',
    'workshop.needButtons': 'POTRZEBUJESZ {cost} ZŁOTYCH GUZIKÓW!',
    'workshop.needStars': 'ZDOBĄDŹ {req} ⭐ W KAMPANII (MASZ {cur}/{req})!',
    'workshop.needBadge': 'ODBLOKUJ NASZYWKĘ: {name}!',
    'workshop.stitchedToast': 'USZYTO: {name}!',
    'workshop.accToast': 'OZDOBA: {name}!',
    'workshop.badgeToast': '🏅 NASZYWKA: {name} (+{reward} 🟡)!',

    'atlas.title': '📖 Księga Papierowej Rafy',
    'atlas.subDefault': 'Odkryte wycinanki i zdobyte filcowe naszywki',
    'atlas.subCounts': 'Odkryto {seen}/{totalSp} gatunków • Zdobyto {badges}/{totalBadges} naszywek',
    'atlas.tabSpecies': '📘 Atlas Wycinanek',
    'atlas.tabBadges': '🏅 Filcowe Naszywki',
    'atlas.unseenName': '??? (Nieodkryty)',
    'atlas.unseenFact': 'Wypłyń na rafę, aby spotkać tego mieszkańca!',
    'atlas.eatenTag': 'Zjedzono: {count}',
    'atlas.filterAll': 'Wszystkie',
    'atlas.filterTodo': 'Do zdobycia',
    'atlas.filterDone': 'Zdobyte',
    'atlas.filterCampaign': '🗺️ Kampania',
    'atlas.filterSkill': '⚔️ Wyzwania',
    'atlas.filterEndless': '♾️ Wieczna Uczta',
    'atlas.filterCollection': '✂️ Kolekcja',
    'atlas.tierBronze': 'Brąz',
    'atlas.tierSilver': 'Srebro',
    'atlas.tierGold': 'Złoto',
    'atlas.tierDiamond': 'Diament',
    'atlas.rankBanner': '{icon} Ranga: {rank} • {earned}/{total} naszywek',
    'atlas.emptyFilter': 'Brak naszywek w tej kategorii!',

    'endless.title': '♾️ Wieczna Uczta 2.0',
    'endless.sub': 'Podróż przez 4 Biomy, Etap 4 Cesarzowej, Fale Bossów i Prestiż ×2/×3!',
    'endless.wave12': '☀️ <strong>4 Biomy na żywo</strong><br/>Rafa → Wrak → Głębiny → Zamek',
    'endless.wave34': '👑 <strong>Fala Bossa (co 4)</strong><br/>Etap 4 &amp; Król Rekinów!',
    'endless.wave56': '♻️ <strong>Prestiż ×2/×3</strong><br/>100% Etapu 4 = nowy cykl!',
    'endless.rewardNote': 'Co 2 fale zmieniasz biom i odzyskujesz <strong>+1 ♥</strong>, a każde 100% Etapu 4 zwiększa stały mnożnik punktów <strong>×2, ×3, ×4!</strong>',
    'endless.emptyLb': 'Brak jeszcze rekordów — wskakuj i ustanów pierwszy wynik Top 5!',
    'endless.waveLabel': 'Fala {n}',
    'endless.wavePrestigeLabel': 'Fala {n} • ×{p}',
    'endless.ptsUnit': '{score} pkt',
    'endless.startBtn': '▶ Start Wiecznej Uczty 2.0!',

    'update.ready': '✨ Nowa wersja gry gotowa!',
    'update.apply': 'Aktualizuj',
    'update.pwaOnly': 'Sprawdzanie działa w zainstalowanym PWA',
    'update.checking': 'Sprawdzam aktualizacje...',
    'update.found': 'Znaleziono nową wersję!',
    'update.downloading': 'Pobieram nową wersję w tle...',
    'update.latest': 'Masz najnowszą wersję (v{ver})!',
    'update.offline': 'Tryb offline — brak połączenia',

    'pause.title': 'Pauza',
    'pause.subDefault': 'Rybki chwilę odpoczywają na kartonowej rafie.',
    'pause.subLevel': '{title} — chwila oddechu pod wodą.',
    'pause.resume': '▶ Wznów grę',
    'pause.restart': '↻ Od nowa',
    'pause.map': '🗺️ Mapa Rafy',

    'end.levelComplete': 'Poziom {num} Ukończony!',
    'end.grandFinaleComplete': '👑 Wielki Finał Ukończony!',
    'end.gameOver': 'Koniec Przygody!',
    'end.endlessTitle': 'Wieczna Uczta — Fala {wave}!',
    'end.endlessTitlePrestige': 'Wieczna Uczta — Fala {wave} (Prestiż ×{p})!',
    'end.top5': '🏆 #{rank} W TOP 5!',
    'end.endlessDefaultSub': 'Świetny bieg bez końca — spróbuj pobić swój rekord!',
    'end.w1Win3': 'Mistrzyni całego Świata 1! Wypłyń teraz do Świata 2 — Wraku z Tektury!',
    'end.w1Win': 'Ukończyłeś Słoneczną Rafę! Czeka na Ciebie Świat 2 — Zatopiony Statek!',
    'end.w2Win3': 'Kapitan Wraku! Czas zanurkować w Świat 3 — Świecące Głębiny z Bibułki!',
    'end.w2Win': 'Ukończyłeś Zatopiony Statek! Otwierają się neonowe Głębiny Świata 3!',
    'end.w3Win3': 'Królowa Zorzy Głębin! Czas otworzyć bramy Świata 4 — Królewskiego Zamku z Koronki i Złota!',
    'end.w3Win': 'Rozświetliłeś Świecące Głębiny! Czeka wielki Świat 4 — Królewski Zamek!',
    'end.w4WinKing': '👑 CESARZOWA OCEANU! Schrupałaś Króla Rekinów w Papierowej Koronie — wszystkie 4 Światy należą do Ciebie!',
    'end.w4Win': '👑 CESARZOWA OCEANU! Zdobyłaś Królewski Zamek i ukończyłaś wszystkie 12 poziomów!',
    'end.stdWin3': 'Absolutna Królowa Głębin! Odblokowano kolejny poziom!',
    'end.stdWin': 'Świetne pływanie! Kolejny poziom jest już otwarty!',
    'end.defeatDefault': 'Głębina była dziś groźna — spróbuj jeszcze raz!',
    'end.newBadgeBanner': '🏅 Nowa naszywka: {names} (+{bonus} 🟡!)',
    'end.statScore': 'Wynik końcowy',
    'end.statBest': 'Najlepszy wynik',
    'end.statButtons': '🟡 Złote Guziki',
    'end.statPearls': 'Perły & Max Kombo',
    'end.statOrigami': 'Zjedzone Origami',
    'end.statMedium': 'Skalary / Rozdymki',
    'end.statLarge': 'Barakudy / Kraby',
    'end.btnCredits': '👑 Wielki Finał i Napisy!',
    'end.btnNextW2': '🏴‍☠️ Świat 2 — Poziom 4: {name}',
    'end.btnNextW3': '✨ Świat 3 — Poziom 7: {name}',
    'end.btnNextW4': '👑 Świat 4 — Poziom 10: {name}',
    'end.btnNextStd': '▶ Poziom {num}: {name}',
    'end.btnAgain': '↻ Zagraj ponownie',
    'end.btnMap': '🗺️ Mapa Rafy',

    'credits.title': 'Cesarzowa Papierowej Rafy!',
    'credits.sub': 'Wielki Finał — Wszystkie 4 Światy Zdobyte!',
    'credits.ribbonKing': '🦈 Schrupano Króla Rekinów ×{n}!',
    'credits.ribbonCastle': '👑 Królewski Zamek z Koronki i Złota Zdobyty!',
    'credits.statStars': '⭐ Gwiazdki',
    'credits.statAtlas': '📖 Atlas Wycinanek',
    'credits.statBadges': '🏅 Naszywki',
    'credits.statButtons': '🟡 Skarbiec Guzików',
    'credits.note1': '<strong>✂️ Rękodzielnicza Kronika:</strong> uszyto z filcu, wycięto z tektury falistej, podświetlono bibułką i ozdobiono złotą folią.',
    'credits.note2': '4 Światy • 12 Poziomów • 5 Grywalnych Rybek • 21 Gatunków • 66 Naszywek • 4 Ścieżki Muzyczne',
    'credits.thanks': 'Dziękujemy za wspólną podwodną podróż po Papierowej Rafie! 🐠✨',
    'credits.btnEndless': '♾️ Wieczna Uczta 2.0',
    'credits.btnMap': '🗺️ Wróć na Mapę',

    'toast.hapticsOn': 'WIBRACJE WŁĄCZONE',
    'toast.hapticsOff': 'WIBRACJE WYŁĄCZONE',
    'toast.leftOn': 'UKŁAD LEWORĘCZNY: JOYSTICK PO PRAWEJ',
    'toast.leftOff': 'UKŁAD STANDARDOWY: JOYSTICK PO LEWEJ',
    'toast.stopMotionOn': 'TRYB STOP-MOTION (15 FPS)',
    'toast.stopMotionOff': 'TRYB PŁYNNY (60 FPS)',
    'toast.langSwitched': '🌐 JĘZYK: POLSKI',

    // Gameplay Toasts, Popups & Causes
    'game.bossCrown': '👑 SCHRUP GO!',
    'game.inkCleared': 'ROZWIANO TUSZ +40!',
    'game.eelPts': 'WĘGORZ +{pts}!',
    'game.eelHitShort': 'KŁAP! WĘGORZ!',
    'game.eelHitLong': 'Złapał Cię Węgorz-Sznurówka z bulaju!',
    'game.mineHitShort': 'BUM! KŁĘBEK!',
    'game.mineHitLong': 'Wybuchła Mina z Kłębka Włóczki!',
    'game.octoPts': 'OŚMIORNICA +{pts}!',
    'game.octoHitShort': 'AUĆ! OŚMIORNICA!',
    'game.octoHitLong': 'Złapała Cię Ośmiornica z Rękawiczki!',
    'game.crabPts': 'KRAB +{pts}!',
    'game.crabHitShort': 'KŁAP! KRAB!',
    'game.crabHitLong': 'Uszczypnął Cię Krab-Spinacz!',
    'game.chestToast': 'SKRZYNIA SKARBÓW! ŁAP ZŁOTE GUZIKI!',
    'game.buttonPts': 'GUZIK +{pts}',
    'game.wave2': '🌊 FALA 2: PRĄDY WSTĄŻKOWE I KRABY! (+3 🟡)',
    'game.wave3': '🦈 FALA 3: REKIN-MŁOT I SKRZYNIA SKARBÓW! (+3 🟡)',
    'game.wave4': '🧶 FALA 4: MANTY I MINY Z WŁÓCZKI! (+3 🟡{heal})',
    'game.wave5': '🏮 FALA 5: ŚWIETLIKI I ŻABNICA-LATARENKA! (+3 🟡{heal})',
    'game.wave6': '👑 FALA 6: ZŁOTE KARPIE I KRYSZTAŁOWY MIECZNIK! (+3 🟡{heal})',
    'game.waveN': '🌊 FALA {wave}! (+3 🟡{heal})',
    'game.wavePopup': 'FALA {wave}! +3 🟡',
    'game.endlessWreckWave': '🏴‍☠️ FALA {wave}: ZATOPIONY WRAK! SKRZYNIA, MANTY I MINY! (+3 🟡)',
    'game.endlessBossWave': '👑 FALA BOSSA {wave}: NADPŁYWA KRÓL REKINÓW W KORONIE! (+5 🟡{heal})',
    'game.endlessAbyssWave': '✨ FALA {wave}: ŚWIECĄCE GŁĘBINY OLED! ŁAP ŚWIETLIKI! (+3 🟡{heal})',
    'game.endlessInkWave': '🐙 FALA {wave}: ZASADZKA OŚMIORNIC! ROZWIEWAJ TUSZ ZRYWEM! (+3 🟡{heal})',
    'game.endlessPalaceWave': '👑 FALA {wave}: ZŁOTA GORĄCZKA W ZAMKU! KARPIE I MIECZNIKI! (+3 🟡{heal})',
    'game.endlessTurboLoop': '🚀 FALA {wave}: TURBO PĘTLA {loop}! SZYBSZE REKINY! (+3 🟡{heal})',
    'game.prestigeBurst': '♻️ PRESTIŻ ×{n}!',
    'game.prestigeToast': '♻️ CYKL PRESTIŻU ×{n}! WSZYSTKIE PUNKTY ×{n} + TARCZA + 1 ♥!',
    'game.kingIncoming': '👑 NADPŁYWA KRÓL REKINÓW W KORONIE — SCHRUP GO!',
    'game.pufferHitShort': 'AUĆ! ROZDYMKA!',
    'game.pufferHitLong': 'Ukłuła Cię nadęta Rozdymka-Pompon!',
    'game.hitKingShort': 'CHAP! KRÓL REKINÓW!',
    'game.hitKingLong': 'Król Rekinów w Koronie był jeszcze za duży — urośnij do Etapu 4!',
    'game.hitSwordShort': 'CIACH! MIECZNIK!',
    'game.hitSwordLong': 'Przebił Cię błyskawiczny Kryształowy Miecznik z Folii!',
    'game.hitHammerShort': 'CHAP! REKIN-MŁOT!',
    'game.hitHammerLong': 'Dopadł Cię błyskawiczny Kartonowy Rekin-Młot!',
    'game.hitAnglerShort': 'KŁAP! ŻABNICA!',
    'game.hitAnglerLong': 'Złapała Cię Żabnica-Latarenka z głębin!',
    'game.hitSharkShort': 'CHAP! REKIN!',
    'game.hitSharkLong': 'Złapał Cię Wielorybi Rekin w kropki!',
    'game.hitBarracudaShort': 'CHAP! BARAKUDA!',
    'game.hitBarracudaLong': 'Dopadła Cię głodna Filcowa Barakuda!',
    'game.hitMantaShort': 'AUĆ! MANTA!',
    'game.hitMantaLong': 'Zderzyłeś się ze skrzydłem Manty-Latawca!',
    'game.hitAngelShort': 'ZA DUŻY SKALAR!',
    'game.hitAngelLong': 'Kartonowy Skalar był jeszcze za duży!',
    'game.auroraGolden': '✨ ZORZA GŁĘBIN! ZŁOTA FALA x2!',
    'game.goldenWaveToast': 'ZŁOTA FALA! x2',
    'game.auroraRainbow': '🌈 PEŁNA ZORZA GŁĘBIN! TĘCZOWA FALA x3!',
    'game.rainbowWaveToast': 'TĘCZOWA FALA! x3',
    'game.kingChompBurst': '👑 CHRUP! KRÓL REKINÓW!',
    'game.kingChompPopup': '👑 KRÓL REKINÓW +{pts}!',
    'game.swordPts': 'MIECZNIK +{pts}!',
    'game.anglerPts': 'ŻABNICA +{pts}!',
    'game.glowPts': 'BLASK +{pts}',
    'game.koiBonusPts': 'KARP +{pts} (+1 🟡)',
    'game.growStage4': '👑 ETAP 4: CESARZOWA OCEANU! SCHRUP KRÓLA REKINÓW W KORONIE!',
    'game.growStage2': 'ROŚNIESZ! ETAP 2 — ZJADAJ SKALARY I SPOKOJNE ROZDYMKI!',
    'game.growStage3': 'ETAP 3: KRÓLOWA! ZJADAJ BARAKUDY, KRABY, MANTY, MIECZNIKI I OŚMIORNICE!',
    'game.finaleVictoryToast': '👑 WIELKI FINAŁ UKOŃCZONY! PARADA KONFETTI!',
    'game.levelDoneToast': '{name} — UKOŃCZONO!',
    'game.shieldSaved': 'TARCZA OCHRONIŁA!',
    'game.shieldShort': 'TARCZA!',
    'game.shieldToast': 'TARCZA-BĄBELEK AKTYWNA!',
    'game.zapStun': 'BZZZT! PARALIŻ!',
    'game.clamHitShort': 'KLAP! MAŁŻA!',
    'game.clamHitLong': 'Zatrzasnęła Cię Papierowa Małża!',
    'game.goldPearlPopup': 'ZŁOTA PERŁA +400!',
    'game.pearlPopup': 'PERŁA +150!',
    'game.goldPearlToast': 'ZŁOTA PERŁA! ZŁOTA FALA!',
    'game.magnetPopup': 'MAGNES ORIGAMI!',
    'game.magnetToast': 'MAGNES NA ORIGAMI! (6s)',
    'game.starPopup': 'GWIAZDKA +200!',
    'game.nearMiss': 'UFF! +{pts}',
    'game.popupStage2': '✨ ETAP 2!',
    'game.popupStage3': '👑 ETAP 3!',
    'game.popupStage4': '👑 CESARZOWA!',
    'game.edibleNow': '😋 ZJEDZ!',
    'hud.wavePrestige': '∞ F{wave} • ×{p}',
    'hud.prestige': '♻️ Prestiż ×{p}'
  },

  en: {
    'app.docTitle': 'Paper Reef — Felt Feast',
    'app.title': 'Paper Reef',
    'hud.pts': 'PTS',
    'hud.levelShort': 'L{num}',
    'hud.waveShort': '∞ W{wave}',
    'hud.wavePrestige': '∞ W{wave} • ×{p}',
    'hud.prestige': '♻️ Prestige ×{p}',
    'hud.goldenWave': 'GOLDEN WAVE',
    'hud.goldenWaveX2': 'GOLDEN WAVE x2!',
    'hud.rainbowWaveX3': 'RAINBOW WAVE x3!',
    'hud.combo': 'COMBO x{n}',
    'hud.growthTitle': 'Growth progress',
    'hud.surgeTitle': 'Golden Wave meter',
    'hud.stopMotionTitle': '60 FPS / Stop-Motion mode',
    'hud.musicTitle': 'Music ON/OFF',
    'hud.sfxTitle': 'Sound FX ON/OFF',
    'hud.pauseTitle': 'Pause (P / Esc)',
    'hud.shield': '🛡️ Shield',
    'hud.current': '💨 Current!',
    'hud.dashTop': 'DASH',
    'hud.dashSub': 'BURST',
    'hud.joyAria': 'Control joystick',
    'hud.dashAria': 'Dash',

    'hub.starsTitle': 'Stars earned',
    'hub.buttonsTitle': 'Gold Buttons collected',
    'hub.options': '⚙️ Options',
    'hub.langSwitchTitle': 'Switch language (PL / EN)',
    'hub.hapticsLabel': '📳 Haptics: {state}',
    'hub.leftHandedFull': '✋ Left-handed layout: {state}',
    'hub.leftHandedShort': '✋ Left-handed: {state}',
    'hub.langPref': '🌐 Language: {label}',
    'hub.langName': 'English',
    'hub.on': 'ON',
    'hub.off': 'OFF',
    'hub.settingsHint': 'Left-handed mode moves the Joystick to the right side and DASH to the left.',
    'hub.worldTabAria': 'Choose world',
    'hub.mapAria': 'Interactive Campaign Map',
    'hub.nodesAria': 'Map locations',
    'hub.workshop': '✂️ Workshop',
    'hub.atlas': '📖 Atlas & 🏅',
    'hub.endless': '♾️ Endless Feast',
    'hub.controlsHint': 'Tap a map landmark to swim over • Phone: <strong>Joystick</strong> + <strong>DASH</strong>',
    'hub.checkUpdate': '↻ Check for updates',
    'hub.creditsBtn': '👑 Finale Credits',
    'hub.dockLocked': '🔒 Clear Level {prev}',
    'hub.dockBest': '🏆 Best: {score} pts',
    'hub.dockNew': '✨ New stage',
    'hub.playLocked': '🔒 Locked',
    'hub.playLevel': '▶ Swim — Level {num}',
    'hub.playLevelNew': '▶ Swim — Level {num}!',
    'hub.lockedSuffix': ' (locked)',
    'hub.unlockPrevToast': 'CLEAR LEVEL {prev} FIRST!',

    'workshop.title': '✂️ Craft Workshop',
    'workshop.sub': 'Unlock felt fish & 18 animated accessories with Buttons, Stars, and Badges!',
    'workshop.tabHeroes': '🐠 Fish (5)',
    'workshop.tabAccessories': '👑 Accessories (18)',
    'workshop.filterAll': 'All',
    'workshop.filterButtons': '🟡 Buttons',
    'workshop.filterStars': '⭐ Stars',
    'workshop.filterBadge': '🏅 Badges',
    'workshop.heroEquipped': '✓ Selected fish',
    'workshop.heroEquip': 'Equip fish',
    'workshop.heroBuy': '🟡 {cost} — Stitch!',
    'workshop.accEquipped': '✓ Equipped',
    'workshop.accEquip': 'Equip',
    'workshop.accBuy': '🟡 {cost} — Buy!',
    'workshop.free': 'Free',
    'workshop.starReqPill': '⭐ Requires {req} stars',
    'workshop.starUnlockedPill': '⭐ Unlocked ({req}⭐)',
    'workshop.badgeReqPill': '🏅 Badge: {name}',
    'workshop.badgeUnlockedPill': '🏅 Earned via badge!',
    'workshop.lockStarsBtn': '🔒 {cur}/{req} ⭐',
    'workshop.lockBadgeBtn': '🔒 Badge Exclusive',
    'workshop.tryOnBtn': '👁️ Try On',
    'workshop.tryingBanner': '👁️ Previewing: {name}',
    'workshop.needButtons': 'YOU NEED {cost} GOLD BUTTONS!',
    'workshop.needStars': 'EARN {req} ⭐ IN CAMPAIGN ({cur}/{req})!',
    'workshop.needBadge': 'EARN BADGE: {name}!',
    'workshop.stitchedToast': 'STITCHED: {name}!',
    'workshop.accToast': 'ACCESSORY: {name}!',
    'workshop.badgeToast': '🏅 BADGE: {name} (+{reward} 🟡)!',

    'atlas.title': '📖 Paper Reef Book',
    'atlas.subDefault': 'Discovered cutouts and earned felt badges',
    'atlas.subCounts': 'Discovered {seen}/{totalSp} species • Earned {badges}/{totalBadges} badges',
    'atlas.tabSpecies': '📘 Cutout Atlas',
    'atlas.tabBadges': '🏅 Felt Badges',
    'atlas.unseenName': '??? (Undiscovered)',
    'atlas.unseenFact': 'Swim out into the reef to meet this creature!',
    'atlas.eatenTag': 'Eaten: {count}',
    'atlas.filterAll': 'All',
    'atlas.filterTodo': 'To Earn',
    'atlas.filterDone': 'Earned',
    'atlas.filterCampaign': '🗺️ Campaign',
    'atlas.filterSkill': '⚔️ Skill',
    'atlas.filterEndless': '♾️ Endless',
    'atlas.filterCollection': '✂️ Collection',
    'atlas.tierBronze': 'Bronze',
    'atlas.tierSilver': 'Silver',
    'atlas.tierGold': 'Gold',
    'atlas.tierDiamond': 'Diamond',
    'atlas.rankBanner': '{icon} Rank: {rank} • {earned}/{total} badges',
    'atlas.emptyFilter': 'No badges in this category yet!',

    'endless.title': '♾️ Endless Feast 2.0',
    'endless.sub': '4-Biome Journey, Stage 4 Empress, Boss Waves & ×2/×3 Prestige!',
    'endless.wave12': '☀️ <strong>4 Live Biomes</strong><br/>Reef → Wreck → Abyss → Castle',
    'endless.wave34': '👑 <strong>Boss Wave (every 4)</strong><br/>Stage 4 &amp; Shark King!',
    'endless.wave56': '♻️ <strong>Prestige ×2/×3</strong><br/>100% Stage 4 = new cycle!',
    'endless.rewardNote': 'Switch biomes &amp; heal <strong>+1 ♥</strong> every 2 waves; filling Stage 4 triggers permanent <strong>×2, ×3, ×4</strong> score Prestige!',
    'endless.emptyLb': 'No scores yet — dive in and set the first Top 5 record!',
    'endless.waveLabel': 'Wave {n}',
    'endless.wavePrestigeLabel': 'Wave {n} • ×{p}',
    'endless.ptsUnit': '{score} pts',
    'endless.startBtn': '▶ Start Endless Feast 2.0!',

    'update.ready': '✨ New game version ready!',
    'update.apply': 'Update',
    'update.pwaOnly': 'Update checks work in the installed PWA',
    'update.checking': 'Checking for updates...',
    'update.found': 'New version found!',
    'update.downloading': 'Downloading update in background...',
    'update.latest': 'You have the latest version (v{ver})!',
    'update.offline': 'Offline mode — no connection',

    'pause.title': 'Paused',
    'pause.subDefault': 'The paper fish are taking a quick breather.',
    'pause.subLevel': '{title} — catching a breath underwater.',
    'pause.resume': '▶ Resume',
    'pause.restart': '↻ Restart',
    'pause.map': '🗺️ Reef Map',

    'end.levelComplete': 'Level {num} Cleared!',
    'end.grandFinaleComplete': '👑 Grand Finale Cleared!',
    'end.gameOver': 'Adventure Over!',
    'end.endlessTitle': 'Endless Feast — Wave {wave}!',
    'end.endlessTitlePrestige': 'Endless Feast — Wave {wave} (Prestige ×{p})!',
    'end.top5': '🏆 #{rank} IN TOP 5!',
    'end.endlessDefaultSub': 'Awesome endless run — dive back in to beat your record!',
    'end.w1Win3': 'Champion of World 1! Set sail for World 2 — the Corrugated Shipwreck!',
    'end.w1Win': 'Sunny Reef cleared! World 2 — the Sunken Shipwreck awaits!',
    'end.w2Win3': 'Captain of the Wreck! Time to dive into World 3 — Glowing Tissue Abyss!',
    'end.w2Win': 'Shipwreck cleared! The neon Glowing Abyss of World 3 is open!',
    'end.w3Win3': 'Queen of the Abyss Aurora! Open the gates to World 4 — Royal Castle of Lace & Gold!',
    'end.w3Win': 'You lit up the Glowing Abyss! World 4 — the Royal Castle awaits!',
    'end.w4WinKing': '👑 OCEAN EMPRESS! You chomped the Crowned Shark King — all 4 Worlds belong to you!',
    'end.w4Win': '👑 OCEAN EMPRESS! You conquered the Royal Castle and cleared all 12 levels!',
    'end.stdWin3': 'True Queen of the Deep! The next level is unlocked!',
    'end.stdWin': 'Great swimming! The next level is now open!',
    'end.defeatDefault': 'The reef was tricky today — give it another swim!',
    'end.newBadgeBanner': '🏅 New badge: {names} (+{bonus} 🟡!)',
    'end.statScore': 'Final score',
    'end.statBest': 'Best score',
    'end.statButtons': '🟡 Gold Buttons',
    'end.statPearls': 'Pearls & Max Combo',
    'end.statOrigami': 'Origami Eaten',
    'end.statMedium': 'Angelfish / Puffers',
    'end.statLarge': 'Barracudas / Crabs',
    'end.btnCredits': '👑 Grand Finale & Credits!',
    'end.btnNextW2': '🏴‍☠️ World 2 — Level 4: {name}',
    'end.btnNextW3': '✨ World 3 — Level 7: {name}',
    'end.btnNextW4': '👑 World 4 — Level 10: {name}',
    'end.btnNextStd': '▶ Level {num}: {name}',
    'end.btnAgain': '↻ Play again',
    'end.btnMap': '🗺️ Reef Map',

    'credits.title': 'Empress of Paper Reef!',
    'credits.sub': 'Grand Finale — All 4 Worlds Conquered!',
    'credits.ribbonKing': '🦈 Crowned Shark King Chomped ×{n}!',
    'credits.ribbonCastle': '👑 Royal Castle of Lace & Gold Conquered!',
    'credits.statStars': '⭐ Stars',
    'credits.statAtlas': '📖 Cutout Atlas',
    'credits.statBadges': '🏅 Felt Badges',
    'credits.statButtons': '🟡 Button Vault',
    'credits.note1': '<strong>✂️ Handcrafted Chronicle:</strong> stitched from felt, cut from corrugated cardboard, lit with tissue paper, and gilded with gold foil.',
    'credits.note2': '4 Worlds • 12 Levels • 5 Playable Fish • 21 Species • 66 Felt Badges • 4 Musical Themes',
    'credits.thanks': 'Thank you for swimming through Paper Reef with us! 🐠✨',
    'credits.btnEndless': '♾️ Endless Feast 2.0',
    'credits.btnMap': '🗺️ Back to Map',

    'toast.hapticsOn': 'HAPTICS ENABLED',
    'toast.hapticsOff': 'HAPTICS DISABLED',
    'toast.leftOn': 'LEFT-HANDED: JOYSTICK ON RIGHT',
    'toast.leftOff': 'STANDARD LAYOUT: JOYSTICK ON LEFT',
    'toast.stopMotionOn': 'STOP-MOTION MODE (15 FPS)',
    'toast.stopMotionOff': 'SMOOTH MODE (60 FPS)',
    'toast.langSwitched': '🌐 LANGUAGE: ENGLISH',

    // Gameplay Toasts, Popups & Causes
    'game.bossCrown': '👑 CHOMP HIM!',
    'game.inkCleared': 'INK CLEARED +40!',
    'game.eelPts': 'EEL +{pts}!',
    'game.eelHitShort': 'SNAP! EEL!',
    'game.eelHitLong': 'The Shoelace Eel snapped at you from the porthole!',
    'game.mineHitShort': 'BOOM! YARN MINE!',
    'game.mineHitLong': 'A Yarn-Ball Sea Mine burst in a confetti blast!',
    'game.octoPts': 'OCTOPUS +{pts}!',
    'game.octoHitShort': 'OUCH! OCTOPUS!',
    'game.octoHitLong': 'The Knit-Glove Octopus caught you!',
    'game.crabPts': 'CRAB +{pts}!',
    'game.crabHitShort': 'SNIP! CRAB!',
    'game.crabHitLong': 'A Clothespin Crab pinched you!',
    'game.chestToast': 'TREASURE CHEST! GRAB THE GOLD BUTTONS!',
    'game.buttonPts': 'BUTTON +{pts}',
    'game.wave2': '🌊 WAVE 2: RIBBON CURRENTS & CRABS! (+3 🟡)',
    'game.wave3': '🦈 WAVE 3: HAMMERHEAD & TREASURE CHEST! (+3 🟡)',
    'game.wave4': '🧶 WAVE 4: MANTAS & YARN MINES! (+3 🟡{heal})',
    'game.wave5': '🏮 WAVE 5: FIREFLIES & LANTERN ANGLER! (+3 🟡{heal})',
    'game.wave6': '👑 WAVE 6: GOLDEN KOI & CRYSTAL SWORDFISH! (+3 🟡{heal})',
    'game.waveN': '🌊 WAVE {wave}! (+3 🟡{heal})',
    'game.wavePopup': 'WAVE {wave}! +3 🟡',
    'game.endlessWreckWave': '🏴‍☠️ WAVE {wave}: SUNKEN SHIPWRECK! CHEST, MANTAS & MINES! (+3 🟡)',
    'game.endlessBossWave': '👑 BOSS WAVE {wave}: CROWNED SHARK KING INCOMING! (+5 🟡{heal})',
    'game.endlessAbyssWave': '✨ WAVE {wave}: GLOWING OLED ABYSS! CATCH FIREFLIES! (+3 🟡{heal})',
    'game.endlessInkWave': '🐙 WAVE {wave}: OCTOPUS AMBUSH! CLEAR INK WITH DASH! (+3 🟡{heal})',
    'game.endlessPalaceWave': '👑 WAVE {wave}: ROYAL GOLD RUSH! KOI & SWORDFISH! (+3 🟡{heal})',
    'game.endlessTurboLoop': '🚀 WAVE {wave}: TURBO LOOP {loop}! FASTER SHARKS! (+3 🟡{heal})',
    'game.prestigeBurst': '♻️ PRESTIGE ×{n}!',
    'game.prestigeToast': '♻️ PRESTIGE CYCLE ×{n}! ALL POINTS ×{n} + SHIELD + 1 ♥!',
    'game.kingIncoming': '👑 THE CROWNED SHARK KING APPROACHES — CHOMP HIM!',
    'game.pufferHitShort': 'OUCH! PUFFER!',
    'game.pufferHitLong': 'A puffed-up Pom-Pom Puffer poked you!',
    'game.hitKingShort': 'CHOMP! SHARK KING!',
    'game.hitKingLong': 'The Crowned Shark King was still too big — grow to Stage 4!',
    'game.hitSwordShort': 'SLASH! SWORDFISH!',
    'game.hitSwordLong': 'A swift Crystal Swordfish dashed right into you!',
    'game.hitHammerShort': 'CHOMP! HAMMERHEAD!',
    'game.hitHammerLong': 'A speedy Cardboard Hammerhead caught up to you!',
    'game.hitAnglerShort': 'SNAP! ANGLERFISH!',
    'game.hitAnglerLong': 'A Lantern Anglerfish lunged from the shadows!',
    'game.hitSharkShort': 'CHOMP! SHARK!',
    'game.hitSharkLong': 'The Spotted Whale Shark caught you!',
    'game.hitBarracudaShort': 'CHOMP! BARRACUDA!',
    'game.hitBarracudaLong': 'A hungry Felt Barracuda nabbed you!',
    'game.hitMantaShort': 'OUCH! MANTA!',
    'game.hitMantaLong': 'You bumped into a Kite Manta wing!',
    'game.hitAngelShort': 'TOO BIG ANGELFISH!',
    'game.hitAngelLong': 'The Cardstock Angelfish was still too big to eat!',
    'game.auroraGolden': '✨ ABYSS AURORA! GOLDEN WAVE x2!',
    'game.goldenWaveToast': 'GOLDEN WAVE! x2',
    'game.auroraRainbow': '🌈 FULL ABYSS AURORA! RAINBOW WAVE x3!',
    'game.rainbowWaveToast': 'RAINBOW WAVE! x3',
    'game.kingChompBurst': '👑 CHOMP! SHARK KING!',
    'game.kingChompPopup': '👑 SHARK KING +{pts}!',
    'game.swordPts': 'SWORDFISH +{pts}!',
    'game.anglerPts': 'ANGLER +{pts}!',
    'game.glowPts': 'GLOW +{pts}',
    'game.koiBonusPts': 'KOI +{pts} (+1 🟡)',
    'game.growStage4': '👑 STAGE 4: OCEAN EMPRESS! CHOMP THE CROWNED SHARK KING!',
    'game.growStage2': 'GROWING! STAGE 2 — EAT ANGELFISH & CALM PUFFERS!',
    'game.growStage3': 'STAGE 3: QUEEN! EAT BARRACUDAS, CRABS, MANTAS, SWORDFISH & OCTOPUSES!',
    'game.finaleVictoryToast': '👑 GRAND FINALE CLEARED! CONFETTI PARADE!',
    'game.levelDoneToast': '{name} — CLEARED!',
    'game.shieldSaved': 'SHIELD PROTECTED!',
    'game.shieldShort': 'SHIELD!',
    'game.shieldToast': 'BUBBLE SHIELD ACTIVE!',
    'game.zapStun': 'ZAP! STUNNED!',
    'game.clamHitShort': 'SNAP! CLAM!',
    'game.clamHitLong': 'The Paper Clam snapped shut on you!',
    'game.goldPearlPopup': 'GOLDEN PEARL +400!',
    'game.pearlPopup': 'PEARL +150!',
    'game.goldPearlToast': 'GOLDEN PEARL! GOLDEN WAVE!',
    'game.magnetPopup': 'ORIGAMI MAGNET!',
    'game.magnetToast': 'ORIGAMI MAGNET! (6s)',
    'game.starPopup': 'STAR +200!',
    'game.nearMiss': 'CLOSE! +{pts}',
    'game.popupStage2': '✨ STAGE 2!',
    'game.popupStage3': '👑 STAGE 3!',
    'game.popupStage4': '👑 EMPRESS!',
    'game.edibleNow': '😋 EAT!'
  }
};

const EN_STAGES = {
  1: 'Stage 1: Tiny',
  2: 'Stage 2: Medium',
  3: 'Stage 3: Queen',
  4: 'Stage 4: Empress!'
};

const EN_WORLDS = {
  world1: { tabLabel: '☀️ 1. Reef', subtitle: 'World 1: Sunny Felt Reef' },
  world2: { tabLabel: '🏴‍☠️ 2. Wreck', subtitle: 'World 2: Corrugated Shipwreck' },
  world3: { tabLabel: '✨ 3. Abyss', subtitle: 'World 3: Glowing Tissue Abyss' },
  world4: { tabLabel: '👑 4. Castle', subtitle: 'World 4: Royal Castle of Lace & Gold' }
};

const EN_LEVELS = {
  level1: {
    title: 'Level 1: Sunny Reef',
    shortName: 'Sunny Reef',
    tagline: 'A classic felt-reef feast — origami schools, angelfish, pom-pom puffers, and the whale shark.',
    badges: ['Origami', 'Puffers', 'Pearl Clam'],
    introToast: 'LEVEL 1: EAT ORIGAMI FISH AND GROW!'
  },
  level2: {
    title: 'Level 2: Ribbon Currents',
    shortName: 'Ribbon Currents',
    tagline: 'Glide along satin ribbon currents and watch out for hopping Clothespin Crabs!',
    badges: ['Ribbon Currents', 'Clothespin Crab', 'Jellyfish'],
    introToast: 'LEVEL 2: RIDE RIBBON CURRENTS AND DODGE CRABS!'
  },
  level3: {
    title: 'Level 3: Reef Finale',
    shortName: 'Reef Finale',
    tagline: 'A swift Hammerhead patrols the reef while the Treasure Chest showers Gold Buttons!',
    badges: ['Hammerhead', 'Treasure Chest', 'Currents'],
    introToast: 'LEVEL 3: GRAB BUTTONS FROM THE CHEST & DODGE THE HAMMERHEAD!'
  },
  level4: {
    title: 'Level 4: Sunken Deck',
    shortName: 'Sunken Deck',
    tagline: 'A corrugated wreck full of surprises — Shoelace Eels dart from portholes while Kite Mantas glide overhead!',
    badges: ['Shoelace Eel', 'Kite Manta', 'Shipwreck'],
    introToast: 'LEVEL 4: WATCH THE EEL PORTHOLES AND KITE MANTAS!'
  },
  level5: {
    title: 'Level 5: Yarn Anchorage',
    shortName: 'Yarn Anchorage',
    tagline: 'Weave past swaying Yarn-Ball Mines on paper chains, ride Currents, and watch the portholes!',
    badges: ['Yarn Mines', 'Eels', 'Currents'],
    introToast: 'LEVEL 5: DODGE THE YARN-BALL SEA MINES!'
  },
  level6: {
    title: 'Level 6: Octopus Cabin',
    shortName: 'Octopus Cabin',
    tagline: 'Wreck Finale! The Knit-Glove Octopus puffs tissue ink clouds — clear them with DASH! A Treasure Chest awaits below!',
    badges: ['Octopus', 'Ink Clouds', 'Treasure Chest'],
    introToast: 'LEVEL 6: CLEAR TISSUE INK CLOUDS WITH DASH!'
  },
  level7: {
    title: 'Level 7: Tissue Trench',
    shortName: 'Tissue Trench',
    tagline: 'Velvet-navy depths! Eat glowing Origami Fireflies to expand your Tissue Glow and dodge neon Lamp Jellies!',
    badges: ['Origami Fireflies', 'Tissue Glow', 'Lamp Jelly'],
    introToast: 'LEVEL 7: EAT ORIGAMI FIREFLIES TO BRIGHTEN THE ABYSS!'
  },
  level8: {
    title: 'Level 8: Angler Lanterns',
    shortName: 'Angler Lanterns',
    tagline: 'Don’t trust the dangling bead bulb! Lantern Anglerfish lurk in the dark while Golden Wave lights the Aurora!',
    badges: ['Lantern Angler', 'Aurora Currents', 'Fireflies'],
    introToast: 'LEVEL 8: WATCH OUT FOR DANGLING ANGLER LANTERNS!'
  },
  level9: {
    title: 'Level 9: Abyss Aurora',
    shortName: 'Abyss Aurora',
    tagline: 'Abyss Finale! Trigger Rainbow Wave to light the whole trench in tissue-paper Aurora, outgrow Anglers & claim the Chest!',
    badges: ['Abyss Aurora', 'Anglers + Hammerhead', 'Chest'],
    introToast: 'LEVEL 9: TRIGGER GOLDEN WAVE TO LIGHT UP THE ABYSS AURORA!'
  },
  level10: {
    title: 'Level 10: Golden Courtyard',
    shortName: 'Golden Courtyard',
    tagline: 'Lace palace gates! Catch schools of Golden Origami Koi (every 3rd drops a 🟡 Button!) and dodge Lace Jellies!',
    badges: ['Golden Koi', 'Lace Jellies', 'Swordfish'],
    introToast: 'LEVEL 10: CATCH GOLDEN ORIGAMI KOI & WATCH FOR SWORDFISH!'
  },
  level11: {
    title: 'Level 11: Stained-Glass Gallery',
    shortName: 'Stained Glass',
    tagline: 'Pastel vellum stained glass! Swift foil Crystal Swordfish joust across the hall — eat them at Stage 3 for +3 🟡!',
    badges: ['Crystal Swordfish', 'Treasure Chest', 'Currents'],
    introToast: 'LEVEL 11: DODGE THE CRYSTAL SWORDFISH JOUSTS!'
  },
  level12: {
    title: 'Level 12: Feast of the Empress',
    shortName: 'Grand Finale 👑',
    tagline: 'GRAND FINALE (4 Stages)! Grow all the way to Stage 4 — GIANT OCEAN EMPRESS — and chomp the Crowned Shark King!',
    badges: ['Stage 4: Empress 👑', 'Shark King', 'Confetti Parade'],
    introToast: '👑 GRAND FINALE! GROW TO STAGE 4 AND CHOMP THE SHARK KING!'
  },
  endless: {
    title: 'Endless Feast 2.0 (Arcade)',
    shortName: 'Endless Feast',
    tagline: 'Journey through all 4 Worlds live, evolve to Stage 4 Empress, battle Boss Waves & trigger ×2/×3 Prestige!',
    badges: ['4 Live Biomes', 'Boss Every 4 Waves', 'Prestige ×2/×3'],
    introToast: 'ENDLESS FEAST 2.0 — WAVE 1! GROW TO EMPRESS & PRESTIGE!'
  }
};

const EN_HEROES = {
  clownfish: {
    name: 'Felt Clownfish',
    perkLabel: 'Balanced',
    perkDesc: 'Classic nimble hand-stitched fish — great for every reef and depth.'
  },
  betta: {
    name: 'Tissue-Paper Betta',
    perkLabel: '+30% Golden Wave',
    perkDesc: 'Golden and Rainbow Waves last 30% longer! Flowing tissue-paper fins.'
  },
  whale: {
    name: 'Plush Little Whale',
    perkLabel: '4 Hearts ♥♥♥♥',
    perkDesc: 'Start every swim with 4 hearts instead of 3! Soft plushie with corduroy belly.'
  },
  bead: {
    name: 'Beaded Fish',
    perkLabel: '🧲 Passive Magnet',
    perkDesc: 'Hand-embroidered with glass beads! Gently pulls Gold Buttons, bubbles & Fireflies + brighter glow in the Abyss!'
  },
  ninja: {
    name: 'Origami Ninja',
    perkLabel: 'Dash -30% CD',
    perkDesc: 'Dash recharges 30% faster and turns are crisp as freshly folded paper!'
  }
};

const EN_ACCESSORIES = {
  none: { name: 'No Accessory', desc: 'Pure, natural felt-craft charm.' },
  bow: { name: 'Pink Felt Bow', desc: 'Stitched pink felt bow with a white button knot.' },
  crown: { name: 'Paper Crown', desc: 'Golden corrugated-paper crown fit for a Reef Queen.' },
  glasses: { name: 'Button Shades', desc: 'Stylish round spectacles crafted from shiny buttons.' },
  pirate: { name: 'Pirate Hat', desc: 'Hand-folded newspaper tricorn hat with white stitching.' },
  scarf: { name: 'Yarn Scarf', desc: 'Striped knit scarf fluttering gracefully as you swim!' },
  beret: { name: 'Artist Felt Beret', desc: 'Plush burgundy felt beret with a bouncy stem and gold button.' },
  tophat: { name: 'Cardstock Top Hat', desc: 'Dapper dark top hat trimmed with a stitched golden ribbon.' },
  flower: { name: 'Coral Blossom', desc: 'Five-petal pastel felt flower with a sunny button center.' },
  sailor: { name: 'Origami Sailor Cap', desc: 'Crisp folded white paper cap with a fluttering navy ribbon!' },
  snorkel: { name: 'Diver Mask & Snorkel', desc: 'Cardstock dive goggles and a striped snorkel puffing bubbles!' },
  headphones: { name: 'Pom-Pom Headphones', desc: 'Soft stitched headband with pulsing yarn pom-pom earcups!' },
  wizard: { name: 'Tissue Wizard Hat', desc: 'Midnight-blue pointed paper hat dotted with twinkling gold stars.' },
  celestial_halo: { name: '36⭐ Starlight Halo', desc: 'Floating golden foil halo orbited by paper stars for 36/36⭐!' },
  abyss_lantern: { name: 'Abyssal Lantern', desc: 'Bouncing forehead stalk with a glowing deep-sea glass bead!' },
  royal_cape: { name: 'Royal Felt Mantle', desc: 'Billowing crimson felt cape trimmed with stitched ermine hem!' },
  shark_fin: { name: 'Shark King Trophy', desc: 'Imperial gold crown topped with a cardboard shark fin and ruby!' },
  prism_wings: { name: 'Prism Origami Wings', desc: 'Fluttering twin folded-origami wings with rainbow sheen!' },
  diamond_tiara: { name: 'Diamond Foil Tiara', desc: 'Legendary mirror-foil tiara crowned with a sparkling diamond!' }
};

const EN_ATLAS = {
  origami: {
    name: 'Origami School',
    tierLabel: 'Stage 1+',
    funFact: 'Folded from colorful paper squares — safe in numbers, yet delicious bite-sized snacks!'
  },
  angelfish: {
    name: 'Cardstock Angelfish',
    tierLabel: 'Stage 2+',
    funFact: 'Elegant striped cardstock with fine stitching. Flees as soon as you reach Stage 2.'
  },
  puffer: {
    name: 'Pom-Pom Puffer',
    tierLabel: 'Stage 2+ (calm)',
    funFact: 'Puffs up like a yarn pom-pom covered in paper spikes when startled — keep your distance when inflated!'
  },
  barracuda: {
    name: 'Felt Barracuda',
    tierLabel: 'Stage 3',
    funFact: 'Sleek, fast, and hungry during Stages 1–2, but as Reef Queen you chomp it effortlessly!'
  },
  crab: {
    name: 'Clothespin Crab',
    tierLabel: 'Stage 3 (+2 🟡)',
    funFact: 'Marches along the seabed and hops with wooden clothespins for claws. Worth 2 Gold Buttons at Stage 3!'
  },
  shark: {
    name: 'Whale Shark',
    tierLabel: 'Avoid!',
    funFact: 'A giant stitched from navy felt with white button spots. Always announced by a red "!" warning.'
  },
  hammerhead: {
    name: 'Cardboard Hammerhead',
    tierLabel: 'Avoid!',
    funFact: 'Speedy teal predator of Level 3 and Endless Feast — react quickly to its teal "!" edge alert.'
  },
  jellyfish: {
    name: 'Crochet Jellyfish',
    tierLabel: 'Stuns!',
    funFact: 'Won’t take a heart, but its yarn tentacles briefly stun you. A Bubble Shield blocks the zap!'
  },
  clam: {
    name: 'Paper Clam',
    tierLabel: 'Treasure!',
    funFact: 'Guards a White (+3 🟡) or Golden Pearl (+6 🟡 & Golden Wave!). When it rattles, swim out before it snaps!'
  },
  chest: {
    name: 'Treasure Chest',
    tierLabel: 'Treasure!',
    funFact: 'Corrugated chest with a button latch. Bursts open with a fountain of 6 spinning Gold Buttons!'
  },
  eel: {
    name: 'Shoelace Eel',
    tierLabel: 'Stage 3 (+2 🟡)',
    funFact: 'Lurks inside shipwreck portholes — first its yellow button eyes blink, then it darts out like a shoelace!'
  },
  mine: {
    name: 'Yarn-Ball Mine',
    tierLabel: 'Explodes!',
    funFact: 'A tethered yarn ball studded with pins on a paper chain — pops in a confetti explosion on touch!'
  },
  manta: {
    name: 'Kite Manta',
    tierLabel: 'Stage 3 (+2 🟡)',
    funFact: 'Graceful ray crafted from grey paper and wooden dowels, trailing colorful ribbon bows!'
  },
  octopus: {
    name: 'Knit-Glove Octopus',
    tierLabel: 'Stage 3 (+3 🟡)',
    funFact: 'Captain of the wreck knitted from purple yarn! Puffs black tissue ink clouds you can clear with DASH!'
  },
  firefly: {
    name: 'Origami Firefly',
    tierLabel: 'Stage 1+ (Glow!)',
    funFact: 'Folded from neon tissue paper! Eating one widens your glowing halo in the dark velvet abyss!'
  },
  angler: {
    name: 'Lantern Anglerfish',
    tierLabel: 'Stage 3 (+3 🟡)',
    funFact: 'Lures prey in the dark with a dangling glass bead and lunges — worth 3 Gold Buttons at Stage 3!'
  },
  glow_jelly: {
    name: 'Lamp Jellyfish',
    tierLabel: 'Glows & zaps!',
    funFact: 'Pleated neon tissue-paper lantern jellyfish! Lights up the velvet depths, but its ribbons shock!'
  },
  koi: {
    name: 'Golden Origami Koi',
    tierLabel: 'Stage 1+ (🟡 Bonus)',
    funFact: 'Folded from gold foil and cotton paper! Every 3rd Koi eaten directly drops a bonus Gold Button!'
  },
  lace_jelly: {
    name: 'Lace Jellyfish',
    tierLabel: 'Royal hazard!',
    funFact: 'Crocheted from ivory lace and gold stars — lovely as a palace chandelier, best admired from afar!'
  },
  swordfish: {
    name: 'Crystal Swordfish',
    tierLabel: 'Stage 3 (+3 🟡)',
    funFact: 'Gleaming metallic-foil bill and stained-glass fin! Glints before a swift joust — worth +3 Buttons at Stage 3!'
  },
  shark_king: {
    name: 'Crowned Shark King',
    tierLabel: 'BOSS • Stage 4! 👑',
    funFact: 'Ruler of the deep in sapphire felt and a paper crown! Only the GIANT OCEAN EMPRESS (Stage 4 in Level 12 & Endless) can chomp him!'
  }
};

const EN_RANKS = {
  apprentice: 'Needle Apprentice',
  stitcher: 'Reef Tailor',
  artisan: 'Papercraft Artisan',
  master: 'Master of Felt',
  grandmaster: 'Diorama Grandmaster',
  legend: 'Legend of the Paper Ocean'
};

const EN_BADGES = {
  // Campaign (18)
  first_bite: { name: 'First Chomp', desc: 'Eat your very first Origami fish.' },
  sun_queen: { name: 'Sunny Reef Queen', desc: 'Clear Level 1.' },
  ribbon_rider: { name: 'Ribbon Rider', desc: 'Clear Level 2.' },
  reef_legend: { name: 'World 1 Legend', desc: 'Clear Level 3.' },
  wreck_captain: { name: 'Wreck Captain', desc: 'Clear Level 4: Sunken Deck.' },
  yarn_sapper: { name: 'Yarn Sapper', desc: 'Clear Level 5: Yarn Anchorage.' },
  octopus_tamer: { name: 'Octopus Tamer', desc: 'Clear Level 6: Octopus Cabin.' },
  abyss_diver: { name: 'Abyss Diver', desc: 'Clear Level 7: Tissue Trench.' },
  lantern_dodger: { name: 'Lantern Dodger', desc: 'Clear Level 8: Angler Lanterns.' },
  aurora_queen: { name: 'Aurora Queen', desc: 'Clear Level 9: Abyss Aurora.' },
  castle_guest: { name: 'Royal Castle Guest', desc: 'Clear Level 10: Golden Courtyard.' },
  stained_glass_dancer: { name: 'Stained-Glass Dancer', desc: 'Clear Level 11: Stained-Glass Gallery.' },
  ocean_empress: { name: 'Ocean Empress!', desc: 'Clear Level 12: Paper Reef Grand Finale!' },
  star_collector: { name: 'Star Vault', desc: 'Earn 6 total stars across the campaign.' },
  perfectionist: { name: 'Master of Felt', desc: 'Earn at least 12 total stars.' },
  star_24: { name: 'Golden Constellation', desc: 'Earn 24 total stars across the campaign.' },
  star_36_all: { name: 'Absolute Perfection 36⭐', desc: 'Earn all 36/36 stars across every single campaign level!' },
  all_worlds_cleared: { name: '4-World Voyager', desc: 'Clear all 12 campaign levels.' },

  // Skill, Combo & Hunter (23)
  ink_buster: { name: 'Wind in Your Fins', desc: 'Clear 3 tissue ink clouds using DASH.' },
  ink_hurricane: { name: 'Tissue Typhoon', desc: 'Clear 25 tissue ink clouds in total with DASH.' },
  rainbow_wave: { name: 'Rainbow Wave!', desc: 'Build a combo all the way to Rainbow Wave x3.' },
  rainbow_master: { name: 'Rainbow Tempest', desc: 'Trigger Rainbow Wave x3 a total of 15 times.' },
  combo_15: { name: 'Hot Streak x15', desc: 'Reach a 15-chomp combo streak (Combo x15).' },
  combo_30: { name: 'Unstoppable x30', desc: 'Reach a blazing 30-chomp combo streak (Combo x30)!' },
  combo_50: { name: 'Ocean Comet x50', desc: 'Keep an unbroken Combo streak all the way to x50!' },
  near_miss_5: { name: 'Close Call!', desc: 'Pull off 5 Near-Miss dodges ("CLOSE!") past predators or mines.' },
  near_miss_25: { name: 'Shark Ballerina', desc: 'Pull off 25 total Near-Miss dodges.' },
  near_miss_75: { name: 'Reef Daredevil', desc: 'Pull off 75 total Near-Miss dodges — nerves of steel!' },
  near_miss_run_8: { name: 'Edge Dancer', desc: 'Score at least 8 Near-Miss dodges in a single run.' },
  flawless_1: { name: 'Untouched', desc: 'Clear any campaign level without losing a single heart!' },
  flawless_6: { name: 'Untouchable Fin', desc: 'Clear 6 campaign levels without losing a heart.' },
  flawless_finale: { name: 'Flawless Empress', desc: 'Clear Level 12 (Grand Finale) without losing a single heart!' },
  king_chomp: { name: 'Crown of the Victor', desc: 'Chomp the Crowned Shark King at Stage 4!' },
  king_slayer_5: { name: 'Dethroner of Kings', desc: 'Chomp the Crowned Shark King 5 times in total (Finale or Endless)!' },
  crab_feast: { name: 'Crab Feast', desc: 'Eat 3 Clothespin Crabs at Stage 3.' },
  crab_banquet: { name: 'Clothespin Banquet', desc: 'Eat 20 Clothespin Crabs in total.' },
  predator_eater_eel: { name: 'Shoelace Knotter', desc: 'Chomp 8 Shoelace Eels in total at Stage 3+.' },
  predator_eater_sword: { name: 'Foil Fencer', desc: 'Chomp 10 Crystal Swordfish in total.' },
  predator_eater_angler: { name: 'Abyss Lantern Hunter', desc: 'Chomp 10 Lantern Anglerfish in total.' },
  predator_eater_octo: { name: 'Octopus Hunter', desc: 'Chomp 8 Knit-Glove Octopuses in total.' },
  shark_eater_empress: { name: 'Shark Bane', desc: 'As Stage 4 Empress, chomp 6 Whale Sharks or Hammerheads!' },

  // Endless 2.0 (10)
  endless_survivor: { name: 'Endless Rider', desc: 'Score at least 3,000 pts in Endless Feast.' },
  endless_10k: { name: 'Wave Veteran (10k)', desc: 'Score 10,000 pts in a single Endless Feast run.' },
  endless_25k: { name: 'Sovereign of the Deep (25k)', desc: 'Score 25,000 pts in a single Endless Feast run!' },
  endless_50k: { name: 'Paper Ocean Deity (50k)', desc: 'Break the legendary 50,000 pts barrier in Endless Feast!' },
  endless_wave_5: { name: 'Abyss Plunge', desc: 'Reach Wave 5 (Glowing Abyss) in Endless Feast.' },
  endless_wave_8: { name: '4-Biome Circuit', desc: 'Reach Wave 8 (Royal Castle + Boss) in Endless Feast.' },
  endless_wave_12: { name: 'Turbo Loop (Wave 12)', desc: 'Survive to Wave 12 in Loop II of Endless Feast!' },
  endless_wave_16: { name: 'Eternal Legend (Wave 16)', desc: 'Survive all the way to Wave 16 in Endless Feast — pure mastery!' },
  endless_prestige_2: { name: 'Prestige Rebirth ×2', desc: 'Reach Prestige Cycle ×2 in Endless Feast (fill Stage 4)!' },
  endless_prestige_3: { name: 'Infinite Cycle ×3', desc: 'Reach Prestige Cycle ×3 in a single Endless Feast run!' },

  // Collection & Mastery (15)
  firefly_feast: { name: 'Firefly Feast', desc: 'Eat 15 Origami Fireflies in total.' },
  koi_harvester: { name: 'Golden Koi Harvest', desc: 'Eat 30 Golden Origami Koi in total.' },
  pearl_hunter: { name: 'Pearl Hunter', desc: 'Collect 5 pearls from Paper Clams.' },
  pearl_baroness: { name: 'Pearl Baroness', desc: 'Collect 25 pearls from Paper Clams in total.' },
  gold_pearl_5: { name: 'Golden Clam Radiance', desc: 'Collect 5 rare Golden Pearls in total.' },
  feast_150: { name: 'Big Appetite (150)', desc: 'Eat 150 creatures in total across all modes.' },
  feast_500: { name: 'Insatiable Reef (500)', desc: 'Eat 500 creatures in total — a true feast!' },
  feast_1500: { name: 'Paper Devourer (1500)', desc: 'Eat 1,500 cutouts in total — living legend!' },
  fashion_fish: { name: 'Fancy Fish', desc: 'Unlock a new fish or accessory in the Workshop.' },
  all_heroes: { name: 'Full Craft School', desc: 'Unlock all 5 playable fish in the Workshop.' },
  all_accessories: { name: 'Royal Wardrobe', desc: 'Unlock at least 10 of 18 animated accessories in the Workshop.' },
  hero_mastery_all: { name: 'Master of Every Fish', desc: 'Clear at least 1 campaign level with each of the 5 playable fish!' },
  atlas_keeper: { name: 'Atlas Curator', desc: 'Discover all 21 entries in the Cutout Atlas.' },
  atlas_gourmet: { name: '100% Atlas Gourmet', desc: 'Taste (eat at least once) ALL 13 edible species in the Atlas!' },
  veteran_30_runs: { name: 'Seasoned Swimmer (30 runs)', desc: 'Play 30 total runs across Campaign or Endless Feast.' }
};

export function tr(key, vars = null) {
  const dict = STRINGS[currentLang] || STRINGS.pl;
  let str = dict[key] !== undefined ? dict[key] : (STRINGS.pl[key] !== undefined ? STRINGS.pl[key] : key);
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
  }
  return str;
}

export function t(key, vars = null) {
  return tr(key, vars);
}

export function tStageName(stageNum, isEndless = false) {
  const plFallback = stageNum === 4 ? 'Etap 4: Cesarzowa!'
    : stageNum === 3 ? 'Etap 3: Królowa'
      : stageNum === 2 ? 'Etap 2: Średnia'
        : 'Etap 1: Malutka';
  const base = currentLang === 'en' ? (EN_STAGES[stageNum] || EN_STAGES[1]) : plFallback;
  return (isEndless && stageNum >= 4) ? `${base} (∞)` : base;
}

export function tWorld(wm) {
  if (!wm) return { tabLabel: '', subtitle: '' };
  if (currentLang === 'en' && EN_WORLDS[wm.id]) return EN_WORLDS[wm.id];
  return { tabLabel: wm.tabLabel, subtitle: wm.subtitle };
}

export function tLevel(lv) {
  if (!lv) return { title: '', shortName: '', tagline: '', badges: [], introToast: '' };
  if (currentLang === 'en' && EN_LEVELS[lv.id]) return EN_LEVELS[lv.id];
  return {
    title: lv.title,
    shortName: lv.shortName,
    tagline: lv.tagline,
    badges: lv.badges || [],
    introToast: lv.introToast
  };
}

export function tHero(hero) {
  if (!hero) return { name: '', perkLabel: '', perkDesc: '' };
  if (currentLang === 'en' && EN_HEROES[hero.id]) return EN_HEROES[hero.id];
  return { name: hero.name, perkLabel: hero.perkLabel, perkDesc: hero.perkDesc };
}

export function tAccessory(acc) {
  if (!acc) return { name: '', desc: '' };
  if (currentLang === 'en' && EN_ACCESSORIES[acc.id]) return EN_ACCESSORIES[acc.id];
  return { name: acc.name, desc: acc.desc };
}

export function tAtlas(sp) {
  if (!sp) return { name: '', tierLabel: '', funFact: '' };
  if (currentLang === 'en' && EN_ATLAS[sp.id]) return EN_ATLAS[sp.id];
  return { name: sp.name, tierLabel: sp.tierLabel, funFact: sp.funFact };
}

export function tBadge(b) {
  if (!b) return { name: '', desc: '' };
  if (currentLang === 'en' && EN_BADGES[b.id]) return EN_BADGES[b.id];
  return { name: b.name, desc: b.desc };
}

export function tCraftRank(r) {
  if (!r) return '';
  if (currentLang === 'en' && EN_RANKS[r.id]) return EN_RANKS[r.id];
  return r.name;
}

export function applyStaticI18n(root = typeof document !== 'undefined' ? document : null) {
  if (!root) return;
  if (root.documentElement) root.documentElement.lang = currentLang;
  if (typeof document !== 'undefined') document.title = t('app.docTitle');

  if (typeof root.querySelectorAll !== 'function') return;
  for (const el of root.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.getAttribute('data-i18n'));
  }
  for (const el of root.querySelectorAll('[data-i18n-html]')) {
    el.innerHTML = t(el.getAttribute('data-i18n-html'));
  }
  for (const el of root.querySelectorAll('[data-i18n-title]')) {
    el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
  }
  for (const el of root.querySelectorAll('[data-i18n-aria]')) {
    el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
  }
}

export const I18N_CATALOGS = { STRINGS, EN_STAGES, EN_WORLDS, EN_LEVELS, EN_HEROES, EN_ACCESSORIES, EN_ATLAS, EN_BADGES, EN_RANKS };
