import { useState } from 'react';
import { useCases } from '../data.js';
export default function UseCases({ onTrial }) {
  const [open, setOpen] = useState(false);
  return (
    <section className="section alt">
      <h2>Never miss an important call again</h2>
      <p className="lead">MySA answers when you're unavailable, captures key details, takes messages, and keeps your business moving.</p>
      <button className="btn ghost" onClick={() => setOpen(true)}>What can Call Assist do?</button>
      <div className="cases">
        {useCases.map((c) => (
          <div className="case" key={c.title}>
            <h3>{c.title}</h3>
            <div className="two">
              <div><h4>With a chatbot</h4><ul>{c.other.map((x) => <li className="no" key={x}>✕ {x}</li>)}</ul></div>
              <div><h4>With MySA</h4><ul>{c.mysa.map((x) => <li className="yes" key={x}>✓ {x}</li>)}</ul></div>
            </div>
          </div>
        ))}
      </div>
      {open && (
        <div className="overlay" onClick={() => setOpen(false)}>
          <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button className="x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
            <h3>AI Call Assist</h3>
            <ul>{['Answer calls automatically', 'Handle incoming enquiries', 'Take detailed messages', 'Capture important information', 'Generate summaries', 'Never miss business opportunities'].map((x) => <li className="yes" key={x}>✓ {x}</li>)}</ul>
            <button className="btn" onClick={() => { setOpen(false); onTrial(); }}>Start free trial</button>
          </div>
        </div>
      )}
    </section>
  );
}
