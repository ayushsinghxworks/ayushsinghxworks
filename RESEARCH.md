# Mapping Mau

## What the reference does

The [G. L. Bajaj Campus 3D page](https://indexhtml-sigma-gilt.vercel.app/) describes a campus tour through Gate 1, academic blocks and grounds. Its controls include a phone joystick, drag-to-look, driving, getting out, running, camera changes and music. Its campus has corridors, seating and staffed counters. These observations informed the exploration mechanics. Mau uses original scene geometry, characters, activities, illustration, UI and sound. No campus assets or songs are bundled.

## What the sources support

1. [Azamgarh Morh](https://www.openstreetmap.org/node/661969013) is the origin, at 25.9322709° N, 83.5668335° E. [Sabji Mandi](https://www.openstreetmap.org/way/515312655) is on the northwest side. [Sahadatpura Road](https://www.openstreetmap.org/way/51338560) leads north past the [Mau Bus Stand](https://www.openstreetmap.org/way/1382530512) and [DCSK PG College](https://www.openstreetmap.org/way/515315082) towards [Bal Niketan Tiraha](https://www.openstreetmap.org/node/706910073).
2. [Ghazipur Tiraha](https://www.openstreetmap.org/node/245740668) lies about 1.03 km south of the starting junction in a straight line. [Mau Junction](https://www.openstreetmap.org/node/311395943) is northwest of the start. [Bhiti Chouraha](https://www.openstreetmap.org/node/661969020) lies farther east. [Ballia Morh](https://www.openstreetmap.org/node/10895517301) is north of the [Tamsa](https://www.openstreetmap.org/way/158712072).
3. Local Hindi news headlines use [आजमगढ़ तिराहा and रोडवेज](https://news.google.com/rss/search?q=%22मऊ%22%20%22आजमगढ़%20तिराहा%22%20शहर&hl=hi&gl=IN&ceid=IN:hi) and [गाजीपुर तिराहा and बलिया मोड़](https://news.google.com/rss/search?q=%22मऊ%22%20%22रोडवेज%22%20%22गाजीपुर%20तिराहा%22&hl=hi&gl=IN&ceid=IN:hi). These support local usage of those names. Headlines alone cannot establish that every variant refers to the same point.
4. The [district travel guide](https://mau.nic.in/en/tourism/how-to-reach-district/) identifies bus connections to Varanasi, Azamgarh and Gorakhpur. They appear on in-game destination boards. The simulation covers the city area only. The [Uttar Pradesh One District One Product page](https://odopup.in/en/article/Mau) describes woven fabrics and sarees. This informed the textile displays and outfit activity.
5. The [municipal list](https://mau.nic.in/en/about-district/administration/nagarpalika-mau/) includes Rampur Chakia. The map separately records [Rampur–Chakiya Road](https://www.openstreetmap.org/way/87755798) and [Rajarampura Road](https://www.openstreetmap.org/way/87755228). Neither is confirmed to be the intended “Rajpur.” “Ajmer Tiraha,” “Ajmer Chauraha” and “Tugajipur” could not be verified as distinct city points. The game uses the mapped names without inventing those matches.

## Visual map checks

I compared the [central streets at zoom 16](https://www.openstreetmap.org/#map=16/25.9323/83.5668) with the [wider city at zoom 14](https://www.openstreetmap.org/#map=14/25.9420/83.5630). The bus stand lies east of Sahadatpura Road. The wider view shows Aurangabad to the northwest and separate carriageways along NH 128B on the western and southern approaches to Azamgarh Morh. The 15 extra map pins include street names, with a single representative position for each road. The game uses the vector data and includes no rendered map tiles.

The dividers follow the midpoint between pairs of mapped carriageways. Their precise openings, paint, plants and reflectors are artistic choices. The traffic island, Hindi posters and three-auto stand are also illustrative. The map checks establish approximate geography and cannot verify today's street furniture or shop façades.

## Satellite and architectural references

The visual review used [Esri World Imagery](https://www.arcgis.com/home/item.html?id=10df2279f9684e4a9f6a7f08febac2a9) as a reference only. The [station forecourt](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/17/55752/95960) and [railway platforms](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/17/55751/95960) run along a northeast–southwest axis. The image shows blue roof strips and a footbridge across the railway. The [bus stand](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/17/55752/95962) has an open yard and nearby playing fields. Other visual checks included Azamgarh Morh, Bhiti, Ghazipur Tiraha and outlying farmland. No satellite photographs or imagery tiles are distributed with the game. The direct Google Maps view was unavailable during this review.

The [Mau Junction photograph](https://en.wikipedia.org/wiki/File:Mau_Junction_Railway_Station.jpg) informed the cream façade, red trim, ribbed towers, split rooftop signage, forecourt railings and projecting entrance canopy. The [Mau bus station photograph](https://commons.wikimedia.org/wiki/File:Mau_Bus_station.jpg) informed the cream station block, upper glazing and open passenger area. Photos are reference material only. The platforms, footbridge, parked train, shops and interiors are simplified artistic reconstructions. The player can pass through the booking hall to the platform. The footbridge is scenery.

The in-game map and soil use [ESA WorldCover 2021 v200](https://doi.org/10.5281/zenodo.7254221), a 10 m satellite-derived land classification. The classification informs the balance between shop rows, tree cover, open fields and water. It cannot identify a shop, its owner or its current condition. The street generator uses the distribution of Microsoft building estimates and named roads to add storefronts. Sixteen original retail textures depict regional shop types. They repeat across the city. [services.js](services.js) contains the IDs and local coordinates for 22 OSM service locations. Four correspond to existing pins. The map uses approximate entrances and the structures have been shifted away from the carriageways. [surfaces.js](surfaces.js) handles the land classes and original façade textures.

To regenerate the classification layer, download [the N24E081 GeoTIFF](https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N24E081_Map.tif) as cover.tif. Keep the palette intact and run the following with GDAL.

```
gdal_translate -projwin 83.515 25.98 83.62 25.895 -outsize 1024 1024 -r mode -of PNG cover.tif assets/land.png
```

[Attribution and reuse terms](assets/WorldCover.txt) cover the cropped and recoloured layer. The original images in bazaar.webp and shops.webp were generated for the game. Business names on illustrated local shops are fictional.

## Scope and limitations

The rectangle spans approximately 10.5 km east–west by 9.4 km north–south, about 99 km². It covers the urban core and surroundings, not the whole administrative district. About 370.4 km of road and path centre lines are included, counting separated carriageways individually. The data includes 1,328 clipped road polylines, 41 rail polylines and 11 river polylines. The 51,246 building candidates are satellite-derived estimates represented by oriented rectangles. The renderer simplifies, omits or replaces some of them to make space for streets, landmarks and market scenes.

Locations can be offset to place an avatar at a usable entrance. Building heights, interiors, road widths, stall locations, vegetation, vehicles, ticketing, businesses and poster designs are interpretive. A few destinations have dedicated interiors. Most buildings serve as exterior scenery. Animated traffic is decorative. This is a game, unsuitable for real-world directions.

## Rebuilding the map

1. Run this [Overpass](https://overpass-api.de/) query and save the JSON as `mau.json`.

```
[out:json][timeout:60];
nwr(25.895,83.515,25.98,83.62);
out geom;
```

2. In the [Microsoft footprint index](https://minedbuildings.z5.web.core.windows.net/global-buildings/dataset-links.csv), select India quadkey `123132112`. Download the compressed GeoJSON lines file as `india.gz`. The build used the 2026-02-03 collection. Newer inputs may change the results.
3. Install Shapely 2 and run `python3 prepare.py mau.json india.gz` followed by `python3 build.py`. The project uses a local east/south grid in metres. One degree of longitude is approximated as 100,150 m and one degree of latitude as 110,800 m here.
4. [map.json](assets/map.json) contains the derived OSM database under [ODbL 1.0](assets/ODbL.txt). [blocks.bin](assets/blocks.bin) contains Microsoft-derived building estimates under [CDLA Permissive 2.0](assets/CDLA.txt). Each 10-byte little-endian record stores signed X and Z in fifths of a metre, unsigned width and depth in decimetres, then signed rotation in ten-thousandths of a radian.

## Radio

Mau Express and Purvanchal Mela are original instrumental pieces. The first uses a nostalgic Hindi film-pop arrangement. The second draws on festive eastern UP folk dance instrumentation. The game also includes a bazaar soundscape and a local playlist importer. Commercial song recordings are excluded.
