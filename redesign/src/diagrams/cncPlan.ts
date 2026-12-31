import type { Plan } from './plans.ts';

// The grid: what is on the sheet, what reads it, who looks at the problems, who decides.
const [SHEET, FIRST, MIDDLE, THIRD, LAST] = [0, 18, 42, 66, 90];
const ROWS = [8, 29, 50, 71, 92];
const [ONE, TWO, THREE, FOUR, FIVE] = ROWS;

// How a machine's file is checked against its drawing: by code first, then by the harness for what
// code could not read. The sheet stands beside the plan, so its wires leave from the left edge.
export const CNC_PLAN: Plan = {
  areas: [{ name: 'Harness', rows: [THREE, FIVE], nameAt: THIRD }],
  nodes: [
    { id: 'sheet', name: 'Sheet', x: SHEET, rows: ROWS, isElsewhere: true },

    { id: 'file', name: 'Machine file', about: 'NC1', x: FIRST, rows: [ONE], tells: 'What the cutting machine will follow' },
    { id: 'lines', name: 'Vector reader', about: 'No AI', x: FIRST, rows: [TWO], tells: 'Reads the lines and numbers in the PDF' },
    { id: 'handover', name: 'Handover', about: 'Hard parts only', x: FIRST, rows: [FOUR], tells: 'A part that code got wrong goes to AI' },
    { id: 'welga', name: 'Welga', about: 'Splits the page', x: FIRST, rows: [FIVE], tells: 'Finds every part in the picture' },

    { id: 'compare', name: 'Compare', about: 'All in code', x: MIDDLE, rows: [ONE, TWO], isMain: true, tells: 'Holes, cuts, bevels, sizes, outline' },
    { id: 'check', name: 'Save check', about: 'Does it add up?', x: MIDDLE, rows: [THREE], tells: 'Numbers that do not add up go back' },
    { id: 'readers', name: 'AI readers', about: 'Up to 20 at once', x: MIDDLE, rows: [FOUR, FIVE], isMain: true, tells: 'One for each part, sharing one cache' },

    { id: 'reviewer', name: 'Reviewer', about: 'Sees the problems', x: THIRD, rows: [ONE], tells: 'Settles what is fine, with a reason' },
    { id: 'gateway', name: 'LLM gateway', about: 'Keeps the limits', x: THIRD, rows: [FIVE], tells: 'Every AI call waits for a free seat' },

    { id: 'lead', name: 'Lead', about: 'Confirms', x: LAST, rows: [ONE], tells: 'Has the last word on every problem' },
    { id: 'lessons', name: 'Lessons', about: 'For next time', x: LAST, rows: [FOUR], tells: 'Confirmed fixes are taught to readers' },
    { id: 'models', name: 'AI models', about: 'Look at pictures', x: LAST, rows: [FIVE], tells: 'Asked only when code cannot read it' },
  ],
  wires: [
    ['sheet', 'file'],
    ['sheet', 'lines'],
    ['sheet', 'welga'],
    ['file', 'compare'],
    ['lines', 'compare'],
    ['lines', 'handover'],
    ['handover', 'readers'],
    ['welga', 'readers'],
    ['compare', 'readers'],
    ['compare', 'reviewer'],
    ['reviewer', 'lead'],
    ['lead', 'lessons'],
    ['lessons', 'readers'],
    ['readers', 'models'],
  ],
  runs: [
    {
      name: 'Good file',
      says: 'Code reads the PDF’s lines, with no AI',
      steps: [
        { send: ['sheet>file', 'sheet>lines'], shows: 'read' },
        { send: ['file>compare', 'lines>compare'] },
        { send: [], shows: 'good' },
      ],
    },
    {
      name: 'Wrong hole',
      says: 'A hole is 1/8 off, so a person looks',
      steps: [
        { send: ['sheet>file', 'sheet>lines'], shows: 'read' },
        { send: ['file>compare', 'lines>compare'] },
        { send: ['compare>reviewer'], shows: 'wrong' },
      ],
    },
    {
      name: 'Hard part',
      says: 'AI reads only the part code got wrong',
      steps: [
        { send: ['sheet>file', 'sheet>lines'], shows: 'read' },
        { send: ['file>compare', 'lines>compare'] },
        { send: ['compare>lines'], shows: 'hard' },
        { send: ['lines>handover'] },
        { send: ['handover>readers'] },
        { send: ['readers>models'] },
        { send: ['models>readers'] },
        { send: ['readers>compare'] },
        { send: [], shows: 'good' },
      ],
    },
    {
      name: 'Scan',
      says: 'A scan has no lines, so AI reads it',
      steps: [
        { send: ['sheet>file', 'sheet>welga'], shows: 'scan' },
        { send: ['file>compare', 'welga>readers'] },
        { send: ['readers>models'] },
        { send: ['models>readers'] },
        { send: ['readers>compare'] },
        { send: [], shows: 'scanGood' },
      ],
    },
    {
      name: 'Lesson',
      says: 'What a lead confirms, readers learn',
      steps: [
        { send: ['reviewer>lead'], shows: 'waiting' },
        { send: ['lead>lessons'], shows: 'confirmed' },
        { send: ['lessons>readers'] },
      ],
    },
  ],
};
