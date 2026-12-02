import { useState } from 'react';
import { showcase } from '../data.js';
export default function Showcase() {
  const [i, setI] = useState(0);
  const [tab, title, text] = showcase[i];
  return (
    <section className="section alt">
      <h2>Here's what makes MySA better</h2>
      <div className="tabs" role="tablist">
        {showcase.map(([t], idx) => (
          <button key={t} role="tab" aria-selected={idx === i} className={idx === i ? 'on' : ''} onClick={() => setI(idx)}>{t}</button>
        ))}
      </div>
      <div className="show">
        <p className="count">{i + 1} of {showcase.length} · {tab}</p>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </section>
  );
}
