# Hindi translation — page-by-page checklist

Updated 2026-12-06. This tracks **complete page content**, not merely translated navigation. Tick a page only after its text, dynamic data, image alternatives, interactive states and responsive layout have been checked. No language URLs or redirects are introduced.

## Progress

- Content pages completed: **564 / 564**.
- General pages: **6 / 6**.
- State pages: **558 / 558**, across **36** current registry regions.
- 404 fallback: **0 / 1**, tracked separately.
- Total page tasks including the fallback: **564 / 565**.

Inventory source: the production prerender manifest and actual App Router files. Favicon is excluded. The build's 568 work items include framework/metadata work and are not the count of customer-facing content pages. Counts reflect the repository's existing region registry, including its separate Dadra & Nagar Haveli and Daman & Diu entries.

## Shared foundation (not additional pages)

- [x] English / हिन्दी dropdown, current choice, keyboard controls and saved manual preference.
- [x] Shared navigation, state names, search and footer labels.
- [x] Landing-page Hindi logo and शिल्प · संस्कृति · समुदाय tagline.
- [x] In-place switching; original URLs and region/theme selection preserved.
- [ ] Review browser titles and search metadata for Hindi on the existing static URLs.
- [ ] Fluent editorial review of the Hindi wording before publication.
- [ ] Later phase: location/browser-based initial language suggestion, with manual choice retained.

## General pages

- [x] `/`
- [x] `/cart`
- [x] `/crafts`
- [x] `/explore`
- [x] `/login`
- [x] `/signup`
- [ ] 404 fallback — `app/not-found.tsx` (unknown URLs; not a new `/404` route).

## State inventory

| State / region | Overview | Crafts | Products / paintings | Journal | Total | Done |
|---|---:|---:|---:|---:|---:|---:|
| Bihar | 1 | 9 | 12 | 4 | 26 | 26 |
| Andaman & Nicobar | 1 | 6 | 6 | 3 | 16 | 16 |
| Andhra Pradesh | 1 | 6 | 6 | 3 | 16 | 16 |
| Arunachal Pradesh | 1 | 6 | 6 | 3 | 16 | 16 |
| Assam | 1 | 6 | 6 | 3 | 16 | 16 |
| Chandigarh | 1 | 4 | 4 | 3 | 12 | 12 |
| Chhattisgarh | 1 | 6 | 6 | 3 | 16 | 16 |
| Dadra & Nagar Haveli | 1 | 2 | 3 | 3 | 9 | 9 |
| Daman & Diu | 1 | 1 | 3 | 2 | 7 | 7 |
| Delhi | 1 | 6 | 6 | 3 | 16 | 16 |
| Goa | 1 | 6 | 6 | 3 | 16 | 16 |
| Gujarat | 1 | 6 | 6 | 3 | 16 | 16 |
| Haryana | 1 | 6 | 6 | 3 | 16 | 16 |
| Himachal Pradesh | 1 | 6 | 6 | 3 | 16 | 16 |
| Jammu & Kashmir | 1 | 6 | 6 | 3 | 16 | 16 |
| Jharkhand | 1 | 6 | 6 | 3 | 16 | 16 |
| Karnataka | 1 | 6 | 6 | 3 | 16 | 16 |
| Kerala | 1 | 6 | 6 | 3 | 16 | 16 |
| Lakshadweep | 1 | 3 | 6 | 3 | 13 | 13 |
| Madhya Pradesh | 1 | 6 | 6 | 3 | 16 | 16 |
| Maharashtra | 1 | 6 | 6 | 3 | 16 | 16 |
| Manipur | 1 | 5 | 6 | 3 | 15 | 15 |
| Meghalaya | 1 | 5 | 6 | 3 | 15 | 15 |
| Mizoram | 1 | 5 | 6 | 3 | 15 | 15 |
| Nagaland | 1 | 6 | 6 | 3 | 16 | 16 |
| Odisha | 1 | 6 | 6 | 3 | 16 | 16 |
| Puducherry | 1 | 6 | 6 | 3 | 16 | 16 |
| Punjab | 1 | 6 | 6 | 3 | 16 | 16 |
| Rajasthan | 1 | 6 | 6 | 3 | 16 | 16 |
| Sikkim | 1 | 5 | 6 | 3 | 15 | 15 |
| Tamil Nadu | 1 | 6 | 6 | 3 | 16 | 16 |
| Telangana | 1 | 6 | 6 | 3 | 16 | 16 |
| Tripura | 1 | 5 | 6 | 3 | 15 | 15 |
| Uttar Pradesh | 1 | 6 | 6 | 3 | 16 | 16 |
| Uttarakhand | 1 | 6 | 6 | 3 | 16 | 16 |
| West Bengal | 1 | 6 | 6 | 3 | 16 | 16 |

## Per-page state checklist

Start with the Bihar overview, then its craft collections, product/painting details and journal articles. The complete Bihar, Jammu & Kashmir, West Bengal, Odisha, Jharkhand, Uttar Pradesh, Uttarakhand, Himachal Pradesh, Madhya Pradesh, Chhattisgarh, Punjab, Haryana, Delhi, Chandigarh, Kerala, Karnataka, Tamil Nadu, Andhra Pradesh, Telangana, Puducherry, Andaman & Nicobar, Lakshadweep, Rajasthan, Gujarat, Maharashtra, Goa, Dadra & Nagar Haveli, Daman & Diu, Assam, Meghalaya, Arunachal Pradesh, Nagaland, Manipur, Mizoram, Tripura and Sikkim batches are now checked. All 36 regional batches are complete. Explore India (`/explore`) is also complete. The craft directory (`/crafts`), cart and login are complete. Signup is also complete. Next: the 404 fallback; its checkbox stays pending until its own content is complete.

### Bihar — 26 pages

**Overview**

- [x] `/state/bihar`

**crafts**

- [x] `/state/bihar/crafts/lac`
- [x] `/state/bihar/crafts/madhubani`
- [x] `/state/bihar/crafts/makhana`
- [x] `/state/bihar/crafts/manjusha`
- [x] `/state/bihar/crafts/sikki`
- [x] `/state/bihar/crafts/stone`
- [x] `/state/bihar/crafts/sujani`
- [x] `/state/bihar/crafts/tikuli`
- [x] `/state/bihar/crafts/tussar`

**paintings**

- [x] `/state/bihar/paintings/kohbar-wedding-panel`

**products**

