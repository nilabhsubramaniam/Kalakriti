import 'server-only';
import { andamanNicobarHindi } from './andaman-nicobar';
import { andhraPradeshHindi } from './andhra-pradesh';
import { arunachalPradeshHindi } from './arunachal-pradesh';
import { assamHindi } from './assam';
import { biharDetailsHindi } from './bihar-details';
import { chandigarhHindi } from './chandigarh';
import { chhattisgarhHindi } from './chhattisgarh';
import { dadraNagarHaveliHindi } from './dadra-nagar-haveli';
import { damanDiuHindi } from './daman-diu';
import { delhiHindi } from './delhi';
import { goaHindi } from './goa';
import { gujaratHindi } from './gujarat';
import { haryanaHindi } from './haryana';
import { himachalPradeshHindi } from './himachal-pradesh';
import { jammuKashmirHindi } from './jammu-kashmir';
import { jharkhandHindi } from './jharkhand';
import { karnatakaHindi } from './karnataka';
import { keralaHindi } from './kerala';
import { lakshadweepHindi } from './lakshadweep';
import { madhyaPradeshHindi } from './madhya-pradesh';
import { maharashtraHindi } from './maharashtra';
import { manipurHindi } from './manipur';
import { meghalayaHindi } from './meghalaya';
import { mizoramHindi } from './mizoram';
import { nagalandHindi } from './nagaland';
import { odishaHindi } from './odisha';
import { puducherryHindi } from './puducherry';
import { punjabHindi } from './punjab';
import { rajasthanHindi } from './rajasthan';
import { sikkimHindi } from './sikkim';
import { tamilNaduHindi } from './tamil-nadu';
import { telanganaHindi } from './telangana';
import { tripuraHindi } from './tripura';
import { uttarPradeshHindi } from './uttar-pradesh';
import { uttarakhandHindi } from './uttarakhand';
import { westBengalHindi } from './west-bengal';
import { biharHindi } from './bihar';
import { navigationHindi } from './navigation';
import { homepageHindi } from './homepage';

// Only compact card/cart fields cross the server boundary; long regional stories stay here.
const dictionaries: Readonly<Record<string, string>>[] = [homepageHindi, biharHindi, andamanNicobarHindi, andhraPradeshHindi, arunachalPradeshHindi, assamHindi, biharDetailsHindi, chandigarhHindi, chhattisgarhHindi, dadraNagarHaveliHindi, damanDiuHindi, delhiHindi, goaHindi, gujaratHindi, haryanaHindi, himachalPradeshHindi, jammuKashmirHindi, jharkhandHindi, karnatakaHindi, keralaHindi, lakshadweepHindi, madhyaPradeshHindi, maharashtraHindi, manipurHindi, meghalayaHindi, mizoramHindi, nagalandHindi, odishaHindi, puducherryHindi, punjabHindi, rajasthanHindi, sikkimHindi, tamilNaduHindi, telanganaHindi, tripuraHindi, uttarPradeshHindi, uttarakhandHindi, westBengalHindi];
export function catalogHindi(source: string): string {
  const result = navigationHindi[source] ?? dictionaries.find(copy => copy[source])?.[source];
  if (!result && /[A-Za-z]/.test(source)) throw new Error('Missing catalogue Hindi translation: ' + source);
  return result ?? source;
}
