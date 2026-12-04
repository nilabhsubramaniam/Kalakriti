# Hindi rollout — homepage, Bihar, Jammu & Kashmir and West Bengal

Implemented 2026-12-04. Scope is intentionally limited to one additional language: Hindi.

## Behaviour

A standalone navbar language dropdown shows the selected English / हिन्दी label with a Lucide chevron and contains English / हिन्दी buttons, a selected-state indicator, and a note explaining that Hindi currently covers the homepage, Bihar, Jammu & Kashmir, West Bengal and shared navigation. Language selection is separate from the state directory. Selection changes React context and local rendered copy. It does not navigate, change URLs, replace history, reload, or change the selected region. The state disclosure retains its original States label (राज्य in Hindi). On phones, the second row groups search, language, crafts and Explore India; the top row retains brand and utility actions.

`components/language/LanguageProvider.tsx` saves the explicit choice under `kalakriti-home-language-v1`; it ignores the removed implementation's storage key. Blocked storage keeps selection usable for the current session. Refresh restores the choice after hydration without a redirect. With JavaScript disabled, the original English homepage content remains server rendered; language selection requires JavaScript.

The homepage, 36 regional story cards, eight textile studies, story-rail controls, navbar, search and shared footer labels have Hindi copy. Search matches original names and translated state/craft names. Authentic cultural lines in other Indian scripts retain their language tags. Brand artwork stays unchanged. All 26 Bihar, 16 Jammu & Kashmir and 16 West Bengal page bodies are translated. Other state pages, accounts and cart bodies stay pending on the [page checklist](../HINDI_TRANSLATION_TODO.md). Only the cart link's accessible name is translated as shared navigation.

## Implementation boundaries

- `app/layout.tsx` retains its original server-rendered `<html lang="en">`, font declarations and body structure. The context provider adds no DOM wrapper.
- `app/page.tsx` uses `HomeSurface` for its existing root div and small reactive text/image components. English and Hindi copy share the same nodes, links and image sources.
- Hindi language tags and typography are scoped to the homepage, navbar and footer. No root font variables, regional palette slots or state-page components are changed.
- `lib/language/navigation.ts` contains explicit shared Hindi labels and cultural names used by the menu/search. `lib/language/homepage.ts` holds server-only homepage copy. There are no locale JSON files, duplicated English dictionaries, Maithili dictionaries, locale routes, translation APIs, middleware or new dependencies.
- Only rendered English/Hindi text crosses the server boundary. `scripts/check-hindi.mjs` checks literal coverage, nonempty Hindi copy and interpolation placeholders. The server copy helper rejects missing English-source translations during the build, including data-driven values in every homepage story; browser checks inspect the actual translated cards.

The Hindi wording is an editorial first pass and needs fluent review before production publication. Additional languages and regional detail copy are future batches, not enabled features.

## Verification

Run `node scripts/check-hindi.mjs`, the existing strict TypeScript/lint checks and an isolated production build. Check English/Hindi at 320, 390, 641, 650, 768, 1024, 1281 and 1440 px. Verify exact URLs and original heading/image node identity during selection, persistence without redirects, and unchanged state-page body markup, heading typography, geometry and palette after navigation. Verified: all 568 pages remain static; TypeScript and zero-warning lint pass. Forty viewport checks passed across the homepage in both languages and Bihar, Gujarat and Kerala in Hindi navigation mode. State-page body markup, heading font/size/geometry and theme colours stayed unchanged. No Latin body copy remained in the Hindi homepage scan. Hindi search returned the original `/state/bihar` URL; keyboard Escape restored menu focus. Mobile/desktop screenshots were compared. Translation selection kept the original heading and image nodes, exact URL and document lifetime; refresh restored the preference without redirects.

Standalone dropdown verification: the 40 viewport/state-preservation checks pass with the independent trigger. Six additional viewport checks, including 641 × 320 landscape, verify dropdown bounds and 44px choices. Actual pointer interactions confirm states/language dismiss one another; ArrowDown enters the selected choice and Escape restores trigger focus. The state directory contains no language selector.

## Landing-page Hindi branding

When Hindi is selected on `/`, the header and footer now show the approved emblem alongside live Devanagari text: **कलाकृति** and **शिल्प · संस्कृति · समुदाय**. `components/language/HindiBrand.tsx` shares the wording and markup. The wordmark uses the existing self-hosted Devanagari font; no raster image text is rewritten or new artwork generated. English selection restores the original lockup. All Bihar routes now share the Hindi branding; other untranslated routes retain their existing branding, matching the page-by-page rollout boundary. Header/footer link semantics and the accessible brand name are preserved.

Branding verification: 14 English/Hindi checks at 320, 390, 641, 650, 768, 1024 and 1440 px passed. Header actions and wordmark remain within bounds; both header/footer emblems load. English mode restores both original logo assets, Hindi selection preserves the URL, and Bihar/Gujarat retain their existing branding. Mobile and desktop header/footer screenshots were reviewed. TypeScript, zero-warning lint, Hindi coverage and the 568-page static production build pass.

Language trigger clarification: the mixed-script translation icon was removed. English is the initial default; the current language is always visible, including on mobile, and the active dropdown choice stays highlighted. The existing saved manual preference takes precedence on later visits. Location-based selection is future work; no location request or automatic language detection has been added.

Text-trigger verification: 16 English/Hindi checks across 320, 360, 390, 641, 650, 768, 1024 and 1440 px passed with the current language label visible and controls in bounds. English is highlighted and receives focus via ArrowDown on a fresh visit; Escape restores trigger focus. Choosing Hindi persists on reload without URL changes. Mobile screenshots confirm the old translation glyph is absent. TypeScript, zero-warning lint, coverage and the 568-page static build pass.