- [x] `/state/bihar/products/bhagalpuri-tussar-stole`
- [x] `/state/bihar/products/hand-painted-mithila-stole`
- [x] `/state/bihar/products/kachni-line-study`
- [x] `/state/bihar/products/lac-bangle-set`
- [x] `/state/bihar/products/manjusha-scroll`
- [x] `/state/bihar/products/mithila-makhana`
- [x] `/state/bihar/products/patharkatti-stone-bowl`
- [x] `/state/bihar/products/sikki-doll-pair`
- [x] `/state/bihar/products/sikki-pauti-box`
- [x] `/state/bihar/products/sujani-narrative-throw`
- [x] `/state/bihar/products/tikuli-coasters`

**journal**

- [x] `/state/bihar/journal/a-drought-that-travelled`
- [x] `/state/bihar/journal/four-hands-four-styles`
- [x] `/state/bihar/journal/the-wall-came-first`
- [x] `/state/bihar/journal/what-the-pigments-were`

### Andaman & Nicobar — 16 pages

**Overview**

- [x] `/state/andaman-and-nicobar`

**crafts**

- [x] `/state/andaman-and-nicobar/crafts/bamboo`
- [x] `/state/andaman-and-nicobar/crafts/cane`
- [x] `/state/andaman-and-nicobar/crafts/coconut`
- [x] `/state/andaman-and-nicobar/crafts/coir`
- [x] `/state/andaman-and-nicobar/crafts/stitch`
- [x] `/state/andaman-and-nicobar/crafts/wood`

**products**

- [x] `/state/andaman-and-nicobar/products/bound-rim-cane-basket`
- [x] `/state/andaman-and-nicobar/products/carved-woodland-bird`
- [x] `/state/andaman-and-nicobar/products/green-edge-bamboo-runner`
- [x] `/state/andaman-and-nicobar/products/island-coconut-trinket-box`
- [x] `/state/andaman-and-nicobar/products/leaf-embroidered-cushion-cover`
- [x] `/state/andaman-and-nicobar/products/oval-island-coir-mat`

**journal**

- [x] `/state/andaman-and-nicobar/journal/a-curve-already-in-the-material`
- [x] `/state/andaman-and-nicobar/journal/reading-wood-through-its-grain`
- [x] `/state/andaman-and-nicobar/journal/two-ways-of-weaving-a-surface`

### Andhra Pradesh — 16 pages

**Overview**

- [x] `/state/andhra-pradesh`

**crafts**

- [x] `/state/andhra-pradesh/crafts/block`
- [x] `/state/andhra-pradesh/crafts/lacquer`
- [x] `/state/andhra-pradesh/crafts/metal`
- [x] `/state/andhra-pradesh/crafts/pen`
- [x] `/state/andhra-pradesh/crafts/weave`
- [x] `/state/andhra-pradesh/crafts/wood`

**products**

- [x] `/state/andhra-pradesh/products/floral-repeat-stole`
- [x] `/state/andhra-pradesh/products/green-woven-border-sari`
- [x] `/state/andhra-pradesh/products/ochre-lacquer-jar`
- [x] `/state/andhra-pradesh/products/peacock-floral-cloth-panel`
- [x] `/state/andhra-pradesh/products/rounded-metal-vase`
- [x] `/state/andhra-pradesh/products/village-bullock-cart`

**journal**

- [x] `/state/andhra-pradesh/journal/a-line-and-a-repeat`
- [x] `/state/andhra-pradesh/journal/colour-around-a-curve`
- [x] `/state/andhra-pradesh/journal/the-space-beside-a-border`

### Arunachal Pradesh — 16 pages

**Overview**

- [x] `/state/arunachal-pradesh`

**crafts**

- [x] `/state/arunachal-pradesh/crafts/adi`
- [x] `/state/arunachal-pradesh/crafts/basketry`
- [x] `/state/arunachal-pradesh/crafts/carpet`
- [x] `/state/arunachal-pradesh/crafts/mishmi`
- [x] `/state/arunachal-pradesh/crafts/paper`
- [x] `/state/arunachal-pradesh/crafts/wood`

**products**

- [x] `/state/arunachal-pradesh/products/deckle-edge-handmade-paper-set`
- [x] `/state/arunachal-pradesh/products/geometric-carved-wooden-box`
- [x] `/state/arunachal-pradesh/products/indigo-geometric-woven-stole`
- [x] `/state/arunachal-pradesh/products/red-stripe-woven-wrap`
- [x] `/state/arunachal-pradesh/products/round-bound-rim-storage-basket`
- [x] `/state/arunachal-pradesh/products/rust-diamond-border-carpet`

**journal**

- [x] `/state/arunachal-pradesh/journal/a-stripe-and-a-patterned-band`
- [x] `/state/arunachal-pradesh/journal/the-detail-of-a-blank-sheet`
- [x] `/state/arunachal-pradesh/journal/the-structure-beneath-the-weave`

### Assam — 16 pages

**Overview**

- [x] `/state/assam`

**crafts**

- [x] `/state/assam/crafts/bamboo`
- [x] `/state/assam/crafts/eri`
- [x] `/state/assam/crafts/gamosa`
- [x] `/state/assam/crafts/metal`
- [x] `/state/assam/crafts/muga`
- [x] `/state/assam/crafts/sitalpati`

**products**

- [x] `/state/assam/products/broad-rim-decorative-metal-bowl`
- [x] `/state/assam/products/fine-weave-green-edge-mat`
- [x] `/state/assam/products/golden-border-woven-textile`
- [x] `/state/assam/products/ivory-textured-woven-stole`
- [x] `/state/assam/products/oval-bound-rim-storage-basket`
- [x] `/state/assam/products/red-border-woven-gamosa`

**journal**

- [x] `/state/assam/journal/a-form-worked-in-metal`
- [x] `/state/assam/journal/the-red-border-and-the-white-field`
- [x] `/state/assam/journal/two-yarns-two-surfaces`

### Chandigarh — 12 pages

**Overview**

- [x] `/state/chandigarh`

**crafts**

- [x] `/state/chandigarh/crafts/cane`
- [x] `/state/chandigarh/crafts/mosaic`
- [x] `/state/chandigarh/crafts/phulkari`
- [x] `/state/chandigarh/crafts/pottery`

**products**

- [x] `/state/chandigarh/products/cane-seat-wooden-footstool`
- [x] `/state/chandigarh/products/ivory-geometric-embroidered-stole`
- [x] `/state/chandigarh/products/kishangarh-terracotta-vessel`
- [x] `/state/chandigarh/products/lake-blue-mosaic-panel`

**journal**

- [x] `/state/chandigarh/journal/a-surface-made-from-pieces`
- [x] `/state/chandigarh/journal/the-space-between-stitches`
- [x] `/state/chandigarh/journal/where-cane-meets-timber`

### Chhattisgarh — 16 pages

**Overview**

- [x] `/state/chhattisgarh`

**crafts**

