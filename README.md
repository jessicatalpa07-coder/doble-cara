# Doble cara

Obra de net.art feta amb Vue 3 + Vite per a l'assignatura de Disseny Web (Grau en Disseny Digital i Tecnologies Creatives, UdL).

## Idea artística

L'usuari tria una pastilla blava o una de vermella. El món blau mostra la cara "perfecta" de les fotografies de viatges i consum. El món vermell mostra la realitat que hi ha al darrere (turisme massiu, contaminació, explotació, guerra...). Cada polaroid es pot girar per llegir-ne el relat, i es poden enganxar pegatines a la paret.

## Autors i rols

- **[Jessica Talpa Man]**: [rol: programació d'animacions i interaccions, guardar dades i publicació a Github i Firebase]
- **[Daiany Torralba Sánchez]**: [rol: crear i organitzar polaroids i documentació]

## Enllaços

- GitHub Pages: https://jessicatalpa07-coder.github.io/doble-cara/
- Firebase Hosting: https://doble-cara.web.app

## Tecnologies

- Vue 3 + Vite + Vue Router (mode hash)
- Bootstrap 5 (graella, utilitats flex, botons, spinner, alert i badge)
- GSAP (animació d'entrada de les polaroids)
- Dades: API REST de Firebase Firestore amb `fetch`, i JSON propi de reserva

## Estructura del projecte

```
src/
  components/   Polaroid, PolaroidGrid, BotoPausa
  connexions/   fetch a Firebase i al JSON
  data/         configuració dels dos mons
  router/       rutes de l'aplicació
  utils/        eina per treure el fons blanc de la imatge
  views/        HomeView, MonView
public/
  dades/        polaroids.json (reserva)
  fonts/        tipografies
  img/          imatges
```

## Dades

Les polaroids es carreguen amb `fetch` des de l'API REST de Firestore. Si la petició falla, es carreguen des de `public/dades/polaroids.json`. 

## Accessibilitat i usabilitat

- Textos alternatius a les imatges.
- Navegació per teclat (Tab, Enter, Espai), també per a les pegatines.
- Botó per pausar totes les animacions i suport a `prefers-reduced-motion`.
- Contrast als textos i indicador visible de focus.
- Disseny adaptat a mòbil i ordinador.
- Missatges de càrrega i d'error.

## Executar en local

```bash
npm install
npm run dev
npm run build
```

## Crèdits

- Imatges: [Unsplash / Pexels / Pinterest]
- Tipografies: [High Spirited i Graffiti Youth agafades de DaFont.]
- Inspiració: la pastilla blava i vermella de la pel·lícula Matrix.