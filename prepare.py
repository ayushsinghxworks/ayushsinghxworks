"""Process the Overpass and Microsoft sources documented in RESEARCH.md."""
import json,math,sys,gzip,struct
from shapely import LineString,box,Polygon,Point,STRtree
from collections import Counter
def xy(x,y):return (round((x-83.5668335)*100150,1),round((25.9322709-y)*110800,1))
limits=box(-5190,-5280,5310,4120)
roads=[];rails=[];water=[];areas=[];lines=[];names=[]
for a in json.load(open(sys.argv[1]))['elements']:
 if a['type']!='way':continue
 t=a.get('tags',{});h=t.get('highway');name=t.get('name','')
 g=[xy(p['lon'],p['lat']) for p in a['geometry']]
 if len(g)<2:continue
 if g[0]==g[-1] and (t.get('natural')=='water' or t.get('water') or t.get('landuse') in ['recreation_ground','forest'] or t.get('leisure') or name in ['Swadeshi Cotton Mill','Mau Bus Stand','Sabji Mandi','DCSK PG College','Sangeet Palace','New Sabji Mandi','Tondon Palace']):
  areas.append([name or ('pond' if t.get('natural')=='water' else 'green'),g])
 if h=='platform' or not(h or t.get('railway')=='rail' or t.get('waterway')=='river'):continue
 geom=LineString(g).intersection(limits)
 for l in getattr(geom,'geoms',[geom]):
  if l.length<1:continue
  v=[[round(x,1),round(y,1)] for x,y in l.coords]
  if h:
   w={'trunk':8 if t.get('oneway')=='yes' else 12,'primary':10,'trunk_link':6,'secondary':10,'tertiary':10,'track':3,'footway':2,'path':2,'residential':4.8,'service':4}.get(h,6)
   if name=='Sahadatpura Rd.':w=12
   roads.append([w,name,v]);lines.append(l);names.append(name)
  elif 'railway'in t:rails.append(v)
  else:water.append(v)
with open('assets/map.json','w') as f:json.dump(dict(roads=roads,rails=rails,water=water,areas=areas,credit='© OpenStreetMap contributors, ODbL 1.0'),f,separators=(',',':'))
print('Roads',len(roads),sum(l.length for l in lines),len(rails),len(water),[a[0] for a in areas],flush=True)
tree=STRtree(lines)
for x,y in [(0,0),(112,-467),(-345,-1750),xy(83.5633778,25.9380732),xy(83.565504,25.9230417),xy(83.5687337,25.9443525),xy(83.5763044,25.9431908),(148,-608),(752,-395),(626,-3149),xy(83.5710838,25.9478407),(518,304),(87,554),(-1330,-2300),(-2000,-2440)]:
 p=Point(x,y)
 for i in sorted(tree.query(p.buffer(300)),key=lambda i:lines[i].distance(p))[:2]:
  l=lines[i];d=l.project(p);print((x,y),i,names[i],*[tuple(round(c) for c in l.interpolate(max(0,d+j)).coords[0]) for j in [-10,0,10]],flush=True)
count=0
with open('assets/blocks.bin','wb') as out:
 for row in gzip.open(sys.argv[2]) if sys.argv[2].endswith('.gz') else open(sys.argv[2]):
  a=json.loads(row);pts=a['geometry']['coordinates'][0];x,y=xy(*pts[0])
  if not(-5190<x<5310 and -5280<y<4120):continue
  u=Polygon([xy(*p) for p in pts]).minimum_rotated_rectangle
  if u.area<10:continue
  p,q,r,s,_=u.exterior.coords;x=(p[0]+r[0])/2;y=(p[1]+r[1])/2
  w=math.dist(p,q);d=math.dist(q,r)
  if min(w,d)<2:continue
  ang=math.atan2(q[1]-p[1],q[0]-p[0])
  out.write(struct.pack('<hhHHh',round(x*5),round(y*5),round(w*10),round(d*10),round(ang*10000)))
  count+=1
print(count)
