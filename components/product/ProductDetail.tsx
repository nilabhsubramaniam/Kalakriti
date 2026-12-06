import type { Metadata } from 'next';
import { HomeImage as Image } from '@/components/language/HomeCopy';
import { TranslatedArticle, LanguageNav } from '@/components/language/TranslatedArticle';
import * as biharCopy from '@/lib/language/bihar';
import * as sikkimCopy from '@/lib/language/sikkim-copy';
import * as tripuraCopy from '@/lib/language/tripura-copy';
import * as mizoramCopy from '@/lib/language/mizoram-copy';
import * as manipurCopy from '@/lib/language/manipur-copy';
import * as nagalandCopy from '@/lib/language/nagaland-copy';
import * as arunachalPradeshCopy from '@/lib/language/arunachal-pradesh-copy';
import * as meghalayaCopy from '@/lib/language/meghalaya-copy';
import * as assamCopy from '@/lib/language/assam-copy';
import * as damanDiuCopy from '@/lib/language/daman-diu-copy';
import * as dadraNagarHaveliCopy from '@/lib/language/dadra-nagar-haveli-copy';
import * as goaCopy from '@/lib/language/goa-copy';
import * as maharashtraCopy from '@/lib/language/maharashtra-copy';
import * as gujaratCopy from '@/lib/language/gujarat-copy';
import * as rajasthanCopy from '@/lib/language/rajasthan-copy';
import * as lakshadweepCopy from '@/lib/language/lakshadweep-copy';
import * as andamanNicobarCopy from '@/lib/language/andaman-nicobar-copy';
import * as puducherryCopy from '@/lib/language/puducherry-copy';
import * as telanganaCopy from '@/lib/language/telangana-copy';
import * as andhraPradeshCopy from '@/lib/language/andhra-pradesh-copy';
import * as tamilNaduCopy from '@/lib/language/tamil-nadu-copy';
import * as karnatakaCopy from '@/lib/language/karnataka-copy';
import * as keralaCopy from '@/lib/language/kerala-copy';
import * as chandigarhCopy from '@/lib/language/chandigarh-copy';
import * as delhiCopy from '@/lib/language/delhi-copy';
import * as haryanaCopy from '@/lib/language/haryana-copy';
import * as punjabCopy from '@/lib/language/punjab-copy';
import * as chhattisgarhCopy from '@/lib/language/chhattisgarh-copy';
import * as madhyaPradeshCopy from '@/lib/language/madhya-pradesh-copy';
import * as himachalPradeshCopy from '@/lib/language/himachal-pradesh-copy';
import * as uttarakhandCopy from '@/lib/language/uttarakhand-copy';
import * as uttarPradeshCopy from '@/lib/language/uttar-pradesh-copy';
import * as jharkhandCopy from '@/lib/language/jharkhand-copy';
import * as odishaCopy from '@/lib/language/odisha-copy';
import * as westBengalCopy from '@/lib/language/west-bengal-copy';
import * as jammuKashmirCopy from '@/lib/language/jammu-kashmir-copy';
import { isHindiRegion } from '@/lib/language/regions';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductGallery from '@/components/product/ProductGallery';
import { MarketSelector, ProductPurchase } from '@/components/commerce/ShopControls';
import { productDetails, productHref } from '@/lib/commerce/productDetails';
import { commerceRegions } from '@/lib/commerce/regions';
import { journalClassFor } from '@/lib/states/journalTheme';
import { stateThemeVars } from '@/lib/states/theme';

export function productMetadata(productId?: string): Metadata {
  const page = commerceRegions.find(region => region.products?.some(item => item.id === productId));
  const product = page?.products?.find(item => item.id === productId);
  const craft = page?.crafts?.find(item => item.id === product?.craft);
  return product && craft ? { title: `${product.name} · ${craft.name} | Kalakriti`, description: product.blurb } : {};
}

