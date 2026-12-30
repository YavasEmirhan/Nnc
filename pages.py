#!/usr/bin/env python3
"""Writes the five service pages. Run it after a change to index.html or to the texts below:  python3 pages.py
Menu, footer, form and music drawer are taken from index.html, so they are the same everywhere."""
import html, re
P = [
 dict(file='social-media', film='social', ground='#F0BA31', name='Social Media', phrase='Where your customers already look',
  say='We plan, shoot, write, publish and answer, so your channels stay alive while you work.',
  title='Social media management in Chicago', about='Management and content for Instagram, Facebook, TikTok, LinkedIn and X, planned, published and reported on by one Chicago team.',
  has=['Instagram, Facebook, TikTok, LinkedIn and X', 'Google Business Profile management', 'Content calendars and scheduling', 'Profile optimization', 'Community management', 'Posts, carousels and Stories', 'Reels and TikTok videos', 'Reporting and performance analysis'],
  film_is='Film: an iPhone records a barista and a florist, then the finished posts scroll by on an iPhone in a hand and on the phones of a whole row of passengers', note='A concept film, not client work.'),
 dict(file='creative', film='creative', ground='#0A2541', name='Creative', phrase='From the first sketch to the street',
  say='Design and copy for campaigns and print. One idea that holds up on a menu, a poster and a wall.',
  title='Campaign and print design in Chicago', about='Campaign graphics, menus, catalogs, posters and copy, from the first draft to the finished piece in hand.',
  has=['Campaign graphics and digital ads', 'Presentations', 'Menus, catalogs and brochures', 'Posters and product sheets', 'Website and corporate copy', 'Business cards and stationery', 'Event materials and merchandise', 'Supplier sourcing and quality control'],
  film_is='Film: a pencil draws a circle, a roller takes up yellow ink, the circle is printed, the prints hang up to dry, and at night they stand in the street as posters', note='A concept film, not client work.'),
 dict(file='production', film='production', ground='#071726', name='Production', phrase='Lights, camera, edit',
  say='Photo and video shot on location, then edited, colored and cut for every format you need.',
  title='Photo and video production in Chicago', about='Brand, product and food photography, promotional video, drone footage and post-production in Chicago.',
  has=['Brand and product photography', 'Food and hospitality photography', 'Corporate photography', 'Promotional and interview video', 'Testimonial video and event coverage', 'Drone footage', 'Editing, color and sound', 'Captions, motion and short-form cuts'],
  film_is='Film: a spotlight goes on, a camera operator leans over a table, ice falls into a drink, and the picture gets its color in the grading room', note='A concept film, not client work.'),
 dict(file='branding', film='branding', ground='#F0BA31', name='Branding', phrase='Seen once, known again',
  say='How you look, sound and tell your story, held together on a card, a bag and the sign over the door.',
  title='Branding and logo design in Chicago', about='Logo design, color, typography, brand guidelines, naming and brand voice from one Chicago team.',
  has=['Logo design', 'Color palette and typography', 'Brand guidelines and templates', 'Positioning', 'Brand voice and messaging', 'Naming and taglines', 'Storytelling', 'Brand refreshes'],
  film_is='Film: one gold circle is gilded, pressed into a card, given its colors, put on a bag, a box and a cup, and hung over a door as a sign', note='A concept film, not client work.'),
 dict(file='digital', film='digital', ground='#0A2541', name='Digital', phrase='Found first, chosen next',
  say='Websites and search to be found, advertising to be chosen. Made for the phone in your customer’s hand.',
  title='Websites, local SEO and ads in Chicago', about='Responsive websites, landing pages, local SEO and Meta ads for businesses in Chicago and beyond.',
  has=['Responsive websites', 'Landing pages and forms', 'Analytics setup', 'CRM and e-commerce integrations', 'Local SEO and keyword research', 'Meta, Instagram and Facebook ads', 'Audience strategy and lead campaigns', 'Ad copy'],
  film_is='Film: a page is drawn on paper, becomes the website of a bakery on a laptop, is found on an iPhone in the street, and a customer opens the door', note='A concept film, not client work. Ad budgets, software and third-party platforms are billed separately.'),
]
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
for p in P:
    f, u = p['film'], base + p['file'] + '.html'
    has = ''.join(f'<li>{e(x)}</li>' for x in p['has'])
    five = ''.join(f'<li><a{" class=\"on\" aria-current=\"page\"" if q is p else ""} href="{q["file"]}.html">{q["name"]}</a></li>' for q in P)
    js = ''.join(f'<script src="assets/{n}.js?v={v}"></script>' for n in ('about', 'wall', 'player', 'talk', 'nav'))
    open(p['file'] + '.html', 'w', encoding='utf-8').write(f'''<!doctype html>
<!-- written by pages.py, change the texts there -->
<html lang="en" class="page"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(p['title'])} | Navy Night Creative</title>
<meta name="description" content="{e(p['about'])}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Navy Night Creative"><meta property="og:url" content="{u}">
<meta property="og:title" content="{e(p['name'])} | Navy Night Creative"><meta property="og:description" content="{e(p['about'])}">
<meta property="og:image" content="{base}assets/share-c-{f}.jpg"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="{base}assets/share-c-{f}.jpg">
<meta name="robots" content="noindex"><meta name="theme-color" content="#F7F5EF">
<link rel="icon" href="assets/icon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="assets/icon-180.png"><link rel="stylesheet" href="assets/font.css"><link rel="stylesheet" href="assets/site.css?v={v}"></head>
<body><script>document.documentElement.className="js page"</script>
{defs}
{head}
<main><div class="last"><section class="about craft">
<div class="bar"><p><svg class="flag" aria-hidden="true" style="--sail:var(--navy)"><use href="#flag-s"/></svg>{e(p['phrase'])}</p></div>
<div class="vow"><h1>{e(p['name'])}</h1><p>{e(p['say'])}</p></div>
<div class="tour" id="tour" role="group" aria-label="{e(p['film_is'])}" style="background:{p['ground']}" data-from=".25"><video muted loop playsinline preload="none" tabindex="-1" data-src="assets/concept-{f}.mp4" data-small="assets/concept-{f}-s.mp4" data-tall="assets/concept-{f}-tall.mp4" data-still="assets/concept-{f}.jpg" data-still-tall="assets/concept-{f}-tall.jpg"></video></div>
<p class="note">{e(p['note'])}</p>
<div class="more"><ul class="has" aria-label="What {e(p['name'])} covers">{has}</ul><nav class="five" aria-label="All services"><ul>{five}</ul></nav></div>
</section>
{foot}</div></main>
{rest}
{js}
</body></html>
''')
    print(p['file'] + '.html')
