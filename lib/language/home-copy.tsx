import 'server-only';
import { HomeText } from '@/components/language/HomeCopy';
import { homepageHindi } from './homepage';
import { navigationHindi } from './navigation';

export function hindi(source: string): string {
  const translated = homepageHindi[source] ?? navigationHindi[source];
  if (!translated && /[A-Za-z]/.test(source)) throw new Error(`Missing homepage Hindi translation: ${source}`);
  return translated ?? source;
}
/** Serialize only the two copies of rendered text, not every regional catalogue. */
export function copy(source: string) {
  return <HomeText english={source} hindi={hindi(source)} />;
}
