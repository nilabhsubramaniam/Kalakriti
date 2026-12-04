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
const home = new Map([...shared, ...dictionary('lib/language/homepage.ts')]);
const bihar = new Map([...home, ...dictionary('lib/language/bihar.tsx'), ...dictionary('lib/language/bihar-details.ts')]);
const jk = new Map([...home, ...dictionary('lib/language/jammu-kashmir.ts')]);
const wb = new Map([...home, ...dictionary('lib/language/west-bengal.ts')]);
const od = new Map([...home, ...dictionary('lib/language/odisha.ts')]);
const jh = new Map([...home, ...dictionary('lib/language/jharkhand.ts')]);
for (const filename of ['components/state/JharkhandJournal.tsx', 'app/state/jharkhand/crafts/[craft]/page.tsx', 'app/state/jharkhand/journal/[article]/page.tsx', 'components/state/OdishaJournal.tsx', 'app/state/odisha/crafts/[craft]/page.tsx', 'app/state/odisha/journal/[article]/page.tsx', 'app/page.tsx', 'components/state/WestBengalJournal.tsx', 'app/state/west-bengal/crafts/[craft]/page.tsx', 'app/state/west-bengal/journal/[article]/page.tsx', 'components/state/JammuKashmirJournal.tsx', 'app/state/jammu-and-kashmir/crafts/[craft]/page.tsx', 'app/state/jammu-and-kashmir/journal/[article]/page.tsx', 'components/state/BiharJournal.tsx', 'app/state/bihar/crafts/[craft]/page.tsx', 'app/state/bihar/journal/[article]/page.tsx', 'components/product/ProductDetail.tsx', 'components/product/ProductGallery.tsx', 'components/shared/SelectField.tsx', 'components/layout/TopNav.tsx', 'components/language/LanguageDropdown.tsx', 'components/layout/CraftSearch.tsx', 'components/layout/SiteFooter.tsx', 'components/landing/RegionalStoryRail.tsx', 'components/commerce/ShopControls.tsx']) {
  const source = read(filename);
  const visit = node => {
    if (ts.isCallExpression(node) && ['copy', 'hindi', 't', 'sentence', 'phrase', 'text', 'translate'].includes(node.expression.getText(source))) {
      const first = node.arguments[0];
      const keys = filename === 'components/state/JharkhandJournal.tsx' || filename.startsWith('app/state/jharkhand/') ? jh
        : filename === 'components/state/OdishaJournal.tsx' || filename.startsWith('app/state/odisha/') ? od
        : filename === 'components/state/WestBengalJournal.tsx' || filename.startsWith('app/state/west-bengal/') ? wb
        : filename === 'components/state/JammuKashmirJournal.tsx' || filename.startsWith('app/state/jammu-and-kashmir/') ? jk
        : filename === 'components/state/BiharJournal.tsx' || filename.startsWith('app/state/bihar/') ? bihar
        : filename === 'app/page.tsx' ? home : shared;
      const namespaces = filename === 'components/product/ProductDetail.tsx' ? [bihar, jk, wb, od, jh] : [keys];
      if (first && ts.isStringLiteral(first) && namespaces.some(entries => !entries.has(first.text))) errors.push(`${filename}: missing ${first.text}`);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
}
if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
else console.log(`Hindi pilot coverage passed: ${shared.size} shared keys, ${home.size - shared.size} homepage-only keys, ${bihar.size - home.size} Bihar keys, ${jk.size - home.size} Jammu/Kashmir keys, ${wb.size - home.size} West Bengal keys, ${od.size - home.size} Odisha keys, ${jh.size - home.size} Jharkhand keys; matching placeholders.`);
