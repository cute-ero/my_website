// Stands in for node:crypto in the one place Breader's notes code asks for it (lib/ai.ts seriesId),
// where any short name that is always the same for the same person will do.
import { nameOf } from './clips';

export function createHash(_kind: string) {
  let text = '';
  const hash = {
    update(more: string) {
      text += more;
      return hash;
    },
    digest: (_as: string) => nameOf(text),
  };
  return hash;
}
