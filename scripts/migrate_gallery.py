#!/usr/bin/env python3
"""Jednorazowa migracja galerii ze starej strony (mbsm.org.pl/galeria/) + albumy ze zdjęć przeniesionych wpisów.

Uruchomienie (z katalogu repo):  SSL_CERT_FILE=... python3 scripts/migrate_gallery.py [katalog_cache]
Tworzy src/content/gallery/<album>.md i src/assets/gallery/<album>/NN.jpg.
Zdjęcia: max 1600 px, JPEG q82, bez metadanych EXIF (m.in. GPS).
"""
import glob, json, os, re, sys, urllib.request, concurrent.futures as cf
from bs4 import BeautifulSoup
from PIL import Image, ImageOps

CACHE = sys.argv[1] if len(sys.argv) > 1 else '/tmp/mbsm-gallery'
PAGE = 'https://mbsm.org.pl/wp-json/wp/v2/pages/128?_fields=content'
UA = {'User-Agent': 'Mozilla/5.0 site-migration'}

# Albumy ze starej galerii: id slajdera Elementora -> dane albumu.
# Archiwum (4012a4d) ma filtry Elementora: tag 0 = Morsowanie, 1 = Baza.
ALBUMS = [
    ('c3da476', None, dict(slug='2026-10-klub-sportowe-ratownictwo-wodne', title='Projekt „KLUB” – Sportowe Ratownictwo Wodne', titleEn='KLUB project – sport water rescue', tags=['Ratownictwo', 'Dzieci'], project='klub')),
    ('a29d8f2', None, dict(slug='2026-09-kurs-nurkowy-owd', title='Kurs nurkowy OWD z KRS Formoza (SSI)', titleEn='Open Water Diver course with KRS Formoza (SSI)', tags=['Nurkowanie', 'Szkolenia'])),
    ('2dd79d0', None, dict(slug='2026-08-cassubia-active', title='Cassubia Active 2026 – zajęcia dla dzieci z niepełnosprawnością', titleEn='Cassubia Active 2026 – activities for children with disabilities', tags=['Integracja', 'Sporty wodne', 'Dzieci'], project='cassubia-active')),
    ('547c609', None, dict(slug='2026-08-aktywni-lokalnie', title='Aktywni Lokalnie – Aktywna Integracja Wodna', titleEn='Aktywni Lokalnie – active water inclusion', tags=['Integracja', 'Seniorzy', 'Sporty wodne'], project='active-water-inclusion')),
    ('aa5c512', None, dict(slug='2026-06-kurs-mlodszego-ratownika-wopr', title='Kurs Młodszego Ratownika WOPR dla dzieci z Gminy Kosakowo', titleEn='Junior Lifeguard (WOPR) course for children from Kosakowo', tags=['Ratownictwo', 'Szkolenia', 'Dzieci'])),
    ('b273ade', None, dict(slug='2026-05-warsztaty-pierwszej-pomocy', title='Warsztaty pierwszej pomocy 2026 – III edycja', titleEn='First aid workshops 2026 – 3rd edition', tags=['Pierwsza pomoc', 'Szkolenia'], project='first-aid-workshops')),
    ('58d2f2d', None, dict(slug='2026-05-konferencja-on-duty', title='Konferencja Ratownicza ON DUTY 2026', titleEn='ON DUTY 2026 rescue conference', tags=['Ratownictwo', 'Konferencje'], project='rescue-eco-patrol')),
    ('ce9e93c', None, dict(slug='2025-05-warsztaty-pierwszej-pomocy', title='Warsztaty pierwszej pomocy 2025 – II edycja', titleEn='First aid workshops 2025 – 2nd edition', tags=['Pierwsza pomoc', 'Szkolenia'], project='first-aid-workshops')),
    ('4012a4d', '0', dict(slug='2020-morsowanie-archiwum', title='Morsowanie w Mechelinkach – archiwum', titleEn='Winter swimming in Mechelinki – archive', tags=['Morsowanie'], date='2020-02-01')),
    ('4012a4d', '1', dict(slug='2020-zycie-bazy', title='Życie Bazy – lato na wodzie', titleEn='Life at the base – summer on the water', tags=['Baza', 'Sporty wodne'], date='2020-04-01')),
]
GENERIC = {'aktualności', 'kronika', 'ogłoszenia', 'news', 'wydarzenia', 'projekty'}


def fetch(url):
    with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90) as r:
        return r.read()


def groups():
    html = json.loads(fetch(PAGE))['content']['rendered']
    out = {}
    for a in BeautifulSoup(html, 'html.parser').select('a.e-gallery-item'):
        out.setdefault(a['data-elementor-lightbox-slideshow'], []).append((a['href'], a.get('data-e-gallery-tags')))
    return out


