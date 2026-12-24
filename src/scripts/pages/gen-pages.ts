import path from 'node:path';

import pages from '@/domain/navigation/mainTabs';
import type { Subpage } from '@/types/navigation';

import { parseArgs } from '@/scripts/shared/args';
import { writeText } from '@/scripts/shared/utils/fs';
import { inScope } from '@/scripts/shared/utils/scope';
import { flattenNav } from '@/scripts/shared/model/flattenNav';
import { checkLinks } from '@/scripts/shared/model/linkStatus';
import { buildRouteIndex } from '@/scripts/shared/index/routeIndex';
import { loadNotes } from '@/scripts/pages/notesList';
import { locateLinks } from '@/scripts/pages/pageFile';
import { pagesRoot } from '@/scripts/pages/pageFolders';
import { planPage, type PlannedPage } from '@/scripts/pages/planPages';

const rel = (file: string) => path.relative(pagesRoot, file).replace(/\\/g, '/');

async function main() {
  const { within, dryRun } = parseArgs(process.argv.slice(2));

  const routes = buildRouteIndex();
  const links = locateLinks(flattenNav(pages as unknown as Subpage[]), routes);
  const notes = await loadNotes();

  const missing = new Set(
    checkLinks(links, routes)
      .filter((l) => l.status === 'noPage')
      .map((l) => l.urlPath)
  );

  const planned: PlannedPage[] = [];
  const waiting: string[] = [];

  for (const { leaf, pageFsPath, markdownFilePath } of links) {
    // --within can use the menu's names or the real folder names
    const isInScope = inScope(markdownFilePath, within) || inScope(rel(pageFsPath), within);
    if (!missing.has(leaf.urlPath) || !isInScope) continue;

    const page = planPage(leaf, pageFsPath, notes);
    if (!page) continue;

    // Glossary stays simple: no page until its note is written
    const isGlossary = leaf.crumbs[0].startsWith('Glossary');
    if (isGlossary && !page.hasNote) waiting.push(leaf.urlPath);
    else planned.push(page);
  }

  for (const p of planned) {
    const note = p.hasNote ? '  (note is written)' : '';
    console.log(`${p.isNew ? '  + new  ' : '  ~ fill '} ${rel(p.file)}${note}`);
  }

  console.log(`\nNew pages: ${planned.filter((p) => p.isNew).length}`);
  console.log(`Empty pages to fill in: ${planned.filter((p) => !p.isNew).length}`);
  if (waiting.length) console.log(`Glossary pages waiting for a note: ${waiting.length}`);

  if (dryRun) return console.log('\nPreview only. Nothing was changed.');

  for (const { file, content } of planned) writeText(file, content);
  console.log(planned.length ? '\nDone.' : '\nNo pages needed.');
}

main();