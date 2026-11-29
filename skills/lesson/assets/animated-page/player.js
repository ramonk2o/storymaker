// player.js — the animated page's engine: steps, captions, controls, speed, continuous play,
// shortcuts and the #N deep link. A piece doesn't edit this file; its content lives in
// lesson.js and lesson.css. See references/animated-page.md in the lesson skill.
(function(){
'use strict';

// Text of the controls; lesson.js overrides it with `ui: {...}` in the lesson's language.
const UI = {
  prevBlock: 'Previous block (Shift+←)', prev: 'Back (←)', next: 'Next (→ or space)',
  nextBlock: 'Next block (Shift+→)', play: 'Play to the end (P)', pause: 'Pause (P)',
  captions: 'Captions (L)', speed: 'Speed', speedTip: 'Speed of the animations (+ and −)',
  blockTip: 'Go to the start of: ', step: 'Step',
};
const SPEEDS = [.75, 1, 1.5, 2];
const KEY = 'animated-page-';   // browser storage, shared by every piece on this computer

// Continuous play: how long a step stays before the next one (ms, at 1×).
const MIN_STEP = 3200;                       // shortest step
const AFTER_ANIMATION = 1600;                // pause after the step's last timed event
const READ_BASE = 1400, READ_PER_CHAR = 55;  // reading time of a caption
const TITLE_HOLD = 4500;                     // a title screen
const SUMMARY_PER_CHAR = 45;                 // reading time of a summary's items

let pace = 1, speed = 1, rate = 1;           // rate = pace × speed scales every wait and transition
let steps = [], blocks = [], cur = -1, reset = null, playing = false;
let timers = [], pending = 0, gen = 0;
const T = {start: 0, end: 0, capAt: 0, capLen: 0, read: 0};
const now = () => performance.now() - T.start;

const h = (tag, attrs = {}, html = '') => {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  el.innerHTML = html; return el;
};

// ---------- what a step calls ----------
// later(fn, ms): runs fn ms into the step, scaled by the speed; continuous play waits for it.
function later(fn, ms){
  const d = ms / rate, g = gen;
  T.end = Math.max(T.end, now() + d);
  timers.push(setTimeout(() => { if (g === gen) fn(); }, d));
}
// hold(ms): an animation the page doesn't time through later (a CSS transition, a 3D tween)
// asks continuous play to wait ms, scaled by the speed.
function hold(ms){ T.end = Math.max(T.end, now() + ms / rate); }
// busy(): an animation of unknown length; continuous play waits until the returned done() is called.
function busy(){
  const g = gen; let open = true; pending++;
  return () => { if (open && g === gen){ open = false; pending--; T.end = Math.max(T.end, now()); } };
}

let $cap, $title, $summary, capTimer = null;
function caption(html){
  clearTimeout(capTimer); $cap.classList.remove('on');
  if (!html){ T.capLen = 0; return; }
  capTimer = setTimeout(() => { $cap.innerHTML = html; $cap.classList.add('on'); },
    $cap.textContent ? 400 / rate : 0);
  T.capAt = now(); T.capLen = html.replace(/<[^>]+>/g, '').length;
}
function screenOn(el){
  document.getElementById('stage').classList.add('screen');
  el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
}
function title(kicker, big, small){
  const [k, b, s] = $title.children;
  k.textContent = kicker || ''; b.textContent = big || ''; s.textContent = small || '';
  screenOn($title); hold(TITLE_HOLD);
}
function summary(kicker, heading, items){
  $summary.querySelector('.kicker').textContent = kicker || '';
  $summary.querySelector('h2').textContent = heading || '';
  const ol = $summary.querySelector('ol');
  ol.innerHTML = items.map((t, i) => `<li><span class="n">${i + 1}</span><span>${t}</span></li>`).join('');
  screenOn($summary);
  [...ol.children].forEach((li, i) => later(() => li.classList.add('in'), 500 + i * 550));
  T.read = Math.max(T.read, items.join(' ').replace(/<[^>]+>/g, '').length * SUMMARY_PER_CHAR);
}

// ---------- navigation ----------
let $ticks = [], $blocks = [], $count, $where, $play, $cc, $speedBtns = [];
function blockOf(n){ return blocks.findIndex(b => n >= b.from && n <= b.to); }
function go(n){
  n = Math.max(0, Math.min(steps.length - 1, n));
  if (n === cur) return;
  timers.forEach(clearTimeout); timers = []; gen++; pending = 0; cur = n;
  Object.assign(T, {start: performance.now(), end: 0, capAt: 0, capLen: 0, read: 0});
  document.getElementById('stage').classList.remove('screen');
  $title.classList.remove('on'); $summary.classList.remove('on');
  if (reset) reset(player);
  const s = steps[n];
  caption(s.caption || '');
  if (s.run) s.run(player);
  $ticks.forEach((t, i) => { t.classList.toggle('on', i === n); t.classList.toggle('done', i < n); });
  blocks.forEach((b, i) => $blocks[i].classList.toggle('cur', n >= b.from && n <= b.to));
  $count.textContent = (n + 1) + ' / ' + steps.length;
  $where.innerHTML = '<b>' + blocks[blockOf(n)].name + '</b> · ' + (s.label || '');
  try { history.replaceState(null, '', '#' + (n + 1)); } catch (e) {}
}
function goBlock(d){
  const b = blockOf(cur);
  if (d < 0 && cur > blocks[b].from) return go(blocks[b].from);   // back: first to this block's start
  go(blocks[Math.max(0, Math.min(blocks.length - 1, b + d))].from);
}

function setSpeed(v){
  speed = v; rate = pace * speed;
  document.documentElement.style.setProperty('--tf', (1 / rate).toFixed(3));
  $speedBtns.forEach((b, i) => b.classList.toggle('on', SPEEDS[i] === v));
  try { localStorage.setItem(KEY + 'speed', String(v)); } catch (e) {}
}
function nudgeSpeed(d){
  const i = SPEEDS.indexOf(speed);
  setSpeed(SPEEDS[Math.max(0, Math.min(SPEEDS.length - 1, i + d))]);
}
function setCaptions(on){
  document.body.classList.toggle('nocaptions', !on); $cc.classList.toggle('on', on);
  $cc.setAttribute('aria-pressed', String(on));
  try { localStorage.setItem(KEY + 'captions', on ? '1' : '0'); } catch (e) {}
}
function setPlay(on){
  playing = on; $play.classList.toggle('on', on); $play.textContent = on ? '❚❚' : '▶';
  $play.title = on ? UI.pause : UI.play; $play.setAttribute('aria-label', $play.title);
}
// A step is done when its timed events, its animations, the caption's reading time and the
// shortest step time have all passed. Reading time follows the speed only by its square root.
function stepDone(){
  if (pending > 0) return false;
  const root = Math.sqrt(speed);
  const read = T.capLen ? T.capAt + (READ_BASE + T.capLen * READ_PER_CHAR) / root : 0;
  return now() >= Math.max(MIN_STEP / root, T.end + AFTER_ANIMATION / rate, read, T.read / root);
}

// ---------- building the page ----------
function build(){
  const stage = document.getElementById('stage');
  $title = h('div', {class: 'screen-title', 'aria-live': 'polite'},
    '<div class="kicker"></div><div class="big"></div><div class="small"></div>');
  $summary = h('div', {class: 'screen-summary', 'aria-live': 'polite'},
    '<div class="kicker"></div><h2></h2><ol></ol>');
  stage.append($title, $summary);

  const capBand = h('div', {id: 'captions', 'aria-live': 'polite'}, '<span></span>');
  $cap = capBand.firstChild;

  const hud = h('div', {id: 'hud'}, `
    <div id="timeline"></div>
    <div class="row">
      <button class="nav" id="prevBlock">«</button>
      <button class="nav" id="prev">‹</button>
      <button class="nav wide" id="play">▶</button>
      <div id="count"></div>
      <button class="nav" id="next">›</button>
      <button class="nav" id="nextBlock">»</button>
      <button class="nav wide" id="cc">CC</button>
      <div id="where"></div>
      <div id="speed"><span></span></div>
    </div>`);
  const tip = h('div', {id: 'tip'});
  document.body.append(capBand, hud, tip);

  const label = (id, text) => { const b = hud.querySelector('#' + id); b.title = text; b.setAttribute('aria-label', text); return b; };
  label('prevBlock', UI.prevBlock).onclick = () => goBlock(-1);
  label('prev', UI.prev).onclick = () => go(cur - 1);
  label('next', UI.next).onclick = () => go(cur + 1);
  label('nextBlock', UI.nextBlock).onclick = () => goBlock(1);
  $cc = label('cc', UI.captions);
  $cc.onclick = () => setCaptions(document.body.classList.contains('nocaptions'));
  $play = hud.querySelector('#play');
  $play.onclick = () => { if (!playing && cur === steps.length - 1) go(0); setPlay(!playing); };
  $count = hud.querySelector('#count'); $where = hud.querySelector('#where');

  const $speed = hud.querySelector('#speed');
  $speed.firstElementChild.textContent = UI.speed;
  const fmt = new Intl.NumberFormat(document.documentElement.lang || undefined);
  $speedBtns = SPEEDS.map(v => {
    const b = h('button', {title: UI.speedTip}, fmt.format(v) + '×');
    b.onclick = () => setSpeed(v); $speed.appendChild(b); return b;
  });

  const $timeline = hud.querySelector('#timeline');
  blocks.forEach(bk => {
    const el = h('div', {class: 'block'}); el.style.flex = String(bk.to - bk.from + 4);
    const lb = h('button', {class: 'label', title: UI.blockTip + bk.name});
    lb.textContent = bk.name; lb.onclick = () => go(bk.from);
    const tk = h('div', {class: 'ticks'});
    for (let i = bk.from; i <= bk.to; i++){
      const t = h('div', {class: 'tick'});
      t.onclick = () => go(i);
      t.onmouseenter = () => {
        const r = t.getBoundingClientRect();
        tip.textContent = (i + 1) + ' · ' + (steps[i].label || UI.step + ' ' + (i + 1));
        tip.style.left = Math.min(innerWidth - 90, Math.max(90, r.left + r.width / 2)) + 'px';
        tip.style.top = (r.top - 8) + 'px'; tip.classList.add('on');
      };
      t.onmouseleave = () => tip.classList.remove('on');
      tk.appendChild(t); $ticks[i] = t;
    }
    el.append(lb, tk); $timeline.appendChild(el); $blocks.push(el);
  });

  // a click outside the controls advances; a click on them doesn't keep the focus
  addEventListener('click', e => {
    if (!hud.contains(e.target)) go(cur + 1); else e.target.closest('button')?.blur();
  });
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key;
    if ((k === ' ' || k === 'Enter') && e.target.closest && e.target.closest('button')) return;   // a focused control
    if (e.shiftKey && k === 'ArrowRight'){ e.preventDefault(); goBlock(1); }
    else if (e.shiftKey && k === 'ArrowLeft'){ e.preventDefault(); goBlock(-1); }
    else if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(k)){ e.preventDefault(); go(cur + 1); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)){ e.preventDefault(); go(cur - 1); }
    else if (k === 'p' || k === 'P') $play.click();
    else if (k === 'l' || k === 'L') $cc.click();
    else if (k === 'Home') go(0);
    else if (k === 'End') go(steps.length - 1);
    else if (k >= '1' && k <= '9'){ const b = blocks[+k - 1]; if (b) go(b.from); }
    else if (k === '+' || k === '=') nudgeSpeed(1);
    else if (k === '-' || k === '_') nudgeSpeed(-1);
  });
  addEventListener('hashchange', () => go((parseInt(location.hash.slice(1)) || 1) - 1));

  // the bar fades while the mouse is idle and comes back when it moves
  let idle = null;
  const wake = () => { document.body.classList.remove('idle'); clearTimeout(idle);
    idle = setTimeout(() => document.body.classList.add('idle'), 2500); };
  addEventListener('mousemove', wake); addEventListener('touchstart', wake, {passive: true}); wake();

  setInterval(() => {
    if (!playing || !stepDone()) return;
    if (cur >= steps.length - 1) setPlay(false); else go(cur + 1);
  }, 250);
}

// ---------- lesson({...}) ----------
// Called once by lesson.js with the blocks and their steps (see lesson.js for the shape).
function lesson(cfg){
  Object.assign(UI, cfg.ui || {});
  pace = cfg.pace || 1; reset = cfg.reset || null;
  steps = []; blocks = [];
  cfg.blocks.forEach(b => {
    const from = steps.length; steps.push(...b.steps);
    blocks.push({name: b.name, from, to: steps.length - 1});
  });
  build();
  let saved = 1; try { saved = parseFloat(localStorage.getItem(KEY + 'speed')) || 1; } catch (e) {}
  setSpeed(SPEEDS.includes(saved) ? saved : 1);
  let cc = true; try { cc = localStorage.getItem(KEY + 'captions') !== '0'; } catch (e) {}
  setCaptions(cc);
  setPlay(false);
  go((parseInt(location.hash.slice(1)) || 1) - 1);
}

// What lesson.js and a step's run(p) can use.
const player = {
  later, hold, busy, caption, title, summary, go,
  get rate(){ return rate; }, get speed(){ return speed; }, get step(){ return cur; },
  get stage(){ return document.getElementById('stage'); },
};
window.lesson = lesson;
window.player = player;
})();