- [x] `/state/chhattisgarh/crafts/bamboo`
- [x] `/state/chhattisgarh/crafts/dhokra`
- [x] `/state/chhattisgarh/crafts/iron`
- [x] `/state/chhattisgarh/crafts/kosa`
- [x] `/state/chhattisgarh/crafts/terracotta`
- [x] `/state/chhattisgarh/crafts/wood`

**products**

- [x] `/state/chhattisgarh/products/bamboo-lidded-basket`
- [x] `/state/chhattisgarh/products/carved-woodland-panel`
- [x] `/state/chhattisgarh/products/dhokra-elephant-ornament`
- [x] `/state/chhattisgarh/products/iron-tree-sculpture`
- [x] `/state/chhattisgarh/products/kosa-olive-border-stole`
- [x] `/state/chhattisgarh/products/terracotta-leaf-vase`

**journal**

- [x] `/state/chhattisgarh/journal/a-basket-body-and-its-rim`
- [x] `/state/chhattisgarh/journal/from-wax-line-to-metal-surface`
- [x] `/state/chhattisgarh/journal/the-space-inside-ironwork`

### Dadra & Nagar Haveli — 9 pages

**Overview**

- [x] `/state/dadra-and-nagar-haveli`

**crafts**

- [x] `/state/dadra-and-nagar-haveli/crafts/bamboo`
- [x] `/state/dadra-and-nagar-haveli/crafts/warli`

**products**

- [x] `/state/dadra-and-nagar-haveli/products/bound-edge-bamboo-tray`
- [x] `/state/dadra-and-nagar-haveli/products/round-lidded-bamboo-basket`
- [x] `/state/dadra-and-nagar-haveli/products/trees-and-pathways-art-panel`

**journal**

- [x] `/state/dadra-and-nagar-haveli/journal/a-figure-and-its-surroundings`
- [x] `/state/dadra-and-nagar-haveli/journal/a-flat-strip-a-curved-form`
- [x] `/state/dadra-and-nagar-haveli/journal/the-work-at-the-edge`

### Daman & Diu — 7 pages

**Overview**

- [x] `/state/daman-and-diu`

**crafts**

- [x] `/state/daman-and-diu/crafts/mat-weaving`

**products**

- [x] `/state/daman-and-diu/products/ochre-stripe-woven-runner`
- [x] `/state/daman-and-diu/products/teal-band-woven-placemats`
- [x] `/state/daman-and-diu/products/teal-edge-woven-floor-mat`

**journal**

- [x] `/state/daman-and-diu/journal/one-weave-different-scales`
- [x] `/state/daman-and-diu/journal/the-rhythm-of-a-woven-surface`

### Delhi — 16 pages

**Overview**

- [x] `/state/delhi`

**crafts**

- [x] `/state/delhi/crafts/chik`
- [x] `/state/delhi/crafts/engraving`
- [x] `/state/delhi/crafts/paper`
- [x] `/state/delhi/crafts/pottery`
- [x] `/state/delhi/crafts/wood`
- [x] `/state/delhi/crafts/zardozi`

**products**

- [x] `/state/delhi/products/blue-floral-papier-mache-box`
- [x] `/state/delhi/products/carved-floral-keepsake-box`
- [x] `/state/delhi/products/engraved-floral-tray`
- [x] `/state/delhi/products/indigo-edge-reed-chik`
- [x] `/state/delhi/products/plum-floral-embroidered-stole`
- [x] `/state/delhi/products/terracotta-leaf-vase`

**journal**

- [x] `/state/delhi/journal/a-cut-line-in-metal`
- [x] `/state/delhi/journal/the-height-of-a-thread`
- [x] `/state/delhi/journal/the-rhythm-of-a-reed-blind`

### Goa — 16 pages

**Overview**

- [x] `/state/goa`

**crafts**

- [x] `/state/goa/crafts/bamboo`
- [x] `/state/goa/crafts/coconut`
- [x] `/state/goa/crafts/crochet`
- [x] `/state/goa/crafts/kunbi`
- [x] `/state/goa/crafts/pottery`
- [x] `/state/goa/crafts/tile`

**products**

- [x] `/state/goa/products/blue-floral-decorative-tile`
- [x] `/state/goa/products/coconut-shell-trinket-bowl`
- [x] `/state/goa/products/cream-floral-crochet-runner`
- [x] `/state/goa/products/oval-bamboo-storage-basket`
- [x] `/state/goa/products/red-check-woven-textile`
- [x] `/state/goa/products/red-clay-decorative-vase`

**journal**

- [x] `/state/goa/journal/a-check-and-its-border`
- [x] `/state/goa/journal/blue-lines-on-white`
- [x] `/state/goa/journal/pattern-in-the-open-space`

### Gujarat — 16 pages

**Overview**

- [x] `/state/gujarat`

**crafts**

- [x] `/state/gujarat/crafts/ajrakh`
- [x] `/state/gujarat/crafts/embroidery`
- [x] `/state/gujarat/crafts/lippan`
- [x] `/state/gujarat/crafts/patola`
- [x] `/state/gujarat/crafts/rogan`
- [x] `/state/gujarat/crafts/tangaliya`

**products**

- [x] `/state/gujarat/products/crimson-geometric-ikat-textile`
- [x] `/state/gujarat/products/geometric-mirror-cushion-cover`
- [x] `/state/gujarat/products/golden-floral-tree-cloth-panel`
- [x] `/state/gujarat/products/indigo-geometric-ajrakh-stole`
- [x] `/state/gujarat/products/ivory-dot-woven-stole`
- [x] `/state/gujarat/products/ivory-relief-mirror-panel`

**journal**

- [x] `/state/gujarat/journal/a-repeat-built-in-layers`
- [x] `/state/gujarat/journal/light-across-a-raised-surface`
- [x] `/state/gujarat/journal/when-both-threads-carry-the-pattern`

### Haryana — 16 pages

**Overview**

- [x] `/state/haryana`

**crafts**

- [x] `/state/haryana/crafts/brass`
- [x] `/state/haryana/crafts/durrie`
- [x] `/state/haryana/crafts/embroidery`
- [x] `/state/haryana/crafts/mudha`
- [x] `/state/haryana/crafts/peedha`
- [x] `/state/haryana/crafts/pottery`

**products**

- [x] `/state/haryana/products/jhajjar-rosette-surahi`
- [x] `/state/haryana/products/ochre-embroidered-stole`
- [x] `/state/haryana/products/panipat-geometric-durrie`
- [x] `/state/haryana/products/rewari-hammered-bowl`
- [x] `/state/haryana/products/sarkanda-reed-mudha`
- [x] `/state/haryana/products/sonipat-diamond-peedha`

