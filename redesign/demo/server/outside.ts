import { NOT_HERE } from './ask';

// The demo never asks another site for anything. The voice model an audiobook needs, for one, is a
// big download that a visitor should not start here.
export function refuseOutside(input: RequestInfo | URL) {
  const asked = input instanceof Request ? input.url : input;
  const address = new URL(asked, location.href);
  const isOnTheWeb = address.protocol.startsWith('http');
  if (isOnTheWeb && address.origin !== location.origin) throw new Error(NOT_HERE);
}
