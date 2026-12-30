# Moon Esports

Website von **Moon Esports**, einer League-of-Legends-Organisation aus der DACH-Region. Sie stellt das Team MOON Mothlings und seine Spieler vor. Es gibt kein Backend und keine API, alle Teamdaten stehen in `src/data/team.ts`.

Live: <https://alca-mm.github.io/moon-esports/>

Version: **0.2.0**

---

## Schnellstart

Voraussetzung: Node 20.19+ oder 22.12+ (die CI nutzt Node 24).

```bash
npm install
npm run dev        # Entwicklungsserver mit Live-Aktualisierung
```

Für die E2E-Tests einmalig die Browser installieren:

```bash
npx playwright install chromium firefox webkit
```

Secrets oder `.env`-Dateien sind nicht nötig.

---

## Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver |
| `npm test` | Unit- und Komponententests |
| `npm run test:watch` | Tests bei jeder Änderung |
| `npm run test:coverage` | Testabdeckung, Ausgabe in `coverage/` |
| `npm run test:e2e` | E2E-Tests in Chromium, Firefox, WebKit und zwei Handy-Ansichten |
| `npm run test:e2e -- --project=chromium` | E2E-Tests in nur einem Browser |
| `npm run test:e2e:ui` | E2E-Tests mit Oberfläche |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript prüfen |
| `npm run build` | Produktions-Build nach `dist/` |
| `npm run preview` | Produktions-Build lokal ansehen |

---

## Branches und Deployment

| Branch | Zweck |
|---|---|
| `develop` | Hier wird gearbeitet. |
| `main` | Stand der Live-Seite. |

Ablauf: auf `develop` committen und pushen, danach `develop` nach `main` mergen.

`.github/workflows/deploy.yml` prüft jeden Push auf `develop` und `main` sowie jeden Pull Request: Lint, Unit-Tests, Typprüfung, Build und E2E-Tests in allen Browsern.

**Nur ein Push auf `main` veröffentlicht die Seite**, und nur, wenn alle Prüfungen bestanden sind. Sonst bleibt die alte Version online.

---

## Technik

| Bereich | Werkzeug |
|---|---|
| Oberfläche | React 19 |
| Routing | React Router DOM 7 |
| Sprache | TypeScript 6 |
| Build und Entwicklungsserver | Vite 8 |
| Unit- und Komponententests | Vitest 4, React Testing Library, jsdom |
| E2E-Tests | Playwright (Chromium, Firefox, WebKit) |
| Linting | ESLint 10 |
| Hosting | GitHub Pages über GitHub Actions |

---

## Projektstruktur

```
src/
  pages/           # Eine Datei je Seite
  components/
    sky/           # WebGL-Mond, Sternenfeld, station.ts (wo der Mond steht)
    layout/        # Navbar, Footer, PageShell, PageHero, MoonMark
    sections/      # Abschnitte der Startseite
    team/          # PlayerCard, Splash, TeamCrest, RoleBadge, art.ts
    ui/            # Button, SectionHeading, Icons
  routes/
    AppRouter.tsx  # Routen (basename="/moon-esports")
    pageMeta.ts    # Titel und Beschreibung je Route, alte Adressen
  data/
    team.ts        # Team und Spieler
    operator.ts    # Betreiber: Impressum, Datenschutz, Kontakt
    contact.ts     # Baut die Nachricht des Kontaktformulars
    validateTeam.ts # Datenprüfung, läuft in den Unit-Tests
  assets/          # Schriften, Mond-Texturen, Team-Logo, Champion-Bilder
  styles/          # CSS: base.css (Tokens), motion.css, components/, pages/
  types/           # Gemeinsame Typen

e2e/               # Playwright-Tests
public/            # Favicon, Vorschaubild, 404.html
```

---

## Designsystem: Eine Lunation

