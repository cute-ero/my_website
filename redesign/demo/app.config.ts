import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { loadConfigFromFile, mergeConfig, type Plugin } from 'vite';

// Builds Breader's own app, as it is, to live under /breader/ and talk to the pretend server.
// Run by build.mjs, which says where the Breader checkout is.
const BREADER = process.env.BREADER!;
const loaded = await loadConfigFromFile({ command: 'build', mode: 'production' }, join(BREADER, 'frontend/vite.config.ts'));
const base = loaded!.config;

// What only breader.site itself needs: its other pages, its offline list and its headers.
const NOT_HERE = ['breader-app-files', 'breader-site-headers'];
const plugins = (base.plugins!.flat() as Plugin[]).filter((plugin) => !NOT_HERE.includes(plugin.name));

// The page is not breader.site, so it does not claim to be to search engines.
const FOR_SEARCH = /\s*<(?:link rel="(?:canonical|manifest)"|meta (?:property="og:|name="(?:twitter:|google-site-verification|description")))[^>]*>/g;
const STRUCTURED = /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/;
const ENTRY = /<script type="module" crossorigin src="([^"]+)"><\/script>/;

const demoPage: Plugin = {
  name: 'demo-page',
  enforce: 'post',
  transformIndexHtml(html) {
    const start = '<script src="/breader/pretend.js"></script>\n    <script type="module">await breaderDemo; await import("$1");</script>';
    return html
      .replace(FOR_SEARCH, '')
      .replace(STRUCTURED, '')
      .replace('<head>', '<head>\n    <meta name="robots" content="noindex" />')
      .replace(ENTRY, start);
  },
};

// A voice's sample is played by an <audio>, which no fetch wrapper hears.
const sampleVoices: Plugin = {
  name: 'demo-voice-samples',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/voice/catalog.ts')) return null;
    return code.replace('`/voices/', '`/breader/voices/');
  },
};

const app = { ...base.build, rollupOptions: {} };

export default mergeConfig(
  { ...base, build: app, plugins: [...plugins, demoPage, sampleVoices] },
  {
    root: join(BREADER, 'frontend'),
    base: '/breader/',
    publicDir: false,
    build: {
      outDir: fileURLToPath(new URL('../public/breader', import.meta.url)),
      emptyOutDir: false,
      rollupOptions: { input: { main: 'index.html' } },
    },
  },
);
