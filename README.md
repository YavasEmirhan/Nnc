# Navy Night Creative website

Static site, no framework, no trackers, no cookies. Built page by page, starting with the hero.

Preview: https://yavasemirhan.github.io/Nnc/

- `index.html` the home page
- `assets/site.css` design, `assets/site.js` the hero, `assets/sections.js` Services and Work, `assets/process.js` the lighthouse scene, `assets/ring.js` the ring of dust round the tower (WebGL)
- `assets/*.mp4` the videos of the hero window: `voyage-*` the opening film (`-s` the light files for the small window, `tall` for phones, `-end` the still for visitors who asked for less motion), then `newyear*`. The order is `LIST` in `assets/site.js`. Give a changed video a new name, otherwise returning visitors keep seeing the old one
- `assets/svc-*` the two pieces beside each service, `assets/work-*` the pieces in Work, `assets/press-*` the client logos, pressed out of the paper
- `assets/light-*` the lighthouse scene: `light-rock` the first picture, `light-film-m.mp4` the film in 1080p, `light-sea-c.mp4` the endless sea after it. `-l` is the same file in 1440p for large and very sharp screens, `-s` in 720p for phones. The film runs on into the first moments of the sea, so the water never stops: `data-s` in `index.html` is the second in which the camera has arrived, `data-e` the second at which the endless sea starts (its first picture is the picture of the film at that second). `light-top-d` the last picture without its stars, `light-top-b` with them, for visitors who asked for less motion, `light-top-tower-d` the tower cut out of it so that the orbit can pass behind. `assets/stars.js` holds the stars of that picture, the page lets them turn slowly
- `assets/ship.webp`, `ship-phone.webp` the footer: the lower half of the last screen, a ship at night with our logo on her bow. The logo is our own drawing, laid flat on the plates and only shaded by their light, rivets and wear. `ship-phone.webp` is for phones and upright windows: sky above, bow below. Earlier footers are kept under the tags `shore-v1` (logo on the rocks) and `shore-v2` (logo on the water)
- `assets/player.js`, `assets/music/` the music player, a drawer behind the right edge of the page (M or the tab opens it, Esc closes it). To add a song put the sound file and a square cover in `assets/music/` and describe them in `tracks.json` (title, artist, file, cover, length in seconds). The ten pieces in there now are test sounds made for this page; real songs need a license for public use on a business website
- `#flag-s`, `-w`, `-p`, `-a`, `-c` in `index.html`: the signal flags in front of the section titles, one letter each, in our colors
- `assets/services-film*.mp4` the film in About: a loop of 12.6 seconds that starts and ends on plain gold. `-s` 720p, `-tall` 4:5 for phones, the pictures of the same name are for visitors who asked for less motion. `assets/about.js` fetches, starts and pauses it. The sheet of About slides over the lighthouse: `process.js` makes its section one window longer for that
- add `?light` to the address to see Services and Work on white

The page carries `noindex` while it is a preview. Remove it before moving to the main domain.

Typeface: Anek Latin, SIL Open Font License (`assets/anek-latin-OFL.txt`).
- `assets/paper-l.webp` and `paper-d.webp`: one repeating tile of rough handmade paper, light for Hero and dark for Services and Work. `site.css` lays it over the chart with a blend mode, so the drawing looks printed on it
- `sheet-a1/a2/a4.webp` (wide windows) and `sheet-b1/b2/b4.webp` (squarer windows, phones): one old mariner's chart cut into three pieces for Hero, Services and Work. Every piece is as high as the window, so shore, soundings and the dashed course meet at the seams. The harbor of Chicago (community area boundaries, City of Chicago Data Portal) runs into Lake Michigan (Natural Earth, public domain); the two are joined by hand and drawn at different scales. Lettering is IM Fell English (SIL Open Font License). Depth figures and courses are decorative, not for navigation.
- `sheet-c.webp`: the shore of the city at a larger scale, for About, from the same sources
