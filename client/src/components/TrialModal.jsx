import { useState } from 'react';
import { postLead } from '../api.js';
export default function TrialModal({ plan, billing, onClose }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ state: 'idle', msg: '' });
  const submit = async (e) => {
    e.preventDefault();
    setStatus({ state: 'busy', msg: '' });
    try { await postLead({ email, plan, billing }); setStatus({ state: 'done', msg: '' }); }
    catch (err) { setStatus({ state: 'error', msg: err.message }); }
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
        <button className="x" aria-label="Close" onClick={onClose}>×</button>
        {status.state === 'done' ? (
          <><h3>You're on the list</h3><p>We saved {email} for the {plan} plan trial.</p><button className="btn" onClick={onClose}>Close</button></>
        ) : (
          <form onSubmit={submit}>
            <h3>Start your 7-day free trial</h3>
            <p>{plan} plan, billed {billing}.</p>
            <label htmlFor="em">Email address</label>
            <input id="em" type="email" required autoFocus value={email} onChange={(e) => setEmail(e.target.value)} />
            {status.state === 'error' && <p className="err" role="alert">{status.msg}</p>}
            <button className="btn" disabled={status.state === 'busy'}>{status.state === 'busy' ? 'Saving…' : 'Start free trial'}</button>
          </form>
        )}
      </div>
    </div>
  );
}
