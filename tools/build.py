"""Buduje paczkę do publikacji: dostawa/akademia-strona.zip (index.html w głównym katalogu ZIP).
Uruchamia tylko autor (właściciel kursu NIE musi tego robić – gotowy ZIP jest w katalogu dostawa/)."""
import os, re, sys, zipfile
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SITE = os.path.join(ROOT, 'docs')
OUT = os.path.join(ROOT, 'dostawa')
os.makedirs(OUT, exist_ok=True)

files = []
for d, _, fs in os.walk(SITE):
    for f in fs:
        if f.startswith('.') or f.endswith('~'):
            continue
        files.append(os.path.relpath(os.path.join(d, f), SITE).replace(os.sep, '/'))
files.sort()

# Kontrola: lista plików w każdym sw.js musi odpowiadać plikom danej strony
def check(prefix, own, skip):
    sw = open(os.path.join(SITE, prefix, 'sw.js'), encoding='utf-8').read()
    listed = re.findall(r"'([^']+)'", sw.split('var FILES = [')[1].split('];')[0])
    listed = [x for x in listed if x != './']
    missing = [f for f in listed if f not in own]
    unlisted = [f for f in own if f not in skip and f not in listed]
    if missing or unlisted:
        print('BŁĄD', prefix + 'sw.js – brakujące pliki:', missing, 'niewymienione:', unlisted)
        sys.exit(1)
SUBS = ('gotowi/', 'lista/')
check('', [f for f in files if not f.startswith(SUBS)], ('sw.js', '_headers'))
for sub in SUBS:
    check(sub, [f[len(sub):] for f in files if f.startswith(sub)], ('sw.js', 'font/OFL.txt'))

zpath = os.path.join(OUT, 'akademia-strona.zip')
if os.path.exists(zpath):
    os.remove(zpath)
with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as z:
    for f in files:
        z.write(os.path.join(SITE, f), f)
size = os.path.getsize(zpath)
print('OK:', zpath, len(files), 'plików,', round(size / 1024), 'KB')
