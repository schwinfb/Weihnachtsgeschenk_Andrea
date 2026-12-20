# Ein Geschenk – CAVALLUNA Überraschung

Eine kleine, mobile Geschenk-Webseite für iPhone und NFC. Kein Apple Developer Account und keine App-Store-Veröffentlichung erforderlich.

## Dateien
- `index.html` – Inhalt und Struktur
- `style.css` – schwarzes/goldenes Design
- `app.js` – Geschenköffnung und Zurücksetzen
- `manifest.webmanifest` – PWA-Name und App-Icon
- `sw.js` – Offline-Caching
- `icons/` – App-Icons

## Auf GitHub Pages veröffentlichen
1. Erstelle auf GitHub ein neues Repository (z. B. `Ein_Geschenk`).
2. Lade alle Dateien und den Ordner `icons` in das Repository hoch. `index.html` muss im Hauptverzeichnis liegen.
3. Öffne **Settings → Pages**.
4. Wähle **Deploy from a branch**, dann `main` und `/ (root)`, danach **Save**.
5. Warte, bis GitHub Pages eine HTTPS-Adresse anzeigt. Sie sieht ungefähr so aus: `https://DEIN-BENUTZERNAME.github.io/a-gift/`.

## Auf dem iPhone installieren
1. Öffne die veröffentlichte HTTPS-Adresse in Safari.
2. Tippe auf **Teilen** → **Zum Home-Bildschirm**.
3. Ändere bei Bedarf den Namen auf „Ein Geschenk“ und bestätige.
4. Das schwarze/goldene Geschenk-Icon erscheint am Home-Bildschirm.

Hinweis: Das ist eine Web-App, keine native iOS-App. Die Installation über Safari funktioniert ohne Apple Developer Account.

## NFC-Chip beschreiben
- Schreibe die vollständige HTTPS-Adresse deiner GitHub-Pages-Seite als URL/NDEF-URI auf einen beschreibbaren NFC-Tag.
- Auf dem iPhone genügt es, den NFC-Tag mit dem oberen Bereich der iPhone-Rückseite zu berühren.
- Zum Beschreiben kannst du eine NFC-Schreib-App oder ein NFC-fähiges Android-Gerät verwenden.

## Video
Die Überraschungsseite verlinkt auf die offizielle CAVALLUNA-Seite „Die Farben des Lebens“. Das Video wird dort geöffnet, damit kein möglicherweise blockiertes oder nicht freigegebenes Fremd-Embedding verwendet wird.

## Veranstaltung
29.05.2027 · 14:00 Uhr · Stadthalle Graz

## Anpassungen
- Texte: `index.html`
- Farben und Layout: `style.css`
- Icon: `icons/gift-192.png` und `icons/gift-512.png`
