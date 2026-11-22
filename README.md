# XO AI Arena

A browser-based Tic-Tac-Toe learning experiment comparing two agents:

- **Tabular Q-learning** — stores state/action values in a table.
- **Neural Q-learning** — a 9-16-9 multilayer perceptron trained with backpropagation.

## Run locally
Open `index.html` in a modern browser. No build step, server, API key, or external library is required.

## Features
- Human vs either AI and AI vs AI autoplay
- Independent training and equal-sized training batches
- Pause/resume and reset
- Head-to-head evaluation with alternating first player
- Learning progress chart
- Browser-local model persistence

## Notes
Training uses self-play and randomized starting sides. Evaluation does not update agent parameters. Saved models remain in the browser's local storage and do not automatically sync between devices. This is an educational experiment, not a guarantee of optimal play.

## GitHub Pages
The repository includes a workflow to publish the root directory. In **Settings → Pages**, select **GitHub Actions** as the build and deployment source if it is not already selected.
