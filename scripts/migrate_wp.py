"""Jednorazowa migracja treści ze starej strony WordPress (mbsm.org.pl) do plików Markdown.

Użycie:  python3 scripts/migrate_wp.py <katalog_z_json> <katalog_repo>
Katalog z JSON zawiera odpowiedzi REST API: posts-1.json, pages-1.json, media-*.json, tec.json.
Skrypt pobiera zdjęcia i PDF-y, zmniejsza zdjęcia i zapisuje wpisy w src/content/posts/pl/.
"""
import json, re, sys, os, hashlib, unicodedata, urllib.request, urllib.parse, io, html
from datetime import date
from pathlib import Path
from bs4 import BeautifulSoup, NavigableString
from markdownify import markdownify
from PIL import Image

RAW, REPO = Path(sys.argv[1]), Path(sys.argv[2])
CACHE = RAW.parent / 'cache'; CACHE.mkdir(exist_ok=True)
POSTS = REPO / 'src/content/posts/pl'
# Uwaga: skrypt nadpisuje src/content/posts/pl i src/assets/posts – uruchamiać tylko raz, przed ręczną edycją wpisów.
ASSETS = REPO / 'src/assets/posts'
DOCS = REPO / 'public/dokumenty'
UA = {'User-Agent': 'Mozilla/5.0 (migracja MBSM)'}
MAX = 1400
report = {'posts': 0, 'images': 0, 'pdfs': 0, 'skipped': []}

MONTHS = {'styczeń': 1, 'stycznia': 1, 'luty': 2, 'lutego': 2, 'marzec': 3, 'marca': 3, 'kwiecień': 4, 'kwietnia': 4,
          'maj': 5, 'maja': 5, 'czerwiec': 6, 'czerwca': 6, 'lipiec': 7, 'lipca': 7, 'sierpień': 8, 'sierpnia': 8,
          'wrzesień': 9, 'września': 9, 'październik': 10, 'października': 10, 'listopad': 11, 'listopada': 11,
          'grudzień': 12, 'grudnia': 12}

def slugify(s):
    s = unicodedata.normalize('NFKD', s.replace('ł', 'l').replace('Ł', 'L'))
    s = ''.join(c for c in s if not unicodedata.combining(c)).lower()
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')[:70].strip('-')

def fetch(url):
    url = urllib.parse.quote(url, safe=':/?&=%@+,;~')
    f = CACHE / hashlib.sha1(url.encode()).hexdigest()
    if not f.exists():
        req = urllib.request.Request(url, headers=UA)
        with urllib.request.urlopen(req, timeout=60) as r:
            f.write_bytes(r.read())
    return f.read_bytes()

def best_src(img):
    """Największy wariant ze srcset do ~1600 px, inaczej src."""
    cands = []
    for part in (img.get('srcset') or '').split(','):
        bits = part.strip().split()
        if len(bits) == 2 and bits[1].endswith('w'):
            cands.append((int(bits[1][:-1]), bits[0]))
    ok = [c for c in cands if c[0] <= 1600]
    if ok: return max(ok)[1]
    if cands: return min(cands)[1]
    return img.get('data-src') or img.get('src')

used_names = {}
def save_image(url, slug):
    """Pobiera zdjęcie, zmniejsza do MAX px, zapisuje jako JPEG. Zwraca nazwę pliku albo None."""
    try:
        data = fetch(url)
        im = Image.open(io.BytesIO(data))
        im.load()
    except Exception as e:
        report['skipped'].append(f'img {url}: {e}'); return None
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); bg = Image.new('RGB', im.size, 'white'); bg.paste(im, mask=im.split()[-1]); im = bg
    else:
        im = im.convert('RGB')
    im.thumbnail((MAX, MAX))
    d = ASSETS / slug; d.mkdir(parents=True, exist_ok=True)
    n = used_names.get(slug, 0) + 1; used_names[slug] = n
    name = f'{n:02d}.jpg'
    im.save(d / name, 'JPEG', quality=80, optimize=False, progressive=True)
    report['images'] += 1
    return name

def save_pdf(url):
    url = url.split('.pdfhttps')[0] + ('.pdf' if '.pdfhttps' in url else '')
    name = slugify(Path(url).stem) + '.pdf'
    DOCS.mkdir(parents=True, exist_ok=True)
    if not (DOCS / name).exists():
        try: (DOCS / name).write_bytes(fetch(url)); report['pdfs'] += 1
        except Exception as e: report['skipped'].append(f'pdf {url}: {e}'); return url
    return f'/dokumenty/{name}'

