const { VITE_SUPABASE_URL: url, VITE_SUPABASE_ANON_KEY: key } = import.meta.env;

/** The comments people left on the old site are in a database that is put to sleep after a week in which nobody
 *  asks it anything. So every visit asks for one row. */
export function keepDatabaseAwake() {
  if (!url || !key) return;
  fetch(`${url}/rest/v1/views?select=target_type&limit=1`, { headers: { apikey: key } }).catch(() => {});
}
