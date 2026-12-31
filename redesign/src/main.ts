import { mount } from 'svelte';
import { inject as countVisits } from '@vercel/analytics';
import { injectSpeedInsights as measureSpeed } from '@vercel/speed-insights';
import '@fontsource-variable/overpass-mono';
import './tokens.css';
import './base.css';
import './named.css';
import './turn.css';
import './pageDots.css';
import App from './App.svelte';
import { keepDatabaseAwake } from './lib/awake';

const target = document.getElementById('app');
if (!target) throw new Error('index.html has no #app element');

// Nothing may move before the first click, so the first render plays no transitions.
mount(App, { target, intro: false });

if (import.meta.env.PROD) {
  countVisits();
  measureSpeed();
  keepDatabaseAwake();
}
