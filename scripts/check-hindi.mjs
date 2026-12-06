import fs from 'node:fs';
import ts from 'typescript';

const read = filename => ts.createSourceFile(filename, fs.readFileSync(filename, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const errors = [];
function dictionary(filename) {
  const entries = new Map();
  const visit = node => {
    if (ts.isPropertyAssignment(node) && ts.isStringLiteral(node.name) && ts.isStringLiteral(node.initializer)) {
      const key = node.name.text, value = node.initializer.text;
      if (!value.trim() || value === key) errors.push(`${filename}: missing Hindi copy for ${key}`);
      const slots = text => [...text.matchAll(/\{([a-zA-Z]+)\}/g)].map(match => match[1]).sort().join(',');
      if (slots(key) !== slots(value)) errors.push(`${filename}: placeholder mismatch for ${key}`);
      entries.set(key, value);
    }
    ts.forEachChild(node, visit);
  };
  visit(read(filename));
  return entries;
}
const shared = dictionary('lib/language/navigation.ts');
const explore = new Map([...shared, ...dictionary('lib/language/explore.ts')]);
const general = new Map([...shared, ...dictionary('lib/language/general.ts')]);
const home = new Map([...shared, ...dictionary('lib/language/homepage.ts')]);
const bihar = new Map([...home, ...dictionary('lib/language/bihar.tsx'), ...dictionary('lib/language/bihar-details.ts')]);
const jk = new Map([...home, ...dictionary('lib/language/jammu-kashmir.ts')]);
const wb = new Map([...home, ...dictionary('lib/language/west-bengal.ts')]);
const od = new Map([...home, ...dictionary('lib/language/odisha.ts')]);
const jh = new Map([...home, ...dictionary('lib/language/jharkhand.ts')]);
const up = new Map([...home, ...dictionary('lib/language/uttar-pradesh.ts')]);
const uk = new Map([...home, ...dictionary('lib/language/uttarakhand.ts')]);
const hp = new Map([...home, ...dictionary('lib/language/himachal-pradesh.ts')]);
const mp = new Map([...home, ...dictionary('lib/language/madhya-pradesh.ts')]);
const cg = new Map([...home, ...dictionary('lib/language/chhattisgarh.ts')]);
const pb = new Map([...home, ...dictionary('lib/language/punjab.ts')]);
const hr = new Map([...home, ...dictionary('lib/language/haryana.ts')]);
const dl = new Map([...home, ...dictionary('lib/language/delhi.ts')]);
const ch = new Map([...home, ...dictionary('lib/language/chandigarh.ts')]);
const kl = new Map([...home, ...dictionary('lib/language/kerala.ts')]);
const ka = new Map([...home, ...dictionary('lib/language/karnataka.ts')]);
const tn = new Map([...home, ...dictionary('lib/language/tamil-nadu.ts')]);
const ap = new Map([...home, ...dictionary('lib/language/andhra-pradesh.ts')]);
const tg = new Map([...home, ...dictionary('lib/language/telangana.ts')]);
const py = new Map([...home, ...dictionary('lib/language/puducherry.ts')]);
const an = new Map([...home, ...dictionary('lib/language/andaman-nicobar.ts')]);
const ld = new Map([...home, ...dictionary('lib/language/lakshadweep.ts')]);
const raj = new Map([...home, ...dictionary('lib/language/rajasthan.ts')]);
const gj = new Map([...home, ...dictionary('lib/language/gujarat.ts')]);
const mh = new Map([...home, ...dictionary('lib/language/maharashtra.ts')]);
const ga = new Map([...home, ...dictionary('lib/language/goa.ts')]);
const dn = new Map([...home, ...dictionary('lib/language/dadra-nagar-haveli.ts')]);
const dd = new Map([...home, ...dictionary('lib/language/daman-diu.ts')]);
const as = new Map([...home, ...dictionary('lib/language/assam.ts')]);
const ml = new Map([...home, ...dictionary('lib/language/meghalaya.ts')]);
const ar = new Map([...home, ...dictionary('lib/language/arunachal-pradesh.ts')]);
const nl = new Map([...home, ...dictionary('lib/language/nagaland.ts')]);
const mn = new Map([...home, ...dictionary('lib/language/manipur.ts')]);
const mz = new Map([...home, ...dictionary('lib/language/mizoram.ts')]);
const tp = new Map([...home, ...dictionary('lib/language/tripura.ts')]);
const sk = new Map([...home, ...dictionary('lib/language/sikkim.ts')]);
for (const filename of ['components/crafts/CraftDirectory.tsx', 'components/crafts/CraftImagePreview.tsx', 'components/commerce/Cart.tsx', 'components/account/AccountBackdrop.tsx', 'components/account/AccountForm.tsx', 'components/landing/RegionalDiscovery.tsx', 'components/landing/RegionPreview.tsx', 'components/landing/IndiaMap.tsx', 'components/state/SikkimJournal.tsx', 'app/state/sikkim/crafts/[craft]/page.tsx', 'app/state/sikkim/journal/[article]/page.tsx', 'components/state/TripuraJournal.tsx', 'app/state/tripura/crafts/[craft]/page.tsx', 'app/state/tripura/journal/[article]/page.tsx', 'components/state/MizoramJournal.tsx', 'app/state/mizoram/crafts/[craft]/page.tsx', 'app/state/mizoram/journal/[article]/page.tsx', 'components/state/ManipurJournal.tsx', 'app/state/manipur/crafts/[craft]/page.tsx', 'app/state/manipur/journal/[article]/page.tsx', 'components/state/NagalandJournal.tsx', 'app/state/nagaland/crafts/[craft]/page.tsx', 'app/state/nagaland/journal/[article]/page.tsx', 'components/state/ArunachalPradeshJournal.tsx', 'app/state/arunachal-pradesh/crafts/[craft]/page.tsx', 'app/state/arunachal-pradesh/journal/[article]/page.tsx', 'components/state/MeghalayaJournal.tsx', 'app/state/meghalaya/crafts/[craft]/page.tsx', 'app/state/meghalaya/journal/[article]/page.tsx', 'components/state/AssamJournal.tsx', 'app/state/assam/crafts/[craft]/page.tsx', 'app/state/assam/journal/[article]/page.tsx', 'components/state/DamanDiuJournal.tsx', 'app/state/daman-and-diu/crafts/[craft]/page.tsx', 'app/state/daman-and-diu/journal/[article]/page.tsx', 'components/state/DadraNagarHaveliJournal.tsx', 'app/state/dadra-and-nagar-haveli/crafts/[craft]/page.tsx', 'app/state/dadra-and-nagar-haveli/journal/[article]/page.tsx', 'components/state/GoaJournal.tsx', 'app/state/goa/crafts/[craft]/page.tsx', 'app/state/goa/journal/[article]/page.tsx', 'components/state/MaharashtraJournal.tsx', 'app/state/maharashtra/crafts/[craft]/page.tsx', 'app/state/maharashtra/journal/[article]/page.tsx', 'components/state/GujaratJournal.tsx', 'app/state/gujarat/crafts/[craft]/page.tsx', 'app/state/gujarat/journal/[article]/page.tsx', 'components/state/RajasthanJournal.tsx', 'app/state/rajasthan/crafts/[craft]/page.tsx', 'app/state/rajasthan/journal/[article]/page.tsx', 'components/state/LakshadweepJournal.tsx', 'app/state/lakshadweep/crafts/[craft]/page.tsx', 'app/state/lakshadweep/journal/[article]/page.tsx', 'components/state/AndamanNicobarJournal.tsx', 'app/state/andaman-and-nicobar/crafts/[craft]/page.tsx', 'app/state/andaman-and-nicobar/journal/[article]/page.tsx', 'components/state/PuducherryJournal.tsx', 'app/state/puducherry/crafts/[craft]/page.tsx', 'app/state/puducherry/journal/[article]/page.tsx', 'components/state/TelanganaJournal.tsx', 'app/state/telangana/crafts/[craft]/page.tsx', 'app/state/telangana/journal/[article]/page.tsx', 'components/state/AndhraPradeshJournal.tsx', 'app/state/andhra-pradesh/crafts/[craft]/page.tsx', 'app/state/andhra-pradesh/journal/[article]/page.tsx', 'components/state/TamilNaduJournal.tsx', 'app/state/tamil-nadu/crafts/[craft]/page.tsx', 'app/state/tamil-nadu/journal/[article]/page.tsx', 'components/state/KarnatakaJournal.tsx', 'app/state/karnataka/crafts/[craft]/page.tsx', 'app/state/karnataka/journal/[article]/page.tsx', 'components/state/KeralaJournal.tsx', 'app/state/kerala/crafts/[craft]/page.tsx', 'app/state/kerala/journal/[article]/page.tsx', 'components/state/ChandigarhJournal.tsx', 'app/state/chandigarh/crafts/[craft]/page.tsx', 'app/state/chandigarh/journal/[article]/page.tsx', 'components/state/DelhiJournal.tsx', 'app/state/delhi/crafts/[craft]/page.tsx', 'app/state/delhi/journal/[article]/page.tsx', 'components/state/HaryanaJournal.tsx', 'app/state/haryana/crafts/[craft]/page.tsx', 'app/state/haryana/journal/[article]/page.tsx', 'components/state/PunjabJournal.tsx', 'app/state/punjab/crafts/[craft]/page.tsx', 'app/state/punjab/journal/[article]/page.tsx', 'components/state/ChhattisgarhJournal.tsx', 'app/state/chhattisgarh/crafts/[craft]/page.tsx', 'app/state/chhattisgarh/journal/[article]/page.tsx', 'components/state/MadhyaPradeshJournal.tsx', 'app/state/madhya-pradesh/crafts/[craft]/page.tsx', 'app/state/madhya-pradesh/journal/[article]/page.tsx', 'components/state/HimachalPradeshJournal.tsx', 'app/state/himachal-pradesh/crafts/[craft]/page.tsx', 'app/state/himachal-pradesh/journal/[article]/page.tsx', 'components/state/UttarakhandJournal.tsx', 'app/state/uttarakhand/crafts/[craft]/page.tsx', 'app/state/uttarakhand/journal/[article]/page.tsx', 'components/state/UttarPradeshJournal.tsx', 'app/state/uttar-pradesh/crafts/[craft]/page.tsx', 'app/state/uttar-pradesh/journal/[article]/page.tsx', 'components/state/JharkhandJournal.tsx', 'app/state/jharkhand/crafts/[craft]/page.tsx', 'app/state/jharkhand/journal/[article]/page.tsx', 'components/state/OdishaJournal.tsx', 'app/state/odisha/crafts/[craft]/page.tsx', 'app/state/odisha/journal/[article]/page.tsx', 'app/page.tsx', 'components/state/WestBengalJournal.tsx', 'app/state/west-bengal/crafts/[craft]/page.tsx', 'app/state/west-bengal/journal/[article]/page.tsx', 'components/state/JammuKashmirJournal.tsx', 'app/state/jammu-and-kashmir/crafts/[craft]/page.tsx', 'app/state/jammu-and-kashmir/journal/[article]/page.tsx', 'components/state/BiharJournal.tsx', 'app/state/bihar/crafts/[craft]/page.tsx', 'app/state/bihar/journal/[article]/page.tsx', 'components/product/ProductDetail.tsx', 'components/product/ProductGallery.tsx', 'components/shared/SelectField.tsx', 'components/layout/TopNav.tsx', 'components/language/LanguageDropdown.tsx', 'components/layout/CraftSearch.tsx', 'components/layout/SiteFooter.tsx', 'components/landing/RegionalStoryRail.tsx', 'components/commerce/ShopControls.tsx']) {
  const source = read(filename);
  const visit = node => {
    if (ts.isCallExpression(node) && ['copy', 'hindi', 't', 'sentence', 'phrase', 'text', 'translate'].includes(node.expression.getText(source))) {
      const first = node.arguments[0];
      const keys = ['components/crafts/CraftDirectory.tsx', 'components/crafts/CraftImagePreview.tsx', 'components/commerce/Cart.tsx', 'components/account/AccountBackdrop.tsx', 'components/account/AccountForm.tsx'].includes(filename) ? general
        : ['components/landing/RegionalDiscovery.tsx', 'components/landing/RegionPreview.tsx', 'components/landing/IndiaMap.tsx'].includes(filename) ? explore
        : filename === 'components/state/SikkimJournal.tsx' || filename.startsWith('app/state/sikkim/') ? sk
        : filename === 'components/state/TripuraJournal.tsx' || filename.startsWith('app/state/tripura/') ? tp
        : filename === 'components/state/MizoramJournal.tsx' || filename.startsWith('app/state/mizoram/') ? mz
        : filename === 'components/state/ManipurJournal.tsx' || filename.startsWith('app/state/manipur/') ? mn
        : filename === 'components/state/NagalandJournal.tsx' || filename.startsWith('app/state/nagaland/') ? nl
        : filename === 'components/state/ArunachalPradeshJournal.tsx' || filename.startsWith('app/state/arunachal-pradesh/') ? ar
        : filename === 'components/state/MeghalayaJournal.tsx' || filename.startsWith('app/state/meghalaya/') ? ml
        : filename === 'components/state/AssamJournal.tsx' || filename.startsWith('app/state/assam/') ? as
        : filename === 'components/state/DamanDiuJournal.tsx' || filename.startsWith('app/state/daman-and-diu/') ? dd
        : filename === 'components/state/DadraNagarHaveliJournal.tsx' || filename.startsWith('app/state/dadra-and-nagar-haveli/') ? dn
        : filename === 'components/state/GoaJournal.tsx' || filename.startsWith('app/state/goa/') ? ga
        : filename === 'components/state/MaharashtraJournal.tsx' || filename.startsWith('app/state/maharashtra/') ? mh
        : filename === 'components/state/GujaratJournal.tsx' || filename.startsWith('app/state/gujarat/') ? gj
        : filename === 'components/state/RajasthanJournal.tsx' || filename.startsWith('app/state/rajasthan/') ? raj
        : filename === 'components/state/LakshadweepJournal.tsx' || filename.startsWith('app/state/lakshadweep/') ? ld
        : filename === 'components/state/AndamanNicobarJournal.tsx' || filename.startsWith('app/state/andaman-and-nicobar/') ? an
        : filename === 'components/state/PuducherryJournal.tsx' || filename.startsWith('app/state/puducherry/') ? py
        : filename === 'components/state/TelanganaJournal.tsx' || filename.startsWith('app/state/telangana/') ? tg
        : filename === 'components/state/AndhraPradeshJournal.tsx' || filename.startsWith('app/state/andhra-pradesh/') ? ap
        : filename === 'components/state/TamilNaduJournal.tsx' || filename.startsWith('app/state/tamil-nadu/') ? tn
        : filename === 'components/state/KarnatakaJournal.tsx' || filename.startsWith('app/state/karnataka/') ? ka
        : filename === 'components/state/KeralaJournal.tsx' || filename.startsWith('app/state/kerala/') ? kl
        : filename === 'components/state/ChandigarhJournal.tsx' || filename.startsWith('app/state/chandigarh/') ? ch
        : filename === 'components/state/DelhiJournal.tsx' || filename.startsWith('app/state/delhi/') ? dl
        : filename === 'components/state/HaryanaJournal.tsx' || filename.startsWith('app/state/haryana/') ? hr
        : filename === 'components/state/PunjabJournal.tsx' || filename.startsWith('app/state/punjab/') ? pb
        : filename === 'components/state/ChhattisgarhJournal.tsx' || filename.startsWith('app/state/chhattisgarh/') ? cg
        : filename === 'components/state/MadhyaPradeshJournal.tsx' || filename.startsWith('app/state/madhya-pradesh/') ? mp
        : filename === 'components/state/HimachalPradeshJournal.tsx' || filename.startsWith('app/state/himachal-pradesh/') ? hp
        : filename === 'components/state/UttarakhandJournal.tsx' || filename.startsWith('app/state/uttarakhand/') ? uk
        : filename === 'components/state/UttarPradeshJournal.tsx' || filename.startsWith('app/state/uttar-pradesh/') ? up
        : filename === 'components/state/JharkhandJournal.tsx' || filename.startsWith('app/state/jharkhand/') ? jh
        : filename === 'components/state/OdishaJournal.tsx' || filename.startsWith('app/state/odisha/') ? od
        : filename === 'components/state/WestBengalJournal.tsx' || filename.startsWith('app/state/west-bengal/') ? wb
        : filename === 'components/state/JammuKashmirJournal.tsx' || filename.startsWith('app/state/jammu-and-kashmir/') ? jk
        : filename === 'components/state/BiharJournal.tsx' || filename.startsWith('app/state/bihar/') ? bihar
        : filename === 'app/page.tsx' ? home : shared;
      const namespaces = filename === 'components/product/ProductDetail.tsx' ? [bihar, jk, wb, od, jh, up, uk, hp, mp, cg, pb, hr, dl, ch, kl, ka, tn, ap, tg, py, an, ld, raj, gj, mh, ga, dn, dd, as, ml, ar, nl, mn, mz, tp, sk] : [keys];
      if (first && ts.isStringLiteral(first) && namespaces.some(entries => !entries.has(first.text))) errors.push(`${filename}: missing ${first.text}`);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}
// Gallery labels come from catalogue entries, rather than literal component copy calls.
const regionalKeys = new Map([['bihar', bihar], ['jammu-and-kashmir', jk], ['west-bengal', wb], ['odisha', od], ['jharkhand', jh], ['uttar-pradesh', up], ['uttarakhand', uk], ['himachal-pradesh', hp], ['madhya-pradesh', mp], ['chhattisgarh', cg], ['punjab', pb], ['haryana', hr], ['delhi', dl], ['chandigarh', ch], ['kerala', kl], ['karnataka', ka], ['tamil-nadu', tn], ['andhra-pradesh', ap], ['telangana', tg], ['puducherry', py], ['andaman-and-nicobar', an], ['lakshadweep', ld], ['rajasthan', raj], ['gujarat', gj], ['maharashtra', mh], ['goa', ga], ['dadra-and-nagar-haveli', dn], ['daman-and-diu', dd], ['assam', as], ['meghalaya', ml], ['arunachal-pradesh', ar], ['nagaland', nl], ['manipur', mn], ['mizoram', mz], ['tripura', tp], ['sikkim', sk]]);
function checkGalleryLabel(node) {
  if (ts.isObjectLiteralExpression(node)) {
    const fields = new Map(node.properties.flatMap(property => ts.isPropertyAssignment(property) && ts.isStringLiteral(property.initializer)
      ? [[property.name.getText().replaceAll("'", '').replaceAll('"', ''), property.initializer.text]] : []));
    const keys = regionalKeys.get(fields.get('regionSlug') ?? 'bihar');
    if (fields.has('productId') && keys && !keys.has(fields.get('detailLabel'))) errors.push(`lib/commerce/productDetails.ts: missing gallery label for ${fields.get('productId')}: ${fields.get('detailLabel')}`);
  }
  ts.forEachChild(node, checkGalleryLabel);
}
checkGalleryLabel(read('lib/commerce/productDetails.ts'));
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Hindi pilot coverage passed: ${shared.size} shared keys, ${home.size - shared.size} homepage-only keys, ${bihar.size - home.size} Bihar keys, ${jk.size - home.size} Jammu/Kashmir keys, ${wb.size - home.size} West Bengal keys, ${od.size - home.size} Odisha keys, ${jh.size - home.size} Jharkhand keys, ${up.size - home.size} Uttar Pradesh keys, ${uk.size - home.size} Uttarakhand keys, ${hp.size - home.size} Himachal Pradesh keys, ${mp.size - home.size} Madhya Pradesh keys, ${cg.size - home.size} Chhattisgarh keys, ${pb.size - home.size} Punjab keys, ${hr.size - home.size} Haryana keys, ${dl.size - home.size} Delhi keys, ${ch.size - home.size} Chandigarh keys, ${kl.size - home.size} Kerala keys, ${ka.size - home.size} Karnataka keys, ${tn.size - home.size} Tamil Nadu keys, ${ap.size - home.size} Andhra Pradesh keys, ${tg.size - home.size} Telangana keys, ${py.size - home.size} Puducherry keys, ${an.size - home.size} Andaman/Nicobar keys, ${ld.size - home.size} Lakshadweep keys, ${raj.size - home.size} Rajasthan keys, ${gj.size - home.size} Gujarat keys, ${mh.size - home.size} Maharashtra keys, ${ga.size - home.size} Goa keys, ${dn.size - home.size} Dadra/Nagar Haveli keys, ${dd.size - home.size} Daman/Diu keys, ${as.size - home.size} Assam keys, ${ml.size - home.size} Meghalaya keys, ${ar.size - home.size} Arunachal Pradesh keys, ${nl.size - home.size} Nagaland keys, ${mn.size - home.size} Manipur keys, ${mz.size - home.size} Mizoram keys, ${tp.size - home.size} Tripura keys, ${sk.size - home.size} Sikkim keys; matching placeholders.`);

function checkExploreThemes(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText() === 'STATE_THEMES' && node.initializer && ts.isObjectLiteralExpression(node.initializer)) {
    for (const region of node.initializer.properties) {
      if (!ts.isPropertyAssignment(region) || !ts.isObjectLiteralExpression(region.initializer)) continue;
      for (const field of region.initializer.properties) {
        if (!ts.isPropertyAssignment(field)) continue;
        const name = field.name.getText();
        const values = name === 'crafts' && ts.isArrayLiteralExpression(field.initializer) ? field.initializer.elements
          : ['description', 'art'].includes(name) ? [field.initializer]
          : name === 'script' && ts.isObjectLiteralExpression(field.initializer) ? field.initializer.properties.filter(ts.isPropertyAssignment).map(p => p.initializer) : [];
        for (const value of values) if (ts.isStringLiteral(value) && /[A-Za-z]/.test(value.text) && !explore.has(value.text)) throw new Error('Missing Explore Hindi preview copy: ' + value.text);
      }
    }
  }
  ts.forEachChild(node, checkExploreThemes);
}
checkExploreThemes(read('lib/stateThemes.ts'));
console.log('Explore preview coverage passed for all 36 regions.');

// Account captions and method outcomes are data-driven rather than literal t() calls.
function checkGeneralData(filename, variable, branch, fields) {
  const visit = node => {
    if (ts.isVariableDeclaration(node) && node.name.getText() === variable && node.initializer) {
      let value = ts.isAsExpression(node.initializer) ? node.initializer.expression : node.initializer;
      if (branch && ts.isObjectLiteralExpression(value)) value = value.properties.find(p => ts.isPropertyAssignment(p) && p.name.getText() === branch)?.initializer;
      if (!value) throw new Error(`Missing ${variable}.${branch} in ${filename}`);
      const check = item => {
        if (ts.isPropertyAssignment(item) && fields.includes(item.name.getText()) && ts.isStringLiteral(item.initializer) && !general.has(item.initializer.text)) throw new Error(`Missing general-page Hindi copy: ${item.initializer.text}`);
        ts.forEachChild(item, check);
      };
      check(value);
    }
    ts.forEachChild(node, visit);
  };
  visit(read(filename));
}
checkGeneralData('components/account/AccountShell.tsx', 'HEADINGS', 'signin', ['eyebrow', 'title', 'lead']);
checkGeneralData('components/account/AccountForm.tsx', 'COPY', 'signin', ['submit', 'done']);
checkGeneralData('components/account/AccountShell.tsx', 'HEADINGS', 'signup', ['eyebrow', 'title', 'lead']);
checkGeneralData('components/account/AccountForm.tsx', 'COPY', 'signup', ['submit', 'done']);
checkGeneralData('components/account/AccountForm.tsx', 'LABELS', undefined, ['firstName', 'lastName', 'email', 'password', 'phone']);
checkGeneralData('components/account/AccountBackdrop.tsx', 'SCENES', undefined, ['place', 'detail']);
checkGeneralData('lib/account/validation.ts', 'COUNTRY_CODES', undefined, ['label']);
console.log('General-page Hindi interface, login data and country labels passed. Catalogue copy is checked during static page generation.');
