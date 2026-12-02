import { useState } from 'react';
export default function Plans({ plans, onSelect }) {
  const [billing, setBilling] = useState('monthly');
  return (
    <section id="plans" className="section">
      <h2>Choose the plan that fits you</h2>
      <p className="lead">Start free. Upgrade anytime. No hidden fees. Every plan includes a 7-day free trial.</p>
      <div className="toggle" role="group" aria-label="Billing period">
        {['monthly', 'yearly'].map((b) => (
          <button key={b} className={billing === b ? 'on' : ''} aria-pressed={billing === b} onClick={() => setBilling(b)}>
            {b === 'monthly' ? 'Monthly' : 'Yearly'}
          </button>
        ))}
      </div>
      <div className="plans">
        {plans.map((p) => (
          <article key={p._id} className={`plan ${p.highlight ? 'hl' : ''}`}>
            {p.highlight && <span className="badge">Most popular</span>}
            <h3>{p.name}</h3>
            <p className="price">${p[billing]}<small>/{billing === 'monthly' ? 'month' : 'year'}</small></p>
            <ul>{p.features.map((f) => <li key={f.label}><span>{f.label}</span><b>{f.value}</b></li>)}</ul>
            <button className={`btn ${p.highlight ? '' : 'ghost'}`} onClick={() => onSelect(p.name, billing)}>Start free trial</button>
          </article>
        ))}
        {!plans.length && <p className="lead">Loading plans…</p>}
      </div>
    </section>
  );
}
