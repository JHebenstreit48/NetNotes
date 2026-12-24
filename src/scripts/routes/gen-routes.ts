import pages from '@/domain/navigation/mainTabs';
import type { Subpage } from '@/types/navigation';

import { parseArgs } from '@/scripts/shared/args';
import { inScope } from '@/scripts/shared/utils/scope';
import { flattenNav } from '@/scripts/shared/model/flattenNav';
import { checkLinks } from '@/scripts/shared/model/linkStatus';
import { buildRouteIndex } from '@/scripts/shared/index/routeIndex';
import { relRoute } from '@/scripts/shared/index/routeChain';
import { locateLinks } from '@/scripts/pages/pageFile';
import { applyAddressFixes, planAddressFixes } from '@/scripts/routes/fixAddresses';

function main() {
  const { within, dryRun } = parseArgs(process.argv.slice(2));

  const routes = buildRouteIndex();
  const allLinks = locateLinks(flattenNav(pages as unknown as Subpage[]), routes);

  const wanted = new Set(
    allLinks.filter((l) => inScope(l.markdownFilePath, within)).map((l) => l.urlPath)
  );
  const links = checkLinks(allLinks, routes).filter((l) => wanted.has(l.urlPath));

  const fixes = planAddressFixes(links, routes);

  let lastFile = '';
  for (const { from, to, routeFile } of fixes) {
    if (routeFile !== lastFile) console.log(`\n${relRoute(routeFile)}`);
    console.log(`  ~ ${from}\n    to ${to}`);
    lastFile = routeFile;
  }

  console.log(`\nAddresses to update: ${fixes.length}`);
  if (dryRun) return console.log('\nPreview only. Nothing was changed.');

  applyAddressFixes(fixes);
  console.log(fixes.length ? '\nDone.' : '\nNothing needed to change.');
}

main();