# Deekshita Sridhar — Portfolio

A 1–2 page interactive resume/portfolio built with **React + Vite**, deployed at **https://dsridhar2110.github.io**.

## Features

- **About me** — Short intro and workflow: data wrangling → modelling → evaluation → storytelling through dashboards
- **Skills** — Languages, tools, and ML/data libraries (including up-and-coming ones)
- **Projects** — Fetched from your GitHub; **new repos show up automatically** (no manual list to maintain)
- **Config** — Exclude specific repos (e.g. the portfolio repo) in `src/config.js`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to GitHub Pages (https://dsridhar2110.github.io)

### Option A: Repo named `dsridhar2110.github.io`

1. Create a repo on GitHub named **`dsridhar2110.github.io`** (same as your username).
2. Clone it and copy this project into it (or clone this repo and change the remote):

   ```bash
   git clone https://github.com/dsridhar2110/dsridhar2110.github.io.git
   cd dsridhar2110.github.io
   # Copy all files from this portfolio folder into it, then:
   npm install
   ```

3. Build and push:

   ```bash
   npm run build
   # Push the contents of the `dist` folder to the repo.
   # Easiest: use the gh-pages package to deploy the dist folder.
   npm install --save-dev gh-pages
   ```

4. Add to `package.json`:

   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

5. Run `npm run deploy`. GitHub Pages will serve the site from the `gh-pages` branch (or enable Pages in repo Settings → Pages → Source: Deploy from a branch → branch: `gh-pages`, folder: `/ (root)`).

### Option B: Use GitHub Actions to build and deploy

1. In the repo, create `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages
   on:
     push:
       branches: [main]
   jobs:
     build-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v4
         - uses: actions/setup-node@v4
           with:
             node-version: '20'
             cache: 'npm'
         - run: npm ci
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

2. In repo **Settings → Pages**: Source = **GitHub Actions**. Push to `main` to deploy.

## Adding new projects

- **Automatic:** Push a new public repo to your GitHub account. It will appear on the portfolio on the next load (projects are fetched from the GitHub API).
- **Hide a repo:** Add its name to `REPOS_EXCLUDE` in `src/config.js` (e.g. `'dsridhar2110.github.io'` so the portfolio repo doesn’t show as a project).

## Customise

- **Title / copy:** Edit `index.html` (title), `src/components/Hero.jsx`, and `src/components/About.jsx`.
- **Skills:** Edit `src/components/Skills.jsx` (languages, tools, ML libraries).
- **GitHub user:** Change `GITHUB_USERNAME` in `src/config.js`.
