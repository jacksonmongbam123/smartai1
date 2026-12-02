import { useEffect, useState } from 'react';

function Counter({ to, label }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setN(to);
    let raf, t0;
    const step = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / 1200, 1);
      setN(Math.round(to * p));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <div><b>{n.toLocaleString()}+</b><span>{label}</span></div>;
}

export default function Hero({ onTrial }) {
  return (
    <section id="top" className="hero">
      <p className="chips">Available on WhatsApp · iOS · Android · Web</p>
      <h1>Your Personal AI Assistant</h1>
      <p className="sub">The intelligence layer for your life</p>
      <button className="btn" onClick={onTrial}>Start free trial</button>
      <div className="phone" aria-hidden="true">
        <div className="call">
          <small>Today · 10:40 am · Call Assist</small>
          <b>Aman Sharma</b>
          <p>Someone called from Indore asking about the project quote. Wants a callback before 5 pm.</p>
          <small>1:43s</small>
        </div>
      </div>
      <div className="stats">
        <Counter to={10000} label="Active users" />
        <Counter to={250000} label="Reminders scheduled" />
        <Counter to={50000} label="Calls managed" />
      </div>
      <p className="rating">★ 4.7 from 1,345+ Google reviews</p>
    </section>
  );
}
