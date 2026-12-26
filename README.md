# Papierowa Rafa — Filcowa Uczta ✂️🐠

Rękodzielnicza gra zręcznościowa **2.5D** stworzona w całości w klimacie filcu ze ściegami, kartonu i papierowego origami — zaprojektowana jako lekkie, działające w 100% offline **PWA** z automatycznymi aktualizacjami na telefon i komputer.

👉 **Zagraj na żywo (PWA):** https://tadzioss.github.io/papierowa-rafa/

## Co oferuje wersja `v1.5.0` (3 Światy • 9 Poziomów • Głębiny OLED + 5 Rybek + Endless)
- **Trzy ilustrowane Światy 2.5D (Mapa Pop-Up Book, 9 poziomów, 27 ⭐):** rękodzielnicze dioramy skarbów z filcu, tektury falistej i granatowego weluru z przełącznikiem **Świat 1 ↔ Świat 2 ↔ Świat 3**, animowaną przeszywaną ścieżką i pływającą rybką-bohaterką:
  - **☀️ Świat 1 — Słoneczna Rafa z Filcu (Poziomy 1–3):** Słoneczna Rafa, Wstążkowe Prądy (Kraby-Spinacze), Finał Rafy (Rekin-Młot i Skrzynia Skarbów).
  - **🏴‍☠️ Świat 2 — Zatopiony Statek z Tektury Falistej (Poziomy 4–6):** Pokład Wraku (Węgorz-Sznurówka z bulaju i Manta-Latawiec), Kotwicowisko Włóczki (Miny z Kłębka Włóczki), Kajuta Ośmiornicy (Ośmiornica z Rękawiczki + chmury z czarnej bibułki rozwiewane Zrywem).
  - **✨ Świat 3 — Świecące Głębiny z Bibułki (Poziomy 7–9 — nocny biom OLED!):**
    7. **Poziom 7 — Bibułkowy Jar:** dynamiczny **krąg światła z bibułki**, ławice świecących **Origami-Świetlików** (poszerzających Twój blask po zjedzeniu!) oraz neonowe **Meduzy-Lampki**.
    8. **Poziom 8 — Latarnie Żabnic:** czyhająca w mroku **Żabnica-Latarenka** z dyndającą żarówką-koralikiem, która rzuca się do kłapnięcia (na Etapie 3 zjesz ją za `+3 🟡`!), plus Prądy Zorzy.
    9. **Poziom 9 — Zorza Głębin:** finał Głębin! Odpalenie **Złotej (`x2`)** lub **Tęczowej Fali (`x3`)** rozpala całą otchłań wielobarwną **Zorzą z Bibułki**, a na dnie czeka Skrzynia Skarbów!
- **✂️ Pracownia Rękodzieła (5 grywalnych rybek + 5 animowanych dodatków):** wymieniaj Złote Guziki na **Bojownika z Bibułki** (`+30%` Złota Fala), **Wielorybka z Pluszu** (`4 ♥♥♥♥`), **Rybkę-Koralik** (`🧲` stały magnes na guziki, bąbelki i perły + jaśniejszy blask w głębinach!), **Origami-Ninję** (`-30%` CD Zrywu) oraz 5 dodatków na głowę.
- **📖 Atlas Wycinanek (17 gatunków) & 🏅 20 Filcowych Naszywek:** kompletny album mieszkańców wszystkich 3 Światów + 20 osiągnięć nagradzanych dodatkowymi Guzikami.
- **♾️ Tryb „Wieczna Uczta” (Endless Arcade):** rosnące fale bez końca — aż po **Falę 4+** (Manty i Miny) oraz **Falę 5+** (Origami-Świetliki i Żabnica-Latarenka) z lokalną tabelą **Top 5**.
- **Płynne 60/120 FPS na telefonach (także w trybie OLED Świata 3):** lekka ćwierćrozdzielcza lightmapa (`320×180`), wstępnie wypieczone poświaty, zero `blur`/`multiply` i bezodświeżeniowy HUD.
- **Wygodne sterowanie i opcje mobilne:**
  - **Telefon (pion i poziom):** wielodotykowy, filcowy **joystick analogowy** + przycisk **ZRYW (Dash)**, przełącznik **Układu leworęcznego** (`Joystick ↔ ZRYW`) oraz wyczuwalne **wibracje (Haptics)**.
  - **Komputer:** mysz (klik = zryw), klawiatura (`WASD`/strzałki + `Spacja`) oraz kontrolery (**Gamepad API**).
- **Audio 100% offline i auto-aktualizacja PWA:** trzy proceduralne ścieżki muzyczne w Web Audio API (słoneczna **marimba** w Świecie 1, piracka **kalimba z klawesami** w Świecie 2 i krystaliczna **podwodna pozytywka** w Świecie 3) + Service Worker informujący o nowej wersji banerem **„Aktualizuj”**.

## Instalacja jako PWA
Otwórz [https://tadzioss.github.io/papierowa-rafa/](https://tadzioss.github.io/papierowa-rafa/) w przeglądarce na telefonie (Chrome / Safari) i wybierz **„Dodaj do ekranu głównego”** — gra zapisze wszystkie zasoby w pamięci podręcznej Service Workera, będzie działać offline i sama pobierze kolejne aktualizacje po powrocie do aplikacji.

## Uruchomienie lokalne
```bash
python3 -m http.server 8080
```
Następnie otwórz `http://localhost:8080` w przeglądarce.
