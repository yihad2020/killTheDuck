# Kill the Duck

A small browser arcade game. Hit the moving duck before running out of six attempts. Built with HTML, CSS and JavaScript, without a framework or external dependencies.

## Run locally

Open `index.html` in a browser, or serve the repository:

```bash
python -m http.server 8000
```

Open http://localhost:8000.

## Controls

- Click or tap the duck to win. Missed shots consume an attempt.
- Click the sun to switch between day and night.
- Miss all six shots and the dog pops up laughing before the restart screen.
- Restart after a win or loss.

Duck movement uses randomized viewport-relative coordinates and the Web Animations API. The round state is managed independently of the ammunition display. No backend or build step is required.

## Files

- `index.html` — game markup
- `css/style.css` — scene, layout and theme
- `js/function.js` — movement, round state and audio
- `img/`, `sounds/` — game assets

An independent game inspired by classic arcade games. Third-party assets retain their respective rights.
