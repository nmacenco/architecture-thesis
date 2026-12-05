import html
import json
from pathlib import Path
from urllib.parse import quote

root = Path(__file__).resolve().parents[3]
catalog = json.loads((root / 'messages/es.json').read_text())
manifest = json.loads((root / 'content/landing-page.json').read_text())
sections = {s['id']: s for s in manifest['sections']}
e = html.escape

def value(key):
    current = catalog
    for part in key.split('.'):
        current = current[int(part)] if part.isdigit() else current[part]
    return current

def copy(tag, key, cls=''):
    return f'<{tag} class="{cls}" data-copy="{key}">{e(value(key))}</{tag}>'

def note(text):
    return f'<aside class="review-note" lang="en">{e(text)}</aside>'

def heading(section):
    base = 'landing.' + section
    return '<header class="section-heading">' + copy('p', base+'.eyebrow', 'eyebrow') + copy('h2', base+'.title') + copy('p', base+'.body', 'body-copy') + '</header>'

def review():
    return copy('p', 'landing.status.editorialReviewLabel', 'status')

def figure(asset):
    alt = e(value(asset['altKey']), quote=True)
    if asset['status'] == 'approved':
        src = quote('../../../public' + asset['src'], safe='/')
        media = f'<img src="{src}" alt="{alt}" width="1920" height="1080">'
        caption = copy('figcaption', asset['altKey'])
    else:
        media = '<div class="pending-frame">' + copy('p', 'landing.media.pendingLabel', 'status') + '</div>'
        caption = copy('figcaption', asset['altKey'])
    return f'<figure data-asset="{asset["id"]}" data-status="{asset["status"]}">{media}{caption}</figure>'

out = ['''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Tomba — static spatial flow storyboard</title><link rel="stylesheet" href="storyboard.css"></head><body>
<header class="review-header"><p>Design study · 28 November 2026</p><h1>Spatial flow storyboard</h1>
<p>Static study of programme → experience → proposal. Spanish content is copied from the working catalog; editorial approval and circulation remain pending. This is not the implemented landing.</p>
<nav aria-label="Storyboard sections"><a href="#programme">Programme</a><a href="#experience">Experience</a><a href="#proposal">Proposal</a><a href="#experiment">Experiment brief</a></nav><p><input type="checkbox" id="show-notes"><label for="show-notes"> Show storyboard annotations</label></p></header>
<main>''']
out += ['<aside class="boundary-context" lang="es">', note('Entry context: closing process principles only. Existing section identity and order remain unchanged.'), '<div class="principles">']
for i in range(len(value('landing.process.arcPrinciples'))):
    out += ['<div>', copy('h3',f'landing.process.arcPrinciples.{i}.name'),copy('p',f'landing.process.arcPrinciples.{i}.description'),'</div>']
out += ['</div></aside>']

out += ['<section id="programme" class="programme" lang="es">', note('01 · Programme. A compact introduction leads to the building register; the axonometry closes the evidence sequence.'), heading('programme'), '<ul class="premises">']
for i in range(len(value('landing.programme.premises'))):
    out += [f'<li><span aria-hidden="true">{i+1:02d}</span>',copy('h3',f'landing.programme.premises.{i}.name'),copy('p',f'landing.programme.premises.{i}.description'),'</li>']
out += ['</ul><div class="programme-register"><ol class="buildings">']
for i in range(len(value('landing.programme.buildings'))):
    out += ['<li>',copy('h3',f'landing.programme.buildings.{i}.name'),copy('p',f'landing.programme.buildings.{i}.uses'),'</li>']
out += ['</ol><aside class="facts">',review(),'<dl>']
for i in range(len(value('landing.programme.facts'))):
    out += ['<div>',copy('dt',f'landing.programme.facts.{i}.label'),copy('dd',f'landing.programme.facts.{i}.value'),'</div>']
