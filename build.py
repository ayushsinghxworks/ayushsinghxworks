from pathlib import Path
from base64 import b64encode
a=Path('assets')
s=Path('template.html').read_text()
for key,filename in dict(body='body.ttf',bold='bold.ttf',dev='dev.ttf',blocks='blocks.bin',song1='music-48s-ca0920fecf74.mp3',song2='music-48s-5261ab02d2ca.mp3').items():
 s=s.replace('@'+key+'@',b64encode((a/filename).read_bytes()).decode())
s=s.replace('@three@',(a/'three.min.js').read_text()).replace('@map@',(a/'map.json').read_text()).replace('@credits@','\n'.join(p.read_text() for p in sorted(a.glob('*.txt'))).replace('*/','* /'))
s=s.replace('@code@','\n'.join(Path(k+'.js').read_text() for k in ['world','surfaces','frontage','city','neighborhoods','services','actors','street','driver','game','ui','challenges']))
for key,file in [('land','land.png'),('bazaar','bazaar.webp'),('shops','shops.webp')]:
 s=s.replace('@'+key+'@',b64encode((a/file).read_bytes()).decode())
s=s.replace('@market@',b64encode((a/'market.mp3').read_bytes()).decode())
s=s.replace('@drivercss@',Path('driver.css').read_text())
Path('index.html').write_text(s)

