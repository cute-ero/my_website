import { json, type Ask, type Said } from './ask';

// The reader who is signed in, and their library. Breader only reads aloud for someone signed in.
export const LIBRARY_ID = 'showcase-library';
export const ACCOUNT = { email: 'reader@example.com', name: 'Reader', emailVerified: true };

const GIGABYTE = 1_073_741_824;

const library = {
  id: LIBRARY_ID,
  rev: 1,
  keyOnly: false,
  usedBytes: 0,
  quotaBytes: GIGABYTE,
  fileBytes: 0,
  expiresAt: null,
};

export function accountAnswer({ path }: Ask): Said {
  switch (path) {
    case '/v1/auth/get-session':
      return json({ user: ACCOUNT });
    case '/v1/login-options':
      return json({ google: false });
    case '/v1/session/account':
      return json({ outcome: 'same', account: ACCOUNT, library, key: null });
    case '/v1/session/key':
    case '/v1/libraries':
      return json({ library });
    case '/v1/account/keys':
      return json({ keys: null });
  }
  return undefined;
}
