# 🐼 Belly of the Dragon Noodle House

A restaurant website built as part of [The Odin Project](https://www.theodinproject.com/) curriculum, focused on learning modular JavaScript, webpack, and dynamic DOM manipulation.

## About the Project

Belly of the Dragon is a multi-tab restaurant site for a fictional noodle house with serious kung fu energy. The goal was not just to build a pretty page, but to learn how modern JavaScript projects are structured and bundled.

## What I Learned

- Setting up **webpack 5** from scratch — entry points, output, loaders, and the dev server
- Using **ES Modules** (`import`/`export`) to split code across multiple files
- **Dynamic DOM manipulation** — every element on the page is created with JavaScript, nothing is hard-coded in the HTML
- Configuring **css-loader** and **style-loader** to import stylesheets via JavaScript
- Using **webpack asset modules** to handle local image files
- Tab-switching logic and active state management
- Deploying a webpack project to **GitHub Pages** using `gh-pages`

## Features

- Home page with panda image and table booking form
- Menu page with dishes and prices
- Contact page with a message form and validation
- Responsive tab navigation with active state highlighting

## Tech Stack

- JavaScript (ES Modules)
- Webpack 5
- CSS3
- HTML5

## Running Locally

```bash
npm install
npm start
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

## Deployment

```bash
npm run deploy
```

Deploys the production build to GitHub Pages via the `gh-pages` branch.

## Credits

Code written with the assistance of [Claude.ai](https://claude.ai) by Anthropic, used as a pair programming and teaching tool throughout the project.
