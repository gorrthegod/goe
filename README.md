# 🗺️ Spanische Comarcas - Interaktive Karte

Eine interaktive Web-Anwendung zur Visualisierung spanischer Provinzen und Comarcas (Landkreise) auf Basis von Google Maps und GeoJSON-Daten.

## 📋 Beschreibung

Diese Anwendung zeigt die administrativen Grenzen der spanischen Comarcas auf einer interaktiven Karte. Benutzer können:
- Mit der Maus über Regionen fahren, um Details zu sehen
- Regionen anklicken, um detaillierte Informationen anzuzeigen
- Die Karte zoomen und bewegen

## 🚀 Live Demo

[https://gorrthegod.github.io/goe/](https://gorrthegod.github.io/goe/)

## 🛠️ Technologie-Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Kartenbibliothek**: Google Maps JavaScript API v3
- **Datenformat**: GeoJSON (FeatureCollection)
- **Deployment**: GitHub Pages (statisches Hosting)

## 📁 Projektstruktur

```
goe/
├── index.html                    # Haupt-HTML-Datei
├── goe-map.js                    # Karten-Logik und Interaktionen
├── main.css                      # Styling
├── es_counties_simplify.json     # Vereinfachte Polygon-Daten (115KB)
├── es_counties_points.json       # Punkt-Koordinaten (4.5MB)
└── README.md                     # Diese Datei
```

## 💻 Lokale Installation

1. **Repository klonen**
   ```bash
   git clone https://github.com/gorrthegod/goe.git
   cd goe
   ```

2. **Lokalen Server starten** (erforderlich für CORS)
   ```bash
   # Mit Python 3
   python -m http.server 8000

   # Oder mit Node.js (npx)
   npx serve .
   ```

3. **Im Browser öffnen**
   ```
   http://localhost:8000
   ```

## 🔑 Google Maps API-Schlüssel

**Wichtig**: Der aktuelle API-Schlüssel ist öffentlich und sollte für Produktionsumgebungen geschützt werden.

### Eigenen API-Schlüssel einrichten:

1. Gehe zur [Google Cloud Console](https://console.cloud.google.com/)
2. Erstelle ein neues Projekt oder wähle ein bestehendes aus
3. Aktiviere die "Maps JavaScript API"
4. Erstelle einen API-Schlüssel unter "APIs & Services" → "Credentials"
5. Setze **HTTP Referrer Restrictions** für Sicherheit
6. Ersetze den Schlüssel in `index.html` (Zeile 33)

## 📊 GeoJSON-Datenstruktur

Die Daten enthalten folgende Properties pro Feature:
- `PROV`: Provinzname (z.B. "Álava", "Madrid")
- `COM`: Comarca-Name mit regionaler Bezeichnung
- `COD_PROV_C`: Eindeutiger Code (z.B. "ES0101")

## 🎨 Features

- ✅ **Hover-Effekt**: Regionen werden beim Überfahren hervorgehoben
- ✅ **Info-Box**: Zeigt Provinz, Comarca und Code in Echtzeit
- ✅ **Click-Popup**: Detaillierte Informationen per Klick
- ✅ **Responsive Design**: Funktioniert auf Desktop und Mobile
- ✅ **Fehlerbehandlung**: Zeigt Fehlermeldungen bei Ladeproblemen
- ✅ **Ladeanimation**: Nutzer-Feedback während des Ladevorgangs

## 🤝 Beitragen

Contributions sind willkommen! Bitte erstelle einen Pull Request oder öffne ein Issue.

## 📝 Lizenz

Teile des Codes basieren auf Google Maps Beispielen und stehen unter der **Apache 2.0 Lizenz**.

```
Copyright 2019 Google LLC. All Rights Reserved.
SPDX-License-Identifier: Apache-2.0
```

## 👤 Autor

**gorrthegod**
- GitHub: [@gorrthegod](https://github.com/gorrthegod)