def exif_date(path):
    ex = Image.open(path).getexif()
    d = ex.get(306) or ex.get_ifd(0x8769).get(36867)
    return d[:10].replace(':', '-') if d else None


def save_photo(src, dst):
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    im.thumbnail((1600, 1600))
    im.save(dst, 'JPEG', quality=82, optimize=False)  # bez exif=... -> metadane usunięte


def q(s):
    return json.dumps(s, ensure_ascii=False)


def write_album(slug, meta, photos):
    lines = ['---', f'title: {q(meta["title"])}']
    if meta.get('titleEn'): lines.append(f'titleEn: {q(meta["titleEn"])}')
    lines.append(f'date: {meta["date"]}')
    lines.append(f'tags: {q(meta.get("tags", []))}')
    if meta.get('project'): lines.append(f'project: {q(meta["project"])}')
    if meta.get('inPost'): lines.append(f'inPost: {q(meta["inPost"])}')
    lines.append('photos:')
    for rel, alt, alt_en in photos:
        lines.append(f'  - src: {rel}')
        lines.append(f'    alt: {q(alt)}')
        if alt_en: lines.append(f'    altEn: {q(alt_en)}')
    lines += ['---', '']
    open(f'src/content/gallery/{slug}.md', 'w').write('\n'.join(lines))


def from_old_gallery():
    g = groups()
    for sid, tag, meta in ALBUMS:
        items = [u for u, t in g[sid] if tag is None or t == tag]
        raw = os.path.join(CACHE, f'{sid}-{tag or "all"}')
        os.makedirs(raw, exist_ok=True)
        jobs = [(u, os.path.join(raw, f'{i:02d}.jpg')) for i, u in enumerate(items, 1)]
        with cf.ThreadPoolExecutor(6) as ex:
            list(ex.map(lambda j: os.path.exists(j[1]) or open(j[1], 'wb').write(fetch(j[0])), jobs))
        dates = sorted(d for d in (exif_date(p) for _, p in jobs) if d)
        meta = {**meta, 'date': meta.get('date') or (dates[0] if dates else '2020-01-01')}
        out = f'src/assets/gallery/{meta["slug"]}'
        os.makedirs(out, exist_ok=True)
        photos = []
        n = len(jobs)
        for i, (_, p) in enumerate(jobs, 1):
            save_photo(p, f'{out}/{i:02d}.jpg')
            photos.append((f'../../assets/gallery/{meta["slug"]}/{i:02d}.jpg',
                           f'{meta["title"]} – zdjęcie {i} z {n}', f'{meta["titleEn"]} – photo {i} of {n}'))
        write_album(meta['slug'], meta, photos)
        print('album', meta['slug'], n)


def from_posts():
    """Wpisy z co najmniej 3 zdjęciami -> album (zdjęcia zostają w src/assets/posts, bez kopiowania)."""
    for f in sorted(glob.glob('src/content/posts/pl/*.md')):
        s = open(f).read()
        fm = s.split('---')[1]
        key = re.search(r'^key: (.+)$', fm, re.M).group(1).strip()
        title = json.loads(re.search(r'^title: (.+)$', fm, re.M).group(1))
        date = re.search(r'^date: (\S+)', fm, re.M).group(1)
        tags = json.loads(re.search(r'^tags: (.+)$', fm, re.M).group(1))
        project = (re.search(r'^project: (.+)$', fm, re.M) or [None, None])[1]
        cover = re.search(r'^cover: (.+)$', fm, re.M)
        cover_alt = re.search(r'^coverAlt: (.+)$', fm, re.M)
        imgs = []
        if cover: imgs.append((cover.group(1).strip(), json.loads(cover_alt.group(1)) if cover_alt else ''))
        imgs += [(src, alt) for alt, src in re.findall(r'!\[([^\]]*)\]\((\.\./[^)]+)\)', s)]
        imgs = list(dict.fromkeys(imgs))
        if len(imgs) < 3: continue
        slug = f'wpis-{os.path.basename(f)[:-3]}'
        n = len(imgs)
        photos = [(src.replace('../../../assets/', '../../assets/'),
                   (alt if alt and not alt.startswith('Zdjęcie do wpisu') else f'{title} – zdjęcie {i} z {n}'), None)
                  for i, (src, alt) in enumerate(imgs, 1)]
        meta = dict(title=title, date=date, tags=[t for t in tags if t.lower() not in GENERIC],
                    project=project.strip().strip('"') if project else None, inPost=key)
        write_album(slug, meta, photos)
        print('album', slug, n)


if __name__ == '__main__':
    os.makedirs('src/content/gallery', exist_ok=True)
    from_old_gallery()
    from_posts()
