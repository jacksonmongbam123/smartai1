require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mongoose = require('mongoose');
const uri = () => {
  const u = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!u) { console.error('MONGO_URI is not set. Create server/.env (see server/.env.example).'); process.exit(1); }
  return u;
};
const Plan = require('./models/Plan');
const Testimonial = require('./models/Testimonial');
const Faq = require('./models/Faq');

const f = (a) => a.map(([label, value]) => ({ label, value }));

const plans = [
  { name: 'Basic', monthly: 1.99, yearly: 19.99, order: 1, features: f([
    ['One-time Reminders', '60/month'], ['MySA Minutes', '5/month'], ['Calendar Sync', '20/month'], ['Smart Tasks', '5/month'],
    ['Smart Notes', '5/month'], ['Document Upload', '5/month'], ['Friend Reminders', '10/month'], ['Recurring Reminders', '3']]) },
  { name: 'Silver', monthly: 3.99, yearly: 39.99, order: 2, highlight: true, features: f([
    ['One-time Reminders', '300/month'], ['MySA Minutes', '10/month'], ['Calendar Sync', '100/month'], ['Smart Tasks', '20/month'],
    ['Smart Notes', '100/month'], ['Document Upload', '20/month'], ['Friend Reminders', '50/month'], ['Recurring Reminders', '20'],
    ['Google Workspace', '1'], ['Email Monitoring', '2'], ['Email AI Summary', '500/month']]) },
  { name: 'Gold', monthly: 6.99, yearly: 69.99, order: 3, features: f([
    ['One-time Reminders', 'Unlimited'], ['MySA Minutes', '15/month'], ['Calendar Sync', 'Unlimited'], ['Smart Tasks', '50/month'],
    ['Smart Notes', 'Unlimited'], ['Document Upload', '100/month'], ['Friend Reminders', '500/month'], ['Recurring Reminders', 'Unlimited'],
    ['Google Workspace', '1'], ['Email Monitoring', '5'], ['Email AI Summary', 'Unlimited']]) },
];

const testimonials = [
  ['Aditi Sharma', 'Freelance Designer, Mumbai', "I no longer forget client calls or payment reminders. It's like a personal secretary on WhatsApp."],
  ['Rajesh Kumar', 'Startup Founder, Bangalore', 'I used to juggle five apps. Now reminders, emails and my to-do list are all in one chat.'],
  ['Priya Nair', 'Operations Manager, Kochi', 'I tell it what I need and it is scheduled, noted and followed up. My productivity has doubled.'],
  ['Vikram Mehta', 'Chartered Accountant, Delhi', 'It keeps me on track with ITR dates, GST reminders and client follow-ups.'],
  ['Sneha Patel', 'Marketing Head, Ahmedabad', 'It remembers context from past conversations and acts on it. The follow-up game is unreal.'],
  ['Ananya Reddy', 'Product Manager, Hyderabad', 'No extra app to download. It works where I already am.'],
  ['Arjun Kapoor', 'Team Lead, Pune', 'We use it to coordinate meetings, set agendas and draft quick emails, saving about 2 hours a day.'],
  ['Meera Joshi', 'Small Business Owner, Jaipur', 'It tracks orders, reminds customers about pickups and manages supplier payments.'],
  ['Rohit Verma', 'Legal Consultant, Chennai', "It doesn't sell my data or spam me. I can trust it with sensitive business info."],
].map(([name, role, quote]) => ({ name, role, quote, rating: 5 }));

const faqs = [
  ['Do I need to install an app?', 'No. MySA works entirely on WhatsApp. iOS, Android and web access are also available.'],
  ['How does the free trial work?', 'Every plan includes a 7-day free trial. Cancel any time before it ends.'],
  ['Can MySA answer my phone calls?', 'Yes. When you are unavailable it answers, takes a message, and sends you a WhatsApp summary.'],
  ['Which languages are supported?', 'More than 100 languages, with automatic language detection.'],
  ['Is my data safe?', 'Data is encrypted, never sold, and you stay in control of what is stored.'],
  ['Can I change plans later?', 'Yes. Upgrade or downgrade whenever you like.'],
].map(([question, answer], i) => ({ question, answer, order: i }));

(async () => {
  await mongoose.connect(uri());
  await Promise.all([Plan.deleteMany(), Testimonial.deleteMany(), Faq.deleteMany()]);
  await Plan.insertMany(plans);
  await Testimonial.insertMany(testimonials);
  await Faq.insertMany(faqs);
  console.log('Seeded plans, testimonials, faqs');
  process.exit(0);
})();
