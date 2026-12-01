const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The angle: the "weird" combo is actually a deliberate hot-cold, salty-sweet pairing.
const text =
  'Fries in soft-serve is not weird, it is a hot-cold, salty-sweet masterclass your taste buds have been begging for since childhood.';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text + '\n', 'utf8');
