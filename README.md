# Papierowa Rafa — Filcowa Uczta ✂️🐠

Rękodzielnicza gra zręcznościowa **2.5D** stworzona w całości w klimacie filcu ze ściegami, kartonu i papierowego origami — zaprojektowana jako lekkie, działające w 100% offline **PWA** z automatycznymi aktualizacjami na telefon i komputer.

👉 **Zagraj na żywo (PWA):** https://tadzioss.github.io/papierowa-rafa/

## Co oferuje wersja `v2.1.0` — Pełna dwujęzyczność PL / EN + Wielki Finał! (4 Światy • 12 Poziomów • 36 ⭐)
- **🌐 Dwujęzyczność PL / EN (Auto-wykrywanie języka urządzenia):** gra automatycznie uruchamia się w języku telefonu lub komputera (**Polski** na urządzeniach `pl`, **English — Paper Reef: Felt Feast** na pozostałych), a język można przełączyć w 1 kliknięcie (`🌐 PL/EN`) na mapie, w Opcjach i w Pauzie bez przerywania rozgrywki!
- **Cztery ilustrowane Światy 2.5D (Mapa Pop-Up Book, 12 poziomów, 36 ⭐):** rękodzielnicze dioramy skarbów z filcu, tektury falistej, granatowego weluru oraz kremowej koronki i złotej folii z przełącznikiem **1. Rafa ↔ 2. Wrak ↔ 3. Głębiny ↔ 4. Zamek**:
  - **☀️ Świat 1 — Słoneczna Rafa z Filcu (Poziomy 1–3):** Słoneczna Rafa, Wstążkowe Prądy (Kraby-Spinacze), Finał Rafy (Rekin-Młot i Skrzynia Skarbów).
  - **🏴‍☠️ Świat 2 — Zatopiony Statek z Tektury Falistej (Poziomy 4–6):** Pokład Wraku (Węgorz-Sznurówka z bulaju i Manta-Latawiec), Kotwicowisko Włóczki (Miny z Kłębka Włóczki), Kajuta Ośmiornicy (Ośmiornica z Rękawiczki + chmury z czarnej bibułki rozwiewane Zrywem).
  - **✨ Świat 3 — Świecące Głębiny z Bibułki (Poziomy 7–9 — nocny biom OLED!):** Bibułkowy Jar (dynamiczny krąg światła, Origami-Świetliki i Meduzy-Lampki), Latarnie Żabnic (Żabnica-Latarenka rzucająca się do kłapnięcia) i Zorza Głębin (Złota/Tęczowa Fala rozpalająca całą otchłań kolorową zorzą z bibułki!).
  - **👑 Świat 4 — Królewski Zamek z Koronki i Złota (Poziomy 10–12 — Wielki Finał!):**
    10. **Poziom 10 — Złoty Dziedziniec:** pastelowe witraże z kalki, ławice **Złotych Origami-Karpi** (co trzeci sypie bezpośrednio `+1 🟡` Guzikiem!) i **Koronkowe Meduzy**.
    11. **Poziom 11 — Witrażowa Galeria:** szybkie **Kryształowe Mieczniki z Folii**, które błyskają przed błyskawiczną szarżą (na Etapie 3 zjesz je za `+3 🟡`!).
    12. **Poziom 12 — Uczta Cesarzowej (WIELKI FINAŁ!):** wyjątkowa **4-etapowa ewolucja**! Urośnij aż do gigantycznego **Etapu 4 — Cesarzowej Oceanu**, przerośnij **Króla Rekinów w Papierowej Koronie**, schrup go za `+1500 pkt` i `+15 🟡`, i świętuj **Paradą Konfetti** oraz ekranem **Napisów Finałowych**!
- **✂️ Pracownia Rękodzieła (5 grywalnych rybek + 5 animowanych dodatków):** **Błazenek z Filcu**, **Bojownik z Bibułki** (`+30%` Złota Fala), **Wielorybek z Pluszu** (`4 ♥♥♥♥`), **Rybka-Koralik** (`🧲` stały magnes + większy blask w głębinach) i **Origami-Ninja** (`-30%` CD Zrywu) — każda skalibrowana pod idealną czytelność wielkości (+ czerwony znacznik `!` nad pobliskimi drapieżnikami).
- **📖 Atlas Wycinanek (21 gatunków) & 🏅 24 Filcowe Naszywki:** kompletny album mieszkańców wszystkich 4 Światów oraz 24 osiągnięcia nagradzane Złotymi Guzikami.
- **♾️ Tryb „Wieczna Uczta” (Endless Arcade):** rosnące fale bez końca — aż po **Falę 4+** (Wrak), **Falę 5+** (Świecące Głębiny) oraz **Falę 6+** (Złote Karpie i Kryształowe Mieczniki!) z lokalną tabelą **Top 5**.
- **Płynne 60/120 FPS na telefonach:** ćwierćrozdzielcza lightmapa OLED (`320×180`), wstępnie wypieczone poświaty, zero `blur`/`multiply` i bezodświeżeniowy HUD.
- **Wygodne sterowanie i opcje mobilne:**
  - **Telefon (pion i poziom):** wielodotykowy, filcowy **joystick analogowy** + przycisk **ZRYW (Dash)**, przełącznik **Układu leworęcznego** (`Joystick ↔ ZRYW`) oraz wyczuwalne **wibracje (Haptics)**.
  - **Komputer:** mysz (klik = zryw), klawiatura (`WASD`/strzałki + `Spacja`) oraz kontrolery (**Gamepad API**).
- **Audio 100% offline i auto-aktualizacja PWA:** cztery proceduralne ścieżki muzyczne w Web Audio API (**marimba** Świata 1, piracka **kalimba** Świata 2, krystaliczna **pozytywka** Świata 3 i królewski **walc 3/4 na harfę i dzwoneczki** Świata 4!) + Service Worker z banerem **„Aktualizuj”**.

## Instalacja jako PWA
Otwórz [https://tadzioss.github.io/papierowa-rafa/](https://tadzioss.github.io/papierowa-rafa/) w przeglądarce na telefonie (Chrome / Safari) i wybierz **„Dodaj do ekranu głównego”** — gra zapisze wszystkie zasoby w pamięci podręcznej Service Workera, będzie działać offline i sama pobierze kolejne aktualizacje po powrocie do aplikacji.

## Uruchomienie lokalne
```bash
python3 -m http.server 8080
```
Następnie otwórz `http://localhost:8080` w przeglądarce.
