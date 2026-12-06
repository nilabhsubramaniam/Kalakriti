import 'server-only';
import { HomeText } from '@/components/language/HomeCopy';
import { dadraNagarHaveliHindi } from './dadra-nagar-haveli';
import { navigationHindi } from './navigation';
import { homepageHindi } from './homepage';

export function hindi(source: string): string {
  const result = dadraNagarHaveliHindi[source] ?? navigationHindi[source] ?? homepageHindi[source];
  if (!result && /[A-Za-z]/.test(source)) throw new Error(`Missing Dadra & Nagar Haveli Hindi translation: ${source}`);
  return result ?? source;
}
export function copy(source: string, tagged = false) { return <HomeText english={source} hindi={hindi(source)} tagged={tagged} />; }
export function sentence(source: string, values: Record<string, string>) {
  const fill = (text: string, translated: boolean) => Object.entries(values).reduce((result, [key, value]) => result.replaceAll(`{${key}}`, translated ? hindi(value) : value), text);
  return <HomeText english={fill(source, false)} hindi={fill(hindi(source), true)} />;
}