**journal**

- [x] `/state/haryana/journal/follow-the-flat-weave`
- [x] `/state/haryana/journal/the-curve-of-a-surahi`
- [x] `/state/haryana/journal/two-ways-to-make-a-seat`

### Himachal Pradesh — 16 pages

**Overview**

- [x] `/state/himachal-pradesh`

**crafts**

- [x] `/state/himachal-pradesh/crafts/chappal`
- [x] `/state/himachal-pradesh/crafts/kangra`
- [x] `/state/himachal-pradesh/crafts/kinnauri`
- [x] `/state/himachal-pradesh/crafts/kullu`
- [x] `/state/himachal-pradesh/crafts/rumal`
- [x] `/state/himachal-pradesh/crafts/wood`

**products**

- [x] `/state/himachal-pradesh/products/carved-floral-keepsake-box`
- [x] `/state/himachal-pradesh/products/chamba-embroidered-sandals`
- [x] `/state/himachal-pradesh/products/chamba-garden-rumal`
- [x] `/state/himachal-pradesh/products/kangra-river-landscape`
- [x] `/state/himachal-pradesh/products/kinnauri-border-shawl`
- [x] `/state/himachal-pradesh/products/kullu-geometric-shawl`

**journal**

- [x] `/state/himachal-pradesh/journal/a-landscape-in-small-details`
- [x] `/state/himachal-pradesh/journal/two-valleys-two-woven-identities`
- [x] `/state/himachal-pradesh/journal/when-a-drawing-becomes-embroidery`

### Jammu & Kashmir — 16 pages

**Overview**

- [x] `/state/jammu-and-kashmir`

**crafts**

- [x] `/state/jammu-and-kashmir/crafts/basohli`
- [x] `/state/jammu-and-kashmir/crafts/embroidery`
- [x] `/state/jammu-and-kashmir/crafts/kani`
- [x] `/state/jammu-and-kashmir/crafts/papier-mache`
- [x] `/state/jammu-and-kashmir/crafts/pashmina`
- [x] `/state/jammu-and-kashmir/crafts/walnut`

**products**

- [x] `/state/jammu-and-kashmir/products/basohli-garden-study`
- [x] `/state/jammu-and-kashmir/products/chinar-carved-box`
- [x] `/state/jammu-and-kashmir/products/floral-embroidered-wrap`
- [x] `/state/jammu-and-kashmir/products/floral-keepsake-box`
- [x] `/state/jammu-and-kashmir/products/kani-paisley-shawl`
- [x] `/state/jammu-and-kashmir/products/valley-border-shawl`

**journal**

- [x] `/state/jammu-and-kashmir/journal/basohli-a-jammu-chapter`
- [x] `/state/jammu-and-kashmir/journal/paper-form-painted-surface`
- [x] `/state/jammu-and-kashmir/journal/woven-or-embroidered`

### Jharkhand — 16 pages

**Overview**

- [x] `/state/jharkhand`

**crafts**

- [x] `/state/jharkhand/crafts/bamboo`
- [x] `/state/jharkhand/crafts/dhokra`
- [x] `/state/jharkhand/crafts/khovar`
- [x] `/state/jharkhand/crafts/paitkar`
- [x] `/state/jharkhand/crafts/sohrai`
- [x] `/state/jharkhand/crafts/tasar`

**products**

- [x] `/state/jharkhand/products/dhokra-turtle-ornament`
- [x] `/state/jharkhand/products/everyday-bamboo-basket`
- [x] `/state/jharkhand/products/khovar-combed-panel`
- [x] `/state/jharkhand/products/paitkar-forest-scroll`
- [x] `/state/jharkhand/products/sohrai-woodland-panel`
- [x] `/state/jharkhand/products/tasar-rust-border-stole`

**journal**

- [x] `/state/jharkhand/journal/reading-a-paitkar-scroll`
- [x] `/state/jharkhand/journal/sohrai-and-khovar`
- [x] `/state/jharkhand/journal/the-structure-of-a-basket`

### Karnataka — 16 pages

**Overview**

- [x] `/state/karnataka`

**crafts**

- [x] `/state/karnataka/crafts/bidri`
- [x] `/state/karnataka/crafts/ilkal`
- [x] `/state/karnataka/crafts/kasuti`
- [x] `/state/karnataka/crafts/lacquer`
- [x] `/state/karnataka/crafts/lambani`
- [x] `/state/karnataka/crafts/silk`

**products**

- [x] `/state/karnataka/products/crimson-patchwork-pouch`
- [x] `/state/karnataka/products/floral-inlay-black-vase`
- [x] `/state/karnataka/products/indigo-counted-stitch-stole`
- [x] `/state/karnataka/products/lacquered-wooden-bird-pair`
- [x] `/state/karnataka/products/plum-woven-border-sari`
- [x] `/state/karnataka/products/teal-check-ilkal-sari`

**journal**

- [x] `/state/karnataka/journal/a-pale-line-in-a-dark-ground`
- [x] `/state/karnataka/journal/two-ways-to-work-a-textile`
- [x] `/state/karnataka/journal/where-the-cloth-changes`

### Kerala — 16 pages

**Overview**

- [x] `/state/kerala`

**crafts**

- [x] `/state/kerala/crafts/coir`
- [x] `/state/kerala/crafts/kasavu`
- [x] `/state/kerala/crafts/metal`
- [x] `/state/kerala/crafts/mirror`
- [x] `/state/kerala/crafts/screwpine`
- [x] `/state/kerala/crafts/shell`

**products**

- [x] `/state/kerala/products/coconut-shell-keepsake-container`
- [x] `/state/kerala/products/green-edge-coir-mat`
- [x] `/state/kerala/products/ivory-kasavu-border-sari`
- [x] `/state/kerala/products/leaf-frame-metal-mirror`
- [x] `/state/kerala/products/screw-pine-keepsake-box`
- [x] `/state/kerala/products/slender-metal-standing-lamp`

**journal**

- [x] `/state/kerala/journal/a-reflection-in-metal`
- [x] `/state/kerala/journal/from-leaf-strip-to-woven-corner`
- [x] `/state/kerala/journal/where-the-border-meets-the-cloth`

### Lakshadweep — 13 pages

**Overview**

- [x] `/state/lakshadweep`

**crafts**

- [x] `/state/lakshadweep/crafts/coconut`
- [x] `/state/lakshadweep/crafts/cordage`
- [x] `/state/lakshadweep/crafts/weave`

**products**

