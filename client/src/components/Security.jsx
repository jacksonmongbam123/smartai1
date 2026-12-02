export default function Security() {
  return (
    <section className="section">
      <h2>Built with security</h2>
      <p className="lead">Your data stays private, encrypted, and fully in your control.</p>
      <ul className="checks">{['All data encrypted', 'No data sharing', 'Your details are private', 'GDPR compliant', 'Regular security audits'].map((x) => <li key={x}>✓ {x}</li>)}</ul>
    </section>
  );
}
