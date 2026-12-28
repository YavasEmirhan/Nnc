# Navy Night Creative website

Static site, no framework, no trackers, no cookies. Built page by page, starting with the hero.

Preview: https://yavasemirhan.github.io/Nnc/

- `index.html` the home page
- `assets/site.css` design, `assets/site.js` the hero, `assets/sections.js` Services and Work, `assets/process.js` the lighthouse scene
- `assets/*.mp4` the videos of the hero window: `voyage-*` the opening film (`-s` the light files for the small window, `tall` for phones, `-end` the still for visitors who asked for less motion), then `newyear*`. The order is `LIST` in `assets/site.js`. Give a changed video a new name, otherwise returning visitors keep seeing the old one
- `assets/svc-*` the two pieces beside each service, `assets/work-*` the pieces in Work, `assets/brand-*` client logos
- `assets/light-*` the lighthouse scene: `light-rock` the first picture, `light-film-k.mp4` the film in 1080p (its length in seconds is `data-s` in `index.html`), `light-film-k-l.mp4` the same in 1440p for large and very sharp screens, `light-sea-b.mp4` the endless sea that comes up over the last picture, `-s` the smaller files for phones, `light-top-c` the last picture without its stars (`light-top-b` with them, for visitors who asked for less motion), `light-top-tower-b` the tower cut out of it so that the orbit can pass behind. `assets/stars.js` holds the stars of that picture, the page lets them turn slowly
- add `?light` to the address to see Services and Work on white

The page carries `noindex` while it is a preview. Remove it before moving to the main domain.

Typeface: Anek Latin, SIL Open Font License (`assets/anek-latin-OFL.txt`).
- `sheet-a1/a2/a3.webp` (wide windows) and `sheet-b1/b2/b3.webp` (squarer windows, phones): one old mariner's chart cut into three pieces for Hero, Services and Work. Every piece is as high as the window, so shore, soundings and the dashed course meet at the seams. The harbor of Chicago (community area boundaries, City of Chicago Data Portal) runs into Lake Michigan (Natural Earth, public domain); the two are joined by hand and drawn at different scales. Lettering is IM Fell English (SIL Open Font License). Depth figures and courses are decorative, not for navigation.
