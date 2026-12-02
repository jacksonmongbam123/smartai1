const router = require('express').Router();
const Plan = require('../models/Plan');
const Testimonial = require('../models/Testimonial');
const Faq = require('../models/Faq');
const Lead = require('../models/Lead');

const wrap = (fn) => (req, res) => fn(req, res).catch((e) => res.status(500).json({ error: e.message }));

router.get('/plans', wrap(async (_, res) => res.json(await Plan.find().sort('order'))));
router.get('/testimonials', wrap(async (_, res) => res.json(await Testimonial.find())));
router.get('/faqs', wrap(async (_, res) => res.json(await Faq.find().sort('order'))));

// Free-trial signup
router.post('/leads', wrap(async (req, res) => {
  const { email, plan, billing } = req.body;
  try {
    const lead = await Lead.create({ email, plan, billing });
    res.status(201).json({ ok: true, id: lead._id });
  } catch (e) {
    if (e.name === 'ValidationError') return res.status(400).json({ error: 'Enter a valid email address.' });
    throw e;
  }
}));

module.exports = router;
