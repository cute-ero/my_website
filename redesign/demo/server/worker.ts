import { refuseOutside } from './outside';

// Runs first in each of the app's workers, which have a fetch of their own.
const realFetch = self.fetch.bind(self);

self.fetch = async (input, init) => {
  refuseOutside(input);
  return realFetch(input, init);
};
