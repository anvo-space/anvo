# ANVO portfolio — starter website

A responsive, dark editorial portfolio starter for ANVO. It uses plain HTML, CSS and JavaScript, so there is no build step.

## Preview locally
1. Extract the ZIP.
2. Open `index.html` in a browser.

## Add your own media
Put your files in `assets/projects/`. Keep filenames simple (lowercase, hyphens; no spaces).

### Homepage showreel
- Add your video as `hero-reel.mp4`.
- Optional poster image: `hero-poster.jpg`.
- The video is muted and loops automatically. Keep it short and compressed for web.

### Project thumbnails
Add images using these exact names:
- `project-01.jpg`
- `project-02.jpg`
- `project-03.jpg`

If you do not have an image yet, the designed placeholder remains visible.

### Project details
Open `script.js` and edit the `projects` object:
- `title`
- `category`
- `description`
- `role`

Edit the visible project titles and category labels in `index.html` too.

### Add a full project video
The project overlay currently has a video placeholder. To add a video, replace the `.modal-video` placeholder in `index.html` with a `<video controls playsinline>` element and a `<source>` pointing to your file, or embed a Vimeo/YouTube player. For larger videos, use a video host rather than committing huge files to the website repository.

## Deploy to Vercel
1. Create a GitHub repository and upload the contents of this folder.
2. Import that repository at Vercel.
3. Keep Framework Preset as **Other**. No build command is required; set the output directory to `.` if prompted.
4. Deploy. Your custom domain can be connected in Vercel project settings.

## Before publishing
- Replace all placeholder media and project text.
- Check that you have permission to publish all footage, music and client logos.
- Test on mobile and desktop.
- Add a favicon and social preview image when ready.

## Contact details already included
- Email: anvo.space@gmail.com
- Instagram: https://www.instagram.com/anvo.space/
