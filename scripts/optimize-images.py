import sys, os, re, glob
from PIL import Image
repo = sys.argv[1] if len(sys.argv) > 1 else '.'
img_dir = f'{repo}/public/images'
renames = {}
for f in os.listdir(img_dir):
    stem, ext = os.path.splitext(f)
    if ext.lower() not in ('.png', '.jpg', '.jpeg') or f.startswith('cropped-favicon'):
        continue
    p = os.path.join(img_dir, f)
    im = Image.open(p)
    is_logo = re.search(r'logo|Logo|LOGO|jci|fulton|raypak|Titus|climacool|Eaton|Cambridge|camfil|Climate-Master|SAT-|STERLING|uVResources|Coilmaster|Company-logo', f) is not None
    maxw = 600 if is_logo else 1920
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    if im.mode not in ('RGB', 'RGBA'):
        im = im.convert('RGBA')
    out = os.path.join(img_dir, stem + '.webp')
    im.save(out, 'WEBP', quality=80, method=6)
    os.remove(p)
    renames[f] = stem + '.webp'
for path in glob.glob(f'{repo}/src/**/*.*', recursive=True):
    s = open(path).read(); o = s
    for a, b in renames.items():
        s = s.replace(a, b)
    if s != o: open(path, 'w').write(s)
print(len(renames), 'converted')
