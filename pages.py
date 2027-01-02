#!/usr/bin/env python3
"""Writes the six service pages. Run it after a change to index.html or to the texts below:  python3 pages.py
Menu, footer, form and music drawer are taken from index.html, so they are the same everywhere."""
import html, json, re
# rows: picture (assets/row-NAME.webp and the smaller -m), w wide or t tall, which part stays in sight in a narrow frame (0 left, 1 right),
# name, sentence, what is on the picture, and where something moves: the film and its place in the picture (left top width height in %)
P = [
 dict(file='social-media', name='Social Media', say='Your channels stay alive while you work.',
  title='Social media management in Chicago', about='Management and content for Instagram, Facebook, TikTok, LinkedIn and X, planned, published and reported on by one Chicago team.',
  rows=[('social-1', 'w', .46, 'Reels', 'Short videos for Instagram and TikTok, filmed where the work happens.', 'A bartender pours a drink at night, somebody films it with an iPhone'),
   ('social-2', 't', .5, 'Posts and Stories', 'Photos, carousels and Stories that look like they belong together.', 'A hand photographs a plate of food with an iPhone under a small lamp'),
   ('social-3', 'w', .35, 'Planning', 'One calendar for Instagram, Facebook, TikTok, LinkedIn and X, agreed before the month begins.', 'Somebody pins blank white and golden cards to a dark blue wall at night'),
   ('social-4', 't', .5, 'Community', 'Comments and messages get an answer, in your tone of voice.', 'A woman in an armchair answers a message on her iPhone'),
   ('social-5', 'w', .39, 'Google profile', 'Correct hours, good photos and fresh posts for the people searching nearby.', 'Two friends with an iPhone find a small restaurant, an elevated train passes behind it'),
   ('social-6', 't', .5, 'Reports', 'What worked, what did not and what we change next month.', 'A desk at night with an open notebook, a cup of coffee and a lamp')]),
 dict(file='creative', name='Creative', say='One idea that holds up on a menu, a poster and a wall.',
  title='Campaign and print design in Chicago', about='Campaign graphics, menus, catalogs, posters and copy, from the first draft to the finished piece in hand.',
  rows=[('creative-1', 'w', .39, 'Campaigns', 'Ads, graphics and presentations that all carry the same idea.', 'A man on a ladder puts up a large poster with a golden half circle on a brick wall'),
   ('creative-2', 't', .5, 'Menus and catalogs', 'Menus, brochures and product sheets that are easy to read and good to hold.', 'Two hands hold a dark blue menu by candlelight'),
   ('creative-3', 'w', 1, 'Posters', 'Large enough to stop somebody on the way home.', 'Three posters with golden circles on a wall at night, a person with an umbrella stands before one of them'),
   ('creative-4', 't', .5, 'Copy', 'Words for your website, your brochures and your ads. Short where it counts.', 'A hand with a pencil over an empty notebook'),
   ('creative-5', 'w', .5, 'Events', 'Banners, badges and gifts that belong to the same evening.', 'Guests in a tall dark hall before long blue banners with golden circles'),
   ('creative-6', 't', .5, 'Print', 'Cards, stationery and everything else on paper. We find the printer and check the proof.', 'A press roller with golden ink above a fresh print')]),
 dict(file='production', name='Production', say='Photo and video, shot on location and cut for every format.',
  title='Photo and video production in Chicago', about='Brand, product and food photography, promotional video, drone footage and post-production in Chicago.',
  rows=[('production-1', 'w', .61, 'Video', 'Promotional films, interviews and event coverage, shot on location.', 'A film crew at night under one large lamp, a camera on a slider'),
   ('production-2', 't', .5, 'Food', 'Restaurants and hotels, photographed while the plate is still hot.', 'A camera close to a steaming plate of pasta'),
   ('production-3', 'w', .5, 'Products', 'Light built around one object, so that it looks the way it feels in the hand.', 'A plain amber glass bottle on a stone in a dark studio'),
   ('production-4', 't', .5, 'People', 'Corporate portraits and testimonials, without the stiff smile.', 'A man in a suit before a large glowing softbox, the photographer in front of him'),
   ('production-5', 'w', .6, 'Drone', 'Your street, your building or your event from above.', 'A drone in front of the Chicago skyline in the evening'),
   ('production-6', 't', .5, 'Editing', 'Color, sound, captions and a cut for every format.', 'A hand on a color grading panel, a warm film picture on the monitor')]),
 dict(file='branding', name='Branding', say='How you look, how you sound and the story you tell.',
  title='Branding and logo design in Chicago', about='Logo design, color, typography, brand guidelines, naming and brand voice from one Chicago team.',
  rows=[('branding-1', 'w', .545, 'Logo', 'New or refreshed, drawn to work on a card and over a door.', 'A sign maker lays gold leaf on a large round wooden sign'),
   ('branding-2', 't', .5, 'Color and type', 'A small palette and the right typefaces, chosen to stay.', 'A hand fans out paper samples in blue, sand and cream'),
   ('branding-3', 'w', .74, 'Guidelines', 'One book and a set of templates, so that everybody gets it right.', 'An open book with a blue page and a golden circle on the other'),
   ('branding-4', 't', .5, 'Voice', 'How you sound when you write, answer and sell.', 'A studio microphone in warm light before a dark blue curtain'),
   ('branding-5', 'w', .445, 'Story', 'Where you stand and why you started, told so that people repeat it.', 'Two generations work on one piece of leather at a bench'),
   ('branding-6', 't', .5, 'Naming', 'Names and taglines short enough to say on the phone.', 'A hand hangs an empty golden sign behind the glass of a door')]),
 dict(file='digital', name='Digital', say='Websites and search to be found, advertising to be chosen.',
  title='Websites, local SEO and ads in Chicago', about='Responsive websites, landing pages, local SEO and Meta ads for businesses in Chicago and beyond.',
  note='Concept images. Ad budgets, software and third-party platforms are billed separately.',
  rows=[('site', 'w', .5, 'Websites', 'One site that reads well on a phone, on a laptop and on everything between.', 'Our website on an iPhone, held in the street at night', 'row-site', '37.5 8.642 25.694 72.84'),
   ('form', 't', .5, 'Landing pages', 'One page for one offer, with a form short enough to finish.', 'Somebody writes to us on an iPhone', 'row-form', ''),
   ('seo', 'w', .82, 'Local SEO', 'We find the words people near you type, then make sure your pages answer them.', 'A man under a lamp on a train platform looks something up'),
   ('tab', 't', .5, 'Integrations', 'Forms and orders go straight into your CRM and your shop system.', 'An order arrives on a tablet in a bakery', 'row-tab', ''),
   ('door', 'w', .84, 'Analytics', 'You see where people come from and where they leave, so the next change is not a guess.', 'A man opens the door of a shop with bright windows'),
   ('ads', 't', .5, 'Meta ads', 'Audience, lead campaigns and ad copy, watched and adjusted while they run.', 'A man on a platform looks at his phone')]),
 dict(file='business-connections', name='Business Connections', say='Connect your ideas. Create new opportunities.',
  title='Business connections in Chicago', about='We connect you with the right business partners, production companies, advertising agencies and industry professionals.',
  lead=('Have a project in mind, a business idea, or an opportunity you’d like to bring to life?',
   'We help you connect with the right business partners, production companies, advertising agencies, and industry professionals. At Navy Night, we turn ideas into opportunities by building meaningful connections and helping you find the right people to move your projects forward.'),
  rows=[('connect-1', 'w', .5, 'Production Connections', 'Introductions to film, TV, video and production companies.', 'Two producers talk on a film set at night beside a large warm lamp'),
   ('connect-2', 't', .5, 'Advertising & Marketing', 'Ad agencies, marketing teams and partners for a shared campaign.', 'Four people sort prints and blank cards on a table under one lamp'),
   ('connect-3', 'w', .45, 'Business Partnerships', 'Commercial partners and strategic alliances.', 'Two people in dark coats shake hands at a window in the evening'),
   ('connect-4', 't', .5, 'Creative Collaborations', 'Designers, content creators, directors and other creative professionals.', 'A director and a designer look at strips of film on a light table'),
   ('connect-5', 'w', .52, 'Project Development', 'Still only an idea? We help you shape it and find the right resources.', 'Two people over a small notebook with the sketch of a building'),
   ('connect-6', 't', .5, 'Professional Networking', 'The people and companies in your industry you have been trying to reach.', 'People talk on a roof terrace in the evening, the lights of the city behind them')]),
]
SIZE = {'w': (1.7778, 2880, 1600, '(max-width:860px) 58vh, 104vh'), 't': (.75, 1536, 900, '(max-width:860px) 44vh, 44vh')}
FULL = {'form': 1200, 'tab': 1140}
dim = json.load(open('row-dim.json'))  # tiny blurred copies, they stand in until the pictures arrive
home = open('index.html', encoding='utf-8').read()
v = re.search(r'site\.css\?v=(\d+)', home).group(1)
cut = lambda a, b: home[home.index(a):home.index(b) + len(b)]
defs = cut('<svg width="0" height="0"', '</defs></svg>')
head = cut('<header class="nav">', '</header>')
foot = cut('<footer class="shore"', '</footer>')
rest = cut('<aside class="deck"', '</div></dialog>')
base = re.search(r'og:url" content="([^"]+)"', home).group(1)
# from here the parts are on another page; contact is at the end of this one as well
head = head.replace('href="#hero"', 'href="index.html"').replace('<a href="#services">', '<a class="on" aria-current="true" href="index.html#services">')
for k in 'work', 'process', 'about':
    head = head.replace(f'href="#{k}"', f'href="index.html#{k}"')
