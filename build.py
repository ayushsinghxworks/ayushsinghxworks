"""Build the all-in-one offline file and, optionally, a smaller static web release."""
import argparse
from pathlib import Path
from base64 import b64encode
from shutil import copyfile

parser = argparse.ArgumentParser()
parser.add_argument('--web', type=Path, help='Static site output directory')
args = parser.parse_args()
assets = Path('assets')
files = dict(body='body.ttf', bold='bold.ttf', dev='dev.ttf',
             song1='music-48s-ca0920fecf74.mp3', song2='music-48s-5261ab02d2ca.mp3',
             land='land.png', bazaar='bazaar.webp', shops='shops.webp', market='market.mp3')
scripts = ['world','surfaces','frontage','city','neighborhoods','services','actors','street',
           'driver','lite','game','ui','challenges']
s = Path('template.html').read_text()
s = s.replace('@drivercss@',Path('driver.css').read_text())
s = s.replace('@credits@','\n'.join(p.read_text() for p in sorted(assets.glob('*.txt'))).replace('*/','* /'))
s = s.replace('@code@','\n'.join(Path(k+'.js').read_text() for k in scripts))
s = s.replace('@map@',(assets/'map.json').read_text())
s = s.replace('@blocks@',b64encode((assets/'blocks.bin').read_bytes()).decode())
s = s.replace('@three@',(assets/'three.min.js').read_text())

def bundle(s, destination=None):
    for key,filename in files.items():
        source = assets / filename
        token = '@' + key + '@'
        if destination:
            mime = {'.webp':'image/webp','.ttf':'font/ttf','.mp3':'audio/mpeg','.png':'image/png'}[source.suffix]
            marker = 'data:' + mime + ';base64,' + token
            assert marker in s
            s = s.replace(marker, './assets/' + filename)
            copyfile(source, destination / source)
        else:
            s = s.replace(token, b64encode(source.read_bytes()).decode())
    return s

offline = bundle(s)
Path('index.html').write_text(offline.replace('@liteFirst@', 'false'))
if args.web:
    (args.web / 'assets').mkdir(parents=True, exist_ok=True)
    web = bundle(s, args.web)
    (args.web / 'index.html').write_text(web.replace('@liteFirst@', 'false'))
    (args.web / 'lite.html').write_text(web.replace('@liteFirst@', 'true'))

