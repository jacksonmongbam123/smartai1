import { comparison } from '../data.js';
export default function Comparison() {
  return (
    <section id="compare" className="section">
      <h2>Why MySA is built different from other AI tools</h2>
      <div className="two">
        <div className="panel"><h3>Other AI tools</h3><p>Great for answering questions, but they are just chatbots.</p></div>
        <div className="panel good"><h3>MySA</h3><p>Remembers all your details and handles daily operations automatically, so nothing slips through the cracks.</p></div>
      </div>
      <div className="scroll">
        <table>
          <thead><tr><th>Feature</th><th>General AI</th><th>MySA</th></tr></thead>
          <tbody>
            {comparison.map(([name, general]) => (
              <tr key={name}>
                <td>{name}</td>
                <td className={general ? 'yes' : 'no'}>{general ? '✓' : '✕'}</td>
                <td className="yes">✓</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