- [x] `/state/lakshadweep/products/lagoon-coconut-keepsake-box`
- [x] `/state/lakshadweep/products/lagoon-coir-mat`
- [x] `/state/lakshadweep/products/oval-coconut-shell-pendant`
- [x] `/state/lakshadweep/products/round-coir-coaster-set`
- [x] `/state/lakshadweep/products/spiral-braided-coir-piece`
- [x] `/state/lakshadweep/products/twisted-coir-craft-cord`

**journal**

- [x] `/state/lakshadweep/journal/following-the-twist`
- [x] `/state/lakshadweep/journal/from-husk-to-worked-surface`
- [x] `/state/lakshadweep/journal/two-scales-of-shell-work`

### Madhya Pradesh — 16 pages

**Overview**

- [x] `/state/madhya-pradesh`

**crafts**

- [x] `/state/madhya-pradesh/crafts/bagh`
- [x] `/state/madhya-pradesh/crafts/batik`
- [x] `/state/madhya-pradesh/crafts/chanderi`
- [x] `/state/madhya-pradesh/crafts/gond`
- [x] `/state/madhya-pradesh/crafts/maheshwari`
- [x] `/state/madhya-pradesh/crafts/metal`

**products**

- [x] `/state/madhya-pradesh/products/bagh-floral-stole`
- [x] `/state/madhya-pradesh/products/bell-metal-bird-ornament`
- [x] `/state/madhya-pradesh/products/chanderi-buti-sari`
- [x] `/state/madhya-pradesh/products/gond-woodland-panel`
- [x] `/state/madhya-pradesh/products/maheshwari-teal-sari`
- [x] `/state/madhya-pradesh/products/ujjain-indigo-batik-stole`

**journal**

- [x] `/state/madhya-pradesh/journal/printed-or-resist-dyed`
- [x] `/state/madhya-pradesh/journal/the-rhythm-inside-a-painted-form`
- [x] `/state/madhya-pradesh/journal/two-towns-two-weaving-traditions`

### Maharashtra — 16 pages

**Overview**

- [x] `/state/maharashtra`

**crafts**

- [x] `/state/maharashtra/crafts/himroo`
- [x] `/state/maharashtra/crafts/kolhapuri`
- [x] `/state/maharashtra/crafts/paithani`
- [x] `/state/maharashtra/crafts/sawantwadi`
- [x] `/state/maharashtra/crafts/solapur`
- [x] `/state/maharashtra/crafts/warli`

**products**

- [x] `/state/maharashtra/products/everyday-landscape-art-panel`
- [x] `/state/maharashtra/products/midnight-floral-woven-stole`
- [x] `/state/maharashtra/products/plum-bird-border-woven-sari`
- [x] `/state/maharashtra/products/red-ochre-lacquered-wooden-box`
- [x] `/state/maharashtra/products/tan-braided-leather-sandals`
- [x] `/state/maharashtra/products/terracotta-diamond-woven-bedcover`

**journal**

- [x] `/state/maharashtra/journal/a-line-on-an-earthen-ground`
- [x] `/state/maharashtra/journal/form-beneath-the-colour`
- [x] `/state/maharashtra/journal/where-the-border-changes`

### Manipur — 15 pages

**Overview**

- [x] `/state/manipur`

**crafts**

- [x] `/state/manipur/crafts/bamboo`
- [x] `/state/manipur/crafts/kauna`
- [x] `/state/manipur/crafts/longpi`
- [x] `/state/manipur/crafts/moirang`
- [x] `/state/manipur/crafts/wangkhei`

**products**

- [x] `/state/manipur/products/charcoal-burnished-decorative-vase`
- [x] `/state/manipur/products/ivory-floral-woven-textile`
- [x] `/state/manipur/products/ivory-red-border-woven-textile`
- [x] `/state/manipur/products/natural-kauna-woven-mat`
- [x] `/state/manipur/products/oval-bamboo-storage-basket`
- [x] `/state/manipur/products/rounded-kauna-tote-basket`

**journal**

- [x] `/state/manipur/journal/a-border-and-its-pointed-repeat`
- [x] `/state/manipur/journal/light-on-a-dark-curve`
- [x] `/state/manipur/journal/two-materials-two-woven-surfaces`

### Meghalaya — 15 pages

**Overview**

- [x] `/state/meghalaya`

**crafts**

- [x] `/state/meghalaya/crafts/basketry`
- [x] `/state/meghalaya/crafts/dakmanda`
- [x] `/state/meghalaya/crafts/khneng`
- [x] `/state/meghalaya/crafts/pottery`
- [x] `/state/meghalaya/crafts/ryndia`

**products**

- [x] `/state/meghalaya/products/black-stitch-border-textile`
- [x] `/state/meghalaya/products/charcoal-hand-shaped-decorative-vase`
- [x] `/state/meghalaya/products/ivory-green-edge-woven-shawl`
- [x] `/state/meghalaya/products/ochre-border-woven-stole`
- [x] `/state/meghalaya/products/oval-cane-and-bamboo-basket`
- [x] `/state/meghalaya/products/red-geometric-woven-wrap`

**journal**

- [x] `/state/meghalaya/journal/a-curve-shaped-by-hand`
- [x] `/state/meghalaya/journal/a-line-stitched-at-the-edge`
- [x] `/state/meghalaya/journal/the-texture-before-the-pattern`

### Mizoram — 15 pages

**Overview**

- [x] `/state/mizoram`

**crafts**

- [x] `/state/mizoram/crafts/bamboo`
- [x] `/state/mizoram/crafts/hmaram`
- [x] `/state/mizoram/crafts/ngotekherh`
- [x] `/state/mizoram/crafts/pawndum`
- [x] `/state/mizoram/crafts/puanchei`

**products**

- [x] `/state/mizoram/products/black-white-patterned-textile`
- [x] `/state/mizoram/products/bound-rim-bamboo-storage-basket`
- [x] `/state/mizoram/products/dark-multistripe-woven-textile`
- [x] `/state/mizoram/products/ivory-black-band-woven-textile`
- [x] `/state/mizoram/products/red-geometric-woven-textile`
- [x] `/state/mizoram/products/round-woven-bamboo-tray`

**journal**

- [x] `/state/mizoram/journal/contrast-in-a-woven-field`
- [x] `/state/mizoram/journal/reading-the-patterned-bands`
- [x] `/state/mizoram/journal/the-finish-at-the-rim`

### Nagaland — 16 pages

**Overview**

- [x] `/state/nagaland`

**crafts**

- [x] `/state/nagaland/crafts/basketry`
- [x] `/state/nagaland/crafts/beadwork`
- [x] `/state/nagaland/crafts/nettle`
- [x] `/state/nagaland/crafts/pottery`
- [x] `/state/nagaland/crafts/weave`
- [x] `/state/nagaland/crafts/wood`

**products**

