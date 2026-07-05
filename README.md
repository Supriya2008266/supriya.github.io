# Fresh-Keep 🌱☀️
### Solar-Powered Hybrid Cart for Street Vendors

Fresh-Keep is a front-end dashboard concept for a solar-powered, battery-backed cooling cart that helps street vendors keep fruit and vegetables fresh all day. This repo contains a static, framework-free website: sign in, then explore live monitoring, AI analytics, alerts, sustainability impact, reports, vendor profile, and settings — all built with plain HTML, CSS, and JavaScript so it can be deployed anywhere, including GitHub Pages, with no backend required.

**[Live demo →](#)** *(enable GitHub Pages on this repo to get a live link — see below)*

---

## ✨ What's inside

| Page | What it shows |
|---|---|
| **Home** | Project overview, problem statement, solution overview, key features, working principle, demo video slot |
| **Live Dashboard** | Simulated real-time solar power, battery charge, cooling status, cart temperature, humidity, freshness index, energy saved |
| **AI Analytics** | Freshness prediction & shelf-life estimates, solar energy prediction chart, battery backup prediction chart, cooling efficiency score, AI recommendations |
| **Cart Monitoring** | Smart cart / solar panel / battery / cooling / sensor status with a 🟢🟡🔴 status legend |
| **Alerts** | Temperature, battery, spoilage, and maintenance alerts, plus SMS / email / WhatsApp notification toggles |
| **Sustainability** | Solar energy generated, electricity saved, CO₂ reduced, food waste prevented, green score, trees saved, SDG 7 / 12 / 13 badges |
| **Reports** | Daily/weekly/monthly reports with **working CSV export** and a print-to-PDF button |
| **Vendor Profile** | Vendor info, cart details, daily sales, product inventory, service history |
| **Settings** | Temperature threshold slider, alert toggles, add/edit cart, user management, language selector |
| **Contact & Support** | Help center, FAQ accordion, feedback form, technical & emergency support |

The **login page** is the entry point for the whole site — the dashboard only appears after signing in (or using **"Continue with demo vendor"**).

## 🗂 Project structure

```
fresh-keep/
├── index.html   → markup for the login page and every dashboard section
├── styles.css   → design tokens (colors, type, layout) and all component styles
├── app.js       → login flow, navigation, live-data simulation, charts, exports
└── README.md    → this file
```

## 🎨 Design

- **Colors** — deep leaf green (brand/primary), solar amber (energy), sky blue (cooling), with green/amber/red used consistently for status.
- **Type** — Space Grotesk for headings, Inter for body text, IBM Plex Mono for live data readouts.
- **Signature element** — a radial "sun-arc" gauge (an SVG ring) reused for every percentage metric: battery, freshness, cooling efficiency, and sustainability score.

## ⚙️ How it works (important: this is a front-end demo)

This build has **no backend and no database**. Everything is simulated in the browser so you can preview the full experience instantly:

- **Login** accepts any username/password (or the demo button) — wire it up to your own auth provider for production use.
- **Live Dashboard** numbers update every few seconds using randomized values within realistic ranges — replace `tickLiveData()` in `app.js` with real sensor/API data.
- **Charts** (solar prediction, battery backup, sustainability trend, weekly performance) use [Chart.js](https://www.chartjs.org/) loaded from a CDN, with sample data in `app.js`.
- **Reports → Export Excel (CSV)** generates and downloads a real `.csv` file from in-memory sample data.
- **Reports → Download PDF** opens the browser print dialog (`window.print()`) as a simple, dependency-free way to save a page as PDF.
- Nothing is stored in `localStorage`/`sessionStorage` — all state lives in memory for the current session, so it's safe to preview in any sandboxed environment.

## 🚀 Run it locally

No build step or dependencies needed.

```bash
git clone https://github.com/<your-username>/fresh-keep.git
cd fresh-keep
# then just open index.html in your browser, or serve it:
python3 -m http.server 8080
# visit http://localhost:8080
```

## 🌐 Deploy on GitHub Pages

1. Push this folder to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Choose the `main` branch and `/ (root)` folder, then **Save**.
5. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.

## 🔌 Connecting real data

To move from demo to production:

1. Replace the simulated values in `tickLiveData()` (`app.js`) with calls to your IoT/sensor API (solar controller, battery BMS, temperature/humidity sensors).
2. Replace the login form handler with a real authentication request.
3. Swap the sample arrays in `reportData` for data pulled from your reporting backend.
4. Wire the notification toggles (SMS/Email/WhatsApp) to your messaging provider (e.g. Twilio, WhatsApp Business API).

## 🌍 Sustainability alignment

Fresh-Keep is designed around:
- **SDG 7** — Affordable and Clean Energy
- **SDG 12** — Responsible Consumption and Production
- **SDG 13** — Climate Action

## 📄 License

Free to use and adapt for personal, educational, or hackathon projects.
