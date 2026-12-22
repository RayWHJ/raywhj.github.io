# Hau Jet Wong — personal portfolio

A quiet split profile portfolio in black, grey, and white. Includes light and dark themes, a desktop profile that stays visible while reading, mobile layouts, keyboard navigation, and active section links.

The site is ordinary HTML, CSS, and JavaScript. There is no build step, account service, package installation, or paid dependency. About, Projects, Experience, Education, and Contact are set up. Project and experience sections are intentionally placeholders; no sample achievements, dates, projects, or contact information are published.

## Preview locally

Open `index.html` directly in your browser, or start a local web server from this folder:

```sh
python3 -m http.server 8000
```

On Windows, `py -m http.server 8000` also works if Python is installed. Visit `http://localhost:8000`.

## Publish to GitHub Pages

1. Sign into GitHub as **RayWHJ**. Create a **public** repository named **raywhj.github.io**. If you want ChatGPT to upload the files, initialise the repository with a README, then send back its link.
2. Alternatively, upload all the contents of this folder yourself. `index.html` and the `assets` folder must be at the repository root. Do not upload the ZIP itself or put everything inside another enclosing folder. Include `.nojekyll` and `.gitignore` if using Git.
3. Open the repository's **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**. Select **main** and **/(root)**, then **Save**. If your default branch has another name, select that branch.
4. Check **Actions** for the `pages build and deployment` workflow. After it succeeds, open **https://raywhj.github.io/**. GitHub says publishing can take up to 10 minutes.

No custom GitHub Actions workflow is needed. GitHub's branch publishing handles deployment, and `.nojekyll` makes it serve the files directly.

Official setup documentation:

- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Edit your content

Edit **index.html**. Search for `EDIT:` comments to find the name, short introduction, biography, projects, experience, education, and public contact links. You can edit this file directly on GitHub; committing changes to your publishing branch updates the site automatically.

The page works without JavaScript. The small scripts add theme switching, active navigation, and the current footer year. Theme preferences stay in the visitor's own browser. No analytics, external fonts, or tracking scripts are included.

### Add a project

Replace the Projects section's `empty-section` block with one or more entries like this. Replace the example text and example.com link before publishing:

```html
<article class="project-entry">
  <h3><a href="https://example.com/project">Your project name ↗</a></h3>
  <p>What the project does, what you contributed, and how you evaluated it.</p>
  <div class="project-tags" aria-label="Technologies">
    <span>Python</span>
    <span>PyTorch</span>
  </div>
  <a class="text-link" href="https://example.com/project">View project ↗</a>
</article>
```

### Add experience

Replace the Experience section's `empty-section` block with entries like this:

```html
<article class="timeline-entry">
  <div class="entry-marker" aria-hidden="true"></div>
  <div>
    <p class="entry-dates">Month Year — Month Year</p>
    <h3>Your role</h3>
    <p class="entry-subtitle">Organisation</p>
    <p class="entry-description">Your contribution and its outcome.</p>
  </div>
</article>
```

### Add your résumé

Put a file named `resume.pdf` inside the `assets` folder. Add the following inside the `profile-bottom` element:

```html
<a class="text-link" href="./assets/resume.pdf">Résumé ↗</a>
```

### Add LinkedIn or email

Add links to both `profile-bottom` and the Contact section as desired. Use your real profile URL or public contact email:

```html
<a class="text-link" href="https://www.linkedin.com/in/YOUR-PROFILE/">LinkedIn ↗</a>
<a class="text-link" href="mailto:YOUR-PUBLIC-EMAIL">Email ↗</a>
```

### Change the appearance

- **assets/styles.css**: typography, spacing, colours, layout, mobile styles, and print styles. Colour values at the top control light mode; the dark colour values appear in two short groups immediately afterwards.
- **assets/favicon.svg**: the small `hw.` browser-tab icon.
- **assets/theme.js**: loads a saved appearance preference before the page paints.
- **assets/main.js**: theme toggle, active navigation, and footer year.

Keep the page title, description, social preview text, footer name, and icon in sync when changing your name. Update `robots.txt` and `sitemap.xml` if you change the domain.

## Files

```text
index.html
404.html
assets/
  styles.css
  theme.js
  main.js
  favicon.svg
.nojekyll
.gitignore
robots.txt
sitemap.xml
README.md
```

`404.html` targets your account-level GitHub Pages domain. If you later host the site inside a project subfolder, adjust the root-relative asset paths in that file.
