# Moon Esports

Website von **Moon Esports**, einer League-of-Legends-Organisation aus der DACH-Region. Sie stellt drei Teams und ihre Spieler vor. Es gibt kein Backend und keine API, alle Teamdaten stehen in `src/data/teams.ts`.

Live: <https://alca-mm.github.io/moon-esports/>

Version: **0.2.0**

---

## Schnellstart

Voraussetzung: Node 20.19+ oder 22.12+ (die CI nutzt Node 24).

```bash
npm install
npm run dev        # Entwicklungsserver mit Live-Aktualisierung
```

Für die E2E-Tests einmalig den Browser installieren:

```bash
npx playwright install chromium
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
| `npm run test:e2e` | E2E-Tests in Chromium |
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

**Jeder Push auf `main` veröffentlicht die Seite.** `.github/workflows/deploy.yml` führt Lint, Tests, Typprüfung, Build und E2E-Tests aus und lädt `dist/` danach auf GitHub Pages. Schlägt eine Prüfung fehl, bleibt die alte Version online. Auf `develop` läuft keine CI, die Prüfungen also vor dem Merge lokal ausführen.

---

## Technik

| Bereich | Werkzeug |
|---|---|
| Oberfläche | React 19 |
| Routing | React Router DOM 7 |
| Sprache | TypeScript 6 |
| Build und Entwicklungsserver | Vite 8 |
| Unit- und Komponententests | Vitest 4, React Testing Library, jsdom |
| E2E-Tests | Playwright (Chromium) |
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
    teams/         # TeamCard, PlayerCard, Splash, TeamCrest, …
    ui/            # Button, SectionHeading, Icons
  routes/
    AppRouter.tsx  # Routen (basename="/moon-esports")
    pageMeta.ts    # Titel und Beschreibung je Route
  data/
    teams.ts       # Teams und Spieler
    contact.ts     # Kontaktadresse und mailto-Link
    validateTeamsData.ts # Datenprüfung, läuft in den Unit-Tests
  assets/          # Schriften, Mond-Texturen, Team-Logo
  styles/          # CSS: base.css (Tokens), motion.css, components/, pages/
  types/           # Gemeinsame Typen

e2e/               # Playwright-Tests
public/            # Favicon, Vorschaubild, 404.html
```

---

## Designsystem: Eine Lunation

Hinter jeder Seite steht derselbe Mond. Seine Phase hat eine Bedeutung: Je höher die Leistungsstufe eines Teams, desto voller der Mond.

- **Himmel:** Ein Abschnitt legt mit `{...moonStation({ phase, x, y, r })}` aus `src/components/sky/station.ts` fest, wo der Mond steht. Beim Scrollen und bei Seitenwechseln wandert er dorthin. `moonOnHover()` gilt, solange ein Element Hover oder Fokus hat.
- **Mondphase der Teams:** `phase` in `src/data/teams.ts`, 0 = Neumond, 0.5 = Vollmond. Bei einem Aufstieg erhöhen. Auch die Reihenfolge der Teams richtet sich danach.
- **Zwei Flächen:** der Nachthimmel (Standard) und `.regolith`, der helle Mondboden für Texte und Formulare. Komponenten nutzen nur die semantischen Tokens (`--c-text`, `--c-accent`, …) und funktionieren auf beiden.
- **Schrift:** Anybody für Überschriften, Instrument Sans für Text. Beide sind selbst gehostet.
- **Bewegung:** nur CSS und der Shader des Mondes. Ohne Browser-Unterstützung oder mit `prefers-reduced-motion` ist der Inhalt einfach da. Ohne WebGL erscheint ein statischer Mond.

---

## Inhalte pflegen

### Teams und Spieler

Alles steht in `src/data/teams.ts`. Neue Teams bekommen ihre Seite automatisch.

- `'#'` als OP.GG- oder Prime-League-Adresse heißt „noch nicht bekannt“. Die Seite zeigt dann keinen Link.
- `splashPosition` gibt an, wo im Champion-Bild das Gesicht ist, immer als zwei Prozentwerte (`'48% 30%'`). `splashSize` vergrößert den Ausschnitt.
- `portraitArt()` liefert denselben Skin als kleineres Hochformat für schmale Flächen.

### Neue Seiten

Eine neue Seite braucht eine Route in `AppRouter.tsx` und einen Eintrag in `src/routes/pageMeta.ts`. Der Build schreibt daraus je Route eine eigene HTML-Datei mit Titel, Beschreibung und kanonischer Adresse. Unbekannte Pfade leitet `public/404.html` in die App weiter.

Der Basispfad `/moon-esports/` steht in `vite.config.ts` (`base`) und `AppRouter.tsx` (`basename`). Beide Werte nicht ändern.

---

## Markdown-Dateien

Nur diese `README.md` darf ins Repository. `.gitignore` schließt alle anderen `*.md` aus, und der Deploy-Workflow bricht ab, wenn doch eine dabei ist. Lokale Änderungsberichte liegen in `docs/changes/` und bleiben auf dem Rechner.

---

## Quellen

- Mondkarte: NASA CGI Moon Kit (NASA/GSFC/Arizona State University), gemeinfrei
- Schriften: Anybody und Instrument Sans, SIL Open Font License (Lizenzen in `src/assets/fonts/`)
- Champion-Bilder: Riot Games. Moon Esports ist kein offizielles Angebot von Riot Games.