Hinter jeder Seite steht derselbe Mond. Seine Phase erzählt nur die Seite weiter und sagt nichts über die Leistung des Teams aus: Auf der Startseite kommt mit jedem Starter mehr Licht dazu, mit dem fünften ist Vollmond.

- **Himmel:** Ein Abschnitt legt mit `{...moonStation({ phase, x, y, r })}` aus `src/components/sky/station.ts` fest, wo der Mond steht. Beim Scrollen und bei Seitenwechseln wandert er dorthin. `moonOnHover()` gilt, solange ein Element Hover oder Fokus hat.
- **Zwei Flächen:** der Nachthimmel (Standard) und `.regolith`, der helle Mondboden für Texte und Formulare. Komponenten nutzen nur die semantischen Tokens (`--c-text`, `--c-accent`, …) und funktionieren auf beiden.
- **Schrift:** Anybody für Überschriften, Instrument Sans für Text. Beide sind selbst gehostet.
- **Bewegung:** nur CSS und der Shader des Mondes. Ohne Browser-Unterstützung oder mit `prefers-reduced-motion` ist der Inhalt einfach da. Ohne WebGL erscheint ein statischer Mond.

---

## Inhalte pflegen

### Team und Spieler

Alles steht in `src/data/team.ts`. Starter, Substitute und Coach ordnet die Seite nach `role`, `isSubstitute` und `staffRole` selbst ein.

- `'#'` als Profiladresse heißt „noch nicht bekannt“. Die Seite zeigt dann keinen Link.
- `champion` und `skinId` bestimmen das Bild. Dazu gehören zwei Dateien in `src/assets/champions/`: `Lux_7.webp` (1215 × 717) und `Lux_7-portrait.webp` (308 × 560). Fehlen sie, zeigt die Karte die Initialen, und ein Unit-Test schlägt an.
- `splashPosition` gibt an, wo im Bild das Gesicht ist, immer als zwei Prozentwerte (`'48% 30%'`). `splashSize` vergrößert den Ausschnitt.

### Betreiber und Kontakt

`src/data/operator.ts` steht auf `null`, weil Name, Anschrift und E-Mail-Adresse noch nicht bestätigt sind. Solange das so ist:

- sagen Impressum und Datenschutz offen, dass die Angaben fehlen,
- gibt es kein Kontaktformular und keine E-Mail-Adresse auf der Seite.

Sobald dort echte Daten eingetragen sind, erscheinen sie überall, und das Kontaktformular ist aktiv. Vorher eine Testmail an die Adresse schicken. Der E2E-Test „without a confirmed address …“ muss dann weg.

### Neue Seiten

Eine neue Seite braucht eine Route in `AppRouter.tsx` und einen Eintrag in `src/routes/pageMeta.ts`. Der Build schreibt daraus je Route eine eigene HTML-Datei mit Titel, Beschreibung und kanonischer Adresse. Alte Adressen stehen in `movedPages` und führen zur neuen Seite. Unbekannte Pfade leitet `public/404.html` in die App weiter.

Der Basispfad `/moon-esports/` steht in `vite.config.ts` (`base`) und `AppRouter.tsx` (`basename`). Beide Werte nicht ändern.

---

## Markdown-Dateien

Nur diese `README.md` darf ins Repository. `.gitignore` schließt alle anderen `*.md` aus, und die CI bricht ab, wenn doch eine dabei ist. Lokale Änderungsberichte liegen in `docs/changes/` und bleiben auf dem Rechner.

---

## Quellen

- Mondkarte: NASA CGI Moon Kit (NASA/GSFC/Arizona State University), gemeinfrei
- Schriften: Anybody und Instrument Sans, SIL Open Font License (Lizenzen in `src/assets/fonts/`)
- Champion-Bilder: © Riot Games, genutzt nach Riots Richtlinie „Legal Jibber Jabber“. Der Pflichthinweis steht im Footer. Moon Esports ist kein offizielles Angebot von Riot Games.
