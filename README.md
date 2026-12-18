# FixWala — Lahore Home Trades Marketplace

**Fix it right. Pay a fair price.**

FixWala is a calm, bilingual (English LTR & Urdu RTL), zero-build-step web platform launching in **Lahore, Pakistan**, connecting customers with CNIC-verified **electricians** and **woodworkers/carpenters** (with plumbers, painters, and AC technicians marked coming soon).

Customers describe a problem using text, voice (Urdu or English), or photos, receive an **AI advisory report** with an estimated repair range in **PKR (`Rs.`)** backed by an admin-editable Lahore price table, and then receive and negotiate offers directly with verified Lahore tradespeople.

> **Important:** The AI acts strictly as an advisor and estimator. It never fixes a price, never guarantees a diagnosis, and never recommends risky DIY electrical work. Final diagnosis and fare are always agreed directly between customer and provider.

## Features

- **Full Bilingual UI (`EN / اردو`)**: Complete English LTR and full Urdu RTL (`DM Serif Display` + `Inter`, `Noto Nastaliq Urdu` + `Noto Sans Arabic`).
- **Light & Dark Mode**: Deep navy (`#0F2A43`), warm gold (`#C9972B`), and ivory (`#FAF8F4`) with dark-mode toggle.
- **Architectural Editorial Polish**: Crisp hairline grids, asymmetric bento trade panels, infinite trust & Lahore area ribbons, and a floating `⌘K` screen command palette.
- **Lahore Localization**: PKR pricing, 14 Lahore areas (Gulberg, DHA, Johar Town, Model Town, Bahria Town, Wapda Town, Iqbal Town, Defence, Cantt, Walled City, etc.), `+92` OTP flow, WhatsApp notifications/receipts, wood materials (`sheesham`, `deodar`, `kikar`, `MDF`, `plywood`), electrical context (`DB board`, `MCB`, `wiring`, `fans`, `geysers`, `UPS/inverter`, `load-shedding`), and payment options (`Cash`, `JazzCash`, `Easypaisa`, `Bank transfer`).
- **Zero Build Step**: Pure HTML, CSS, and vanilla JavaScript — works directly on GitHub Pages, Netlify Drop, Vercel, or by opening `index.html`.

## All 11 Screens

1. **Landing Page** — Hero, trust ribbon, 4-step walkthrough, bento services, AI highlight, featured providers, reviews, Lahore neighborhoods ribbon & index, FAQ.
2. **Sign Up / Login** — Customer or Provider role selection, `+92` phone & 6-digit OTP (`482910` demo hint).
3. **Post a Job (≤ 3 taps)** — Trade & context chips, Urdu/English voice input, photo/video upload, area, urgency, optional budget.
4. **AI Advisor Scan** — Annotated diagnostic photo pins, red safety banner for dangerous electrical faults, low-confidence photo refusal flow, live Lahore price table estimate, bilingual AI chat, expandable structured JSON output (`faults[]`, `severity`, `safety_warning`, `likely_cause`, `cost_min_pkr`, `cost_max_pkr`, `est_hours`, `needs_professional`, `confidence`), auto-logged to Admin.
5. **Offers Screen** — Verified provider cards with distance, ETA, rating, CNIC badge, and fair-range comparison.
6. **Negotiation Chat** — Pinned AI estimate range, live fair-price meter (`Below / Fair / Above`), interactive Offer/Counter/Accept/Decline price bubbles, WhatsApp handoff.
7. **Job Tracking** — 6-stage timeline (*Requested → Accepted → On the way → In progress → Completed → Paid*).
8. **Provider Dashboard** — Availability switch, PKR earnings, live job requests feed (send offers directly to Screen 5), portfolio.
9. **Provider Profile** — Portrait header, verification status, skills, certifications, areas served, work gallery, reviews.
10. **Payment & Review** — Cash, JazzCash, Easypaisa & IBFT, itemized PKR receipt, star rating & review.
11. **Admin Panel** — Jobs monitor, CNIC provider verification, AI Review Log & unsafe-advice flagging, live editable Lahore Price Table, and disputes.

## Project Structure

```text
fixwala-platform/
├── index.html
├── README.md
├── .gitignore
├── .nojekyll
├── css/
│   └── styles.css
├── js/
│   ├── app.js
│   ├── data.js
│   ├── i18n.js
│   ├── icons.js
│   ├── screens-part1.js
│   ├── screens-part2.js
│   └── state.js
└── assets/
    └── images/
        ├── hero-lahore.jpg
        ├── portfolio-sheesham.jpg
        ├── provider-imran.jpg
        ├── provider-kamran.jpg
        ├── provider-tariq.jpg
        ├── scan-db-board.jpg
        └── service-carpenter.jpg
```

## Run Locally

Open `index.html` directly in your browser, or run any static server:

```bash
# Built-in macOS Ruby server
ruby -run -e httpd . -p 4173

# Or Python
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Deploy to GitHub Pages

1. Upload all files in this repository to your GitHub repo (`main` branch).
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**, branch `main`, folder `/ (root)`, and click **Save**.
4. Your live URL will appear at `https://<your-username>.github.io/<repo-name>/`.
