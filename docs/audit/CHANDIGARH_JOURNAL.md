# Chandigarh regional chapter and Hindi localization

Verified 2026-12-05 against the current source and isolated production build.

## Existing structure

`components/state/ChandigarhJournal.tsx` renders the overview at `/state/chandigarh` using `lib/states/chandigarh.ts` and `stateThemeVars`. Four collections introduce Phulkari, Kishangarh pottery, cane weaving/furniture and original contemporary mosaic. Four product routes use the shared `components/product/ProductDetail.tsx`; four craft routes and three journal routes use their existing regional templates. The existing overview and craft cards retain their 580px desktop image-sizing declarations and two-column presentation. No map or canonical regional data changed.

The existing Punjabi identity, regional artwork, furniture/design context, tourism targets, product identifiers and preview prices remain. Contemporary designs are not presented as historic designer originals. The mosaic is a separate original composition rather than a copy of Rock Garden artwork. Existing illustration provenance is recorded in [CHANDIGARH_IMAGE_PROMPTS.json](CHANDIGARH_IMAGE_PROMPTS.json); this translation batch adds no images.

## Hindi behavior

All 12 routes support in-place English/Hindi switching through `lib/language/chandigarh.ts` and its strict server copy helper. Full craft histories/processes, article bodies, product names/specifications, image alternatives and visitor-link labels are paired. The native Gurmukhi line remains tagged Punjabi, with a Hindi explanation. The four-collection headings remain accurate in both languages. The published-region registry enables existing Hindi branding and shared market/cart/gallery controls. Typography is scoped to Chandigarh Hindi articles; the native-script font rule is retained. No language routes, redirects, dependencies, fonts, theme slots or gallery lifecycle changes were introduced.

## Verification

All 12 routes passed Hindi scans and English restoration, stable article identity, original theme/link comparisons, console-error checks and 84 responsive checks at 320/390/641/650/768/1024/1440px. Punjabi identity, Hindi image alternatives, visitor labels, EUR/cart previews, live 3D canvas/angle continuity and unavailable-WebGL fallback passed. Actual primary-button contrast remains at least 4.5:1 and touch height at least 44px, with headings fitting at five widths in both languages. Coverage, TypeScript, zero-warning lint and the 568-item isolated production build pass. Local checks do not replace fluent editorial review or a full accessibility audit; translated metadata remains separately pending.

Final regression checks passed on 52 representative pages from the thirteen earlier regional batches (364 viewport checks); untranslated Kerala/Gujarat product bodies remain unchanged when shared navigation language switches.
