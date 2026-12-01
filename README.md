# Islam Moghazy — personal profile

Static site (HTML/CSS/JS, no build). Open `index.html` or deploy the folder to any static host.

## Edit
- `script.js`, the `site` object at the top: `photo` (already set to `assets/photo.webp`, cropped from your banner), `handle`, `location` + `timezone` (live clock), `experience`, `available`, `email`, `socials` (Facebook / Instagram / YouTube / LinkedIn URLs, add `{label:'LinkedIn', url:'https://...'}`), `certificates`, `testimonials`, `analytics`. Empty values hide that part.
- About, "How I work" and "The path so far" are in `index.html`; the text comes from your original portfolio file and your banner. Please review the wording and add dates to the Journey entries.
- Projects live in the `projects` array in `script.js` (see the NEW PROJECT TEMPLATE comment).

## Colours
Sampled from your banner: near-black `#020711`, yellow `#f4a801`, white. Tokens are at the end of `style.css`. The Theme button switches to a light version.

## Preview with sample content
Open `index.html?demo` (clearly fake sample values).


### Project preview video and details (V6)
Add `video: 'assets/projects/<id>/preview.mp4'` and optional `poster:` to any project object to show a 30–40 second opening preview. If no video is supplied, the page displays an honest placeholder slot (not a fake video). Optional `gallery`, `blocks`, `myRole`, `decision`, and `outcome` fields populate the project experience and details panel.

### V7: where to edit
- `project-content.js`: all project media/text (video or YouTube/Vimeo link, social refs, research images, extra rows with image beside text, gallery, "go deeper" items). Delete a line to remove that part.

### V8: your real projects
Projects: Nursy, TagMoi, Al-Adl (مكتب العدل), Tabibak (working name, rename it in `script.js`). Each has a generated cover, logo and palette in `assets/projects/<id>/`. Real screens: export from Figma, drop in the folder, list them in `project-content.js`. Bio, links and 2 testimonials were filled from eslammoghazy.online.

### V10: motion + presentation mode
- `v8.css` / `v8.js`: scroll reveal, hero cursors (Islam / Users), draggable toolkit canvas (Figma, Miro, Notion, Webflow, Penpot, Jira, Adobe XD, Claude: edit the TOOLS list), animated social icons, and the "Present" button inside every case study (arrow keys, swipe, Esc, fullscreen).
- Presentation slides appear only if the project has data: cover, idea, thinking, flow, identity, screens, prototype, links.
- Screens: see the comment at the bottom of `project-content.js` (Figma embed or `screens:[...]`). Prototype: add `video:'...mp4'` or a YouTube/Vimeo link.

### V14: nine projects, real screens
TagMoi, Tabibak, Nursy, What's The Food, CaBank, Money Save, Al-Adl, Finsweet Blog, Book App. Real screens in `assets/projects/<id>/`.
Text, stats and case modules (persona, empathy, process, design system) live in `project-content.js` and the project list in `script.js`.
Prototype video: add `video:'...'` to a project. Links: `project-links.js`.

### V16: recoloured screens + Al-Mizan
Screens of Tabibak (green to teal), CaBank (violet to deep blue), Finsweet (purple to teal) and Al-Adl were recoloured in the exported images only; your Figma files and originals are untouched.
Al-Adl was renamed Al-Mizan (الميزان) with a new logo painted into the header/footer of every screen. Bracket placeholders like [رقم الهاتف] still exist inside the original design.

### V17: hero fix, centred layout, IA + user flow + research plan
- `v17.css`: case study is centred; hero side screens keep a fixed shape so long scrolling exports (TagMoi) can't stretch the row.
- `project-structure.js`: information architecture, user flows (built from the real screens) and research plan per project. Add REAL quotes under `reviews:[{q,who,src}]` and a "What users said" section appears. Empty = hidden.
- Nursy drawer screens (s12, s25, s28, s30) repaired: the transparent area is now the dimmed home screen. Originals are not changed in Figma.

### V18: home polish
`v18.js` / `v18.css`: readable two-word hero name, "Contact me" button (and "Download CV" once `site.cv` is set), animated trust strip (numbers computed from your real projects + `site.experience`), project cards with problem → result on hover and a light spotlight, magnetic buttons, and the TOOLS button turned into "FIND ME" with your real links (it used to link to generic tool home pages).

### V19: phone layout
`v19.css` / `v19.js`: phone hero now follows the desktop one (portrait + big name + short copy + buttons), project cards show the image on top and text on a solid panel, dock fits the screen, FIND ME is a small round button above it, Theme is a small round icon.
- v19 update: bottom tab bar hidden on phones (menu is the hamburger), theme icon spaced from the menu icon.