- [x] `/state/nagaland/products/carved-line-wooden-box`
- [x] `/state/nagaland/products/earth-brown-decorative-clay-vase`
- [x] `/state/nagaland/products/earth-tone-beaded-necklace`
- [x] `/state/nagaland/products/natural-charcoal-edge-woven-stole`
- [x] `/state/nagaland/products/oval-bound-rim-bamboo-basket`
- [x] `/state/nagaland/products/red-charcoal-stripe-woven-shawl`

**journal**

- [x] `/state/nagaland/journal/a-pattern-built-from-small-pieces`
- [x] `/state/nagaland/journal/plant-fibre-to-woven-surface`
- [x] `/state/nagaland/journal/the-stripe-and-its-context`

### Odisha — 16 pages

**Overview**

- [x] `/state/odisha`

**crafts**

- [x] `/state/odisha/crafts/dhokra`
- [x] `/state/odisha/crafts/kotpad`
- [x] `/state/odisha/crafts/pattachitra`
- [x] `/state/odisha/crafts/pipili`
- [x] `/state/odisha/crafts/sambalpuri`
- [x] `/state/odisha/crafts/tarakasi`

**products**

- [x] `/state/odisha/products/dhokra-bird-sculpture`
- [x] `/state/odisha/products/kotpad-border-stole`
- [x] `/state/odisha/products/lotus-filigree-ornament`
- [x] `/state/odisha/products/lotus-garden-panel`
- [x] `/state/odisha/products/pipili-lotus-hanging`
- [x] `/state/odisha/products/sambalpuri-pattern-sari`

**journal**

- [x] `/state/odisha/journal/a-pattern-before-the-loom`
- [x] `/state/odisha/journal/cloth-in-layers`
- [x] `/state/odisha/journal/inside-a-painted-border`

### Puducherry — 16 pages

**Overview**

- [x] `/state/puducherry`

**crafts**

- [x] `/state/puducherry/crafts/ceramic`
- [x] `/state/puducherry/crafts/clay`
- [x] `/state/puducherry/crafts/mache`
- [x] `/state/puducherry/crafts/mat`
- [x] `/state/puducherry/crafts/paper`
- [x] `/state/puducherry/crafts/stitch`

**products**

- [x] `/state/puducherry/products/coastal-border-grass-mat`
- [x] `/state/puducherry/products/deckle-edge-stitched-notebook`
- [x] `/state/puducherry/products/floral-embroidered-cushion-cover`
- [x] `/state/puducherry/products/incised-terracotta-horse`
- [x] `/state/puducherry/products/painted-floral-bird`
- [x] `/state/puducherry/products/sea-teal-studio-vase`

**journal**

- [x] `/state/puducherry/journal/a-sheet-and-its-edges`
- [x] `/state/puducherry/journal/the-space-between-stitches`
- [x] `/state/puducherry/journal/the-warmth-of-fired-clay`

### Punjab — 16 pages

**Overview**

- [x] `/state/punjab`

**crafts**

- [x] `/state/punjab/crafts/durrie`
- [x] `/state/punjab/crafts/inlay`
- [x] `/state/punjab/crafts/jutti`
- [x] `/state/punjab/crafts/metal`
- [x] `/state/punjab/crafts/paranda`
- [x] `/state/punjab/crafts/phulkari`

**products**

- [x] `/state/punjab/products/burgundy-embroidered-jutti`
- [x] `/state/punjab/products/floral-inlay-keepsake-box`
- [x] `/state/punjab/products/hammered-copper-bowl`
- [x] `/state/punjab/products/indigo-stripe-durrie`
- [x] `/state/punjab/products/magenta-tassel-paranda`
- [x] `/state/punjab/products/phulkari-diamond-stole`

**journal**

- [x] `/state/punjab/journal/a-line-set-into-wood`
- [x] `/state/punjab/journal/how-stitch-direction-catches-light`
- [x] `/state/punjab/journal/reading-the-hammered-surface`

### Rajasthan — 16 pages

**Overview**

- [x] `/state/rajasthan`

**crafts**

- [x] `/state/rajasthan/crafts/bagru`
- [x] `/state/rajasthan/crafts/bandhani`
- [x] `/state/rajasthan/crafts/kota`
- [x] `/state/rajasthan/crafts/miniature`
- [x] `/state/rajasthan/crafts/pottery`
- [x] `/state/rajasthan/crafts/sanganer`

**products**

- [x] `/state/rajasthan/products/blue-floral-decorative-vase`
- [x] `/state/rajasthan/products/garden-birds-miniature-panel`
- [x] `/state/rajasthan/products/indigo-sprig-printed-stole`
- [x] `/state/rajasthan/products/ivory-checked-doria-textile`
- [x] `/state/rajasthan/products/ivory-floral-printed-cloth`
- [x] `/state/rajasthan/products/red-dotted-bandhani-stole`

**journal**

- [x] `/state/rajasthan/journal/a-garden-in-a-small-frame`
- [x] `/state/rajasthan/journal/one-dot-and-a-larger-pattern`
- [x] `/state/rajasthan/journal/the-colour-beneath-a-print`

### Sikkim — 15 pages

**Overview**

- [x] `/state/sikkim`

**crafts**

- [x] `/state/sikkim/crafts/bamboo`
- [x] `/state/sikkim/crafts/carpet`
- [x] `/state/sikkim/crafts/lepcha`
- [x] `/state/sikkim/crafts/paper`
- [x] `/state/sikkim/crafts/wood`

**products**

- [x] `/state/sikkim/products/blue-geometric-pile-carpet`
- [x] `/state/sikkim/products/deckle-edge-handmade-paper-set`
- [x] `/state/sikkim/products/fine-stripe-table-runner`
- [x] `/state/sikkim/products/fine-stripe-woven-stole`
- [x] `/state/sikkim/products/geometric-carved-keepsake-box`
- [x] `/state/sikkim/products/rounded-corner-bamboo-tray`

**journal**

- [x] `/state/sikkim/journal/a-pattern-with-a-raised-surface`
- [x] `/state/sikkim/journal/a-sheet-and-its-fibres`
- [x] `/state/sikkim/journal/between-the-coloured-stripes`

### Tamil Nadu — 16 pages

**Overview**

- [x] `/state/tamil-nadu`

**crafts**

- [x] `/state/tamil-nadu/crafts/bronze`
- [x] `/state/tamil-nadu/crafts/kanchi`
- [x] `/state/tamil-nadu/crafts/kottan`
- [x] `/state/tamil-nadu/crafts/mat`
- [x] `/state/tamil-nadu/crafts/painting`
- [x] `/state/tamil-nadu/crafts/toda`

**products**

