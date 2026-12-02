import { features } from '../data.js';
export default function Features() {
  return (
    <section id="features" className="section">
      <h2>A personal AI assistant in your pocket</h2>
      <p className="lead">Everything you need to automate your calls, tasks, and follow-ups.</p>
      <div className="grid">
        {features.map(([icon, title, text]) => (
          <article className="card" key={title}><span className="ico">{icon}</span><h3>{title}</h3><p>{text}</p></article>
        ))}
      </div>
    </section>
  );
}