## Bihar overview batch

`/state/bihar` now translates its section menu, hero, nine craft cards, four article previews, making links, tourism cards, destinations, accessible labels and image alternatives. The existing article, theme slots, artwork, anchors and outbound tourism links remain. Hindi typography is scoped to that article, and its header/footer use the Hindi wordmark. English remains available on the same URL. `lib/language/bihar.tsx` is server-only and rejects missing rendered translations at build time. Detail pages are not marked complete merely because this overview links to them. The full inventory and verified completion counters live in [HINDI_TRANSLATION_TODO.md](../HINDI_TRANSLATION_TODO.md).

Bihar verification: 14 English/Hindi checks at 320, 390, 641, 650, 768, 1024 and 1440 px passed. The Hindi overview has no remaining visible Latin copy; all image alternatives and tourism-link labels are Hindi. Nine craft cards, four reading previews and three tourism cards retain their canonical targets and original palette/background. Switching languages preserves the article node and URL and restores the English heading. Actual collection navigation still reaches `/state/bihar/crafts/madhubani`, which was checked as part of the subsequent complete Bihar batch. That overview milestone completed the first 2 page tasks; the current full-batch total is recorded below.

## Complete Bihar batch

All 26 Bihar routes are complete: overview + nine craft collections + 12 product/painting details + four journal articles. Server-only `bihar-details.ts` supplies long copy, product names/specifications, district notes and article bodies. Missing rendered copy still fails the build. Shared product/gallery/select controls opt into Hindi only on Bihar paths, preserving English content elsewhere. Product IDs, currency markets, cart state, image crops and renderer lifecycle are unchanged; page language changes do not recreate the live 3D canvas. The language selector's scope note now includes Bihar pages.

Verified all 26 pages with English restoration, no visible English body copy apart from currency codes, stable article nodes, original themes/backgrounds, unchanged link targets, and 182 viewport checks at 320/390/641/650/768/1024/1440 px. Kerala and Gujarat product bodies remain unchanged when navigation language switches. Functional checks passed for Hindi market options, EUR prices, cart feedback, language changes retaining the active 3D canvas/angle, and Hindi image fallback with WebGL deliberately unavailable. Craft/product/journal screenshots were reviewed at 390 and 1440 px. The isolated build remains 568 static work items; coverage, TypeScript and zero-warning lint pass. The checklist is now **27/565** complete, including the landing page. Fluent copy review and browser-title/search metadata work remain separately tracked.

## Jammu & Kashmir batch

All 16 routes are translated: overview, six craft collections, six products and three articles. `jammu-kashmir.ts` holds server-only regional copy; `jammu-kashmir-copy.tsx` supplies English/Hindi pairs and rejects missing copy at build time. The shared product renderer selects the correct namespace. `regions.ts` lists only the two published regional batches; `useRegionalLanguage` scopes shopping, gallery and select controls to those routes. This replaces the Bihar-only hook name without changing Bihar behaviour. Branding extends to Jammu & Kashmir; other regions remain unchanged.

The original Urdu دستکاری line remains tagged Urdu/RTL, with a properly tagged Hindi explanation in Hindi mode. Lake-blue/rose/sage colours, paisley backgrounds, artwork, district distinctions, outbound links and price-market IDs remain unchanged. Typography is scoped only to `.kk-jk-journal[lang=hi]`. No locale routes, translation APIs, new fonts or dependencies were added.

Verified all 16 pages for no untranslated visible body text (currency codes excepted), English restoration, stable page identity and unchanged theme/link targets, with 112 viewport checks at 320/390/641/650/768/1024/1440 px. Hindi market/EUR/cart flows passed; the live 3D canvas and angle survive language changes, and unavailable WebGL retains a Hindi image fallback. Overview, collection, product and journal screenshots were reviewed. All 26 Bihar routes passed another 182-check regression run; Kerala/Gujarat product bodies remain unchanged. Coverage, TypeScript, zero-warning lint and the 568-item static build pass. Current checklist progress: **43/565**, with both regional batches fully checked.

## West Bengal batch and logo sizing

All 16 West Bengal routes are translated in place: overview, six craft collections, six products and three articles. `west-bengal.ts` and its strict server copy helper supply the region's own text and image alternatives. The Bengali identity line remains in its original language with a Hindi explanation. Kantha/terracotta backgrounds, art, prices, IDs, canonical links and regional palettes remain unchanged. Hindi typography is scoped to `.kk-wb-journal[lang=hi]`. Shared gallery/market controls and Hindi branding opt in through the published-region list.

All 16 pages passed Hindi text scanning, English restoration and 112 viewport checks, with original themes/link targets intact. Market selection, EUR previews, cart feedback, live 3D angle/canvas preservation and unsupported-WebGL fallback passed. Updated progress is **59/565**.

The Hindi brand previously used smaller emblem/text dimensions. Its responsive lockup now follows the English asset aspect ratio, with proportionally sized text inside a CSS inline-size container. Header desktop/tablet and footer frame widths/heights match the English versions; mobile uses the same 36px emblem with the translated tagline retained. Nine viewport comparisons at 320/390/641/650/768/901/1024/1200/1440 px check actual frame dimensions, text glyph bounds, header height and overflow. At 1440px both header lockups are approximately 236 × 80px (within 0.2px in the measured build). The compact mobile frames match at approximately 123 × 36px, with the Hindi tagline retained. Image `sizes` matches the enlarged emblem to keep it sharp. Original English styling and assets remain untouched.
