# Mercedes Rangel Smart Manufacturing Portfolio

Interactive personal portfolio website for Mercedes Rangel, a Digital Manufacturing & AI Engineer focused on manufacturing analytics, Power Platform, artificial intelligence and industrial automation.

## Files

- `index.html` - page structure and portfolio content
- `styles.css` - industrial SCADA / smart factory visual system
- `script.js` - project modals, KPI counters, Andon toggles, station interactions and navigation behavior

## Run Locally

Open `index.html` directly in a browser, or run a small local server:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Customize

- Edit project content in the `projects` array inside `script.js`.
- Update contact links in the `#contact` section of `index.html`.
- Adjust colors in the `:root` variables at the top of `styles.css`.

## Deploy To GitHub Pages

1. Push these files to a GitHub repository.
2. Go to repository `Settings`.
3. Open `Pages`.
4. Select the branch that contains the site, usually `main`.
5. Choose the root folder and save.

GitHub Pages will publish the site at the URL shown in the Pages settings.

## Deploy To Vercel

1. Import the GitHub repository into Vercel.
2. Keep the framework preset as `Other`.
3. Leave the build command empty.
4. Set the output directory to the project root.
5. Deploy.

