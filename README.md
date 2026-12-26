# Papierowa Rafa — Filcowa Uczta ✂️🐠

Rękodzielnicza gra zręcznościowa **2.5D** stworzona w całości w klimacie filcu ze ściegami, kartonu i papierowego origami — zaprojektowana jako lekkie, działające w 100% offline **PWA** z automatycznymi aktualizacjami na telefon i komputer.

👉 **Zagraj na żywo (PWA):** https://tadzioss.github.io/papierowa-rafa/

## Co oferuje wersja `v1.4.0` (Świat 1 + Świat 2: Wrak z Tektury + Pracownia + Wieczna Uczta)
- **Dwa ilustrowane Światy 2.5D (Mapa Pop-Up Book, 6 poziomów, 18 ⭐):** rękodzielnicze dioramy skarbów z filcu i tektury falistej z przełącznikiem **Świat 1 ↔ Świat 2**, animowaną przeszywaną ścieżką, medalionami lokacji i pływającą rybką-bohaterką:
  - **☀️ Świat 1 — Słoneczna Rafa z Filcu (Poziomy 1–3):**
    1. **Poziom 1 — Słoneczna Rafa:** klasyczny start na filcowej rafie z ławicami origami, skalarami, nadymającymi się rozdymkami, barakudami, wielorybim rekinem i otwierającą się małżą z perłami.
    2. **Poziom 2 — Wstążkowe Prądy:** falujące satynowe **Prądy Wstążkowe** dające turbo przyspieszenie oraz skaczące po dnie **Kraby-Spinacze** (na Etapie 3 zjesz je za punkty i `+2 🟡`!).
    3. **Poziom 3 — Finał Rafy:** szybki **Kartonowy Rekin-Młot** z ostrzeżeniem krawędziowym `!` oraz drżąca **Kartonowa Skrzynia Skarbów** wyrzucająca fontannę **Złotych Guzików**!
  - **🏴‍☠️ Świat 2 — Zatopiony Statek z Tektury Falistej (Poziomy 4–6):**
    4. **Poziom 4 — Pokład Wraku:** tekturowe bulaje statku, z których po mrugnięciu guzikowych oczu wyskakuje **Węgorz-Sznurówka**, oraz szybująca **Manta-Latawiec** ze wstążkowym ogonkiem (`+2 🟡` na Etapie 3).
    5. **Poziom 5 — Kotwicowisko Włóczki:** kołyszące się na papierowych łańcuszkach **Miny z Kłębka Włóczki** z wybuchem kolorowego konfetti, w parze z Prądami, Węgorzami i Rekinem-Młotem.
    6. **Poziom 6 — Kajuta Ośmiornicy:** finał wraku! **Ośmiornica z Rękawiczki** z piracką opaską puszcza zasłony z **czarnej bibułki** (rozwiewaj je przyciskiem **ZRYW** za `+40 pkt`!), a na dnie czeka Skrzynia Skarbów!
- **✂️ Pracownia Rękodzieła (z żywym podglądem 2.5D):** wymieniaj zdobyte Złote Guziki na **3 nowe grywalne rybki** z pasywnymi bonusami (**Bojownik z Bibułki** `+30%` Złotej Fali, **Wielorybek z Pluszu** `4 ♥♥♥♥`, **Origami-Ninja** `-30%` cooldown Zrywu) oraz **5 animowanych dodatków** (Papierowa Korona, Piracki Kapelusz, Różowa Kokardka, Okularki-Guziczki, falujący Szaliczek z Włóczki).
- **📖 Atlas Wycinanek (14 gatunków) & 🏅 16 Filcowych Naszywek:** księga wszystkich mieszkańców Rafy i Wraku ze statystykami zjedzonych sztuk + 16 osiągnięć nagradzanych dodatkowymi Guzikami.
- **♾️ Tryb „Wieczna Uczta” (Endless Arcade):** rosnące fale wyzwań bez końca (od Słonecznej Rafy, przez Prądy i Kraby, Rekina-Młota i Skrzynię, aż po Fale 4+ z Mantami-Latawcami i Minami z Włóczki!) oraz lokalna tabela **Top 5**.
- **Płynne 60/120 FPS na telefonach:** zoptymalizowany silnik 2D Canvas bez ciężkich filtrów `blur`/`multiply`, ze wstępnie wypieczonymi sprite'ami, grupowaniem cząsteczek i bezodświeżeniowym HUD-em.
- **Złota Fala (`x2`) i Tęczowa Fala (`x3`):** szybkie serie zjedzonych rybek ładują pasek kombo, przyspieszając pływanie i muzykę.
- **Wygodne sterowanie i opcje mobilne:**
  - **Telefon (pion i poziom):** wielodotykowy, filcowy **joystick analogowy** + przycisk **ZRYW (Dash)**, przełącznik **Układu leworęcznego** (`Joystick ↔ ZRYW`) oraz wyczuwalne **wibracje (Haptics)** z opcją wyłączenia.
  - **Komputer:** płynne pływanie za kursorem myszy (klik = zryw), klawiatura (`WASD`/strzałki + `Spacja`) oraz kontrolery (**Gamepad API**).
- **Audio 100% offline i auto-aktualizacja PWA:** dwie proceduralne ścieżki muzyczne w Web Audio API (słoneczna **marimba** w Świecie 1 i piracka **kalimba z drewnianymi klawesami** w Świecie 2) + hybrydowy Service Worker informujący o nowej wersji gry banerem **„Aktualizuj”**.

## Instalacja jako PWA
Otwórz [https://tadzioss.github.io/papierowa-rafa/](https://tadzioss.github.io/papierowa-rafa/) w przeglądarce na telefonie (Chrome / Safari) i wybierz **„Dodaj do ekranu głównego”** — gra zapisze wszystkie zasoby w pamięci podręcznej Service Workera, będzie działać offline i sama pobierze kolejne aktualizacje po powrocie do aplikacji.

## Uruchomienie lokalne
```bash
python3 -m http.server 8080
```
Następnie otwórz `http://localhost:8080` w przeglądarce.
