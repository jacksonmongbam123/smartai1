import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Comparison from './components/Comparison.jsx';
import Plans from './components/Plans.jsx';
import UseCases from './components/UseCases.jsx';
import Features from './components/Features.jsx';
import Showcase from './components/Showcase.jsx';
import Security from './components/Security.jsx';
import Testimonials from './components/Testimonials.jsx';
import Faqs from './components/Faqs.jsx';
import Footer from './components/Footer.jsx';
import TrialModal from './components/TrialModal.jsx';
import { getPlans, getTestimonials, getFaqs } from './api.js';

export default function App() {
  const [plans, setPlans] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [trial, setTrial] = useState(null); // { plan, billing } | null
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([getPlans(), getTestimonials(), getFaqs()])
      .then(([p, t, f]) => { setPlans(p); setTestimonials(t); setFaqs(f); })
      .catch(() => setError('Could not load content from the API. Is the server running and seeded?'));
  }, []);

  const openTrial = (plan = 'Silver', billing = 'monthly') => setTrial({ plan, billing });

  return (
    <>
      <Navbar onTrial={() => openTrial()} />
      <main>
        <Hero onTrial={() => openTrial()} />
        <Comparison />
        {error && <p className="notice">{error}</p>}
        <Plans plans={plans} onSelect={openTrial} />
        <UseCases onTrial={() => openTrial()} />
        <Features />
        <Showcase />
        <Security />
        <Testimonials items={testimonials} />
        <Faqs items={faqs} />
      </main>
      <Footer />
      {trial && <TrialModal {...trial} onClose={() => setTrial(null)} />}
    </>
  );
}
