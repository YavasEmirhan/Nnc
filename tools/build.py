"""Builds the static pages. Run from the repository root: python3 tools/build.py"""
import json,math,pathlib,html
R=pathlib.Path(__file__).resolve().parent.parent
URL='https://yavasemirhan.github.io/Nnc/'
META=json.loads((R/'content/meta.json').read_text())
V='3'
MAIL='hello@navynightcreative.com';TEL='+1 (630) 287-8623';TELH='tel:+16302878623'
NAV=[('Services','services.html'),('Digital Solutions','digital-solutions.html'),('Projects','projects.html'),('References','references.html'),('About','about.html'),('Blog','blog.html')]
SOC=[('Instagram','https://www.instagram.com/navynightcreative/'),('TikTok','https://www.tiktok.com/@navy.night.creativ'),('X','https://x.com/navynightagency'),('Facebook','https://www.facebook.com/profile.php?id=61594070276539')]
LEGAL=[('Privacy','privacy.html'),('Cookies','cookies.html'),('Terms','terms.html'),('Accessibility','accessibility.html')]
W=json.loads((R/'content/services.json').read_text())
e=html.escape
def media(name,alt,vid=False):
    if vid:return f'<video data-src="assets/media/{name}.mp4" poster="assets/media/{name}.jpg" muted loop playsinline preload="none" aria-label="{e(alt)}"></video>'
    return f'<img src="assets/media/{name}" alt="{e(alt)}" loading="lazy" decoding="async">'
