export default function Faqs({ items }) {
  return (
    <section id="faq" className="section narrow">
      <h2>Frequently asked questions</h2>
      {items.map((f) => (
        <details key={f._id} className="faq"><summary>{f.question}</summary><p>{f.answer}</p></details>
      ))}
    </section>
  );
}
