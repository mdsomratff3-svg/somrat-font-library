# SOMRAT FONT Library

Public GitHub storage scaffold for licensed font binaries used by the SOMRAT FONT Blogger website.

## Folders
- `fonts/bangla/` Bengali fonts
- `fonts/english/` English / Latin fonts
- `fonts/calligraphy/` calligraphy fonts
- `fonts/stylish/` decorative fonts
- `data/fonts.json` optional machine-readable catalogue
- `assets/` optional preview assets

## Publish a font
1. Confirm the licence permits redistribution and web embedding.
2. Upload the real `.ttf`, `.otf`, or `.zip` file to the matching folder.
3. Open the file on GitHub and copy its **Raw** URL.
4. Create a Blogger post using the HTML sample below. Replace all sample values and URLs.

Raw URL pattern (replace username and path with the real values):
`https://raw.githubusercontent.com/GITHUB_USERNAME/somrat-font-library/main/fonts/bangla/your-font.ttf`

## Blogger post HTML template
Paste into Blogger's post editor in HTML view:
```html
<div class="somrat-font"
 data-font-url="https://raw.githubusercontent.com/GITHUB_USERNAME/somrat-font-library/main/fonts/bangla/YOUR-FONT.ttf"
 data-font-family="YourFontName" data-font-format="truetype">
 <h2>Your Font Name</h2>
 <p>Accurate description. Language: Bangla. Category: Unicode.</p>
 <div class="somrat-live-preview">বাংলা ভাষার সৌন্দর্য।</div>
 <p><input class="somrat-preview-text" type="text" value="বাংলা ভাষার সৌন্দর্য। Beautiful typography"/></p>
 <p><input class="somrat-preview-size" type="range" min="16" max="80" value="38"/>
 <label><input class="somrat-bold" type="checkbox"/> Bold</label>
 <select class="somrat-align"><option value="left">Left</option><option value="center">Center</option><option value="right">Right</option></select>
 <button class="somrat-reset" type="button">Reset preview</button></p>
 <p class="somrat-font-status" role="status">Loading font preview…</p>
 <p>Format: TTF | File size: actual size | Licence: exact licence</p>
 <a href="YOUR_REAL_RAW_URL" download>Download font</a>
</div>
```

The theme's Blogger native search searches post titles, bodies and labels. Use labels such as Bangla, English, Unicode, Stylish, Calligraphy, Handwriting, Display, Logo and Decorative.

## JSON record schema
Each item in `fonts` may include: `id`, `name`, `language`, `category`, `format`, `file`, `fileSize`, `description`, `previewText`, `license`, `tags` (string array).

GitHub is storage, not an upload integration: upload files through GitHub's web interface or Git. Publish and manage the visible catalogue with Blogger posts and labels. GitHub Raw does not provide dependable per-download analytics.

No binary font files are bundled in this starter repository. Add only fonts whose licences allow redistribution.
