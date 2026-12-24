import fs from 'node:fs';
import path from 'node:path';

import type { Subpage } from '@/types/navigation';
import { componentNameFor, newFileNameFor } from '@/scripts/shared/utils/naming';

const words = (text: string) => text.match(/[A-Za-z0-9]+/g) ?? [];

/** The part of the URL that belongs to this group: ".../data-link/..." -> "data-link" */
function urlPart(group: Subpage): string {
  let node = group;
  let depth = 0;

  while (node.subpages?.length) {
    node = node.subpages[0];
    depth++;
  }

  return (node.path ?? '').split('/').filter(Boolean).at(-1 - depth) ?? '';
}

/**
 * Name a group from its URL, but keep the capitals used in the menu.
 * Falls back to the menu name if the two have no words in common.
 */
function readableName(group: Subpage): string {
  const fromMenu = new Map(words(group.name).map((w) => [w.toLowerCase(), w]));
  const fromUrl = words(urlPart(group));

  if (!fromUrl.some((w) => w !== 'and' && fromMenu.has(w))) return group.name;
  return fromUrl.map((w) => fromMenu.get(w) ?? w).join(' ');
}

export type GroupName = { constName: string; fileName: string };

/** Pick names for a group, reusing a file or folder that is already there */
export function nameGroup(group: Subpage, folder: string): GroupName {
  const name = readableName(group);
  const constName = componentNameFor(name);

  // An existing file may be named after the URL or after the menu
  const options = [constName, componentNameFor(group.name)].map((o) => o.toLowerCase());

  const existing = fs.existsSync(folder) ? fs.readdirSync(folder) : [];
  const match = existing
    .map((e: string) => path.parse(e).name)
    .find((e: string) => options.includes(e.toLowerCase()));

  return { constName, fileName: match ?? newFileNameFor(name) };
}