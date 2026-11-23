# Physmind benchmark website

The Physmind project website is maintained in this repository. GitHub Pages publishes the static files from the root of `main`. No build step is needed.

## Update content

Edit [benchmark.js](benchmark.js) to update the website. Change `name` to update the name in the header, hero, footer, and browser tab.

- Add the research summary in `description`, project details in `overview`, and author names in `team`.
- Fill in `resources.paper`, `resources.code`, and `resources.data` with official links.
- Add items to `tasks` with a `name`, `category`, `description`, and optional `url`. Search and category filters appear when tasks are available.
- Set the protocol, metric, and published scores under `evaluation`. Use numeric scores and set `higherIsBetter` to the metric’s sort direction. Equal scores share a rank.
- Set `contact` to a `mailto:` link or project contact page.

Empty sections show their pre-release state. The hero uses a concept illustration at [assets/hero.webp](assets/hero.webp).

## Collaborate

The repository owner can invite contributors in **Settings → Collaborators**. Contributors can edit files in GitHub or submit pull requests. Changes merged into `main` are published by GitHub Pages.

For a local preview, run `python3 -m http.server 8000` from the repository root and visit `http://localhost:8000`.
