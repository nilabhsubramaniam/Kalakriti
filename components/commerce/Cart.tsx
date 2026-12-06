'use client';
import { useGeneralLanguage } from '@/components/language/GeneralCopy';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useShopStore } from '@/lib/store/useShopStore';
import { catalog, priceFor, formatPrice } from '@/lib/commerce/catalog';
import { journalClassFor, regionalJournals } from '@/lib/states/journalTheme';
import { stateThemeVars } from '@/lib/states/theme';
import { MarketSelector } from '@/components/commerce/ShopControls';

export default function Cart({ hindiProducts }: { hindiProducts: Record<string, { name: string; spec: string; regionTitle: string }> }) {
  const { language, t } = useGeneralLanguage();
  const { lines, market, quantity, hydrated } = useShopStore();
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = lines.reduce((sum, line) => sum + priceFor(line.productId, market) * line.quantity, 0);
  const regionSlugs = [...new Set(lines.map(line => catalog.find(product => product.id === line.productId)?.regionSlug))];
  const regional = regionSlugs.length === 1 && regionSlugs[0] ? regionalJournals[regionSlugs[0]] : undefined;
  const browseHref = regionSlugs.length === 1 ? `/state/${regionSlugs[0]}#crafts` : '/explore';
  return <article className={`${regional && regionSlugs[0] ? journalClassFor(regionSlugs[0]) : 'kk-bihar-journal'} kk-cart-page`} lang={language} style={regional ? stateThemeVars(regional.state) : undefined}><div className="kk-bj-section"><header className="kk-bj-heading"><p className="kk-bj-eyebrow">{t("Chosen with care")}</p><h1>{t("Your cart")}</h1><p>{t("Crafts from the places you love, chosen with care.")}</p></header><MarketSelector />{!hydrated ? <p role="status">{t("Loading your cart…")}</p> : lines.length === 0 ? <div className="kk-cart-empty"><ShoppingBag size={36} aria-hidden="true" /><h2>{t("Your next favourite is waiting.")}</h2><p>{t("Discover paintings, woven textiles and objects made by hand.")}</p><Link className="kk-bj-button" href="/explore">{t("Explore India’s crafts")}</Link></div> : <div className="kk-cart-layout"><ul className="kk-cart-lines">{lines.map(line => {
    const original = catalog.find(item => item.id === line.productId)!;
    const product = language === 'hi' ? { ...original, ...hindiProducts[original.id] } : original;
    return <li key={line.productId}>{product.image && <Link href={product.href} className="kk-cart-image"><Image src={product.image.src} alt={product.name} fill sizes="(max-width: 640px) 90px, 140px" /></Link>}<div className="kk-cart-item"><Link href={product.href}><h2>{product.name}</h2></Link><p>{product.regionTitle} · {product.spec}</p><p>{t('{price} each', { price: formatPrice(priceFor(product.id, market), market) })}</p><div className="kk-cart-quantity"><button type="button" aria-label={t('Decrease quantity of {name}', { name: product.name })} onClick={() => quantity(product.id, line.quantity - 1)}><Minus size={16} /></button><output aria-label={t('Quantity of {name}', { name: product.name })}>{line.quantity}</output><button type="button" aria-label={t('Increase quantity of {name}', { name: product.name })} disabled={line.quantity >= 20} onClick={() => quantity(product.id, line.quantity + 1)}><Plus size={16} /></button><button type="button" aria-label={t('Remove {name}', { name: product.name })} onClick={() => quantity(product.id, 0)}><Trash2 size={17} /></button></div></div><strong className="kk-cart-line-total">{formatPrice(priceFor(product.id, market) * line.quantity, market)}</strong></li>;
  })}</ul><aside className="kk-cart-summary" aria-label={t("Cart summary")}><h2>{t("Your selection")}</h2><p>{t(count === 1 ? '{count} item' : '{count} items', { count })}</p><div aria-live="polite"><span>{t("Subtotal")}</span><strong>{formatPrice(subtotal, market)}</strong></div><Link className="kk-bj-button" href={browseHref}>{t("Continue exploring")}</Link></aside></div>}</div></article>;
}
