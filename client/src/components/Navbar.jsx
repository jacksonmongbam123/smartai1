export default function Navbar({ onTrial }) {
  return (
    <header className="nav">
      <a className="brand" href="#top"><span className="dot">M</span>MySA</a>
      <nav>
        <a href="#compare">Why MySA</a>
        <a href="#plans">Pricing</a>
        <a href="#features">Features</a>
        <a href="#faq">FAQ</a>
      </nav>
      <button className="btn sm" onClick={onTrial}>Start free trial</button>
    </header>
  );
}
