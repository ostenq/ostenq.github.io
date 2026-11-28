# Osten Quah · Portfolio

Plain HTML, CSS and JavaScript. No build step.

- `index.html` page structure
- `styles.css` beach theme (navy, sand, white), animations, light/dark
- `script.js` all the content (projects, experience, skills, awards, hobbies) plus the interactions. Edit the arrays at the top to update the site.

## Host free on GitHub Pages
1. Create a public repo named `<your-username>.github.io` on GitHub.
2. Upload these three files (and any images) to the repo root.
3. In the repo go to Settings > Pages, pick "Deploy from a branch", branch `main`, folder `/ (root)`.
4. The site goes live at `https://<your-username>.github.io` within a minute or two.

## Editing it yourself
- **Text and projects:** open `script.js`. Everything at the top (`projects`, `experience`, `skills`, `awards`, `quotes`, `hobbies`) is a plain list. Copy an existing entry, change the words, save. To turn the "Coming soon" card into a real project, delete `soon: true` and fill in the fields.
- **Colours:** open `styles.css`. The palette sits at the top in `:root` (`--navy`, `--sand`, `--dune`, `--card`, and so on). Each `light-dark(A, B)` pair is the light-mode colour then the dark-mode colour.
- **Photo:** replace `assets/osten.jpg` with another square-ish photo that has the same name.
- **Preview:** double-click `index.html` to open it in your browser, and refresh after each save.
