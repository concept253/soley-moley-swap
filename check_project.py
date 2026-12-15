"""Check static file links, unique IDs, and form label associations using Python's standard library."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import subprocess

ROOT = Path(__file__).resolve().parents[1]
errors = []
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.ids = set(); self.labels = []; self.refs = []
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            if attrs['id'] in self.ids: errors.append('Duplicate ID: '+attrs['id'])
            self.ids.add(attrs['id'])
        if tag == 'label': self.labels.append(attrs.get('for'))
        for key in ['src', 'href']:
            if key in attrs: self.refs.append(attrs[key])

for name in ['index.html','browse.html','favorites.html','sell.html']:
    page = Page(); page.feed((ROOT/name).read_text())
    for target in page.labels:
        if not target or target not in page.ids: errors.append(f'{name}: label target missing: {target}')
    for ref in page.refs:
        url = urlsplit(ref)
        if url.scheme or url.netloc: continue
        if url.path and not (ROOT/unquote(url.path)).is_file(): errors.append(f'{name}: missing file {url.path}')
        if not url.path and url.fragment and url.fragment not in page.ids: errors.append(f'{name}: missing anchor {url.fragment}')
for name in ['app.js','data.js']:
    result = subprocess.run(['node','--check',str(ROOT/name)],capture_output=True,text=True)
    if result.returncode: errors.append(result.stderr)
if errors: raise SystemExit('\n'.join(errors))
print('PASS: page assets, internal links, unique IDs, label associations, and JavaScript syntax.')
