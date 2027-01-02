# Navy Night Creative website

Static site, no framework, no trackers, no cookies. Built page by page, starting with the hero.

Preview: https://yavasemirhan.github.io/Nnc/

- `index.html` the home page, `social-media.html`, `creative.html`, `production.html`, `branding.html`, `digital.html`, `business-connections.html` the service pages, written by `pages.py`
- `assets/site.css` design, `assets/site.js` the hero, `assets/sections.js` Services and Work, `assets/process.js` the lighthouse scene, `assets/ring.js` the ring of dust round the tower (WebGL)
- `assets/*.mp4` the videos of the hero window: `voyage-*` the opening film (`-s` the light files for the small window, `tall` for phones, `-end` the still for visitors who asked for less motion). It plays on its own and starts again from the beginning. More videos can be added to `LIST` in `assets/site.js`; a vertical one turns the window upright first. Give a changed video a new name, otherwise returning visitors keep seeing the old one
- `assets/svc-*` the two pieces beside each service (`svc-social-7`, `svc-social-8`: accounts we look after on Instagram, TikTok and Facebook, the round sign in the corner says which one it is), `assets/work-*` the pieces in Work, `assets/press-*` the client logos, pressed out of the paper
- `assets/light-*` the lighthouse scene: `light-rock` the first picture, `light-film-m.mp4` the film in 1080p, `light-sea-c.mp4` the endless sea after it. `-l` is the same file in 1440p for large and very sharp screens, `-s` in 720p for phones. The film runs on into the first moments of the sea, so the water never stops: `data-s` in `index.html` is the second in which the camera has arrived, `data-e` the second at which the endless sea starts (its first picture is the picture of the film at that second). `light-top-d` the last picture without its stars, `light-top-b` with them, for visitors who asked for less motion, `light-top-tower-d` the tower cut out of it so that the orbit can pass behind. `assets/stars.js` holds the stars of that picture, the page lets them turn slowly
- `assets/wall-c.webp`, `wall-c-phone.webp` the footer: a brick wall at night with our logo painted on it under three lamps, on a card half a window high. The logo is our own drawing, laid flat on the plate and only shaded by its bricks and light. `wall-c-phone.webp` is for phones and upright windows, with more wall above and below. The logo and the words are placed for these exact plates.
- `assets/wall.js` what happens on the wall. The lamps come on one by one when the card is in view, and every few seconds one of them flickers (`wall-c-off-1..3.webp` are the dark of each lamp). Once per visit somebody comes out of the dark, sprays the gold heart and leaves: `wall-heart.mp4`, on phones `wall-heart-p.mp4`. The film begins and ends on the bare wall of the plate, `wall-b-heart.webp` is the finished heart that stays. Visitors who asked for less motion, and phones that refuse to play, see lit lamps and the finished heart. A change of the plate needs a new film.
- Files that end in `-p` are for phones: `light-film-p.mp4` and `light-sea-p.mp4` are upright cuts of the lighthouse scene (from 30% of the width, 51.875% wide), `sheet-p*.webp` and `tile-*-p.webp` are the chart and the paper printed together beforehand. Touch screens fetch the film first and play it from memory, because phones do not load a film ahead by themselves.
- `assets/slogan-sky.webp` the night inside the letters of the slogan. It is drawn on a canvas by `assets/site.js`, moves slowly, and its brightest stars (`SKYDATA`) twinkle.
- `assets/player.js`, `assets/music/` the music player, a drawer behind the right edge of the page (M or the tab opens it, Esc closes it). To add a song put the sound file and a square cover in `assets/music/` and describe them in `tracks.json` (title, artist, file, cover, length in seconds, page of the source). The panel shows the source and the license under every song, so only songs under CC BY 4.0 fit without a change there
- `assets/row.css`, `assets/row.js` the service pages: one large picture in the middle, the next ones small and dark at its sides, under it what the picture stands for. It moves on every five seconds until somebody takes over. Pictures are `row-NAME.webp` with a smaller `row-NAME-m.webp`, only the middle one is alive (`row-site.mp4`, `row-form.mp4`, `row-tab.mp4`). `row-dim.json` holds tiny blurred copies that stand in until a picture has arrived. The texts are in `pages.py`. All pictures are concept images, the pages say so
- `assets/share-row-*.jpg` the picture that appears when a service page is shared
- `#flag-h`, `-s`, `-w`, `-p`, `-a`, `-c` in `index.html`: the signal flags in front of the section titles and in the menu, one letter each, in our colors
- `assets/services-film-c*.mp4` the film in About: a loop of 14.1 seconds that starts and ends on plain gold. Digital shows four websites of ours, filmed from the live pages. `-s` 720p, `-tall` 4:5 for phones, the pictures of the same name are for visitors who asked for less motion. `assets/about.js` fetches, starts and pauses it. The sheet of About slides over the lighthouse: `process.js` makes its section one window longer for that
- add `?light` to the address to see Services and Work on white