- [x] `/state/tamil-nadu/products/cast-peacock-ornament`
- [x] `/state/tamil-nadu/products/crimson-edge-korai-mat`
- [x] `/state/tamil-nadu/products/crimson-woven-border-sari`
- [x] `/state/tamil-nadu/products/ganesha-relief-painting`
- [x] `/state/tamil-nadu/products/geometric-palm-leaf-basket`
- [x] `/state/tamil-nadu/products/ivory-counted-stitch-stole`

**journal**

- [x] `/state/tamil-nadu/journal/from-wax-model-to-cast-form`
- [x] `/state/tamil-nadu/journal/the-depth-of-a-painted-surface`
- [x] `/state/tamil-nadu/journal/the-work-at-a-woven-corner`

### Telangana — 16 pages

**Overview**

- [x] `/state/telangana`

**crafts**

- [x] `/state/telangana/crafts/cheriyal`
- [x] `/state/telangana/crafts/gadwal`
- [x] `/state/telangana/crafts/ikat`
- [x] `/state/telangana/crafts/metal`
- [x] `/state/telangana/crafts/narayanpet`
- [x] `/state/telangana/crafts/nirmal`

**products**

- [x] `/state/telangana/products/birds-and-blossoms-panel`
- [x] `/state/telangana/products/ochre-checked-sari`
- [x] `/state/telangana/products/plum-diamond-ikat-stole`
- [x] `/state/telangana/products/raised-floral-metal-plate`
- [x] `/state/telangana/products/teal-contrast-border-sari`
- [x] `/state/telangana/products/village-story-cloth-panel`

**journal**

- [x] `/state/telangana/journal/before-the-cloth-is-woven`
- [x] `/state/telangana/journal/light-on-a-raised-surface`
- [x] `/state/telangana/journal/reading-a-painted-sequence`

### Tripura — 15 pages

**Overview**

- [x] `/state/tripura`

**crafts**

- [x] `/state/tripura/crafts/basketry`
- [x] `/state/tripura/crafts/cane`
- [x] `/state/tripura/crafts/mat`
- [x] `/state/tripura/crafts/rignai`
- [x] `/state/tripura/crafts/risa`

**products**

- [x] `/state/tripura/products/fine-bamboo-table-mat`
- [x] `/state/tripura/products/maroon-patterned-woven-textile`
- [x] `/state/tripura/products/oval-bamboo-storage-basket`
- [x] `/state/tripura/products/red-border-woven-textile`
- [x] `/state/tripura/products/round-bamboo-table-tray`
- [x] `/state/tripura/products/small-woven-cane-stool`

**journal**

- [x] `/state/tripura/journal/a-mat-and-a-basket`
- [x] `/state/tripura/journal/a-narrow-cloth-a-patterned-edge`
- [x] `/state/tripura/journal/where-the-frame-meets-the-seat`

### Uttar Pradesh — 16 pages

**Overview**

- [x] `/state/uttar-pradesh`

**crafts**

- [x] `/state/uttar-pradesh/crafts/banarasi`
- [x] `/state/uttar-pradesh/crafts/brass`
- [x] `/state/uttar-pradesh/crafts/carpet`
- [x] `/state/uttar-pradesh/crafts/chikankari`
- [x] `/state/uttar-pradesh/crafts/khurja`
- [x] `/state/uttar-pradesh/crafts/terracotta`

**products**

- [x] `/state/uttar-pradesh/products/banarasi-floral-sari`
- [x] `/state/uttar-pradesh/products/bhadohi-floral-rug`
- [x] `/state/uttar-pradesh/products/chikankari-floral-stole`
- [x] `/state/uttar-pradesh/products/engraved-brass-vase`
- [x] `/state/uttar-pradesh/products/khurja-floral-bowl`
- [x] `/state/uttar-pradesh/products/terracotta-elephant`

**journal**

- [x] `/state/uttar-pradesh/journal/from-clay-to-painted-surface`
- [x] `/state/uttar-pradesh/journal/looking-closely-at-chikankari`
- [x] `/state/uttar-pradesh/journal/understanding-a-banarasi-border`

### Uttarakhand — 16 pages

**Overview**

- [x] `/state/uttarakhand`

**crafts**

- [x] `/state/uttarakhand/crafts/aipan`
- [x] `/state/uttarakhand/crafts/copper`
- [x] `/state/uttarakhand/crafts/likhai`
- [x] `/state/uttarakhand/crafts/nettle`
- [x] `/state/uttarakhand/crafts/ringal`
- [x] `/state/uttarakhand/crafts/thulma`

**products**

- [x] `/state/uttarakhand/products/aipan-floral-panel`
- [x] `/state/uttarakhand/products/hammered-copper-vase`
- [x] `/state/uttarakhand/products/likhai-floral-panel`
- [x] `/state/uttarakhand/products/nettle-woven-stole`
- [x] `/state/uttarakhand/products/ringal-everyday-basket`
- [x] `/state/uttarakhand/products/thulma-wool-blanket`

**journal**

- [x] `/state/uttarakhand/journal/how-a-ringal-basket-holds-its-shape`
- [x] `/state/uttarakhand/journal/looking-at-aipan`
- [x] `/state/uttarakhand/journal/reading-the-surface-of-wool`

### West Bengal — 16 pages

**Overview**

- [x] `/state/west-bengal`

**crafts**

- [x] `/state/west-bengal/crafts/baluchari`
- [x] `/state/west-bengal/crafts/dokra`
- [x] `/state/west-bengal/crafts/jamdani`
- [x] `/state/west-bengal/crafts/kantha`
- [x] `/state/west-bengal/crafts/patachitra`
- [x] `/state/west-bengal/crafts/terracotta`

**products**

- [x] `/state/west-bengal/products/dokra-bird-ornament`
- [x] `/state/west-bengal/products/indigo-narrative-sari`
- [x] `/state/west-bengal/products/jamdani-motif-stole`
- [x] `/state/west-bengal/products/kantha-garden-throw`
- [x] `/state/west-bengal/products/panchmura-horse`
- [x] `/state/west-bengal/products/river-story-scroll`

**journal**

- [x] `/state/west-bengal/journal/a-story-in-running-stitch`
- [x] `/state/west-bengal/journal/the-silhouette-of-bankura`
- [x] `/state/west-bengal/journal/when-a-scroll-tells-a-story`

## Verified batches

- Landing page: complete Hindi copy, branding, shared navigation, responsive and keyboard checks.
- Bihar overview: complete visible and accessible copy, nine craft cards, four reading previews, tourism/destinations and Hindi branding. Fourteen English/Hindi viewport checks passed; article identity, original artwork/palette, links and English restoration were preserved. All 25 linked detail pages are now complete as well; see the full Bihar batch below.