def clean_fragment(soup_el, slug):
    """Zamienia HTML na Markdown: emoji-obrazki -> znaki, zdjęcia -> pliki lokalne, PDF -> /dokumenty/."""
    s = BeautifulSoup(str(soup_el), 'lxml')
    images = []
    for img in s.find_all('img'):
        src = img.get('src') or ''
        if 'emoji' in src or 'fbcdn' in src:
            img.replace_with(NavigableString(img.get('alt') or '')); continue
        url = best_src(img)
        if not url or 'mbsm.org.pl' not in url:
            img.decompose(); continue
        name = save_image(url, slug)
        if not name: img.decompose(); continue
        images.append(name)
        img.replace_with(NavigableString(f'\n\n![](../../../assets/posts/{slug}/{name})\n\n'))
    for a in s.find_all('a'):
        href = a.get('href') or ''
        if href.lower().split('?')[0].endswith('.pdf') or '.pdfhttps' in href:
            a['href'] = save_pdf(href)
        elif 'facebook.com' in href and ('__cft__' in href or '__tn__' in href):
            a['href'] = re.split(r'[?&]__(cft|tn)__', href)[0]
        elif re.match(r'https?://mbsm\.org\.pl/?$', href) or 'elementor-action' in href or href.startswith('#'):
            a.unwrap()
    for t in s.find_all(['script', 'style', 'noscript', 'svg', 'button', 'form', 'iframe']):
        t.decompose()
    # Teksty wklejone z Facebooka to zagnieżdżone <div>: liście zamieniamy na akapity.
    BLOCK = ['div', 'p', 'ul', 'ol', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'section', 'table', 'figure']
    for dv in s.find_all('div'):
        if not dv.find(BLOCK) and dv.get_text(strip=True):
            dv.name = 'p'
    md = markdownify(str(s), heading_style='ATX', bullets='-', strip=['span', 'div', 'section', 'figure', 'body', 'html'])
    md = html.unescape(md)
    md = md.replace('zamordowało', 'zamorsowało')  # oczywista literówka na starej stronie
    md = re.sub(r'[ \t]+\n', '\n', md)
    md = re.sub(r'\n{3,}', '\n\n', md).strip()
    md = re.sub(r'^#{1,2} ', '### ', md, flags=re.M)  # w treści wpisu najwyżej H3 (H1 to tytuł)
    return md, images

def lead_from(md, limit=260):
    md = re.sub(r'^\*[^*\n]+\*\s*', '', md)  # pomiń datę kroniki
    text = re.sub(r'!\[[^\]]*\]\([^)]*\)', '', md)
    text = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', text)
    text = re.sub(r'[#*_>`]', '', text)
    text = ' '.join(text.split())
    text = re.sub(r'^[^\w„"(]+', '', text)  # bez emoji na początku
    if len(text) <= limit: return text
    cut = text[:limit]
    m = max(cut.rfind('. '), cut.rfind('! '), cut.rfind('? '))
    return (cut[:m + 1] if m > 80 else cut.rsplit(' ', 1)[0] + '…').strip()

def yaml_str(s):
    return '"' + s.replace('\\', '\\\\').replace('"', '\\"') + '"'

existing_slugs = set()
def write_post(*, title, d, slug, body, images, tags, old_url=None):
    base = slug; i = 2
    while slug in existing_slugs: slug = f'{base}-{i}'; i += 1
    existing_slugs.add(slug)
    if images:  # pliki zapisane pod pierwotnym slugiem
        pass
    lead = lead_from(body) or title
    fm = ['lang: pl', f'key: {slug}', f'url: {slug}', f'title: {yaml_str(title)}', f'date: {d.isoformat()}', f'lead: {yaml_str(lead)}']
    if images:
        fm += [f'cover: ../../../assets/posts/{base}/{images[0]}', f'coverAlt: {yaml_str("Zdjęcie do wpisu: " + title)}']
        # okładka nie powtarza się na początku treści
        body = re.sub(r'!\[\]\(\.\./\.\./\.\./assets/posts/[^)]+/' + re.escape(images[0]) + r'\)\s*', '', body, count=1).strip()
    if tags: fm.append('tags: [' + ', '.join(yaml_str(t) for t in tags) + ']')
    if old_url: fm.append(f'oldUrl: {yaml_str(old_url)}')
    fm.append('facebook: false')
    POSTS.mkdir(parents=True, exist_ok=True)
    (POSTS / f'{d.isoformat()}-{slug}.md').write_text('---\n' + '\n'.join(fm) + '\n---\n\n' + (body or '') + '\n')
    report['posts'] += 1
    return slug

media = {}
for f in sorted(RAW.glob('media-*.json')):
    for m in json.load(open(f)): media[m['id']] = m
pages = {p['slug']: p for p in json.load(open(RAW / 'pages-1.json'))}
cats = {c['id']: c['name'] for c in json.load(open(RAW / 'categories-1.json'))}

