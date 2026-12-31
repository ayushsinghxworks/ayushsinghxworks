# Mau City Explorer · मऊ

Walk through Sabji Mandi, drive a bus along Sahadatpura Road, visit Mau Junction or look for the Tamsa crossing. This is an original illustrated game set in Mau, Uttar Pradesh.

[Download the game](https://raw.githubusercontent.com/ayushsinghxworks/ayushsinghxworks/mau-explorer/index.html) · [Deploy a copy to Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fayushsinghxworks%2Fayushsinghxworks%2Ftree%2Fmau-explorer&project-name=mau-explorer&repository-name=mau-explorer) · [Map and research](RESEARCH.md)

![Azamgarh Morh](mau.jpg)

1. Save `index.html` and open it in Chrome, Safari, or Firefox. If 3D is unavailable, the game automatically starts in Lite mode. You can also tap **Play in Lite mode** while loading or change modes in **Customize**. Switching reloads the city and resets your position. The game includes the map, music, fonts and renderer. No database, login or API key is needed.
2. Tap **City trail** for eight stamps, a timed market delivery, or a five-round game of **Where in Mau?**. For the delivery, collect a basket at Sabji Mandi and take it north to the bus stand. Step out to hand it over. Fast travel ends the run.
3. Open the **map** for 51 destinations. Search for a neighbourhood, school, station, bank or hospital. The search also recognises Hindi text from in-game signs. Zoom in to see the additional labels. Tap anywhere to set a pin and choose directions or quick travel. The arrow points directly towards the destination. It does not calculate a road route.
4. Use **Customize** to change between a cab, hatchback, SUV, auto-rickshaw, bus or motorbike. Adjust paint, clothing, day, dusk or night lighting, starting camera, steering sensitivity, crowds, graphics, a shop sign and poster artwork. Try Light graphics on older devices.
5. Open **Bus radio** to play two original instrumentals, toggle street sounds or import songs you have permission to play. Personal audio and images stay in the current browser session. Settings, stamps and best times use local browser storage when available.

**Lite mode** shows Mau from above. Walk with the joystick or arrow keys. Choose **Enter car** to unlock the wheel, gears, and pedals. The camera button switches zoom levels. You can still visit all 51 locations and collect all eight stamps. Street-level scenes, the interior camera, and custom shop artwork are available in 3D.

## Across the city

![Shopfronts along Sahadatpura Road](market.jpg)

Use the map to visit **Rampur–Chakiya Road** and **Bhiti Chauraha**. Look for the different wares behind each counter, overhead wires, water tanks, balcony railings and street posters. The shopfronts are illustrative. The game uses 2021 satellite land classification, mapped roads and estimated building footprints. See the [research notes](RESEARCH.md) for the data sources and their limitations.

![Rampur–Chakiya Road](rampur.jpg)

![Bhiti Chauraha](bhiti.jpg)

At **Mau Junction**, collect a platform ticket, walk straight through the hall between the ticket windows, and continue towards the blue coach on the platform.

![Station approach](junction.jpg)

## Driving through Mau

![Driver’s view on the approach to Sahadatpura Road](driving.jpg)

Enter a car to see the right-hand driving position, speedometer and working rear-view mirror. On a phone, hold the accelerator with one thumb while you turn the wheel with the other. Slide across the centre of the wheel for fine adjustments. Release to centre it. Stop before shifting or getting out. Tap the mirror to look straight ahead.

Look for three autos by the market, street crossings, cows, dogs, goats and 16 Hindi poster designs. The horn can make pedestrians and animals step aside. Contact slows the car. Parked vehicles and planted dividers block your path. Moving vehicle traffic is decorative.

## Controls

| Action | Keyboard or mouse | Touch |
| --- | --- | --- |
| Walk | WASD or arrows | Left joystick |
| Drive, reverse | W and S or up and down | Hold Gas in D or R |
| Steer | A and D or left and right | Drag the wheel |
| Shift while stopped | G | D / R |
| Look around | Drag | Drag the scene |
| Run or boost | Hold Shift | Hold Run when walking |
| Call, enter or leave a vehicle | E | Vehicle button |
| Interact on foot | F | Nearby action button |
| Follow, driver or first person, overhead | V | Camera |
| Map, customization, radio | M, C, R | Top buttons |
| Trail and challenges | B | City trail |
| Brake, horn | Space, H | Brake pedal, wheel centre or horn button |
| Close | Esc | × |

## Build and check

Run `python3 build.py` in this folder to assemble the self-contained HTML. The build uses Python's standard library. The checked-in map assets are ready to use. See [RESEARCH.md](RESEARCH.md) to rebuild the geographic inputs.

Run `python3 -m http.server 8040 --bind 127.0.0.1` for local development. The optional `python3 smoke.py` check uses Python Playwright and a local Chromium browser against that address. It steps through game state deterministically, including all landmark activities, audio and both challenges.

Run `python3 test_lite.py` to check the no-WebGL fallback with touch controls. For a smaller hosted download, run `python3 build.py --web dist` and publish the entire output directory. The dedicated Lite entry is `lite.html`. For single-file hosting, only the root `index.html` is required. On Vercel, import the **mau-explorer** branch or deploy the self-contained file. The main branch of this portfolio is independent.

## Credits

Geography © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), ODbL 1.0. Building estimates from [Microsoft Global ML Building Footprints](https://github.com/microsoft/GlobalMLBuildingFootprints), CDLA Permissive 2.0. Three.js r160 is MIT licensed. The fonts are DM Sans and Noto Sans Devanagari, both under the SIL Open Font License. Licence texts are in `assets` and embedded in the game. Land cover © ESA WorldCover project 2021, with modified Copernicus Sentinel data. [Licence and attribution](assets/WorldCover.txt). Original retail and façade textures generated with OpenAI ImageGen. Original audio generated with OpenAI Sound.
