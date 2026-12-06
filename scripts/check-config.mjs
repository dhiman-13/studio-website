/* Lists the values in src/data/site.js that are still placeholders.
   Run with:  npm run check-config */
import { site, isSet, missingValues } from '../src/data/site.js';

const missing = missingValues();
console.log('\nS.K. Studio: config check (src/data/site.js)\n');
if (missing.length === 0) console.log('  All values are filled in.');
else for (const m of missing) console.log(`  [ ] ${m}`);
if (!isSet(site.weddingsCount)) console.log('  [ ] Number of weddings (weddingsCount): optional, only if confirmed');
console.log('\n  Also double-check (marked [CONFIRM] in the file):');
console.log(`  - Phone: ${site.phone.display}`);
console.log(`  - WhatsApp: ${site.whatsapp}`);
console.log(`  - Website address: ${site.url}\n`);