# 1) Zwykłe wpisy WordPressa (2020–2022)
wp_titles = []
for p in json.load(open(RAW / 'posts-1.json')):
    title = html.unescape(BeautifulSoup(p['title']['rendered'], 'lxml').get_text()).strip().rstrip('…').strip()
    slug = slugify(title) if p['slug'].isdigit() else p['slug']
    d = date.fromisoformat(p['date'][:10])
    body, images = clean_fragment(BeautifulSoup(p['content']['rendered'], 'lxml').body or '', slug)
    fm_id = p.get('featured_media')
    if fm_id and fm_id in media:
        name = save_image(media[fm_id]['source_url'], slug)
        if name: images.insert(0, name)
    tags = [cats.get(c, '') for c in p.get('categories', []) if cats.get(c) and cats.get(c) != 'Bez kategorii']
    old = p['link'].replace('https://mbsm.org.pl', '')
    write_post(title=title, d=d, slug=slug, body=body, images=images, tags=tags, old_url=old)
    wp_titles.append((slugify(title), d))

# 2) Wpisy z 2026 i 2023 osadzone w stronie „Aktualności” (Elementor)
soup = BeautifulSoup(pages['aktualnosci-2']['content']['rendered'], 'lxml')
secs = soup.select('.elementor-top-section')
DATE_RE = re.compile(r'^(\d{4})\.(\d{2})\.(\d{2})\s+(.*)$')
STOP = ('Ogłoszenia Bezpłatne zajęcia', 'Lorem ipsum', 'Dodaj tu swój')
segments, cur = [], None
for s in secs:
    txt = ' '.join(s.get_text(' ', strip=True).split())
    if any(txt.startswith(x) for x in STOP): break
    m = DATE_RE.match(txt)
    if m:
        t = m.group(4).split('×')[0].strip()
        d = date(int(m.group(1)), int(m.group(2)), int(m.group(3)))
        if cur and cur['date'] == d and cur['title'].lower() == t.lower():
            continue
        cur = {'date': d, 'title': t, 'secs': []}; segments.append(cur); continue
    if txt.startswith('Mechelinki, 18-21 maj 2023'):
        cur = {'date': date(2023, 5, 18), 'title': 'Jetski World Series IJSBA w Mechelinkach', 'secs': []}; segments.append(cur); continue
    if txt.startswith('29 stycznia 2023'):
        cur = {'date': date(2023, 1, 29), 'title': 'Mechelińskie Morsy grają dla WOŚP', 'secs': [s]}; segments.append(cur); continue
    if cur is not None: cur['secs'].append(s)

TITLE_FIX = {  # tytuły z wersalików i zdań na krótkie tytuły
    'Bardzo miło otrzymać takie referencje - dziękujemy 🙂': 'Referencje od Szkoły w Kosakowie',
    'Już wkrótce startuje nasz kolejny projekt "SENIORZY - BEZPIECZNI W SIECI"': 'Startuje projekt „Seniorzy – bezpieczni w sieci”',
    'decyzją Wójta Gminy Kosakowo stowarzyszenie staje się podmiotem ochrony ludności': 'Stowarzyszenie MBSM uznane za podmiot ochrony ludności',
    'WYSTARTOWAŁ PROJEKT "KLUB"': 'Wystartował projekt „Klub”',
    'PIKNIK INTEGRACYJNY': 'Piknik integracyjny „Każdy inny, wszyscy równi”',
    'CASSUBIA ACTIVE': 'Cassubia Active 2026',
}
for seg in segments:
    title = next((v for k, v in TITLE_FIX.items() if seg['title'].startswith(k[:40])), seg['title']).strip()
    title = re.sub(r'"([^"]+)"', r'„\1”', title).replace(' - ', ' – ')
    slug = slugify(title)
    frag = BeautifulSoup(''.join(str(x) for x in seg['secs']), 'lxml').body or ''
    body, images = clean_fragment(frag, slug)
    tags = ['Aktualności']
    write_post(title=title, d=seg['date'], slug=slug, body=body, images=images, tags=tags)

# 3) Kronika z „Co robimy” (2017–2023): tytuł H3, miesiąc H4, tekst, zdjęcie
soup = BeautifulSoup(pages['projekty']['content']['rendered'], 'lxml')
for s in soup.select('.elementor-top-section'):
    h3, h4 = s.find('h3'), s.find('h4')
    if not h3 or not h4: continue
    title = ' '.join(h3.get_text(' ', strip=True).split()).replace('\u200b', '')
    when = h4.get_text(' ', strip=True)
    m = re.search(r'([A-Za-ząćęłńóśźżĄĆĘŁŃÓŚŹŻ]+)[^0-9]*(\d{4})', when)
    if not m: report['skipped'].append(f'kronika bez daty: {title} / {when}'); continue
    month = MONTHS.get(m.group(1).lower(), 1); year = int(m.group(2))
    d = date(year, month, 1)
    key = slugify(title)
    if any(k == key and abs((d - wd).days) < 62 for k, wd in wp_titles):
        report['skipped'].append(f'kronika = istniejący wpis: {title} {when}'); continue
    for x in (h3, h4): x.decompose()
    slug = f'{key}-{year}-{month:02d}'
    body, images = clean_fragment(s, slug)
    body = f'*{when}*\n\n' + body
    write_post(title=title, d=d, slug=slug, body=body, images=images, tags=['Kronika'])

print(json.dumps(report, ensure_ascii=False, indent=1))
