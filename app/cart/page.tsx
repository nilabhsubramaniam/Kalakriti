import type { Metadata } from 'next';
import { catalog } from '@/lib/commerce/catalog';
import { catalogHindi } from '@/lib/language/catalog-copy';
import Cart from '@/components/commerce/Cart';
export const metadata: Metadata = { title: 'Your cart | Kalakriti', robots: { index: false, follow: true } };
export default function CartPage() { return <Cart hindiProducts={Object.fromEntries(catalog.map(product => [product.id, { name: catalogHindi(product.name), spec: catalogHindi(product.spec), regionTitle: catalogHindi(product.regionTitle) }]))} />; }
