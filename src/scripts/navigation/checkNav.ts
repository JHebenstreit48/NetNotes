import path from 'node:path';

import { allNavFiles, inlineGroups, navRoot, readNavFile } from '@/scripts/navigation/navFile';
import { inScope } from '@/scripts/shared/utils/scope';

export type NavCheck = {
  split: string[]; // finished: every group has its own file
  partly: string[]; // some groups moved out, some still inside
  notSplit: string[]; // every group is still inside
  unfinished: string[]; // empty, or started but has no export
};

const rel = (file: string) => path.relative(navRoot, file).replace(/\\/g, '/');

/** Sort the menu files in scope by how far along they are */
export async function checkNav(within?: string): Promise<NavCheck> {
  const result: NavCheck = { split: [], partly: [], notSplit: [], unfinished: [] };

  for (const file of allNavFiles().filter((f) => inScope(rel(f), within))) {
    const nav = await readNavFile(file);
    if (!nav) {
      result.unfinished.push(rel(file));
      continue;
    }

    const inline = inlineGroups(nav).map((g) => g.name);
    if (!inline.length) result.split.push(rel(file));
    else {
      const line = `${rel(file)}  (still inside: ${inline.join(', ')})`;
      (nav.imported.length ? result.partly : result.notSplit).push(line);
    }
  }

  return result;
}