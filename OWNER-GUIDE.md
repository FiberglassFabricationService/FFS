# Owner guide: Fiberglass Fabrication Service website

## Important: about the pictures in this version
The pictures supplied are simple **illustrative vector drawings** (the .svg files), clearly labelled "Illustrative sample". They are NOT photos of your work. Replace them with your real photos as soon as you can.

## Replace an image (easiest way)
1. Open the `images` folder, then the right sub-folder (hero, products, services, gallery, video-thumbnail).
2. Save your photo with the **same file name** but ending in `.jpg`, e.g. `images/products/ac-container.jpg`.
3. Upload it to GitHub (see below). The site uses your .jpg automatically; the .svg stays as backup. No code change needed.

## Use a different file name, add or remove
Open `js/images-config.js`. Each line is `'name': 'path'`. Change the path to your file. Comments say where each image appears. To remove an image, delete your .jpg and the sample drawing returns; to remove a card, delete it from the .html page.

## Recommended sizes (JPG, under 300 KB each; use squoosh.app to compress)
- Hero: 1920 x 1080. Products and services: 1200 x 900 (4:3). Gallery: 1200 x 1200 (square). Video thumbnail: 1280 x 720. About: 1200 x 900.
- Pictures are cropped to fit with `object-fit: cover`, so keep the subject in the centre.

## Video
Upload your MP4 to `videos/intro.mp4` (or change `VIDEO.src` in `js/images-config.js`) and your thumbnail to `images/video-thumbnail/intro-thumbnail.jpg`. GitHub's website upload accepts files up to 25 MB; larger files need Git or GitHub Desktop (limit 100 MB). Compress the video first.

## Publish on GitHub Pages (free)
1. On github.com click **New repository**, name it, choose Public, create.
2. **Add file > Upload files**: drag in everything inside the project folder (`index.html` must be at the top level) and **Commit changes**.
3. **Settings > Pages**: Source = **Deploy from a branch**, branch `main`, folder `/ (root)`, Save.
4. Your site appears at `https://YOUR-USERNAME.github.io/REPO-NAME/` in about a minute.
5. To update later: open the repo, **Add file > Upload files**, upload the new or replaced files, **Commit changes**. The live site updates automatically (allow a minute or two, and refresh with Ctrl+F5).
There is no way to upload permanent images from the public website itself: GitHub Pages is static hosting with no backend.

## Contact form
Create a free form at formspree.io, copy the ID, replace `YOUR_FORM_ID` in `contact.html`. Until then the form opens a pre-filled WhatsApp message. File attachments need a paid plan, so customers send photos on WhatsApp.

## Placeholders to fill
Search the .html files for `[` to find the email, address, company story, mission, vision and map. The phone/WhatsApp number (+966 54 46 129 78) comes from your logo; change it by searching `966544612978`.