The page carries `noindex` while it is a preview. Remove it before moving to the main domain.

Typeface: Anek Latin, SIL Open Font License (`assets/anek-latin-OFL.txt`).
- `assets/paper-l.webp` and `paper-d.webp`: one repeating tile of rough handmade paper, light for Hero and dark for Services and Work. `site.css` lays it over the chart with a blend mode, so the drawing looks printed on it
- `sheet-a1/a2/a4.webp` (wide windows) and `sheet-b1/b2/b4.webp` (squarer windows, phones): one old mariner's chart cut into three pieces for Hero, Services and Work. Every piece is as high as the window, so shore, soundings and the dashed course meet at the seams. The harbor of Chicago (community area boundaries, City of Chicago Data Portal) runs into Lake Michigan (Natural Earth, public domain); the two are joined by hand and drawn at different scales. Lettering is IM Fell English (SIL Open Font License). Depth figures and courses are decorative, not for navigation.
- `sheet-c.webp`: the shore of the city at a larger scale, for About, from the same sources

## Music

Ten songs from the Free Music Archive, all under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: every song was brought to the same volume and saved as AAC.

- "Night Jazz" by Ketsa, [Free Music Archive](https://freemusicarchive.org/music/Ketsa/cc-by-free-to-use-for-anything/night-jazz/)
- "Hollow Body Blues" by Mr Smith, [Free Music Archive](https://freemusicarchive.org/music/mr-smith/a-new-roar/hollow-body-blues/)
- "Soul Epic" by Ketsa, [Free Music Archive](https://freemusicarchive.org/music/Ketsa/cc-by-free-to-use-for-anything/soul-epic/)
- "Funky Groove" by Cedric Galke, Fachhochschule Dortmund, [Free Music Archive](https://freemusicarchive.org/music/cedric-galke/single/funky-groove-1)
- "Keepsake" by JMHBM (Beat Mekanik), [Free Music Archive](https://freemusicarchive.org/music/beat-mekanik/single/keepsake-1/)
- "Midnight Relax Blues Jazz" by AurosonMusic, [Free Music Archive](https://freemusicarchive.org/music/aurosonmusic/single/blues-jazz-midnight-relax/)
- "Sundown In Twang Town" by Mr Smith, [Free Music Archive](https://freemusicarchive.org/music/mr-smith/guitarista/sundown-in-twang-town/)
- "Hard Love" by JMHBM (Beat Mekanik), [Free Music Archive](https://freemusicarchive.org/music/beat-mekanik/single/hard-love/)
- "Meadow Call" by Jan-Michael Hökenschnieder, Fachhochschule Dortmund, [Free Music Archive](https://freemusicarchive.org/music/jan-michael-hokenschnieder/single/meadow-call/)
- "LoFi Funky and Chunky" by legacyAlli, [Free Music Archive](https://freemusicarchive.org/music/legacyalli/instrumental-by-legacyalli-2024/rf-lofi-funky-and-chunky/)

## The service pages

Every word in Services leads to a page of its own: a name, one sentence, six pictures in a calm row, the footer. Business Connections carries a short text as well (`lead` in `pages.py`).

- `python3 pages.py` writes all six. The texts are in that file, the menu, footer, form and music drawer are taken from `index.html`. Run it after every change to one of these, and after a new version number in `index.html`.
- All pictures are concept images, no client work is in them, and every phone is an iPhone.
- Music goes on from page to page.

## The menu

A gold key in the top right corner, on every page and always in sight (`.menu` in `index.html`, `assets/nav.js`). It opens a sheet over the whole window with our six words, the six service pages (`SERV` in `nav.js`), phone and mail. The lamp in our small logo shines on the word you are in, or on the one you point at, and that word flies its signal flag. Name and Contact leave while you go down the page and are back when you turn around.

## The form

"Start a project" opens a sheet over the page (`#talk` in `index.html`, `assets/talk.js`): one box for the message, one line for the address.

- The messages go through [Web3Forms](https://web3forms.com). Create an access key there with hello@navynightcreative.com and put it into `data-key` of the form. Such a key is meant to stand in the page.
- Without a key, "Send" opens the visitor's own mail program with everything filled in.

## The share card

`assets/share.jpg` (1200x630) is what WhatsApp, Instagram and others show for a link to the page. The `og:` tags in `index.html` need whole addresses, so `og:url`, `og:image` and `twitter:image` have to change when the page moves to its own domain.
