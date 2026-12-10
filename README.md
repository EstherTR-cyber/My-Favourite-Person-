# A Little World of Us ❤️

A tiny, romantic, static website. Plain HTML + CSS + JavaScript. No build, no installs, no external services.

```
my-little-world/
├── index.html
├── style.css
├── script.js
├── README.md
└── images/ (photo1.jpg … photo4.jpg)
```

## 1. Replace the four photographs
1. Pick four favourite photos.
2. Compress them (try squoosh.app or any phone/photo editor) so each is a **JPEG under 300 KB**. Around 1000 px on the long side is plenty.
3. Rename them exactly `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, `photo4.jpg`.
4. Drop them into the `images/` folder, replacing the placeholders.

Captions: open `index.html`, find the four `<figcaption>` lines and change the text.

## 2. Change the personal messages
Open `script.js`. At the very top is a `CONTENT` block:
- `letter` is the full letter. Blank lines make new paragraphs.
- `gift` is the surprise message.

Edit the text between the backticks (`` ` ``). Don't delete the backticks.

## 3. Preview the website
Double-click `index.html`. It opens in your browser and works offline.

## 4. Upload to GitHub
1. Sign in at github.com and click **New repository**. Name it, e.g. `my-little-world`, set it to **Public**, and create it.
2. Click **uploading an existing file**.
3. Drag in `index.html`, `style.css`, `script.js`, `README.md` and the whole `images` folder (so `index.html` sits at the repo root).
4. Click **Commit changes**.

## 5. Enable GitHub Pages
1. In your repository open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**, then **Save**.
4. Wait a minute or two. Your site will be at `https://YOUR-USERNAME.github.io/my-little-world/`.

Share that link with your favourite person ❤️

Tip: image names are case-sensitive on GitHub Pages, so keep them lowercase `photo1.jpg` etc.
