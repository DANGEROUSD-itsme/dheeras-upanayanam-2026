"""Builds the site.
  index.html            static site for GitHub Pages (images load straight from Google Drive)
  cloudflare/worker.js  optional Cloudflare Worker version (images proxied and edge cached)
Edit files in src/ and data/, then run: python3 build.py
"""
import json, re
items = json.load(open('data/photos.json'))
TRD, CAN = '194hu_Ql0YLNXdViFdnFufUfFj2-OpQjq', '1igAbrzhSZLuv-7oDO6WhoIL6y7C3elXe'
def sec(p):
    return [[i['id'], re.sub(r'\.(jpe?g)$', '', i['t'], flags=re.I)] for i in sorted(items, key=lambda x: x['t']) if i['p'] == p]
m = {"title": "Dheera's Upanayanam 2026", "sections": [
    {"key": "ceremony", "title": "The Ceremony", "sub": "Traditional coverage", "items": sec(TRD)},
    {"key": "candid", "title": "Candid", "sub": "Unposed moments", "items": sec(CAN)}]}
mj = json.dumps(m, separators=(',', ':'))
html = open('src/index.html').read()
assert '`' not in html and '${' not in html, 'backticks or ${ break the Worker template'
html = html.replace('__DATA__', mj.replace('</', '<\\/'))
open('index.html', 'w').write(html.replace('__PROXY__', 'false'))
tpl = open('src/template.js').read()
open('cloudflare/worker.js', 'w').write(tpl.replace('__MANIFEST__', mj).replace('__HTML__', html.replace('__PROXY__', 'true')))
print('built', sum(len(s['items']) for s in m['sections']), 'photos')
