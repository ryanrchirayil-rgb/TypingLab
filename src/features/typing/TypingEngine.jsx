import { useEffect, useRef, useState } from 'react';
import { passages } from './passages';
import { stats } from './calculations';
import { load, save } from '../../storage';

const makeText = level => [...passages[level]].sort(() => Math.random() - 0.5).join(' ');

export default function TypingEngine({ timed = true }) {
  const [duration, setDuration] = useState(() => load('duration', 30));
  const [level, setLevel] = useState(() => load('level', 'Beginner'));
  const [text, setText] = useState(() => makeText(level));
  const [typed, setTyped] = useState('');
  const [start, setStart] = useState(null);
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);
  const [history, setHistory] = useState(() => load('history', []));
  const input = useRef(null);
  const s = stats(typed, text, elapsed);
  useEffect(() => { if (typed) document.querySelector('.cur')?.scrollIntoView({ block: 'nearest' }); }, [typed]);

  function reset(newText = text) {
    setText(newText); setTyped(''); setStart(null); setElapsed(0); setDone(false);
    setTimeout(() => input.current?.focus(), 0);
  }
  function finish(finalTyped, seconds) {
    setElapsed(seconds); setDone(true);
    if (!timed) return;
    const r = stats(finalTyped, text, seconds);
    const next = [{ ...r, duration, level, seconds: Math.round(seconds), at: Date.now() }, ...history].slice(0, 20);
    setHistory(next); save('history', next);
    save('best', { wpm: Math.max(r.wpm, load('best', {}).wpm || 0), accuracy: Math.max(r.accuracy, load('best', {}).accuracy || 0) });
  }
  useEffect(() => {
    if (!start || done) return;
    const id = setInterval(() => {
      const t = (Date.now() - start) / 1000;
      if (timed && t >= duration) finish(typed, duration); else setElapsed(t);
    }, 200);
    return () => clearInterval(id);
  });
  function type(e) {
    if (done) return;
    const value = e.target.value.slice(0, text.length);
    const begun = start || Date.now();
    if (!start) setStart(begun);
    setTyped(value);
    const t = (Date.now() - begun) / 1000;
    if (timed && t >= duration) finish(typed, duration);
    else if (value.length === text.length) finish(value, t);
  }
  const best = load('best', {});

  return (
    <section className="card" onKeyDown={e => e.key === 'Escape' && reset()}>
      <div className="row">
        <label>Level <select value={level} onChange={e => { setLevel(e.target.value); save('level', e.target.value); reset(makeText(e.target.value)); }}>
          {Object.keys(passages).map(l => <option key={l}>{l}</option>)}
        </select></label>
        {timed && [15, 30, 60, 120].map(d => <button key={d} className={d === duration ? 'on' : ''} onClick={() => { setDuration(d); save('duration', d); reset(); }}>{d}s</button>)}
      </div>
      <div className="row stats">
        <span>{timed ? Math.max(0, Math.ceil(duration - elapsed)) + 's left' : Math.round(typed.length / text.length * 100) + '% done'}</span>
        <span>{s.wpm} WPM</span><span>{s.accuracy}% accuracy</span><span>{s.correct} correct</span><span>{s.wrong} wrong</span>
      </div>
      <p className="passage" aria-label="Passage to type" onClick={() => input.current.focus()}>
        {[...text].map((c, i) => <span key={i} className={i < typed.length ? (typed[i] === c ? 'ok' : 'bad') : i === typed.length ? 'cur' : ''}>{c}</span>)}
      </p>
      <textarea ref={input} value={typed} onChange={type} readOnly={done} rows="3" placeholder="Start typing here. Press Esc to restart."
        aria-label="Typing input" onPaste={e => e.preventDefault()} onDrop={e => e.preventDefault()} autoCorrect="off" autoCapitalize="off" spellCheck="false" />
      {done && <div role="status"><h2>{s.wpm} WPM at {s.accuracy}% accuracy</h2>
        <p>{s.correct} correct, {s.wrong} incorrect, in {Math.round(elapsed)} seconds. {s.accuracy < 95 ? 'Slow down a little and aim for 95% accuracy.' : 'Accurate typing. Try building speed next.'}</p></div>}
      <div className="row">
        <button onClick={() => reset()}>Try again</button>
        <button onClick={() => reset(makeText(level))}>New passage</button>
      </div>
      {timed && <div>
        <p>Personal best: {best.wpm || 0} WPM, {best.accuracy || 0}% accuracy</p>
        {history.length === 0 ? <p>No results yet. Finish a test to see it here.</p> :
          <ul>{history.slice(0, 5).map(h => <li key={h.at}>{h.wpm} WPM, {h.accuracy}%, {h.level}, {h.seconds}s</li>)}</ul>}
        <button onClick={() => { setHistory([]); save('history', []); save('best', {}); }}>Reset history</button>
      </div>}
    </section>
  );
}
