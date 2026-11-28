# Manoo Abhillash — Portfolio

A simple, fast portfolio website. You don't need a database, an admin panel or Google Drive.
**All your text lives in one file: `content.js`.**

```
portfolio/
├── index.html     ← page layout (rarely touched)
├── style.css      ← colours & fonts (rarely touched)
├── script.js      ← builds the page (never needs touching)
├── content.js     ← ✏️ YOUR CONTENT — edit this
├── cv.pdf         ← ✏️ your CV (add it)
└── images/        ← ✏️ your photo & project screenshots
```

---

## How to update things (all from the GitHub website, no tools needed)

### Change any text (bio, job, skill, education)
1. Open your repo on github.com → click **content.js** → click the ✏️ pencil icon.
2. Change the words between the `"quotes"`.
3. Click **Commit changes**. The live site updates in about 1 minute.

### Add a new project
In `content.js`, find `projects: [`, copy one block like this, paste it just below another one, and edit it:

```js
{ name: "My New App", company: "Freelance", url: "https://myapp.com", image: "",
  text: "One or two sentences about what it does.",
  tech: ["Laravel", "React"] },
```

Projects are grouped into filter tabs automatically by `company`.

### Add a project screenshot
1. In the repo, open the **images** folder → **Add file → Upload files** → drop your image in (e.g. `myapp.jpg`) → Commit.
2. In `content.js`, set that project's `image: "images/myapp.jpg"`.

Tip: use JPG or WebP, around 1200×675 px. A file under 500 KB keeps the site fast.

### Change your photo
Upload a square photo to **images/** named exactly **`profile.jpg`** (to replace it, upload a new file with the same name). Until then, your initials are shown.

### Update your CVs (two versions)
The Resume buttons open a small menu with both CVs.
1. Upload your PDFs to the main folder with these exact names:
   - `Manoo-Abhillash-CV.pdf` — the ATS-friendly one (main download)
   - `Manoo-Abhillash-CV-Designed.pdf` — the designed one
2. To update a CV later, upload a new file with the same name.
3. Want different names, or only one CV? Edit the `cvs:` list in `content.js`. With one CV, the buttons become a plain download button.

### Make the contact form deliver to your inbox
By default, the form opens the visitor's email app with the message filled in. To receive messages directly instead, create a free form at formspree.io, copy its URL (looks like `https://formspree.io/f/abcd1234`) and paste it into `formEndpoint:` in `content.js`.

### Hide the "Available for opportunities" badge
In `content.js` set `available: false,`

### If the page goes blank after an edit
You probably deleted a quote `"` or a comma `,`. On GitHub open **content.js → History** to see exactly what changed, and fix that line or revert to the previous version.

---

## Put it online for free (GitHub Pages)

1. On GitHub create a **new public repository** named **`manooabi.github.io`**.
2. Click **uploading an existing file**, drag in **everything inside this folder** (`index.html`, `style.css`, `script.js`, `content.js`, `README.md`, the `images` folder), then click **Commit**.
3. Go to **Settings → Pages**. Under *Source* choose **Deploy from a branch**, pick **main** / **(root)**, and click **Save**.
4. After about a minute your site is live at **https://manooabi.github.io**

From then on, every commit updates the site automatically.

**Custom domain (optional):** buy one (e.g. `manoo.dev`), then add it in **Settings → Pages → Custom domain** and follow GitHub's DNS steps. HTTPS is free.

**Other free hosts that work the same way:** Netlify or Cloudflare Pages (connect the GitHub repo and leave the build command empty).

## Preview on your computer
Double-click `index.html` and it opens in your browser. Everything works offline except the font.
