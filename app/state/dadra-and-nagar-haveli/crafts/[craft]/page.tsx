import type { Metadata } from 'next';
import { HomeImage as Image } from '@/components/language/HomeCopy';
import { TranslatedArticle, LanguageNav } from '@/components/language/TranslatedArticle';
import { copy, hindi, sentence } from '@/lib/language/dadra-nagar-haveli-copy';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MarketSelector, ProductPurchase } from '@/components/commerce/ShopControls';
import { productHref } from '@/lib/commerce/productDetails';
import { dadraNagarHaveli as page, dnBase } from '@/lib/states/dadraNagarHaveli';
import { stateThemeVars } from '@/lib/states/theme';
export const dynamicParams = false;
export function generateStaticParams() { return page.crafts!.map(craft => ({ craft: craft.id })); }
export function generateMetadata({ params }: { params: { craft: string } }): Metadata {
  const craft = page.crafts!.find(item => item.id === params.craft);
  return craft ? { title: `${craft.name} · Dadra & Nagar Haveli | Kalakriti`, description: craft.hook } : {};
}
export default function RegionalCraftPage({ params }: { params: { craft: string } }) {
  const craft = page.crafts!.find(item => item.id === params.craft);
  if (!craft) notFound();
  const works = page.products!.filter(product => product.craft === craft.id);
  return <TranslatedArticle className="kk-region-journal kk-dn-journal kk-rj-detail" data-state={page.slug} style={stateThemeVars(page.state)}><div className="kk-rj-section"><LanguageNav className="kk-painting-breadcrumb" aria-label="Breadcrumb" hindiLabel="पृष्ठ का मार्ग"><Link href={dnBase}>{copy("Dadra & Nagar Haveli")}</Link><span aria-hidden="true">/</span><span aria-current="page">{copy(craft.name)}</span></LanguageNav><header className="kk-rj-collection-hero"><div><p className="kk-rj-eyebrow">{(craft.district === page.state || craft.district === page.title) ? copy("Dadra & Nagar Haveli region") : <>{copy(craft.district)} {' '}{copy("· Dadra & Nagar Haveli")}</>}</p><h1>{copy(craft.name)}</h1><p className="kk-rj-lede">{copy(craft.hook)}</p><div className="kk-rj-actions"><a className="kk-rj-button" href="#collection">{copy("Browse the collection")}</a><a className="kk-rj-text-link" href="#process">{copy("How it is made")}</a></div></div><figure className="kk-rj-collection-image"><Image src={craft.image!.src} alt={craft.image!.alt} hindiAlt={hindi(craft.image!.alt)} width={craft.image!.width} height={craft.image!.height} priority sizes="(min-width: 901px) 520px, 100vw" /></figure></header><section id="collection" className="kk-rj-detail-section" aria-labelledby="craft-collection-title"><header className="kk-rj-heading"><p className="kk-rj-eyebrow">{copy("The collection")}</p><h2 id="craft-collection-title">{sentence('A closer look at {craft}.', { craft: craft.name })}</h2></header><MarketSelector /><div className="kk-rj-product-grid">{works.map(work => <article className="kk-rj-product" key={work.id}><Link className="kk-rj-product-image" href={productHref(work.id)!}><Image src={work.image!.src} alt={work.name} hindiAlt={hindi(work.name)} fill sizes="(min-width: 901px) 370px, (min-width: 641px) 45vw, 100vw" /></Link><div className="kk-rj-card-copy"><h3><Link href={productHref(work.id)!}>{copy(work.name)}</Link></h3><p>{copy(work.blurb)}</p><Link className="kk-rj-text-link" href={productHref(work.id)!}>{copy("View details")}</Link><ProductPurchase productId={work.id} /></div></article>)}</div></section><section className="kk-rj-prose" id="about-craft"><p className="kk-rj-eyebrow">{copy("A tradition and its place")}</p><h2>{sentence('The story of {craft}.', { craft: craft.name })}</h2><p>{copy(craft.story)}</p></section><section className="kk-rj-prose" id="process"><p className="kk-rj-eyebrow">{copy("The making")}</p><h2>{copy("Material, tool and a practiced hand.")}</h2><p>{copy(craft.technique)}</p><h3>{copy("The skills behind the work")}</h3><p>{copy(craft.makers)}</p></section><Link className="kk-rj-button" href={`${dnBase}#crafts`}>{copy("Discover another craft")}</Link></div></TranslatedArticle>;
}
