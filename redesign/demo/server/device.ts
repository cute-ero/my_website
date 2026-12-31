// How the app finds this browser. Two things are told apart from the truth, both so the demo needs
// no models: it says the device has little memory, so Breader reads aloud and finds panels on its
// server, and that it cannot keep the app offline, as this copy lives inside another site.
export function setDevice() {
  Object.defineProperty(navigator, 'deviceMemory', { value: 1, configurable: true });
  delete (Navigator.prototype as { serviceWorker?: unknown }).serviceWorker;
}
