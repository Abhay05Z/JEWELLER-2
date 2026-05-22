# GitHub Pages Publishing Notes

Keep this folder structure exactly the same when uploading:

```text
index.html
about.html
...
css/styles.css
js/main.js
js/luxury-3d.js
assets/store-photos/
```

All local links use relative paths, so the site works from a GitHub Pages project URL such as:

```text
https://username.github.io/repository-name/
```

Images are currently loaded from HTTPS external sources such as Unsplash, and icons/3D library files are loaded from `unpkg.com`. The website needs internet access for those external assets to appear. If the business provides original store photos, place them inside `assets/store-photos/` and update the gallery image paths to local files.

Do not rename `css`, `js`, or the HTML files unless the links are updated everywhere.
