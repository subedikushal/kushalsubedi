# ksubedi.com.np

Personal website, built with [Hugo](https://gohugo.io) and deployed to GitHub Pages.

## Updating content

| To change | Edit |
| --- | --- |
| The home page text | `content/_index.md` |
| Page titles and the line under them | the `title` and `tagline` at the top of each file in `content/` |
| Sidebar, publications, projects, experience | `data/profile.yaml` |
| The resume | edit `resume/resume.tex`, then run `resume/build.sh` (needs a LaTeX install with `latexmk`). It compiles the resume and copies the PDF to `assets/resume.pdf`, which the site serves at `/resume.pdf` (old `/cv.pdf` and `/cv/` links still work). Commit `resume/resume.tex` and `assets/resume.pdf`; build side files stay in the ignored `resume/build/`. Keep its projects the same as `projects` in `data/profile.yaml`. |
| Photo | replace `static/profile.jpeg` |
| Menu | `[[menus.main]]` entries in `hugo.toml` |

Commit and push to `main`; GitHub Actions rebuilds and deploys the site.

## Preview locally

```sh
brew install hugo   # once
hugo server         # then open http://localhost:1313
```

## Layout

| Path | What it is |
| --- | --- |
| `layouts/baseof.html` | Shared frame: `<head>`, top menu, sidebar, footer |
| `layouts/_partials/sidebar.html` | Photo, name, affiliation and profile links |
| `layouts/home.html`, `page.html` | Home page and plain text pages |
| `layouts/publications.html`, `projects.html`, `experience.html`, `resume.html` | One template per page |
| `assets/css/main.css` | Styles (light and dark follow the visitor's system setting) |
| `assets/js/theme.js` | Light/dark toggle (remembers the visitor's choice; otherwise follows their system) |
| `assets/js/copy.js` | "Copy BibTeX" buttons on the publications page |
| `assets/js/graph.js` | The slow-moving network in the background (stays still for visitors who turn on reduced motion) |
| `resume/resume.tex`, `resume/build.sh` | Resume source and the script that compiles it into `assets/resume.pdf` |
| `.github/workflows/hugo.yml` | Build and deploy |

## Credits

Inter font (SIL OFL 1.1). Icons from [Lucide](https://lucide.dev) (ISC), [Simple Icons](https://simpleicons.org) (CC0) and [Font Awesome Free](https://fontawesome.com) (LinkedIn icon, CC BY 4.0).