/** One server-rendered detail layout for paintings, textiles, objects and produce. */
export default function ProductDetail({ productId }: { productId?: string }) {
  const entry = productDetails.find(item => item.productId === productId);
  const page = commerceRegions.find(region => region.products?.some(item => item.id === productId));
  const product = page?.products?.find(item => item.id === productId);
  const craft = page?.crafts?.find(item => item.id === product?.craft);
  if (!entry || !product?.image || !craft || !page) notFound();
  const local = isHindiRegion(page.slug);
  const { copy, hindi, sentence } = page.slug === 'sikkim' ? sikkimCopy : page.slug === 'tripura' ? tripuraCopy : page.slug === 'mizoram' ? mizoramCopy : page.slug === 'manipur' ? manipurCopy : page.slug === 'nagaland' ? nagalandCopy : page.slug === 'arunachal-pradesh' ? arunachalPradeshCopy : page.slug === 'meghalaya' ? meghalayaCopy : page.slug === 'assam' ? assamCopy : page.slug === 'daman-and-diu' ? damanDiuCopy : page.slug === 'dadra-and-nagar-haveli' ? dadraNagarHaveliCopy : page.slug === 'goa' ? goaCopy : page.slug === 'maharashtra' ? maharashtraCopy : page.slug === 'gujarat' ? gujaratCopy : page.slug === 'rajasthan' ? rajasthanCopy : page.slug === 'lakshadweep' ? lakshadweepCopy : page.slug === 'andaman-and-nicobar' ? andamanNicobarCopy : page.slug === 'puducherry' ? puducherryCopy : page.slug === 'telangana' ? telanganaCopy : page.slug === 'andhra-pradesh' ? andhraPradeshCopy : page.slug === 'tamil-nadu' ? tamilNaduCopy : page.slug === 'karnataka' ? karnatakaCopy : page.slug === 'kerala' ? keralaCopy : page.slug === 'chandigarh' ? chandigarhCopy : page.slug === 'delhi' ? delhiCopy : page.slug === 'haryana' ? haryanaCopy : page.slug === 'punjab' ? punjabCopy : page.slug === 'chhattisgarh' ? chhattisgarhCopy : page.slug === 'madhya-pradesh' ? madhyaPradeshCopy : page.slug === 'himachal-pradesh' ? himachalPradeshCopy : page.slug === 'uttarakhand' ? uttarakhandCopy : page.slug === 'uttar-pradesh' ? uttarPradeshCopy : page.slug === 'jharkhand' ? jharkhandCopy : page.slug === 'odisha' ? odishaCopy : page.slug === 'west-bengal' ? westBengalCopy : page.slug === 'jammu-and-kashmir' ? jammuKashmirCopy : biharCopy;
  const text = (source: string) => local ? copy(source) : source;
  const translate = (source: string) => local ? hindi(source) : source;
  const phrase = (source: string, values: Record<string, string>) => local ? sentence(source, values) : Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, value), source);
  const Article = local ? TranslatedArticle : 'article';
  const related = (page.products ?? []).filter(item => item.id !== product.id && item.craft === craft.id);
  const otherWorks = related.length ? related : (page.products ?? []).filter(item => item.id !== product.id).slice(0, 3);
  return <Article className={`${journalClassFor(page.slug)} kk-painting-page`} data-state={page.slug} style={stateThemeVars(page.state)}>
    <div className="kk-bj-section"><LanguageNav className="kk-painting-breadcrumb" aria-label="Breadcrumb" enabled={local} hindiLabel={translate("Breadcrumb")}><Link href={`/state/${page.slug}`}>{text(page.title)}</Link><span aria-hidden="true">/</span><Link href={`/state/${page.slug}/crafts/${craft.id}#collection`}>{text(craft.name)}</Link><span aria-hidden="true">/</span><span aria-current="page">{text(product.name)}</span></LanguageNav>
      <div className="kk-painting-product"><ProductGallery key={product.id} source={product.image.src} name={product.name} hindiName={local ? translate(product.name) : undefined} hindiDetailLabel={local ? translate(entry.detailLabel) : undefined} crop={entry.crop} imageAspect={product.image.width / product.image.height} detailLabel={entry.detailLabel} /><div className="kk-painting-info"><p className="kk-bj-eyebrow">{text(craft.district)} · {text(page.title)}</p><h1>{text(product.name)}</h1><p className="kk-painting-description">{text(product.blurb)}</p><dl><div><dt>{text("Craft")}</dt><dd>{text(craft.name)}</dd></div><div><dt>{text("Size & material")}</dt><dd>{text(product.spec)}</dd></div><div><dt>{text("Origin")}</dt><dd>{text(craft.district)}, {text(page.title)}</dd></div></dl><MarketSelector /><ProductPurchase productId={product.id} /><Link className="kk-bj-text-link" href={`/state/${page.slug}/crafts/${craft.id}#process`}>{text("Discover how it is made")}</Link></div></div>
      <section className="kk-painting-story" aria-labelledby="product-story-title"><p className="kk-bj-eyebrow">{text("Look a little closer")}</p><h2 id="product-story-title">{phrase('The tradition behind {craft}.', { craft: craft.name })}</h2><p>{text(craft.story)}</p><Link className="kk-bj-text-link" href={`/state/${page.slug}/crafts/${craft.id}#about-craft`}>{phrase('Explore {craft}', { craft: craft.name })}</Link></section>
      <section className="kk-product-related" aria-labelledby="related-products-title"><header className="kk-bj-heading"><p className="kk-bj-eyebrow">{text("Continue discovering")}</p><h2 id="related-products-title">{related.length ? text('More from this collection.') : phrase('Another piece of {region}.', { region: page.title })}</h2></header><div className="kk-bj-crafts">{otherWorks.map(work => <Link href={productHref(work.id)!} key={work.id} className="kk-bj-craft kk-bj-collection-link">{work.image && <div className="kk-bj-craft-image"><Image src={work.image.src} alt={work.name} hindiAlt={local ? translate(work.name) : undefined} fill sizes="(min-width: 901px) 370px, (min-width: 641px) 45vw, 100vw" /></div>}<div className="kk-bj-craft-copy"><h3>{text(work.name)}</h3><span className="kk-bj-craft-action">{text("View details")}</span></div></Link>)}</div></section>
    </div>
  </Article>;
}