def page(fn,title,desc,body,cur='',base=''):
    nav=''.join(f'<a href="{h}"{" aria-current=page" if h==cur else ""}>{n}</a>' for n,h in NAV)
    c='#contact' if fn=='index.html' else 'index.html#contact'
    foot=f'''<footer class="foot"><canvas aria-hidden="true"></canvas><div class="in">
<p class="big bye">Good night.</p><p class="tm"></p>
<div class="cols"><div><a href="index.html"><img src="assets/logo-light.svg" alt="Navy Night Creative, home" width="349" height="72"></a></div>
<nav aria-label="Pages">{''.join(f'<a href="{h}">{n}</a>' for n,h in NAV)}<a href="color-atelier/">Color story tool</a></nav>
<div><a href="{TELH}">{TEL}</a><a href="mailto:{MAIL}">Email us</a><a href="{c}">Start a project</a><p style="padding:5px 0">Chicago, IL</p></div>
<nav aria-label="Social media">{''.join(f'<a href="{h}" rel="noopener">{n}</a>' for n,h in SOC)}</nav></div>
<div class="lg"><span>© 2026 Navy Night Creative</span>{''.join(f'<a href="{h}">{n}</a>' for n,h in LEGAL)}</div></div></footer>'''
    doc=f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8">{base}
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title><meta name="description" content="{e(desc)}">
<meta name="robots" content="noindex"><link rel="canonical" href="{URL}{'' if fn=='index.html' else fn}">
<meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:type" content="website"><meta property="og:image" content="{URL}assets/og.jpg">
<meta name="theme-color" content="#071726"><link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="assets/font.css"><link rel="stylesheet" href="assets/site.css?v={V}"></head>
<body><a class="jump" href="#main">Skip to content</a>
<header class="top" data-lh="assets/lighthouse.svg"><a class="logo" href="index.html"><img src="assets/logo-light.svg" alt="Navy Night Creative, home" width="349" height="72"></a>
<nav aria-label="Main">{nav}</nav><a class="cta" href="{c}">Start a project</a><button class="mb" type="button" aria-expanded="false" aria-controls="menu">Menu</button><canvas aria-hidden="true"></canvas></header>
<div class="menu" id="menu"><nav aria-label="Menu" class="big">{nav}</nav><p><a href="{TELH}">{TEL}</a><a href="mailto:{MAIL}">{MAIL}</a></p></div>
<main id="main">{body}</main>{foot}<script src="assets/site.js?v={V}"></script></body></html>'''
    (R/fn).write_text(doc)
def band(h='Tell us your project, we’ll listen.'):
    return f'<section class="band gold"><h2>{h}</h2><div><a class="go" href="index.html#contact">Start a project</a><a class="u" href="{TELH}">{TEL}</a></div></section>'

# ---------- home ----------
say=lambda n:f'<b><span>Ideas</span></b><b><span>with{"<span class=out>out</span>" if n else ""}</span></b><b><span>direction.</span></b>'
ft=f'<p><strong>One partner. Every marketing need.</strong>Social media, production, branding, websites and ads, from one Chicago team.</p><a class="go" href="#contact">Start a project</a><a class="u tel" href="{TELH}">{TEL}</a>'
import re
ftl=re.sub(r'<a ([^>]*?) ?href="[^"]*"',r'<span \1',ft).replace('</a>','</span>')
hero=f'''<section class="hero duo"><h1 class="sr">Ideas with direction. Navy Night Creative, a creative agency in Chicago.</h1>
<div class="big say" aria-hidden="true">{say(1)}</div>
<div class="ft">{ft}</div><div class="lit" aria-hidden="true"><div class="big say">{say(0)}</div><div class="ft">{ftl}</div></div>
<img class="lh" src="assets/lighthouse.svg" alt="" width="125" height="461"></section>'''
worry='<section class="worry" id="services"><div class="hd"><h2>What keeps you up at night?</h2><p class="lede">Pick the one that sounds familiar. We have a team for it.</p></div>'+''.join(
 f'<a class="wr" href="services.html#{s["id"]}"><span class="a"><b>{e(s["worry"])}</b><i>{e(s["name"])}</i></span><span class="b" aria-hidden="true"><b>{e(s["name"])}</b><i>{e(s["short"])}</i></span></a>' for s in W)+'</section>'
STEPS=[('Discover','Goals and current situation|Audience and competitors|Channel audit'),('Navigate','Research|Positioning|A practical growth path'),('Narrate','Brand voice|Messaging|Story'),('Create','Design and content|Photography and video|Print'),('Deliver','Publishing and launch|Campaign setup|Final files and hand-off'),('Improve','Reporting|Performance analysis|Next-step plan')]
proc='<section class="proc"><div class="run"><div class="st"><h2>From first call to continuous improvement</h2><div class="dial"><div class="rim"></div><ol>'+''.join(f'<li data-d="{d}"><span>{n}</span></li>' for n,d in STEPS)+'</ol><div class="hub"></div></div><div class="ray"><div class="c" aria-live="off"><h3>Discover</h3><ul></ul></div></div></div></div></section>'
CO=[('Strategy & Brand Team','Brand positioning and creative strategy','svc-brandguide.jpg'),('Creative & Design Team','Visual identity and art direction','st-ana-mixedkebab.jpg'),('Production Team','Photography and video storytelling','raw-ana-2576'),('Digital Growth','SEO, advertising and performance','ds-seo'),('Web & Development Team','Digital experiences and development','ds-web'),('Client Experience Team','Communication and account management','svc-business.jpg')]
def fan():
    WW,HH=2.0,.74;out=''
    def edge(a):
        c,s=math.cos(a),math.sin(a);t=min((1/abs(c)) if abs(c)>1e-9 else 9,(HH/s) if s>1e-9 else 9);return (1+c*t,HH-s*t)
    corner=math.atan2(HH,1);gap=math.radians(.55)
    for i,(n,_,m) in enumerate(CO):
        a1=math.pi-i*math.pi/6-(gap if i else 0);a2=math.pi-(i+1)*math.pi/6+(gap if i<5 else 0)
        pts=[(1,HH),edge(a1)]
        for k,p in((math.pi-corner,(0,0)),(corner,(WW,0))):
            if a2<k<a1:pts.append(p)
        pts.append(edge(a2))
        xs=[p[0] for p in pts];ys=[p[1] for p in pts];x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys)
        cp=','.join(f'{x/WW*100:.2f}% {y/HH*100:.2f}%' for x,y in pts)
        box=f'left:{x0/WW*100:.2f}%;top:{y0/HH*100:.2f}%;width:{(x1-x0)/WW*100:.2f}%;height:{(y1-y0)/HH*100:.2f}%'
        md=(media(m,'') if m.endswith('.jpg') else media(m,n,True)).replace('<img','<img style="%s"'%box).replace('<video','<video style="%s"'%box)
        out+=f'<div class="sl" style="clip-path:polygon({cp})">{md}</div>'
    return out
coll='<section class="coll"><div class="hd"><h2>Our Creative Collective</h2><p class="lede">Different perspectives. Shared ambition. One creative direction.</p></div><div class="fan" aria-hidden="true">'+fan()+'</div><ul class="who">'+''.join(f'<li><button type="button">{e(n)}<small>{e(d)}</small></button></li>' for n,d,_ in CO)+'</ul></section>'
chips=''.join(f'<label><input type="checkbox" name="s" value="{e(s["name"])}"><span>{e(s["name"])}</span></label>' for s in W)
con=f'''<div class="edge"><section class="con gold" id="contact"><div class="g"><h2>Tell us your project, we’ll listen.</h2>
<aside><p>Prefer to talk?<a href="{TELH}">{TEL}</a></p><p>Prefer to write?<a href="mailto:{MAIL}">{MAIL}</a></p></aside>
<form id="form" novalidate><label><span>Your name</span><input id="f-name" name="name" autocomplete="name" required></label><label><span>Email</span><input id="f-email" name="email" type="email" autocomplete="email" required></label>
<label><span>Company <em>(optional)</em></span><input id="f-co" name="company" autocomplete="organization"></label><label><span>Phone <em>(optional)</em></span><input id="f-tel" name="tel" type="tel" autocomplete="tel"></label>
<fieldset class="fw"><legend>What do you need?</legend><div class="chips">{chips}</div></fieldset>
<label class="fw"><span>Your project <em>(optional)</em></span><textarea id="f-msg" name="message" placeholder="A few words are enough"></textarea></label>
<div class="fw"><p class="err" role="alert"></p><div class="sd"><button class="go" type="submit">Write the email</button><span>Opens in your mail app, ready to send.</span></div></div>
<div class="ok fw" hidden role="status"><p><strong>Your email is ready.</strong> If your mail app did not open, copy the text and send it to {MAIL}.</p><button type="button" class="u">Copy the text</button></div></form></div></section></div>'''
page('index.html','Navy Night Creative | Creative agency in Chicago','One partner for social media, production, branding, websites and advertising. A Chicago creative agency that gives your ideas direction.',hero+worry+proc+coll+con)

# ---------- services ----------
def sv(s,i):
    if s['id']=='branding':
        im='<a class="cs" href="color-atelier/"><i style="background:#0A2541"></i><i style="background:#F0BA31"></i><i style="background:#F7F5EF"></i><b>Find your brand’s color story</b><span class="u">Try the free color tool</span></a>'
    else: im='<div class="im">'+(media(s['img'],s['alt']) if s['img'].endswith('.jpg') else media(s['img'],s['alt'],True))+'</div>'
    return f'<section class="sv" id="{s["id"]}"><h2>{e(s["name"])}</h2>{im}<div class="tx"><p class="lede">{e(s["intro"])}</p><ul>'+''.join(f'<li>{e(x)}</li>' for x in s['list'])+'</ul>'+(f'<small>{e(s["note"])}</small>' if s.get('note') else '')+(f'<a class="u" href="digital-solutions.html">See Digital Solutions</a>' if s['id']=='digital' else '')+'</div></section>'
page('services.html','Services | Navy Night Creative','From brand identity and packaging to social content and campaigns: social media, creative, production, branding, digital, partnerships and business support.',
 '<section class="ph"><h1><span>Don’t just be seen.</span> <span class="w">Be remembered.</span></h1><p class="lede">From brand identity and packaging to social content and campaigns, we help your brand make a lasting impression.</p><a class="go" href="index.html#contact">Let’s build your brand</a></section>'+''.join(sv(s,i) for i,s in enumerate(W))+band(),'services.html')

# ---------- digital solutions ----------
DS=json.loads((R/'content/digital.json').read_text())
page('digital-solutions.html','Digital Solutions | Navy Night Creative','Custom business software, websites, e-commerce, SEO, GEO and automation, planned and built by one Chicago team.',
 '<section class="ph"><h1><span>Built for</span> <span class="w">your business.</span></h1><p class="lede">Custom panels, websites, e-commerce, SEO and GEO. Planned and built by the same Chicago team that runs your content, so everything works together.</p></section>'
 +''.join(f'<section class="sv" id="{d["id"]}"><h2>{e(d["name"])}</h2><div class="im">{media(d["img"],d["name"]+" example",True)}</div><div class="tx"><p class="lede">{e(d["intro"])}</p><ul class="one">'+''.join(f'<li>{e(x)}</li>' for x in d['list'])+'</ul></div></section>' for d in DS['items'])
 +'<section class="st2"><h2>How a project moves</h2><ol class="stp">'+''.join(f'<li><b>{a}</b><span>{e(b)}</span></li>' for a,b in DS['steps'])+'</ol></section>'
 +'<section class="st2 nv"><h2 style="margin-bottom:.6em">Questions we hear</h2>'+''.join(f'<details><summary>{e(a)}</summary><p>{e(b)}</p></details>' for a,b in DS['faq'])+'</section><div class="edge">'+band()+'</div>','digital-solutions.html')

# ---------- projects ----------
v=lambda n,a:('bx',media(n,a,True),a,'9/16');im=lambda n,a,r='4/5':('bx',media(n+'.jpg',a),a,r);lg=lambda n,a:('bx lg',media(n+'.png',a),a,'3/2');wd=lambda n,a:('bx',media(n,a,True),a,'16/10')
PJ=[('social','Social Media','c3',[v('agora-reel','Reel for a truck parts supplier'),v('ana-heart','Reel for a Mediterranean restaurant'),v('cleo-18','Reel for a tattoo studio')]),
('creative','Creative','c3',[im('st-agora-defpump','Product campaign post'),im('st-ana-mixedkebab','Menu highlight post'),im('st-seyda-6','Seasonal post for an insurance agency')]),
('production','Production','c3',[v('raw-ana-2576','On-location drink shoot'),im('raw-ana-2771','Food photography','9/16'),im('raw-ana-2779','Table and detail shots','9/16')]),
('branding','Branding','c2',[lg('logo-agora','Logo guidelines for a parts supplier'),lg('logo-calderwood','Logo guidelines for an insurance agency')]),
('digital','Digital','c3',[wd('ds-web','Restaurant website'),wd('ds-software','Appointment panel for a clinic'),wd('ds-commerce','Online parts store')])]
page('projects.html','Projects | Navy Night Creative','A few examples of social media, creative, production, branding and digital work by Navy Night Creative.',
 '<section class="ph"><h1><span>Our work,</span> <span class="w">in daylight.</span></h1><p class="lede">Pick a service to see a few examples.</p></section><section class="pj"><div class="tabs" role="tablist" aria-label="Services">'
 +''.join(f'<button role="tab" type="button" id="t-{k}" data-k="{k}" aria-controls="p-{k}" aria-selected="{"true" if i==0 else "false"}">{n}</button>' for i,(k,n,_,_) in enumerate(PJ))+'</div>'
 +''.join(f'<div class="pan {c}" role="tabpanel" id="p-{k}" aria-labelledby="t-{k}"{"" if i==0 else " hidden"}>'+''.join(f'<figure><div class="{b}" style="aspect-ratio:{r}">{m}</div><figcaption><span>Our client</span>{a}</figcaption></figure>' for b,m,a,r in it)+'</div>' for i,(k,n,c,it) in enumerate(PJ))+'</section><div class="edge ink">'+band()+'</div>','projects.html')

# ---------- references ----------
RF=[('Agora Truck Parts','logo-agora'),('US Sabre Academy',0),('Anatolia Chicago','logo-anatolia'),('Rotary One',0),('Cleopatra Ink',0),('Calderwood Agency','logo-calderwood'),('Chicago Fenerbahçeliler Derneği',0),('Bobby Dixon',0),('TACA Chicago',0),('Hello Sweetie USA',0)]
rl='<ul>'+''.join('<li>'+(f'<img src="assets/media/{l}.png" alt="{e(n)}">' if l else e(n))+'</li>' for n,l in RF)+'</ul>'
page('references.html','References | Navy Night Creative','Brands Navy Night Creative works with in Chicago and beyond.','<section class="ph" style="padding-bottom:clamp(40px,4vw,70px)"><h1><span>In good</span> <span class="w">company.</span></h1></section><section class="refs duo"><div class="nt">'+rl+'</div><div class="lit" aria-hidden="true">'+rl.replace('alt="','alt="" data-n="')+'</div></section><div class="edge">'+band()+'</div>','references.html')

# ---------- about ----------
page('about.html','About | Navy Night Creative','Rooted in Chicago, Navy Night Creative brings strategy, creativity, digital marketing and brand experiences together.',
 '<section class="ph"><h1><span>Rooted in</span> <span class="w">Chicago.</span></h1><p class="lede">Navy Night Creative brings strategy, creativity, digital marketing and brand experiences together to help businesses build stronger brands.</p></section>'
 '<section class="st2 nv"><p class="stmt">Clear thinking, turned into meaningful creative work.</p></section><section class="st2"><div class="two"><div><h3>Our mission</h3><p class="lede">We simplify marketing through one connected partnership, so businesses build stronger brands and achieve sustainable growth.</p></div><div><h3>Our vision</h3><p class="lede">To become one of the most trusted creative and marketing partners for growing businesses across the United States.</p></div></div></section>'+coll+'<div class="edge">'+band()+'</div>','about.html')

# ---------- blog, legal, 404 ----------
P=[k for k in META if k.startswith('post')]
page('blog.html','Blog | Navy Night Creative','Short guides on local SEO, Google Business Profile, ads and starting a business in the U.S.','<section class="ph"><h1><span>Notes from</span> <span class="w">the night shift.</span></h1><p class="lede">Short guides that help while you grow your brand.</p></section><section class="posts">'+''.join(f'<a href="{k}.html"><span>{e(META[k]["cat"])}</span><h2>{e(META[k]["title"])}</h2><span>5 min read</span></a>' for k in P)+'</section>'+band(),'blog.html')
for k,m in META.items():
    post=k in P
    page(k+'.html',m['title']+' | Navy Night Creative',m['desc'],f'<section class="ph sm">{"<a class=u href=blog.html>All articles</a>" if post else ""}<h1>{e(m["title"])}</h1>{"<p class=lede>"+m["intro"]+"</p>" if post else ""}</section><section class="art"><article>{(R/"content"/(k+".html")).read_text()}</article></section>'+(band() if post else ''),'blog.html' if post else '')
page('404.html','Page not found | Navy Night Creative','This page does not exist.','<section class="ph" style="min-height:82vh"><h1><span>Lost</span> <span class="w">at sea.</span></h1><p class="lede">This page does not exist. The light is on at home.</p><a class="go" href="index.html">Go home</a></section>',base='<base href="/Nnc/">')
print('built')
