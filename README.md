# Papierowa Rafa — Filcowa Uczta ✂️🐠

Rękodzielnicza gra zręcznościowa **2.5D** stworzona w całości w klimacie filcu ze ściegami, kartonu i papierowego origami — zaprojektowana jako lekkie, działające w 100% offline **PWA** z automatycznymi aktualizacjami na telefon i komputer.

👉 **Zagraj na żywo (PWA):** https://tadzioss.github.io/papierowa-rafa/

## Świat 1 — Słoneczna Rafa z Filcu i Origami (`v1.2.0`)
- **Mapa Kampanii („Kartonowa Książeczka”):** 3 grywalne poziomy z odblokowywaniem postępu, oceną `1–3 ⭐`, rekordami wyników oraz skarbcem **Złotych Guzików** zapisywanym w `localStorage`:
  1. **Poziom 1 — Słoneczna Rafa:** klasyczny start na filcowej rafie z ławicami origami, skalarami, nadymającymi się rozdymkami, barakudami, wielorybim rekinem i otwierającą się małżą z perłami.
  2. **Poziom 2 — Wstążkowe Prądy:** falujące satynowe **Prądy Wstążkowe** dające turbo przyspieszenie oraz skaczące po dnie **Kraby-Spinacze** (uszczypną na Etapie 1–2, ale na Etapie 3 zjesz je za punkty i `+2` Złote Guziki!).
  3. **Poziom 3 — Finał Rafy:** szybki **Kartonowy Rekin-Młot** z ostrzeżeniem krawędziowym `!` oraz drżąca **Kartonowa Skrzynia Skarbów**, która otwiera się i wyrzuca fontannę wirujących **Złotych Guzików**!
- **Żywa animacja 2.5D (zero statycznych wycinanek):** wielosegmentowe falowanie tułowia i ogonów z zsynchronizowanym cieniem, płynny obrót 3D przy zawracaniu, pulsująca szydełkowa meduza, sprężysta rozdymka, maszerujący i skaczący krab, kinowa animacja porażki (hit-stop, komiksowy rozbłysk, krzyżykowe oczy) oraz świętowanie zwycięstwa z papierowym konfetti.
- **Złota Fala (`x2`) i Tęczowa Fala (`x3`):** szybkie serie zjedzonych rybek ładują pasek kombo, przyspieszając pływanie i muzykę marimbową.
- **Wygodne sterowanie i opcje mobilne:**
  - **Telefon (pion i poziom):** wielodotykowy, filcowy **joystick analogowy** + przycisk **ZRYW (Dash)**, przełącznik **Układu leworęcznego** (`Joystick ↔ ZRYW`) oraz wyczuwalne **wibracje (Haptics)** z opcją wyłączenia.
  - **Komputer:** płynne pływanie za kursorem myszy (klik = zryw), klawiatura (`WASD`/strzałki + `Spacja`) oraz kontrolery (**Gamepad API**).
- **Audio 100% offline i auto-aktualizacja PWA:** proceduralna muzyka marimbowa i zestaw efektów w Web Audio API (z zapisem ustawień) + hybrydowy Service Worker informujący o nowej wersji gry banerem **„Aktualizuj”**.

## Instalacja jako PWA
Otwórz [https://tadzioss.github.io/papierowa-rafa/](https://tadzioss.github.io/papierowa-rafa/) w przeglądarce na telefonie (Chrome / Safari) i wybierz **„Dodaj do ekranu głównego”** — gra zapisze wszystkie zasoby w pamięci podręcznej Service Workera, będzie działać offline i sama pobierze kolejne aktualizacje po powrocie do aplikacji.

## Uruchomienie lokalne
```bash
python3 -m http.server 8080
```
Następnie otwórz `http://localhost:8080` w przeglądarce.