e = html.escape
def srcset(n, k):
    r, w, m, sizes = SIZE[k]
    return f'srcset="assets/row-{n}-m.webp {m}w, assets/row-{n}.webp {FULL.get(n, w)}w" sizes="{sizes}"'
def picture(i, n, k, at, name, say, alt, film='', part=''):
    r = SIZE[k][0]
    move = (f' data-film="{film}"' if film else '') + (f' data-part="{part}"' if part else '')
    return (f'<li style="--r:{r};--n:{r}" data-n="{r}" data-at="{at}"{move}><button type="button" aria-label="{e(name)}" aria-pressed="{"true" if i == 0 else "false"}">'
            f'<span class="in" style="background-image:url(data:image/webp;base64,{dim[n]})"><img src="assets/row-{n}-m.webp" {srcset(n, k)} alt="{e(alt)}" fetchpriority="{"high" if i == 0 else "low"}"></span></button></li>')
for p in P:
    f, u = p['file'], base + p['file'] + '.html'
    first = p['rows'][0]
    row = ''.join(picture(i, *x) for i, x in enumerate(p['rows']))
    says = ''.join(f'<div{" class=on" if i == 0 else ""}><h2>{e(x[3])}</h2><p>{e(x[4])}</p></div>' for i, x in enumerate(p['rows']))
    five = ''.join(f'<li><a{" class=\"on\" aria-current=\"page\"" if q is p else ""} href="{q["file"]}.html">{q["name"]}</a></li>' for q in P)
    lead = f'<div class="lead-of"><p>{e(p["lead"][0])}</p><p>{e(p["lead"][1])}</p></div>\n' if 'lead' in p else ''
    js = ''.join(f'<script src="assets/{n}.js?v={v}"></script>' for n in ('row', 'wall', 'player', 'talk', 'nav'))
    open(p['file'] + '.html', 'w', encoding='utf-8').write(f"""<!doctype html>
<!-- written by pages.py, change the texts there -->
<html lang="en" class="page dusk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(p['title'])} | Navy Night Creative</title>
<meta name="description" content="{e(p['about'])}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Navy Night Creative"><meta property="og:url" content="{u}">
<meta property="og:title" content="{e(p['name'])} | Navy Night Creative"><meta property="og:description" content="{e(p['about'])}">
<meta property="og:image" content="{base}assets/share-row-{f}.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{base}assets/share-row-{f}.jpg">
<meta name="robots" content="noindex"><meta name="theme-color" content="#0A2541">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/icon-180.png"><link rel="stylesheet" href="assets/font.css"><link rel="stylesheet" href="assets/site.css?v={v}"><link rel="stylesheet" href="assets/row.css?v={v}">
<link rel="preload" as="image" href="assets/row-{first[0]}-m.webp" {srcset(first[0], first[1]).replace('srcset=', 'imagesrcset=').replace('sizes=', 'imagesizes=')} fetchpriority="high"></head>
<body><script>document.documentElement.className="js page dusk"</script>
{defs}
{head}
<main><div class="last calm"><section class="about craft"><div class="scene"><header><h1>{e(p['name'])}</h1><p>{e(p['say'])}</p></header>
<ul class="row" aria-label="What {e(p['name'])} covers">{row}</ul>
<div class="told-of">{says}</div></div>
{lead}<div class="foot-of"><nav class="five" aria-label="All services"><ul>{five}</ul></nav><p class="note">{e(p.get('note', 'Concept images.'))}</p></div>
</section>
{foot}</div></main>
{rest}
{js}
</body></html>
""")
    print(p['file'] + '.html')
