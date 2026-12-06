# Navbar menu repair

Implemented locally on 23 November 2026. No branch, commit, push or deployment is included.

## Problems verified before the change

- The desktop directory used large grid rows, leaving empty space beneath shorter region groups and requiring scrolling to reach the last entries. Names were small and craft labels frequently truncated.
- On phones the expanded directory rendered all 36 links in a long sheet (2,242px of scroll content at 320/390px in the test viewport).
- The wrapper’s blur handler treated a null focus destination as leaving the menu; non-focusable interior areas and scrollbar interactions could dismiss the disclosure.
- At 641px the header search extended to approximately x=651px, even though document overflow measurements alone did not flag it.
- Fixed-position menu offsets were displaced from the header edge by its border/containing block.

## Implementation

`components/layout/TopNav.tsx` retains ordinary navigation links and the existing 36-region registry. Desktop uses a compact column directory; phones use seven expandable region groups with the current region’s group open by default. Hidden lists retain their links in the DOM but are removed from focus and accessibility navigation by `hidden`.

The disclosure now follows its trigger in keyboard order. Arrow Down opens it and focuses its first visible control; Escape closes it and returns focus. Pointer actions outside and focus moving to another control dismiss it, while clicking non-focusable content inside does not. Match-media and document listeners clean up on unmount. This remains a disclosure navigation, not an ARIA application menu or modal dialog.

A labelled CSS section in `app/globals.css` anchors the panel to the navbar, uses the registered theme tokens, increases name readability, hides redundant truncated craft subtitles, and provides 44px interactive targets. Compact search widths fix the 641–650px edge case; search input text is 16px. The main links, account/cart actions, regional themes and route behaviour are retained.

No dependency, backend, CSP, map, account form or catalogue change is introduced.

## Validation

- TypeScript and strict lint pass with zero warnings; isolated production build passes with 567 static outputs. No dependency or route count change.
- Actual headless Chrome checks pass on home, Bihar and login at 320, 390, 641, 650, 768, 1024 and 1440px: panel aligned to the header, no horizontal overflow, search inside the viewport, 16px search input, and 44px state-link targets.
- All 36 chapter links are reachable through the seven mobile groups. The current region’s group opens by default. Sikkim navigation and active-link marking pass.
- Clicking headings keeps the disclosure open. Arrow Down opens/focuses the menu; Tab enters the menu directly; Escape closes it and restores trigger focus. Moving focus outside, focusing search and clicking outside dismiss it.
- At 390 × 667, the panel scrolls within the viewport without scrolling the page behind it.
- Home/phone default menu scroll content drops from 2,242px to 834px; desktop content at 1440px drops from 1,056px to 744px. Mobile uses collapsed groups, so these are default-view comparisons rather than simultaneous visibility of all state links.
- Sampled state-name, label and heading text contrast against computed menu backgrounds has a minimum of 14.71:1 across the tested home, Bihar and login themes. Decorative motif colours are excluded; comprehensive accessibility certification is not claimed.
- Before/after captures at 320, 768 and 1440px were inspected. No runtime exceptions were reported. The normal development server remains available on port 3000.

## Navigation order — 28 November 2026

The desktop header now follows: primary page links → search → Explore India → States → cart → account. Regional chapter links retain their existing labels and destinations. DOM order matches the desktop visual and keyboard order.

On phones, the 124px header keeps the brand and menu/cart/account actions above search and Explore India. The profile action is now directly available below 768px as well. The compact brand leaves room for three 44px controls at 320px. From 641–767px the logo and search widths are reduced to accommodate the profile action. Primary page links remain available inside the menu whenever the full navigation row is hidden, including 901–1280px (previously the links disappeared in that range).

Validation: TypeScript and strict ESLint pass. Headless Chrome checks cover home, Explore, Bihar and Assam at 320, 390, 640, 641, 650, 768, 1024, 1280, 1281 and 1440px. Checks include bounds, 44px utility controls and compact-menu page-link visibility. Screenshots at 390 and 1440px were inspected. The isolated production build retains 567 static outputs.

## Expandable search — 28 November 2026

`components/layout/CraftSearch.tsx` now renders a 44px search trigger in the established navigation order. Clicking it opens a themed panel below the fixed header and focuses a 16px search input. The panel does not change header height or displace adjacent actions. It uses the existing craft/region registry search and links.

A Lucide X button, labelled “Clear search”, appears only when text is present. It clears the whole query, removes stale suggestions and returns focus to the input. The browser's duplicate native cancel icon is hidden. Escape closes the panel and restores trigger focus; outside pointer/focus and route changes also dismiss it. Closing and reopening preserves the query until it is cleared or a result is followed. The panel width is limited to the viewport and its contents scroll on short screens.

TypeScript and strict lint pass. Browser checks cover home, Explore and Bihar at 320, 390, 641, 768, 1024 and 1440px for panel bounds, input focus, filtering, conditional 44px clear controls, complete clearing and Escape focus restoration. The isolated production build remains static.

## Direct craft access — 28 November 2026

A dedicated “Crafts” action now links to `/crafts` on all routes, independently of regional chapter links. It appears before search on desktop and between search and Explore India in the phone header's second row. The mobile grid retains the fixed 124px header and 44px cart/profile/menu controls. “Traditions” returns to `/#collections`, so the homepage section and cross-state craft shop have distinct destinations. Actual viewport checks include 320, 390, 641, 650, 768, 1024, 1281 and 1440px; no action extends beyond the viewport.

## Contextual navigation icons — 30 November 2026

