# Chilean Culture House (combined site)

One website made from the five separate room projects.

| URL            | Room                | Source folder |
|----------------|---------------------|---------------|
| `/`            | Main Room (gallery) | `index.html`, `styles.css`, `images/` |
| `/food/`       | Food Room (door 1)  | `food/`       |
| `/games/`      | Games Room (door 2) | `games/`      |
| `/futbol/`     | Futbol Room (door 3)| `futbol/`     |
| `/holidays/`   | Holidays Room (door 4) | `holidays/` |

Room navigation: "Main Room" returns to `/`. "Next Room" goes Food -> Games -> Futbol -> Holidays -> (First Room) Food.

## Run locally
```
npm install
npm run dev
```

## Build / deploy
```
npm run build
```
Upload the generated `dist/` folder (Netlify settings are in `netlify.toml`: build `npm run build`, publish `dist`).
