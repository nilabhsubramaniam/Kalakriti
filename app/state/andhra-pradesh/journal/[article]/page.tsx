import type { Metadata } from 'next';
import { HomeImage as Image } from '@/components/language/HomeCopy';
import { TranslatedArticle } from '@/components/language/TranslatedArticle';
import { copy, hindi, sentence } from '@/lib/language/andhra-pradesh-copy';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { andhraPradesh as page, apBase, apArticles } from '@/lib/states/andhraPradesh';
import { stateThemeVars } from '@/lib/states/theme';
export const dynamicParams = false;
export function generateStaticParams() { return apArticles.map(article => ({ article: article.slug })); }
export function generateMetadata({ params }: { params: { article: string } }): Metadata {
  const article = apArticles.find(item => item.slug === params.article);
  return article ? { title: `${article.title} | Kalakriti Journal`, description: article.excerpt } : {};
}
export default function RegionalArticlePage({ params }: { params: { article: string } }) {
  const article = apArticles.find(item => item.slug === params.article);
  const craft = page.crafts!.find(item => item.id === article?.craft);
  if (!article || !craft) notFound();
  return <TranslatedArticle className="kk-region-journal kk-ap-journal kk-rj-detail" style={stateThemeVars(page.state)}><div className="kk-rj-section kk-rj-article"><Link className="kk-rj-text-link" href={`${apBase}#culture`}>{copy("The Andhra Pradesh journal")}</Link><header><p className="kk-rj-eyebrow">{copy(craft.district)} · {copy(craft.name)}</p><h1>{copy(article.title)}</h1><p className="kk-rj-lede">{copy(article.excerpt)}</p></header><figure><Image src={craft.image!.src} alt={craft.image!.alt} hindiAlt={hindi(craft.image!.alt)} width={craft.image!.width} height={craft.image!.height} priority sizes="(min-width: 901px) 780px, 100vw" /></figure><div className="kk-rj-prose">{article.paragraphs.map(paragraph => <p key={paragraph}>{copy(paragraph)}</p>)}</div><Link className="kk-rj-button" href={`${apBase}/crafts/${craft.id}`}>{sentence('Explore {craft}', { craft: craft.name })}</Link></div></TranslatedArticle>;
}
