# João Pedro Portfolio

## Project overview

A bilingual portfolio that presents how I turn real needs into complete digital products. It brings together product thinking, business rules, data, interfaces, accessibility, and delivery through two selected projects.

The content is written in two layers. Visitors can first understand the purpose and value of each project in clear language. Recruiters and developers can then review the technical choices that support the work.

## Live portfolio

Visit the published website at [joaop3dro-dev.github.io/portfolio](https://joaop3dro-dev.github.io/portfolio/).

The interface is available in Portuguese and English.

## Professional positioning

I work across the full product experience. I organize requirements, build the structure that keeps a system reliable, and shape the interface people use.

My work focuses on practical outcomes:

- turning business needs into clear product flows;
- protecting user data and keeping important operations consistent;
- presenting information in a useful and accessible interface;
- connecting the visible experience to the services behind it;
- keeping the result understandable and maintainable.

## Selected work

### Vendura

Vendura is an online store system in active development. It organizes products, carts, discounts, stock, and orders while keeping each customer's information protected. Its purchase flow is designed to reduce inconsistencies when several business rules must be applied together.

Technical evidence includes Python, Django, Django REST Framework, cookie-based JWT authentication, transactional order workflows, OpenAPI documentation, Redis configuration, and automated tests for critical order scenarios.

- Status: active development
- Source code: [github.com/joaop3dro-dev/vendura](https://github.com/joaop3dro-dev/vendura)

### Selva Roasting

Selva Roasting is a published website for a fictional specialty coffee brand. It organizes the offer into a clear story, adapts to different screen sizes, and supports both Portuguese and English so more visitors can understand the product.

Technical evidence includes Next.js, Tailwind CSS, localized routes, responsive layouts, accessible interactions, structured metadata, static export, and GitHub Pages deployment.

- Status: published demonstration
- Live demo: [joaop3dro-dev.github.io/selva-roasting](https://joaop3dro-dev.github.io/selva-roasting/)
- Source code: [github.com/joaop3dro-dev/selva-roasting](https://github.com/joaop3dro-dev/selva-roasting)

## Portfolio stack

This repository contains the portfolio itself. Its implementation is separate from the technology used in each featured project.

- React provides the interface and interactive sections.
- Vite handles local development and the production build.
- Tailwind CSS supports the visual system and responsive layout.
- A small content layer keeps Portuguese and English copy separate from presentation.
- GitHub Actions builds the website and publishes the generated files to GitHub Pages.

## Project structure

```text
portfolio/
|-- .github/workflows/   GitHub Pages deployment
|-- public/              Static assets
|-- src/
|   |-- components/      Page sections and reusable interface elements
|   |-- data/            Portuguese and English content
|   |-- App.jsx          Page composition and language state
|   |-- index.css        Visual tokens, layout, and responsive styles
|   `-- main.jsx         Application entry point
|-- index.html           Base document and social metadata
|-- vite.config.js       Vite and GitHub Pages configuration
`-- package.json         Project scripts and dependencies
```

## Getting started

Requirements:

- Node.js 20.19 or newer, or Node.js 22.12 or newer
- npm

Install the dependencies and start the local development server:

```bash
npm install
npm run dev
```

Vite will print the local address in the terminal.

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Starts the local development server. |
| `npm run build` | Creates the production files in `dist`. |
| `npm run lint` | Checks the source with ESLint. |
| `npm run preview` | Serves the production build locally for review. |

## Deployment

The portfolio is deployed through GitHub Actions. A push to `main`, or a manual workflow run, installs the dependencies, builds the Vite application, and publishes only the generated `dist` directory to GitHub Pages.

Vite uses `/portfolio/` as its base path so assets resolve correctly at the project website address.

## Quality checks

Before publishing a change, run:

```bash
npm run lint
npm run build
```

The interface should also be reviewed in both languages, with keyboard navigation, reduced motion preferences, narrow screens starting at 320 pixels, and common desktop widths.

## Contact

- Email: [joaopedrodacruz.dev@gmail.com](mailto:joaopedrodacruz.dev@gmail.com)
- GitHub: [github.com/joaop3dro-dev](https://github.com/joaop3dro-dev)

## License

This project is available under the [MIT License](LICENSE).
