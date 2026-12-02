# MySA Clone (MERN)

A MERN-stack replica of the MySA landing page (hero, comparison, pricing with monthly/yearly toggle, use cases, features, testimonials, FAQ, free-trial signup).

- **MongoDB + Mongoose** – plans, testimonials, FAQs, trial leads
- **Express** – REST API (`/api/plans`, `/api/testimonials`, `/api/faqs`, `POST /api/leads`)
- **React (Vite)** – single-page UI
- **Node** – server runtime

## Run locally
```bash
npm run install:all
cp server/.env.example server/.env   # set MONGO_URI
npm run seed                         # load plans/testimonials/FAQs
npm run dev                          # client :5173, API :5000
```

## Production
```bash
npm run build && npm start           # Express serves client/dist
```

Educational replica. Not affiliated with MySA; logos and imagery are not included.
