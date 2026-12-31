import type { Item } from '../lib/glance';
import { stepRound, type By } from './rounds';

/** The facts of a name, of which one shows. They go round, as the wheel of names does. */
export class Facts {
  at = $state(0);

  constructor(readonly item: Item) {}

  go(by: By) {
    this.at = stepRound(this.at, by, this.item.points.length);
  }
}
