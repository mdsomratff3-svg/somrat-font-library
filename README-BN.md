# SOMRAT FONT — GitHub Pages

এই ওয়েবসাইটটি static HTML/CSS/JavaScript। Blogger, InfinityFree, PHP, MySQL বা database লাগে না।

## GitHub-এ বসানোর নিয়ম (Android ফোন থেকেও)
1. ZIP extract করো।
2. GitHub-এ `mdsomratff3-svg/somrat-font-library` repository খোলো।
3. Add file → Upload files নির্বাচন করো।
4. ZIP-এর ভেতরের `index.html`, `style.css`, `app.js`, `assets/favicon.svg` ফাইলগুলো repository root-এ আপলোড করো। অতিরিক্ত `SOMRAT-FONT-GitHub-Site` folder তৈরি করবে না।
5. Commit changes চাপো। আগের `fonts/` ফোল্ডার বা font files delete করবে না।
6. Settings → Pages → Deploy from a branch → Branch `main` → Folder `/(root)` → Save।
7. কয়েক মিনিট পর URL: https://mdsomratff3-svg.github.io/somrat-font-library/

## ফন্ট কীভাবে আসবে
`app.js` GitHub API দিয়ে `fonts/`-এর `.ttf`, `.otf`, `.woff`, `.woff2` ফাইল খুঁজে পায়। একই Git blob SHA-র duplicate ফাইলগুলো একবারই দেখায়। Live preview আসল font file দিয়ে চলে।

## নোট
- Repository Public থাকতে হবে।
- GitHub API-তে unauthenticated rate limit আছে; বেশি request হলে পরে refresh করো।
- সব ফন্টের লাইসেন্স আলাদা হতে পারে। Commercial use বা redistribution করার আগে লাইসেন্স যাচাই করো।
- GitHub Pages static hosting-এ এই ভার্সনে ভুয়া download counter দেখানো হয় না।
