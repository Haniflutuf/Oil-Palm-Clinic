# Oil Palm Clinic

A field guide to diseases, pests and nutrient disorders of oil palm in West Africa.
Live site: https://haniflutuf.github.io/Oil-Palm-Clinic/

## Files
- `index.html` – the page and its logic
- `data.js` – all entries; edit this to add or correct problems
- `img/` – field photos
- `sw.js` – offline support (saves the site on the visitor's phone)
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.png` – lets visitors install the site as an app
- `og.jpg` – the preview picture shown when the link is shared on WhatsApp or social media

## Ask an expert on WhatsApp
At the top of `data.js`, put the WhatsApp number with country code and no + or spaces:
`const CONTACT = { whatsapp: "233241234567" };`
The buttons appear on every problem, in the footer and when a search finds nothing. Leave it as `""` to hide them.

## Offline use and installing
Visitors who open the site once can use it later without a network signal, including photos from entries listed in `data.js`.
On Android, Chrome shows an "Install app" button; on iPhone, use Share > Add to Home Screen.
Updates to `index.html` and `data.js` reach visitors automatically the next time they are online.

## Nursery and Field
The switch at the top shows all problems, only nursery problems (seedling diagram), or only field problems.
Each entry's `stage` in `data.js` decides where it appears: `nursery` goes under Nursery; `immature` and `mature` go under Field.
You can link straight to a section: `?s=nursery` or `?s=field`.

## Adding photos
1. Name the photo after the entry id, for example `bunch-rot-1.jpg`. Up to three per entry: `-1`, `-2`, `-3`.
2. Resize to about 1200 px wide (under 300 KB if possible) so the site loads quickly in the field.
3. On GitHub: Add file > Upload files, and drag the photos in. To put them in the `img` folder, first create it with
   Add file > Create new file, type `img/README.txt`, add one line of text and commit; then open the `img` folder and upload there.
4. The photo appears automatically, both in the list and on the problem's page. Visitors can tap it to enlarge it.
5. To add a caption and credit, list the photo in the entry's `images` field in `data.js`, for example
   `images:[{src:"img/bunch-rot-1.jpg", caption:"White mycelium on a ripe bunch", credit:"H. Lutuf, CSIR-OPRI"}]`

Use your own or openly licensed photos and credit the photographer.
To see which entries still need a photo, open the site with `?edit` at the end of the address
(https://haniflutuf.github.io/Oil-Palm-Clinic/?edit); empty entries then show the file name to upload.

| Entry | Photo file name |
|---|---|
| Fusarium wilt | `img/fusarium-wilt-1.jpg` |
| Basal stem rot | `img/basal-stem-rot-1.jpg` |
| Spear rot / bud rot | `img/spear-rot-1.jpg` |
| Bunch rot | `img/bunch-rot-1.jpg` |
| Cercospora leaf spot (freckle) | `img/cercospora-leaf-spot-1.jpg` |
| Anthracnose | `img/anthracnose-1.jpg` |
| Curvularia leaf spot | `img/curvularia-leaf-spot-1.jpg` |
| Blast | `img/blast-1.jpg` |
| African palm weevil | `img/african-palm-weevil-1.jpg` |
| Rhinoceros beetle | `img/rhinoceros-beetle-1.jpg` |
| Oil palm leaf miner | `img/leaf-miner-1.jpg` |
| Nettle caterpillars and bagworms | `img/defoliating-caterpillars-1.jpg` |
| Rats | `img/rats-1.jpg` |
| Nitrogen deficiency | `img/nitrogen-deficiency-1.jpg` |
| Potassium deficiency | `img/potassium-deficiency-1.jpg` |
| Magnesium deficiency | `img/magnesium-deficiency-1.jpg` |
| Boron deficiency | `img/boron-deficiency-1.jpg` |
| Crown disease | `img/crown-disease-1.jpg` |
| Crown fracture | `img/crown-fracture-1.jpg` |
| Poor substrate and water stress | `img/nursery-substrate-stress-1.jpg` |

## Search
Search looks through names, pathogens, symptoms, look-alikes and management notes. It ignores word endings
(spots/spot, yellowing/yellow) and knows common alternatives (for example fungus = mycelium, grub = larva, leaves = fronds).

## Publish on GitHub Pages
1. Create a public repository, e.g. `Oil-Palm-Clinic`.
2. Upload `index.html`, `data.js`, `README.md` and the `img` folder.
3. Settings > Pages > Deploy from a branch > `main` / `(root)` > Save.
