/* =========================================================================
   Fresh-Keep — app.js
   Front-end only demo logic. All data is simulated in memory so the site
   runs anywhere (including a static GitHub Pages deploy) with no backend.
   ========================================================================= */

(function () {
  "use strict";

  /* ---------------- signature gauge (SVG sun-arc) ---------------- */
  function gaugeSVG(percent, color, trackColor) {
    trackColor = trackColor || "#E7EEE1";
    const r = 30, c = 2 * Math.PI * r;
    const offset = c - (Math.min(Math.max(percent, 0), 100) / 100) * c;
    return `
      <svg viewBox="0 0 70 70">
        <circle cx="35" cy="35" r="${r}" fill="none" stroke="${trackColor}" stroke-width="7"/>
        <circle cx="35" cy="35" r="${r}" fill="none" stroke="${color}" stroke-width="7"
          stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"/>
      </svg>`;
  }

  function paintGauge(el) {
    const percent = parseFloat(el.dataset.percent);
    const color = el.dataset.color || "#1C6B3C";
    el.innerHTML = gaugeSVG(percent, color) +
      `<div class="gauge-value">${Math.round(percent)}%</div>`;
  }

  function paintAllGauges() {
    document.querySelectorAll(".gauge-wrap").forEach(paintGauge);
  }

  /* ---------------- login ---------------- */
  const loginScreen = document.getElementById("login-screen");
  const shell = document.getElementById("dashboard-shell");
  const loginForm = document.getElementById("login-form");
  const demoBtn = document.getElementById("demo-login");
  const logoutBtn = document.getElementById("logout-btn");
  const vendorNameEls = document.querySelectorAll("[data-vendor-name]");

  function enterApp(vendorId) {
    document.querySelectorAll("[data-vendor-name]").forEach(el => {
      el.textContent = vendorId || "Vendor Demo";
    });
    loginScreen.classList.add("hidden");
    shell.classList.remove("hidden");
    paintAllGauges();
    startLiveSimulation();
    renderCharts();
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("login-id").value.trim() || "Vendor Demo";
    enterApp(id);
  });

  demoBtn.addEventListener("click", () => enterApp("Demo Vendor · FK-014"));

  logoutBtn.addEventListener("click", () => {
    shell.classList.add("hidden");
    loginScreen.classList.remove("hidden");
    loginForm.reset();
  });

  /* ---------------- sidebar navigation ---------------- */
  const navItems = document.querySelectorAll(".nav-item");
  const views = document.querySelectorAll(".view");
  const sectionTitle = document.getElementById("section-title");
  const sidebar = document.querySelector(".sidebar");
  const backdrop = document.getElementById("sidebar-backdrop");
  const menuBtn = document.getElementById("menu-btn");

  const titles = {
    home: "Home",
    dashboard: "Live Dashboard",
    analytics: "AI Analytics",
    monitoring: "Cart Monitoring",
    alerts: "Alerts",
    sustainability: "Sustainability",
    reports: "Reports",
    profile: "Vendor Profile",
    settings: "Settings",
    support: "Contact & Support"
  };

  navItems.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.target;
      navItems.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      views.forEach(v => v.classList.remove("active"));
      document.getElementById(target).classList.add("active");
      sectionTitle.textContent = titles[target] || "Fresh-Keep";
      sidebar.classList.remove("open");
      backdrop.classList.remove("show");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    backdrop.classList.toggle("show");
  });
  backdrop.addEventListener("click", () => {
    sidebar.classList.remove("open");
    backdrop.classList.remove("show");
  });

  /* ---------------- live dashboard simulation ---------------- */
  function rnd(min, max, decimals = 0) {
    const v = Math.random() * (max - min) + min;
    return Number(v.toFixed(decimals));
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function tickLiveData() {
    const solar = rnd(180, 340);          // watts
    const battery = rnd(52, 96);          // %
    const temp = rnd(3.5, 7.5, 1);        // °C inside cart
    const humidity = rnd(55, 78);         // %
    const freshness = rnd(78, 97);        // %
    const energySaved = rnd(1.1, 2.6, 1); // kWh today
    const coolingEff = rnd(80, 95);       // %

    setText("kpi-solar", solar + " W");
    setText("kpi-battery-fig", battery + "%");
    setText("kpi-temp", temp + " °C");
    setText("kpi-humidity", humidity + "%");
    setText("kpi-freshness-fig", freshness + "%");
    setText("kpi-energy", energySaved + " kWh");
    setText("kpi-cooling-fig", coolingEff + "%");

    const batteryGauge = document.getElementById("gauge-battery");
    if (batteryGauge) { batteryGauge.dataset.percent = battery; paintGauge(batteryGauge); }
    const freshGauge = document.getElementById("gauge-freshness");
    if (freshGauge) { freshGauge.dataset.percent = freshness; paintGauge(freshGauge); }
    const coolGauge = document.getElementById("gauge-cooling");
    if (coolGauge) { coolGauge.dataset.percent = coolingEff; paintGauge(coolGauge); }
    const solarGauge = document.getElementById("gauge-solar");
    if (solarGauge) { const pct = Math.min(100, (solar / 350) * 100); solarGauge.dataset.percent = pct; paintGauge(solarGauge); }
  }

  let liveTimer = null;
  function startLiveSimulation() {
    tickLiveData();
    if (liveTimer) clearInterval(liveTimer);
    liveTimer = setInterval(tickLiveData, 4000);
  }

  /* ---------------- FAQ accordion ---------------- */
  document.querySelectorAll(".accordion-q").forEach(q => {
    q.addEventListener("click", () => {
      q.parentElement.classList.toggle("open");
    });
  });

  /* ---------------- feedback form ---------------- */
  const feedbackForm = document.getElementById("feedback-form");
  const feedbackNote = document.getElementById("feedback-note");
  if (feedbackForm) {
    feedbackForm.addEventListener("submit", (e) => {
      e.preventDefault();
      feedbackNote.textContent = "Thanks — your feedback has been logged for the Fresh-Keep team.";
      feedbackForm.reset();
    });
  }

  /* ---------------- settings form ---------------- */
  const settingsForm = document.getElementById("settings-form");
  const settingsNote = document.getElementById("settings-note");
  if (settingsForm) {
    settingsForm.addEventListener("submit", (e) => {
      e.preventDefault();
      settingsNote.textContent = "Settings saved for this session.";
      setTimeout(() => (settingsNote.textContent = ""), 3500);
    });
  }
  const thresholdRange = document.getElementById("temp-threshold");
  const thresholdOut = document.getElementById("temp-threshold-value");
  if (thresholdRange) {
    thresholdRange.addEventListener("input", () => {
      thresholdOut.textContent = thresholdRange.value + " °C";
    });
  }

  /* ---------------- reports: CSV export + printable report ---------------- */
  function downloadCSV(filename, rows) {
    const csv = rows.map(r => r.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  const reportData = {
    freshness: [["Item", "Freshness %", "Est. shelf life (days)"],
      ["Tomatoes", 92, 3], ["Bananas", 88, 4], ["Carrots", 95, 7],
      ["Leafy greens", 81, 2], ["Pineapple", 90, 5]],
    energy: [["Date", "Solar generated (kWh)", "Energy saved (kWh)"],
      ["Mon", 3.2, 1.8], ["Tue", 3.6, 2.0], ["Wed", 2.9, 1.6],
      ["Thu", 3.8, 2.1], ["Fri", 3.4, 1.9], ["Sat", 4.0, 2.3], ["Sun", 3.1, 1.7]],
    weekly: [["Metric", "This week", "Last week"],
      ["Avg. freshness index", "89%", "85%"], ["Battery uptime", "97%", "94%"],
      ["Cooling efficiency", "91%", "88%"], ["Food waste avoided (kg)", "6.4", "5.1"]],
    solar_savings: [["Month", "Solar savings (₹)"],
      ["Apr", 1120], ["May", 1340], ["Jun", 1590], ["Jul", 1470]],
    battery: [["Date", "Cycles", "Health %"],
      ["Jun 29", 1, 97], ["Jun 30", 1, 97], ["Jul 01", 2, 96],
      ["Jul 02", 1, 96], ["Jul 03", 1, 96], ["Jul 04", 2, 95]],
    spoilage: [["Item", "Spoiled (kg)", "Cause"],
      ["Leafy greens", 0.4, "Humidity spike"], ["Tomatoes", 0.2, "End of shelf life"],
      ["Bananas", 0.1, "Bruising"]]
  };

  document.querySelectorAll("[data-export-csv]").forEach(btn => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-export-csv");
      const rows = reportData[key];
      if (rows) downloadCSV(`fresh-keep-${key}.csv`, rows);
    });
  });

  document.querySelectorAll("[data-print-report]").forEach(btn => {
    btn.addEventListener("click", () => window.print());
  });

  /* ---------------- charts (Chart.js) ---------------- */
  function renderCharts() {
    if (typeof Chart === "undefined") return;

    Chart.defaults.font.family = "Inter, sans-serif";
    Chart.defaults.color = "#4E5D51";

    const mk = (id, config) => {
      const ctx = document.getElementById(id);
      if (!ctx || ctx.dataset.rendered) return;
      ctx.dataset.rendered = "true";
      new Chart(ctx, config);
    };

    mk("chart-solar-prediction", {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
          label: "Predicted solar yield (kWh)",
          data: [3.1, 3.4, 3.0, 3.7, 3.5, 4.1, 3.6],
          borderColor: "#F2A93C",
          backgroundColor: "rgba(242,169,60,.15)",
          tension: .35, fill: true, pointRadius: 3
        }]
      },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });

    mk("chart-battery-backup", {
      type: "bar",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [{
          label: "Predicted backup (hrs)",
          data: [6.2, 6.8, 5.9, 7.1, 6.5, 7.4, 6.7],
          backgroundColor: "#2E8FBF", borderRadius: 6
        }]
      },
      options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
    });

    mk("chart-sustainability", {
      type: "line",
      data: {
        labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
        datasets: [
          { label: "CO₂ reduced (kg)", data: [12, 15, 14, 18], borderColor: "#1C6B3C", backgroundColor: "rgba(28,107,60,.12)", tension: .3, fill: true },
          { label: "Food waste prevented (kg)", data: [4, 5.2, 4.8, 6.4], borderColor: "#F2A93C", backgroundColor: "rgba(242,169,60,.12)", tension: .3, fill: true }
        ]
      },
      options: { scales: { y: { beginAtZero: true } } }
    });

    mk("chart-weekly-performance", {
      type: "radar",
      data: {
        labels: ["Freshness", "Battery", "Cooling", "Solar yield", "Uptime"],
        datasets: [{
          label: "This week",
          data: [89, 95, 91, 84, 97],
          borderColor: "#1C6B3C",
          backgroundColor: "rgba(28,107,60,.18)"
        }]
      },
      options: { scales: { r: { beginAtZero: true, max: 100 } } }
    });
  }

  /* ---------------- initial paint (in case demo elements exist before login) --- */
  paintAllGauges();
})();
