# Kill the Duck

A browser-based arcade game inspired by classic duck-hunting games. Built with HTML, CSS and JavaScript to explore animation, DOM events and interactive game state without a backend or build system.

## Play locally

```bash
git clone https://github.com/yihad2020/killTheDuck.git
cd killTheDuck
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). Alternatively, open `index.html` directly in a browser. The page includes a jQuery CDN script, so internet access is needed to load that dependency.

## Gameplay

- Click the moving duck before exhausting your six attempts.
- Every click consumes an ammunition indicator; hitting the duck triggers the win screen.
- Sound effects and animations provide feedback.
- Click the sun to switch the scene to a dark sky.
- Use the restart button to play again.

## Engineering highlights

| Area | Implementation |
| --- | --- |
| Rendering | HTML elements styled with CSS |
| Movement | CSS keyframes with randomized custom properties |
| Interaction | DOM click handlers and timers |
| Audio | Browser audio elements |
| Game state | DOM-based ammunition and win/loss indicators |

## Project structure

```text
index.html       # Game markup and audio elements
css/style.css    # Scene layout, animation and modal styling
js/function.js   # Interaction and game logic
img/             # Visual assets
sounds/          # Audio assets
```

## Scope and limitations

This is a small frontend learning project. It uses fixed pixel movement ranges, is best experienced on a desktop browser, and has no automated test suite or persistent scoring. Potential improvements include viewport-aware positioning, explicit game state, keyboard controls and timer cleanup.

The game is an independent fan-inspired exercise, not an official Nintendo product. No ownership or redistribution rights over third-party assets are implied.

## Author

[Yihad Salek](https://github.com/yihad2020) · [Portfolio](https://yihadsalek.vercel.app/)