out += ['</dl></aside></div><div class="programme-drawings">']
out += [figure(a) for a in sections['programme']['assets']]
out += ['</div>',note('Handoff A · The last axonometry and the following human account share a reading edge. Buildings and silos orient the reader; no route is overlaid.'),'</section>']

out += ['<section id="experience" class="experience" lang="es"><header class="section-heading">',copy('p','landing.experience.eyebrow','eyebrow'),copy('h2','landing.experience.title'),review(),copy('p','landing.experience.body','body-copy'),'</header><ul class="user-groups">']
for i in range(len(value('landing.experience.userGroups'))):
    out += [copy('li',f'landing.experience.userGroups.{i}')]
out += ['</ul><ol class="stops">']
for i in range(len(value('landing.experience.route'))):
    out += [copy('li',f'landing.experience.route.{i}')]
out += ['</ol>',figure(sections['experience']['assets'][0]),note('Handoff B · Urban thresholds introduce the larger building names, followed by hall and rooms. This is typographic pacing, not spatial adjacency. Keep the circulation identity in a compact captioned reservation before proposal; numbering does not identify proposal image positions.'),'</section>']

out += ['<section id="proposal" class="proposal" lang="es">',heading('proposal'),review(),'<ol class="proposal-scenes">']
for i,a in enumerate(sections['proposal']['assets'][:7]):
    out += [f'<li class="scene scene-{i}">',copy('h3',f'landing.proposal.route.{i}'),figure(a)]
    if a['id'] == 'proposal-silos':
        out += ['<dl class="silos-explanation"><div>',copy('dt','landing.proposal.spaces.3.name'),copy('dd','landing.proposal.spaces.3.description'),'</div></dl><details class="diagram-enlargement">',copy('summary','landing.media.enlargeDiagramLabel'),f'<div class="enlarged-region" tabindex="0" role="region" aria-label="{e(value("landing.media.enlargedDiagramInstructions"), quote=True)}"><img src="{quote("../../../public" + a["src"], safe="/")}" width="1280" height="720" alt="" aria-hidden="true"></div></details>']
    out += ['</li>']
out += ['</ol>',note('Wide public-space and theatre views alternate with a complete silos sheet and an inset hall. The last three images share compact comparison rows on mobile and columns on desktop. Their order does not represent walking from one hall into another. The intact silos explanation now accompanies its sheet; the native enlargement is optional.'),'<dl class="space-descriptions">']
for i in range(3):
    out += ['<div>',copy('dt',f'landing.proposal.spaces.{i}.name'),copy('dd',f'landing.proposal.spaces.{i}.description'),'</div>']
out += ['</dl><div class="technical-drawings">']
out += [figure(a) for a in sections['proposal']['assets'][7:]]
out += ['</div>',note('Exit context · All three pending technical slots stay after the descriptions. Small 16:9 reservations and the existing translated descriptions distinguish the missing evidence before materiality; no drawing is implied to exist.'),'</section>']

out += ['<aside class="boundary-context materiality" lang="es">',note('Exit context: materiality introduction and systems register only.'),heading('materiality'),'<dl class="systems">']
for i in range(len(value('landing.materiality.systems'))):
    out += ['<div>',copy('dt',f'landing.materiality.systems.{i}.name'),copy('dd',f'landing.materiality.systems.{i}.description'),'</div>']
out += ['</dl></aside></main><footer id="experiment" class="review-footer"><h2>Persistence experiment: deferred</h2><p>The silos drawing has several uses. The original storyboard preserved one combined explanation after all images; the dated remediation now places that intact explanation beside its sheet. It does not split the sentence into invented steps or duplicate it.</p><p>Review the static composition, native enlargement, and both boundaries. Revisit persistence only when two independently supported explanatory states fit the source-order contract. Human comprehension review remains pending.</p></footer></body></html>']

dest = root / 'docs/prototypes/spatial-flow'
dest.mkdir(parents=True, exist_ok=True)
(dest / 'index.html').write_text('\n'.join(out)+'\n')
print(dest / 'index.html')
