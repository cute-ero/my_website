import { mount } from 'svelte';
import '@fontsource-variable/overpass-mono';
import './tokens.css';
import './base.css';
import './named.css';
import './turn.css';
import './pageDots.css';
import App from './App.svelte';

const target = document.getElementById('app');
if (!target) throw new Error('index.html has no #app element');

// Nothing may move before the first click, so the first render plays no transitions.
mount(App, { target, intro: false });
