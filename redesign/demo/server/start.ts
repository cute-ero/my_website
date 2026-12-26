import { setDevice } from './device';
import { openDoors } from './doors';
import { hearOrders } from './report';
import { seed } from './seed';
import { followSite } from './theme';

// Runs before Breader's own app, which then finds a library, a reader and servers that answer.
// The page starts the app when this promise is kept (build.mjs).
setDevice();
followSite();
hearOrders();
openDoors();
Object.assign(window, { breaderDemo: seed() });
