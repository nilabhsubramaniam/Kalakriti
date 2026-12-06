# Footer languages

Implemented 30 November 2026.

## Farewell behaviour

`lib/states/footerContent.ts` contains short farewell equivalents for the page languages already configured in `lib/states/journalTheme.ts`: Maithili, Hindi, Urdu, Bengali, Assamese, Gujarati, Marathi, Punjabi, Tamil, Telugu, Kannada, Malayalam, Odia, Konkani and English.

`components/layout/SiteFooter.tsx` selects the farewell by the current regional page's language, including nested craft/product/journal routes. Urdu uses `dir="rtl"`; every phrase has its own language tag. The English duplicate is removed from non-English farewells. Bihar and non-regional pages retain the existing Maithili identity. Existing regional chapters configured in English retain English; the change does not assign one community language to a multilingual state or change the page's language metadata. An unrecognised language falls back to correctly tagged English.

Goa uses the Roman-script Konkani phrase “Borem tor, mellum ia” (`kok-Latn`), as recorded in [Local Goan's local guide](https://localgoan.com/local-guide/). Other entries are concise, idiomatic editorial farewell equivalents rather than literal word-for-word renderings of the English clause.

## Presentation and scope

Farewells retain the existing footer design with readable regional text colours, language tags, wrapping and isolated bidirectional text. Explore shares the localized footer. Account pages retain their existing compact footer. The previously added Rigveda verse has been removed at the user's request, including its component, text data and styles.

## Validation

TypeScript, strict ESLint and isolated static production build pass. The localization was checked across all 36 regional pages, including Urdu RTL and narrow layouts. Following removal of the verse, browser checks cover public, regional and account routes at 320, 390, 768, 1024 and 1440px for absent verse content, retained farewells and no horizontal overflow. No dependencies, external resources, account submission, cart or map implementation changes are introduced.

## Hindi homepage/navigation pilot — 2026-12-04

When Hindi is explicitly selected, shared footer labels and the farewell use Hindi. English mode retains the original regional farewell behaviour. Footer palette slots, art and original-script regional identity remain unchanged; the selected-language styling is local to the footer. See [Hindi pilot](HINDI_PILOT.md).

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

The completed crafts/cart/login Hindi batch adds these three paths to existing Hindi-brand scope through `isHindiGeneralPath`. English branding, menu destinations, native farewells and language-menu simplicity remain. Signup remains outside this body/branding scope until its own batch.

Signup now joins the published general-page Hindi-brand scope through `isHindiGeneralPath`. It uses the existing Hindi wordmark and tagline; no menu destination, footer artwork or language-menu availability text was added.