Generic tilted `ArrowUpRight` icons are replaced across the interface using the existing Lucide library: `Map` for Explore/Discover India and account-page exploration, `MapPin` for state links, `Eye` for product details, `Box` for the detail/3D destination, `BookOpen` for regional stories, and `ArrowRight` for ordinary internal navigation and search results. This includes navbar/menu actions, homepage traditions, regional discovery, craft cards/zoom and the existing featured collection component. Real external visitor-information links retain Lucide's meaningful `ExternalLink` indicator. Labels, destinations, focus behaviour and target sizes are preserved. No new icon package, font, custom drawing or external origin is introduced.

Icon validation: TypeScript, strict lint and the isolated production build pass. Actual Chrome checks cover home, crafts, Explore, login and Bihar at 320, 390, 768, 1024 and 1440px: no horizontal overflow, correct navbar map icon, no `ArrowUpRight` icons, preserved Explore target height, and correct product/state/story/3D icons. No runtime exceptions were reported.

## Hindi homepage pilot — 2026-12-04

The existing menu now includes English / हिन्दी selection without adding a header action or language routes. Its desktop trigger is labelled Menu. Selection updates shared navigation in place and returns focus to the trigger; state links keep their original hrefs and regional colours. The menu identifies the limited homepage/navigation scope. See [Hindi pilot](HINDI_PILOT.md).

### Separate language dropdown — 2026-12-04

Language selection now has its own Lucide Languages trigger beside search. It is removed from the state directory, whose desktop label is restored to States / राज्य. The language disclosure supports native Enter/Space opening, ArrowDown into choices, Escape/focus restoration and outside dismissal. Only one of the language, state and search disclosures stays open while moving focus among their triggers. The responsive discovery row keeps all four actions accessible on phones. This supersedes the pilot's initial Menu label and embedded selector placement.

### Explicit language label — 2026-12-04

The language trigger now displays English / हिन्दी with a Lucide chevron, replacing the mixed-script Languages icon. The selected label remains visible at every width; the current choice keeps its check and background highlight. English is the default until a saved manual choice exists. On 320px phones, Explore India retains its labelled map icon to leave room for the full language name and touch targets. Location-based selection has not been implemented.

The completed Odisha Hindi batch now opts into the existing in-place language controls and Hindi branding through `lib/language/regions.ts`; regional menu destinations, footer artwork and native farewell remain unchanged. The selector scope note includes Odisha.

The completed Jharkhand Hindi batch now opts into the existing language controls and Hindi brand via the published-region registry; destinations, native footer farewell and regional artwork remain unchanged. The selector scope note includes Jharkhand.

The completed Uttar Pradesh Hindi batch opts into the existing language controls and Hindi brand through `lib/language/regions.ts`. The selector scope note includes Uttar Pradesh; menu destinations, regional footer artwork and native farewell remain unchanged.

The completed Uttarakhand Hindi batch opts into the existing language controls and Hindi brand via `lib/language/regions.ts`. The selector scope note includes Uttarakhand; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Himachal Pradesh Hindi batch opts into the existing language controls and Hindi brand via `lib/language/regions.ts`. The selector scope note includes Himachal Pradesh; menu destinations, regional footer artwork and native farewell remain unchanged.

The completed Madhya Pradesh Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Madhya Pradesh; menu destinations, regional footer artwork and native farewell remain unchanged.

The completed Chhattisgarh Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Chhattisgarh; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Punjab Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Punjab; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Haryana Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Haryana; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Delhi Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Delhi; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Chandigarh Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Chandigarh; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Kerala Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Kerala; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Karnataka Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Karnataka; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Tamil Nadu Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Tamil Nadu; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Andhra Pradesh Hindi batch opts into existing language controls and Hindi branding via `lib/language/regions.ts`. The selector scope note includes Andhra Pradesh; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Telangana Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Telangana; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Puducherry Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Puducherry; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Andaman & Nicobar Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes the islands; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Lakshadweep Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Lakshadweep; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Rajasthan Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Rajasthan; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Gujarat Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Gujarat; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Maharashtra Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Maharashtra; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Goa Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Goa; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Dadra & Nagar Haveli Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes the region; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Daman & Diu Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes the region; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Assam Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Assam; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Meghalaya Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Meghalaya; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Arunachal Pradesh Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes the region; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Nagaland Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Nagaland; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Manipur Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Manipur; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Mizoram Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Mizoram; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Tripura Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Tripura; menu destinations, native farewell and regional footer artwork remain unchanged.

The completed Sikkim Hindi batch opts into existing language controls and Hindi branding through `lib/language/regions.ts`. The selector scope note includes Sikkim; menu destinations, native farewell and regional footer artwork remain unchanged. All 36 regional entries now support Hindi page bodies; remaining general pages are tracked separately.

The completed Explore India Hindi batch adds `/explore` to the existing Hindi-brand scope and selector availability note. Original menu destinations, regional footer artwork and native farewell remain unchanged.

## Language menu simplification — 2026-12-06

Removed the availability/scope note from the language menu in both languages. The heading, language options, selected indicator and interaction behavior remain. Earlier batch notes above describe the historical rollout.

The completed crafts/cart/login Hindi batch adds these three paths to existing Hindi-brand scope through `isHindiGeneralPath`. English branding, menu destinations, native farewells and language-menu simplicity remain. Signup remains outside this body/branding scope until its own batch.

Signup now joins the published general-page Hindi-brand scope through `isHindiGeneralPath`. It uses the existing Hindi wordmark and tagline; no menu destination, footer artwork or language-menu availability text was added.
