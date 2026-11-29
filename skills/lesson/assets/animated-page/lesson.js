// lesson.js — this piece's content: its blocks, their steps and the captions.
// The player (player.js) builds the controls and the timeline from this list.
// Everything below is a placeholder showing the shape; replace it with the lesson.

const $ = sel => document.querySelector(sel);
const on = (...sels) => sels.forEach(s => document.querySelectorAll(s).forEach(el => el.classList.add('on')));

lesson({
  // Text of the controls, in the lesson's language; every key and its English default is at
  // the top of player.js.
  // ui: { prev: 'Back (←)', next: 'Next (→ or space)', speed: 'Speed', ... },

  // Default pace: 1 is the pace the waits below are written in; 1.2 runs everything 20% faster.
  pace: 1,

  // The neutral state. The player calls it before every step, so each step draws its whole
  // state from here and the page is the same whether you arrive forward, backward or by #N.
  reset(){
    document.querySelectorAll('#scene .on, #scene .moved, #scene .lit')
      .forEach(el => el.classList.remove('on', 'moved', 'lit'));
  },

  blocks: [
    { name: 'Opening', steps: [
      { label: 'Title',
        run: p => p.title('Lesson 1', 'Lesson title', 'One line on what the audience will understand') },
      { label: 'A shape appears',
        caption: 'Each step is one moment of the scene. This line is what the presenter says.',
        run: () => on('#shape') },
      { label: 'The shape moves',
        caption: 'What stays on screen moves to its new place instead of starting over.',
        run: p => { on('#shape'); $('#shape').classList.add('moved'); p.later(() => on('#target'), 700); } },
    ]},
    { name: 'First block', steps: [
      { label: 'A line connects',
        caption: 'The line takes its time; the step asks continuous play to wait for it.',
        run: p => { on('#shape', '#target'); $('#shape').classList.add('moved');
          on('#link'); p.hold(1200);                          // the CSS transition lasts 1.2 s
          p.later(() => $('#target').classList.add('lit'), 1200); } },
      { label: 'Dots, one by one',
        caption: 'Timed events use later(), so play waits for the last one.',
        run: p => { on('#shape', '#target', '#link'); $('#shape').classList.add('moved'); $('#target').classList.add('lit');
          document.querySelectorAll('#dots circle').forEach((c, i) => p.later(() => c.classList.add('on'), 400 + i * 500));
          p.later(() => p.caption('A caption can change during the step, too.'), 2600); } },
      { label: 'Summary',
        run: p => p.summary('First block', 'What this block showed', [
          'A shape appears and <b>moves</b>',
          'A line connects it to a second shape',
          'Dots arrive one by one',
        ]) },
    ]},
  ],
});
