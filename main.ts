// Entry: a small-batch kitchen perfume inspired by the publicly
// known notes of Black Opium (coffee, vanilla, jasmine, orange
// blossom, pear, pink pepper, patchouli, cedar). This is an
// original home recipe with my own proportions, not the brand
// formula and no affiliation. Coffee and vanilla carry the base,
// the white flowers lift the middle, pear and pink pepper open
// it bright, patchouli and cedar keep it from turning to syrup.
// Writes /output/entry.txt. Locally: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const base =
  'For 30ml: dissolve 2.4g vanilla oleoresin and 1.2g coffee ' +
  'absolute in 24ml perfumer alcohol, then stir in 0.5g patchouli ' +
  'oil and 0.4g cedarwood oil for the dark woody floor';
const heart =
  'add 0.9g jasmine absolute and 0.7g orange blossom absolute, ' +
  'the white-flower heart that keeps the coffee from smelling ' +
  'like a cafe spill';
const opening =
  'finish with 0.55g pear ester blend and 0.2g pink pepper oil ' +
  'for the sparkling first minute, top to 30ml, rest the sealed ' +
  'bottle 3 weeks in the dark, shaking gently every few days';
const safety =
  'patch-test on the inner elbow for 24 hours, keep off broken ' +
  'skin, and treat it as a scent for fabric and pulse points, ' +
  'never a drink, however good the coffee note smells';

const line = [base, heart, opening, safety].join('; ') + '.';

if (line.includes('\n')) throw new Error('recipe must stay one block');
const length = [...line].length;
if (length > 1000) throw new Error(`over gate: ${length}`);
if (length < 400) throw new Error('too thin to follow');

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'entry.txt'), line + '\n', 'utf8');
console.log(`wrote recipe, ${length} chars`);
