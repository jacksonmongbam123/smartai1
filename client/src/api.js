const get = (p) => fetch(`/api${p}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.statusText))));
export const getPlans = () => get('/plans');
export const getTestimonials = () => get('/testimonials');
export const getFaqs = () => get('/faqs');
export const postLead = (body) =>
  fetch('/api/leads', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(async (r) => { const d = await r.json(); if (!r.ok) throw new Error(d.error || 'Something went wrong.'); return d; });
