// lesson.js — this piece's content: the deck's parts, its slides with their steps, and the
// speaker notes as captions. The player (player.js) builds the controls and the timeline from
// this list; it is shared with the lesson skill, hence the name lesson({...}).
// Everything below is a placeholder showing the shape; replace it with the deck.

const $ = sel => document.querySelector(sel);
const on = (...sels) => sels.forEach(s => document.querySelectorAll(s).forEach(el => el.classList.add('on')));

// The slides' approved text, title and body, exactly as the gates approved it. A body may hold
// <p>, <ul> and <em> (the accent color).
const slides = {
  first: { title: 'Slide title: a sentence that states the slide’s point',
           body: '<p>The body as the audience reads it, exactly as approved.</p>' },
  second: { title: 'Another slide title that states its point',
            body: '<ul><li>A short phrase the presenter talks over</li><li>Another one</li></ul>' },
};

// slide(text, ...steps): the steps of one slide. Each shows the slide's text in its area before
// running; a slide that wasn't on screen fades in, and continuous play waits to read it.
let shown = null;
const slide = (text, ...steps) => steps.map(s => ({ ...s, run: p => {
  if (shown !== text){
    shown = text;
    const box = $('#slide-text');
    $('#slide-title').innerHTML = text.title; $('#slide-body').innerHTML = text.body || '';
    box.classList.remove('in'); void box.offsetWidth; box.classList.add('in');
    p.hold(((text.title + (text.body || '')).replace(/<[^>]+>/g, '').length) * 40);
  }
  if (s.run) s.run(p);
}}));

lesson({
  // Text of the controls, in the deck's language; every key and its English default is at
  // the top of player.js.
  // ui: { prev: 'Back (←)', next: 'Next (→ or space)', speed: 'Speed', ... },

  // Default pace: 1 is the pace the waits below are written in; 1.2 runs everything 20% faster.
  pace: 1,

  // The scene's neutral state. The player calls it before every step, so each step draws its
  // whole state from here and the page is the same whether you arrive forward, backward or by #N.
  reset(){
    document.querySelectorAll('#scene .on, #scene .moved, #scene .lit')
      .forEach(el => el.classList.remove('on', 'moved', 'lit'));
  },

  // One block per part of the arc; its slides in order; each caption is what the presenter says.
  blocks: [
    { name: 'Part I', steps: [
      { label: 'Cover',
        caption: 'What the presenter says while the cover is on.',
        run: p => { shown = null; p.title('Event or audience', 'Deck title', 'One line under the title'); } },
      ...slide(slides.first,
        { label: 'A shape appears',
          caption: 'Each step is one moment of the slide. This line is what the presenter says.',
          run: () => on('#shape') },
        { label: 'The shape moves',
          caption: 'The slide’s text stays; what stays in the scene moves instead of starting over.',
          run: p => { on('#shape'); $('#shape').classList.add('moved'); p.later(() => on('#target'), 700); } }),
    ]},
    { name: 'Part II', steps: [
      ...slide(slides.second,
        { label: 'A line connects',
          caption: 'The line takes its time; the step asks continuous play to wait for it.',
          run: p => { on('#shape', '#target'); $('#shape').classList.add('moved');
            on('#link'); p.hold(1200);                          // the CSS transition lasts 1.2 s
            p.later(() => $('#target').classList.add('lit'), 1200); } },
        { label: 'Dots, one by one',
          caption: 'Timed events use later(), so play waits for the last one.',
          run: p => { on('#shape', '#target', '#link'); $('#shape').classList.add('moved'); $('#target').classList.add('lit');
            document.querySelectorAll('#dots circle').forEach((c, i) => p.later(() => c.classList.add('on'), 400 + i * 500));
            p.later(() => p.caption('A caption can change during the step, too.'), 2600); } }),
    ]},
  ],
});
