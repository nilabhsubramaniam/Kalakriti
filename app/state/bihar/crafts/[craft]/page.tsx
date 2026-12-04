import { productHref } from '@/lib/commerce/productDetails';
import { MarketSelector, ProductPurchase } from '@/components/commerce/ShopControls';
import type { Metadata } from 'next';
import { HomeImage as Image } from '@/components/language/HomeCopy';
import { TranslatedArticle, LanguageNav, LanguageLinkLabel } from '@/components/language/TranslatedArticle';
import { copy, hindi, sentence } from '@/lib/language/bihar';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { bihar } from '@/lib/states/bihar';
import { biharCraftHref } from '@/lib/states/biharNavigation';
import { stateThemeVars } from '@/lib/states/theme';

export const dynamicParams = false;

export function generateStaticParams() {
  return (bihar.crafts ?? []).map(craft => ({ craft: craft.id }));
}

export function generateMetadata({ params }: { params: { craft: string } }): Metadata {
  const craft = bihar.crafts?.find(item => item.id === params.craft);
  return craft ? { title: `${craft.name} · ${craft.district}, Bihar | Kalakriti`, description: craft.hook } : {};
}

export default function BiharCraftPage({ params }: { params: { craft: string } }) {
  const craft = bihar.crafts?.find(item => item.id === params.craft);
  if (!craft) notFound();
  const works = bihar.products?.filter(work => work.craft === craft.id) ?? [];
  const districts = bihar.districts?.filter(district => district.crafts.includes(craft.id)) ?? [];
  const paintingIds = ['madhubani', 'manjusha', 'tikuli'];
  const related = (bihar.crafts ?? []).filter(item => item.id !== craft.id && (paintingIds.includes(craft.id) ? paintingIds.includes(item.id) : item.district === craft.district));
  const alternatives = related.length ? related : (bihar.crafts ?? []).filter(item => item.id !== craft.id).slice(0, 3);

  return <TranslatedArticle className="kk-bihar-journal kk-bj-detail-page" data-state="bihar" style={stateThemeVars('Bihar')}>
    <LanguageNav className="kk-bj-nav" aria-label="Collection navigation" hindiLabel="संग्रह के अनुभाग"><div><Link href="/state/bihar#crafts">{copy("Bihar collections")}</Link><a href="#collection">{copy("The collection")}</a><a href="#about-craft">{copy("About the craft")}</a><a href="#process">{copy("The process")}</a></div></LanguageNav>
    <header className="kk-bj-section kk-bj-collection-hero">
      <div className="kk-bj-hero-copy"><p className="kk-bj-eyebrow">{copy(craft.district)} {' '}{copy("· Bihar")}</p><h1>{copy(craft.name)}</h1>{craft.native && <p className="kk-bj-native" lang="hi">{craft.native}</p>}<p className="kk-bj-intro">{copy(craft.hook)}</p><div className="kk-bj-actions"><a className="kk-bj-button" href="#collection">{copy("Browse the collection")}</a><a className="kk-bj-text-link" href="#about-craft">{sentence('About {craft}', { craft: craft.name })}</a></div></div>
      {craft.image && <figure className="kk-bj-hero-art"><Image src={craft.image.src} alt={craft.image.alt} hindiAlt={hindi(craft.image.alt)} width={craft.image.width} height={craft.image.height} priority sizes="(min-width: 901px) 520px, 100vw" /></figure>}
    </header>

    <section className="kk-bj-section" id="collection" aria-labelledby="collection-title"><header className="kk-bj-heading"><p className="kk-bj-eyebrow">{copy("The collection")}</p><h2 id="collection-title">{sentence('{craft}, in different forms.', { craft: craft.name })}</h2><p>{copy("Discover the work and the district behind it.")}</p></header><MarketSelector /><div className="kk-bj-work-grid">{works.map(work => <article className="kk-bj-work" key={work.id} id={work.id}>
      {work.image && <div className="kk-bj-work-image">{productHref(work.id) ? <LanguageLinkLabel href={productHref(work.id)!} english={`View ${work.name} details`} hindi={hindi(work.name) + " का विवरण देखें"}><Image src={work.image.src} alt={work.image.alt} hindiAlt={hindi(work.image.alt)} fill sizes="(min-width: 901px) 370px, (min-width: 641px) 45vw, 100vw" /></LanguageLinkLabel> : <Image src={work.image.src} alt={work.image.alt} hindiAlt={hindi(work.image.alt)} fill sizes="(min-width: 901px) 370px, (min-width: 641px) 45vw, 100vw" />}</div>}
      <div><p className="kk-bj-eyebrow">{copy(craft.district)} {' '}{copy("· Bihar")}</p><h3>{productHref(work.id) ? <Link href={productHref(work.id)!}>{copy(work.name)}</Link> : copy(work.name)}</h3><p>{copy(work.blurb)}</p>{productHref(work.id) && <Link className="kk-bj-text-link" href={productHref(work.id)!}>{copy("View details")}</Link>}<ProductPurchase productId={work.id} /></div>
    </article>)}</div></section>

    <section className="kk-bj-section" id="about-craft" aria-labelledby="about-craft-title"><div className="kk-bj-prose-panel"><p className="kk-bj-eyebrow">{copy("A tradition and its place")}</p><h2 id="about-craft-title">{sentence('The story of {craft}', { craft: craft.name })}</h2><p>{copy(craft.story)}</p>{districts.length > 0 && <div className="kk-bj-districts"><h3>{copy("Districts to discover")}</h3><ul>{districts.map(district => <li key={district.id}><span>{copy(district.name)}</span><p>{copy(district.note)}</p></li>)}</ul></div>}</div></section>
    <section className="kk-bj-section" id="process" aria-labelledby="process-title"><div className="kk-bj-prose-panel"><p className="kk-bj-eyebrow">{copy("The work behind the object")}</p><h2 id="process-title">{copy("How it is made")}</h2><p>{copy(craft.technique)}</p><h3>{copy("The makers")}</h3><p>{copy(craft.makers)}</p></div></section>

    <section className="kk-bj-section" aria-labelledby="related-crafts-title"><header className="kk-bj-heading"><p className="kk-bj-eyebrow">{copy("Continue through Bihar")}</p><h2 id="related-crafts-title">{copy(paintingIds.includes(craft.id) ? 'Painting across the districts.' : 'Another craft to discover.')}</h2></header><div className="kk-bj-crafts">{alternatives.map(item => <Link className="kk-bj-craft kk-bj-collection-link" href={biharCraftHref(item.id)} key={item.id}>{item.image && <div className="kk-bj-craft-image"><Image src={item.image.src} alt={item.image.alt} hindiAlt={hindi(item.image.alt)} fill sizes="(min-width: 901px) 370px, 100vw" /></div>}<div className="kk-bj-craft-copy"><p className="kk-bj-eyebrow">{copy(item.district)} {' '}{copy("· Bihar")}</p><h3>{copy(item.name)}</h3><span className="kk-bj-craft-action">{copy("View collection")}</span></div></Link>)}</div></section>
  </TranslatedArticle>;
}
