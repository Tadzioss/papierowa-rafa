# Papierowa Rafa — Filcowa Uczta ✂️🐠

Rękodzielnicza gra zręcznościowa **2.5D** stworzona w całości w klimacie filcu ze ściegami, kartonu i papierowego origami — zaprojektowana jako lekkie, działające w 100% offline **PWA** na telefon i komputer.

👉 **Zagraj na żywo (PWA):** https://tadzioss.github.io/papierowa-rafa/

## Co zawiera Poziom 1 (*Słoneczna Rafa z Filcu i Origami*)
- **Żywa animacja 2.5D (zero statycznych wycinanek):** wielosegmentowe falowanie tułowia i ogonów z zsynchronizowanym cieniem rzucanym na kartonowe tło, płynny obrót 3D przy zawracaniu, pulsująca szydełkowa meduza z falującymi wstążkami, sprężyście nadymająca się rozdymka z kolcami z origami oraz drżąca przed zatrzaśnięciem kartonowa małża z guzikową perłą.
- **3 etapy wzrostu:** zacznij jako malutki filcowy błazenek polujący na ławice origami, urośnij aby zjadać kartonowe skalary i spokojne rozdymki, a jako Królowa Rafy zapoluj nawet na wielkie filcowe barakudy — uważając na wielorybiego rekina w kropki i paraliżujące meduzy!
- **Złota Fala (`x2`) i Tęczowa Fala (`x3`):** szybkie serie zjedzonych rybek ładują pasek kombo, przyspieszając pływanie, muzykę marimbową i sypiąc papierowym konfetti.
- **Bonusy rafy:** otwierająca się małża z Białą lub Złotą Perłą-guzikiem oraz unoszące się bąbelki z **Tarczą**, **Magnesem Origami** i **Złotą Gwiazdką**.
- **Wygodne sterowanie wszędzie:**
  - **Telefon (pion i poziom):** wielodotykowy, filcowy **joystick analogowy** po lewej + przycisk **ZRYW (Dash)** po prawej.
  - **Komputer:** płynne pływanie za kursorem myszy (klik = zryw), klawiatura (`WASD`/strzałki + `Spacja`) oraz wsparcie dla kontrolerów (**Gamepad API**).
- **Audio 100% offline:** proceduralna melodia marimbowa i zestaw efektów dźwiękowych w Web Audio API (z osobnym wyciszaniem muzyki i SFX oraz przełącznikiem trybu 60 FPS / Stop-motion).

## Instalacja jako PWA
Otwórz [https://tadzioss.github.io/papierowa-rafa/](https://tadzioss.github.io/papierowa-rafa/) w przeglądarce na telefonie (Chrome / Safari) i wybierz **„Dodaj do ekranu głównego”** — gra zapisze wszystkie zasoby (~1 MB) w pamięci podręcznej Service Workera i będzie działać bez dostępu do internetu.

## Uruchomienie lokalne
```bash
python3 -m http.server 8080
```
Następnie otwórz `http://localhost:8080` w przeglądarce.
