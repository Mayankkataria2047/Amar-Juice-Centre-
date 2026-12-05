# Amar Juice Centre website
Static site (HTML, CSS, vanilla JS) for Amar Juice Centre, Vile Parle West, Mumbai. Works on GitHub Pages.

## Files
- `index.html` page structure  - `style.css` design (colours are variables at the top)
- `script.js` menu data + features  - `assets/images/` photos  - `assets/icons/favicon.svg` browser tab icon

## Edit the menu
Open `script.js` and change the `MENU` list at the top. Specialities read their prices from it automatically.

## Test locally
Double-click `index.html`, or run `python3 -m http.server 8000` in this folder and open http://localhost:8000.

## Deploy on GitHub Pages
1. Create a new public repository on github.com (e.g. `amar-juice-centre`).
2. Upload all files keeping the folder structure (or `git init`, `git add .`, `git commit -m "First version"`, `git remote add origin <repo-url>`, `git push -u origin main`).
3. Repository Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`, Save.
4. After a minute the site is live at `https://<username>.github.io/amar-juice-centre/`.

## To confirm with the owner
- Real photos of the outlet exterior, interior and dishes (current food photos are illustrative, not of the shop).
- Opening hours, and any official social media links (none are shown).
- Juice, shake and falooda items are NOT on the site because they were not on the supplied menu.