Completed means translation plus technical verification; the separate fluent editorial review task remains open.

- Bihar full batch: all 26 routes complete (1 overview, 9 craft collections, 12 products/paintings, 4 journal articles). Each page passed visible-copy, palette/link preservation, English restoration and seven viewport checks (182 checks total). Shopping preview, EUR selection, cart feedback, live 3D language switching and unsupported-WebGL fallback were also verified.

- Jammu & Kashmir full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 journal articles). All passed Hindi copy/English restoration, original palette/background/link preservation and 112 viewport checks. Currency/cart preview and live-gallery/fallback flows passed; the original Urdu phrase and its Hindi explanation were verified. Bihar’s 26 pages also passed a fresh regression run.

- West Bengal full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, English restoration, original palettes/link targets and gallery/cart flows passed. Bengali identity is retained with a Hindi explanation.

- Odisha full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/tourism labels, English restoration, original palettes/link targets and gallery/cart flows passed. The Odia identity line remains, with its explanation translated.

- Jharkhand full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, theme/link preservation and live-gallery/cart flows passed. The native सोहराय line is retained; Sohrai and Khovar keep their separate source contexts.

- Uttar Pradesh full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, theme/link preservation and live-gallery/cart flows passed. The original उत्तर प्रदेश की कारीगरी identity remains.

- Uttarakhand full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The native ऐपण identity remains.

- Himachal Pradesh full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The native चम्बा रुमाल identity remains, and Kullu/Kinnauri source distinctions are preserved.

- Madhya Pradesh full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The native गोंड कला identity remains; Chanderi/Maheshwari and Bagh/batik source distinctions are retained.

- Chhattisgarh full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The native Bastar identity and regional source descriptions remain.

- Punjab full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The original Punjabi identity remains, with a Hindi explanation.

- Haryana full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The native Haryana identity remains; mudha and peedha retain their separate source descriptions.

- Delhi full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The native Delhi identity and canonical NCT theme selection remain.

- Chandigarh full batch: all 12 routes complete (1 overview, 4 collections, 4 products, 3 articles); 84 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Punjabi identity, four-collection layout and original image sizes remain.

- Kerala full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Malayalam identity, Kasavu artwork and native-script font rule remain.

- Karnataka full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Kannada identity, regional artwork and distinct Kasuti/Lambani descriptions remain.

- Tamil Nadu full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Tamil identity, regional artwork and distinct craft contexts remain.

- Andhra Pradesh full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Telugu identity, Kalamkari artwork and pen/block tradition distinctions remain.

- Telangana full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Telugu identity, artwork and distinct weaving/painting/metalwork descriptions remain.

- Puducherry full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Tamil identity, coastal artwork and region label remain.

- Andaman & Nicobar full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The native Hindi identity, island artwork, access-information link and material-led descriptions remain.

- Lakshadweep full batch: all 13 routes complete (1 overview, 3 collections, 6 products, 3 articles); 91 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. The Malayalam identity, island artwork, permit-information link and coir/shell material distinctions remain.

- Rajasthan full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Native Hindi identity, regional artwork and the distinct printing/weaving/painting processes remain.

- Gujarat full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Gujarati identity, regional artwork and distinct craft processes/attribution limits remain.

- Maharashtra full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Marathi identity, regional artwork, source craft contexts and attribution limits remain.

- Goa full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Konkani identity, artwork, region labels and internal/external visitor-link handling remain.

- Dadra & Nagar Haveli full batch: all 9 routes complete (1 overview, 2 collections, 3 products, 3 articles); 63 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Native identity, artwork, canonical identifiers and Daman & Diu companion links remain.

- Daman & Diu full batch: all 7 routes complete (1 overview, 1 collection, 3 products, 2 articles); 49 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Gujarati identity, artwork, weave-specific labels and Dadra & Nagar Haveli companion links remain.

- Assam full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Assamese identity, artwork, source craft contexts and attribution limits remain.

- Meghalaya full batch: all 15 routes complete (1 overview, 5 collections, 6 products, 3 articles); 105 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Khasi/Jaintia/Garo labels translate with the page; source cultural contexts and artwork remain.

- Arunachal Pradesh full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Introductory identity text translates with the page; source community distinctions, canonical identifiers and artwork remain.

- Nagaland full batch: all 16 routes complete (1 overview, 6 collections, 6 products, 3 articles); 112 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Introductory text translates with the page; community contexts, contemporary-design attribution limits and artwork remain.

- Manipur full batch: all 15 routes complete (1 overview, 5 collections, 6 products, 3 articles); 105 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Introductory text translates with the page; source community/material distinctions and artwork remain.

- Mizoram full batch: all 15 routes complete (1 overview, 5 collections, 6 products, 3 articles); 105 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Introductory text translates with the page; named textile contexts, attribution limits and artwork remain.

- Tripura full batch: all 15 routes complete (1 overview, 5 collections, 6 products, 3 articles); 105 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Introductory text translates with the page; Risa/Rignai cultural contexts, material distinctions and artwork remain.

- Sikkim full batch: all 15 routes complete (1 overview, 5 collections, 6 products, 3 articles); 105 responsive checks, Hindi image alternatives/visitor labels, English restoration, original theme/link comparisons and live-gallery/cart flows passed. Introductory text translates with the page; named-tradition limits, material distinctions and artwork remain.

- Explore India: complete in-place Hindi interface, all 36 regional previews, state names/groups, craft highlights, captions, image alternatives, D3 labels and accessibility text. 3D/D3 state, selection and original URLs are retained. Responsive and fallback checks are recorded in `docs/audit/EXPLORE_ATLAS.md`.

- Crafts, cart and login: complete in-place Hindi body copy and interactions; 200 craft cards, 214 catalogue products in cart, bilingual craft search, image zoom, all three sign-in methods, validation and honest account-preview results checked. Signup remains English pending its separate batch.

- Signup: Hindi shell, first/last-name labels and validation, password guidance/strength/length errors, email-link/mobile methods, optional updates, backdrop captions and personalized preview results complete. All three methods, 36 responsive cases, retained fields/errors/preferences, focus/reset and five backdrop scenes checked.

## Definition of done

- Main copy, data-driven names/descriptions and accessible labels translated; authentic regional phrases retain their language tags.
- Empty/error/loading/validation states checked where applicable.
- English remains available; language changes retain the page URL, anchors and user state.
- Original artwork, regional palette and responsive layout checked at 320, 390, 768, 1024 and 1440 px, including long Hindi text.
- Coverage, strict TypeScript, zero-warning lint and isolated production build pass.
- Mark only the verified route above, then update the progress totals and state table. A translated overview does not complete its linked detail pages.
