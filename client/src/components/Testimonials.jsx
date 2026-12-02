export default function Testimonials({ items }) {
  return (
    <section className="section alt">
      <h2>What our users say</h2>
      <div className="grid">
        {items.map((t) => (
          <figure className="card quote" key={t._id}>
            <div className="stars" aria-label={`${t.rating} out of 5 stars`}>{'★'.repeat(t.rating)}</div>
            <blockquote>{t.quote}</blockquote>
            <figcaption><span className="av">{t.name[0]}</span><div><b>{t.name}</b><small>{t.role}</small></div></figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
