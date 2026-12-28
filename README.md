# Navy Night Creative website

Static site, no framework, no trackers, no cookies. Built page by page, starting with the hero.

Preview: https://yavasemirhan.github.io/Nnc/

- `index.html` the home page
- `assets/site.css` design, `assets/site.js` the hero, `assets/sections.js` Services and Work, `assets/process.js` the lighthouse scene
- `assets/*.mp4` the videos of the hero window: `voyage-*` the opening film (`-s` the light files for the small window, `tall` for phones, `-end` the still for visitors who asked for less motion), then `newyear*`. The order is `LIST` in `assets/site.js`. Give a changed video a new name, otherwise returning visitors keep seeing the old one
- `assets/svc-*` the two pieces beside each service, `assets/work-*` the pieces in Work, `assets/brand-*` client logos
- `assets/light-*` the lighthouse scene: `light-rock` the first picture, `light-film-h.mp4` the film (its length in seconds is `data-s` in `index.html`), `light-sea-b.mp4` the endless sea that comes up over the last picture, `-s` the smaller files for phones, `light-top-c` the last picture without its stars (`light-top-b` with them, for visitors who asked for less motion), `light-top-tower-b` the tower cut out of it so that the orbit can pass behind. `assets/stars.js` holds the stars of that picture, the page lets them turn slowly
- add `?light` to the address to see Services and Work on white

The page carries `noindex` while it is a preview. Remove it before moving to the main domain.

Typeface: Anek Latin, SIL Open Font License (`assets/anek-latin-OFL.txt`).
- `chart.webp` and `chart-2.webp` (squarer windows): embossed sea chart behind the hero, drawn from the public community area boundaries of the City of Chicago Data Portal; depth lines are decorative, not for navigation. `sea-1.webp` and `sea-2.webp`: one long relief that runs through Services and Work and meets where they touch.
