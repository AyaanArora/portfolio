# Ayaan’s Web Dev Notes

Hey future Ayaan. You do not need to understand all of this at once. This portfolio is intentionally plain HTML, CSS, and JavaScript: a great place to learn because every visible part maps directly to a file.

## What each file does

`dist/index.html` is the content and structure. Headings, paragraphs, buttons, project cards, links, and the image all live here.

`dist/styles.css` is the visual design. It controls colours, spacing, fonts, mobile layout, the rounded photo shape, hover animations, and the contact icons.

`dist/script.js` adds small behaviour: the reading-progress line, section-link highlighting, and widgets appearing when they scroll into view.

`dist/assets/` stores files used by the page. Your photo is in this folder.

`preview.mjs` runs the site on your computer. It is a tiny local server, which means the browser loads the site the same way a real web host would.

`export-preview.mjs` makes a one-file version you can open directly. You probably will not edit this file; run the script again after editing the source files.

## A simple learning path

1. Open `dist/index.html`. Change one sentence. Refresh the browser. This teaches you HTML.
2. Open `dist/styles.css`. Change one colour or increase a margin. Refresh. This teaches you CSS.
3. Use browser DevTools: right-click an element, choose Inspect, then experiment with CSS in the Styles panel. Nothing permanent happens until you save the file.
4. Open `dist/script.js` after HTML and CSS feel familiar. Read the comments you add to yourself and change one interaction at a time.

## Safe experiments

Try one of these, then undo it if you dislike it:

- Change `--accent` near the top of `styles.css`.
- Add a third project by copying an existing project card in `index.html`.
- Change the title in the `<title>` tag.
- Replace the photo with another image that has the same filename.
- Make a new branch before trying a large redesign.

## Before making the repository public

Your portrait, email, LinkedIn, and GitHub links are included. That may be exactly what you want for a portfolio, but check them deliberately. If you replace the photo or email, update the matching references in `dist/index.html`.

## A note from present-day Ayaan

You already built something real. Come back, break it safely, improve one small piece, and keep going.
