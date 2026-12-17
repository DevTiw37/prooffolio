// ProofFolio page state and operations.
// Both the webpage UI and site-actions.js call App.page methods so human visitors
// and browser agents share a single source of truth.

export class App {
  static CANDIDATE = {
    name: "Devesh Tiwari",
    role: "Entry-Level Data Scientist, ML Engineer & Full-Stack Developer",
    location: "Bengaluru, Karnataka, India",
    email: "tiwaridevesh937@gmail.com",
    github: "https://github.com/DevTiw37",
    languages: ["English", "Hindi", "Kannada (Proficient)", "Gujarati (Reading)"],
    education: [
      {
        degree: "B.Tech in Computer Science & Engineering",
        institution: "Sagar Institute of Research and Technology (SIRTE), Bhopal",
        period: "2021-2025",
        score: "CGPA 7.03 / 10",
        highlights: "Presented technical paper in CSE division at RAEMPS 2025; coursework in Data Analytics, Applied Statistics, DBMS, DSA, Computer Networks, OOP."
      },
      {
        degree: "Pre-University (PCMC)",
        institution: "JAIN College, Bengaluru",
        period: "2019-2021",
        score: "81.66%",
        highlights: "Physics, Chemistry, Mathematics, Computer Science."
      }
    ],
    experience: [
      {
        title: "Web Developer Intern",
        organization: "InAmigos Foundation (IAF)",
        period: "September 2026 - October 2026",
        mode: "Remote, India",
        summary: "Designed and deployed responsive web solutions focusing on UX/UI clarity and clean front-end architecture."
      },
      {
        title: "Data Structures & Algorithms Intern",
        organization: "GeeksforGeeks",
        period: "November 2025 - February 2026",
        mode: "Remote / Bengaluru",
        summary: "Completed a 12-week intensive DSA program optimizing time and space complexity across trees, graphs, and dynamic programming."
      }
    ],
    certifications: [
      {
        name: "Oracle Cloud Infrastructure 2025 Certified Data Science Professional",
        issuer: "Oracle University",
        issued: "October 2025",
        credentialId: "3227368520CI25DSOCP"
      },
      {
        name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
        issuer: "Oracle University",
        issued: "October 2025",
        credentialId: "3227368520CI25AICFA"
      },
      {
        name: "Data Structures & Algorithms Program Completion",
        issuer: "GeeksforGeeks",
        issued: "February 2026",
        credentialId: "GFG-DSA-2026"
      },
      {
        name: "Design and Manage Analytics Solutions Using Power BI (PL-300T00-A)",
        issuer: "Microsoft Learn",
        issued: "October 2026",
        credentialId: "MS-PL300-PATH"
      }
    ],
    skills: {
      languages: ["Python", "SQL", "C++", "JavaScript (ES6+)", "TypeScript", "Shell Scripting"],
      dataScienceML: ["NumPy", "Pandas", "Matplotlib", "Seaborn", "Scikit-Learn", "spaCy", "EDA", "Feature Engineering", "PCA / Spectral Geometry", "RFM Segmentation"],
      webAndCloud: ["Flask", "Next.js 16", "Tailwind CSS", "Jinja2", "REST APIs", "Streamlit", "Docker", "GitHub Actions CI/CD"],
      databasesAndBI: ["PostgreSQL", "MySQL", "SQLite (Window Functions)", "Power BI", "Power Query"]
    },
    unsupportedRequests: [
      "Negotiating compensation or signing binding employment offers",
      "Uploading or sharing private government IDs or confidential academic transcripts",
      "Modifying or cancelling an already confirmed interview slot through chat",
      "Running arbitrary code or uploading custom CSVs to the read-only DataWatch demo"
    ]
  };

  static PROJECTS = [
    {
      id: "datawatch",
      name: "DataWatch - Data Health & Validation Platform",
      featured: true,
      category: "Data Engineering & Quality",
      liveUrl: "https://datawatch-b6n0.onrender.com/",
      githubRepo: "DevTiw37/DataWatch",
      stack: ["Python", "Pandas", "SQLite (LAG, RANK)", "Flask", "Docker", "GitHub Actions CI/CD"],
      proofMetrics: "39 automated pytest checks, IQR outlier fences, month-over-month SQL drift tracking, multi-currency API (USD/EUR/INR).",
      honestLimit: "Hosted demo is a read-only snapshot of a processed dataset run; custom user CSV upload is planned next."
    },
    {
      id: "eigenfaces",
      name: "Eigenfaces & Spectral Geometry Explorer",
      featured: true,
      category: "Linear Algebra & Anomaly Detection",
      liveUrl: "https://eigenfaces-project-eigenfaces-slider.streamlit.app/",
      githubRepo: "DevTiw37/eigenfaces-project",
      stack: ["Python", "Pure NumPy Linear Algebra", "SQLite", "Streamlit"],
      proofMetrics: "400x400 snapshot-trick eigendecomposition on 400 Olivetti faces (R^4096), dual-gate anomaly detection (Mahalanobis + reconstruction error), 8 SQL experiment queries.",
      honestLimit: "Uses scikit-learn strictly to download the Olivetti dataset; PCA math is implemented from scratch in NumPy."
    },
    {
      id: "wolfa",
      name: "WOLFA - Wikipedia Outgoing Link Frequency Analyzer",
      featured: true,
      category: "Client-Side Graph Analytics",
      liveUrl: "https://devtiw37.github.io/WOLFA---Wikipedia-Outgoing-Link-Frequency-Analyzer/",
      githubRepo: "DevTiw37/WOLFA---Wikipedia-Outgoing-Link-Frequency-Analyzer",
      stack: ["Vanilla JavaScript (ES6+)", "Tailwind CSS", "Chart.js", "MediaWiki REST & Action APIs"],
      proofMetrics: "Zero-backend recursive Wikipedia link crawler with ranked frequency tables, distribution charts, and CSV/JSON export.",
      honestLimit: "Runs client-side against public MediaWiki API rate limits."
    },
    {
      id: "rfm_dashboard",
      name: "Online Retail RFM & Customer Segmentation Dashboard",
      featured: true,
      category: "Business Intelligence & Analytics",
      liveUrl: "https://basic-data-analysis-qxm9fit6ypyvmh9hrdcyym.streamlit.app/",
      githubRepo: null,
      stack: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Streamlit"],
      proofMetrics: "Transactional data cleaning, Recency-Frequency-Monetary customer cohort scoring, and interactive commercial segment filters.",
      honestLimit: "Built on historical Kaggle online retail transactional data."
    },
    {
      id: "greenfuture",
      name: "GreenFuture Sustainability Platform",
      featured: false,
      category: "Full-Stack Web",
      liveUrl: "https://greenfuture-mu.vercel.app/",
      githubRepo: null,
      stack: ["Next.js 16", "TypeScript", "Tailwind CSS", "Sanity CMS", "Supabase", "Resend"],
      proofMetrics: "Incremental Static Regeneration (ISR) catalog, live impact metrics, and automated email notifications.",
      honestLimit: "Community showcase deployment."
    },
    {
      id: "house_price",
      name: "Bengaluru House Price Prediction",
      featured: false,
      category: "Predictive ML",
      liveUrl: null,
      githubRepo: "DevTiw37/House-Price-Prediction",
      stack: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Flask"],
      proofMetrics: "Outlier removal, price-per-sqft feature engineering, location encoding, and Flask inference UI.",
      honestLimit: "Trained on historical Bengaluru housing dataset; code hosted on GitHub."
    },
    {
      id: "text_summarizer",
      name: "Automated Text Summarization & NLP Engine",
      featured: false,
      category: "Natural Language Processing",
      liveUrl: null,
      githubRepo: "DevTiw37/text-summarization",
      stack: ["Python", "spaCy", "Flask", "REST API"],
      proofMetrics: "Extractive frequency-weighted sentence ranking compressing long articles to ~30% length.",
      honestLimit: "Extractive summarization only (does not paraphrase abstractive prose)."
    }
  ];

  static buildUpcomingSlots() {
    const template = [
      { id: "slot_next_1100", daysAhead: 1, hour: 11, minute: 0, focus: "Data Science / ML Technical Screen" },
      { id: "slot_next_1600", daysAhead: 1, hour: 16, minute: 0, focus: "Full-Stack / Python Engineering Chat" },
      { id: "slot_after_1030", daysAhead: 2, hour: 10, minute: 30, focus: "Recruiter Intro & Role Alignment" },
      { id: "slot_after_1500", daysAhead: 2, hour: 15, minute: 0, focus: "Live Project Walkthrough (DataWatch / Eigenfaces)" }
    ];
    const now = new Date();
    return template.map((item) => {
      const d = new Date(now);
      d.setDate(now.getDate() + item.daysAhead);
      d.setHours(item.hour, item.minute, 0, 0);
      const dateStr = d.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" });
      const timeStr = d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });
      return {
        id: item.id,
        label: `${dateStr}, ${timeStr} IST (30 min)`,
        startIso: d.toISOString(),
        focus: item.focus,
        booked: false
      };
    });
  }

  static INITIAL_SLOTS = App.buildUpcomingSlots();

  static state = {
    slots: App.INITIAL_SLOTS.map((s) => ({ ...s })),
    bookings: [],
    bookingVersion: 1,
    verificationCache: {}
  };

  static projectIds() {
    return App.PROJECTS.map((p) => p.id);
  }

  static slotIds() {
    return App.INITIAL_SLOTS.map((s) => s.id);
  }

  static page = {
    getState() {
      return {
        today: new Date().toISOString(),
        candidate: App.CANDIDATE,
        projects: App.PROJECTS.map((p) => ({
          ...p,
          lastVerification: App.state.verificationCache[p.id] || null
        })),
        availableSlots: App.state.slots.filter((s) => !s.booked),
        allSlots: App.state.slots.map((s) => ({ ...s })),
        bookings: App.state.bookings.map((b) => ({ ...b })),
        bookingVersion: App.state.bookingVersion
      };
    },

    async verifyProject(projectId) {
      const project = App.PROJECTS.find((p) => p.id === projectId);
      if (!project) {
        return { ok: false, reason: `Unknown project id "${projectId}". Valid ids: ${App.projectIds().join(", ")}.` };
      }

      const checkedAt = new Date().toISOString();
      const result = {
        ok: true,
        projectId: project.id,
        name: project.name,
        checkedAt,
        liveEndpoint: null,
        githubTelemetry: null,
        proofMetrics: project.proofMetrics,
        honestLimit: project.honestLimit
      };

      if (project.liveUrl) {
        const start = performance.now();
        try {
          await fetch(project.liveUrl, { mode: "no-cors", cache: "no-store" });
          const latencyMs = Math.round(performance.now() - start);
          result.liveEndpoint = {
            url: project.liveUrl,
            reachable: true,
            latencyMs,
            note: "Browser HTTP probe resolved cleanly (opaque cross-origin response)."
          };
        } catch (err) {
          result.liveEndpoint = {
            url: project.liveUrl,
            reachable: false,
            error: err?.message || "Network request failed"
          };
        }
      }

      if (project.githubRepo) {
        try {
          const resp = await fetch(`https://api.github.com/repos/${project.githubRepo}`, {
            headers: { Accept: "application/vnd.github+json" }
          });
          if (resp.ok) {
            const repo = await resp.json();
            result.githubTelemetry = {
              repoUrl: repo.html_url,
              primaryLanguage: repo.language,
              stars: repo.stargazers_count,
              openIssues: repo.open_issues_count,
              pushedAt: repo.pushed_at,
              defaultBranch: repo.default_branch
            };
          } else {
            result.githubTelemetry = {
              repoUrl: `https://github.com/${project.githubRepo}`,
              status: `GitHub API returned HTTP ${resp.status}`
            };
          }
        } catch (err) {
          result.githubTelemetry = {
            repoUrl: `https://github.com/${project.githubRepo}`,
            status: `GitHub API unreachable: ${err?.message || "error"}`
          };
        }
      }

      App.state.verificationCache[project.id] = result;
      App.render();
      return result;
    },

    checkBooking(args) {
      if (!args || typeof args !== "object") {
        return { ok: false, reason: "Missing booking details." };
      }
      if (typeof args.expectedVersion === "number" && args.expectedVersion !== App.state.bookingVersion) {
        return {
          ok: false,
          reason: `Schedule version changed (expected ${args.expectedVersion}, current ${App.state.bookingVersion}). Read website_get_portfolio_state again before booking.`
        };
      }
      const recruiterName = String(args.recruiterName || "").trim();
      const company = String(args.company || "").trim();
      const recruiterEmail = String(args.recruiterEmail || "").trim();
      const roleTitle = String(args.roleTitle || "").trim();
      if (!recruiterName || !company || !recruiterEmail || !roleTitle) {
        return { ok: false, reason: "Recruiter name, company, email, and role title are all required." };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recruiterEmail)) {
        return { ok: false, reason: "Please provide a valid work email address." };
      }
      const slot = App.state.slots.find((s) => s.id === args.slotId);
      if (!slot) {
        return { ok: false, reason: `Unknown slot "${args.slotId}". Choose an available slot from website_get_portfolio_state.` };
      }
      if (slot.booked) {
        return { ok: false, reason: `Slot "${slot.label}" is already booked. Please choose another available slot.` };
      }
      if (slot.startIso && new Date(slot.startIso) <= new Date()) {
        return { ok: false, reason: `Slot "${slot.label}" is already in the past. Please choose an upcoming slot.` };
      }
      return {
        ok: true,
        recruiterName,
        company,
        recruiterEmail,
        roleTitle,
        slotId: slot.id,
        slotLabel: slot.label,
        focus: slot.focus
      };
    },

    bookInterview(args) {
      const check = App.page.checkBooking(args);
      if (!check.ok) {
        return check;
      }
      const slot = App.state.slots.find((s) => s.id === check.slotId);
      slot.booked = true;
      App.state.bookingVersion += 1;
      const confirmationId = `PF-${Date.now().toString(36).toUpperCase()}`;
      const booking = {
        confirmationId,
        recruiterName: check.recruiterName,
        company: check.company,
        recruiterEmail: check.recruiterEmail,
        roleTitle: check.roleTitle,
        slotId: check.slotId,
        slotLabel: check.slotLabel,
        createdAt: new Date().toISOString()
      };
      App.state.bookings.push(booking);
      App.render();
      return {
        ok: true,
        booking,
        bookingVersion: App.state.bookingVersion,
        note: "Interview slot reserved in session state. No external calendar email is sent from this static site."
      };
    }
  };

  static render() {
    if (typeof document === "undefined") return;

    const projectsGrid = document.querySelector("#projects-grid");
    if (projectsGrid) {
      projectsGrid.innerHTML = App.PROJECTS.filter((p) => p.featured).map((p) => {
        const v = App.state.verificationCache[p.id];
        const badge = v
          ? (v.liveEndpoint?.reachable
            ? `<span class="badge verified">Verified Live (${v.liveEndpoint.latencyMs} ms)</span>`
            : `<span class="badge warn">Checked</span>`)
          : `<span class="badge idle">Not Probed Yet</span>`;
        return `
          <article class="card">
            <div class="card-top">
              <span class="tag">${p.category}</span>
              ${badge}
            </div>
            <h3>${p.name}</h3>
            <p class="metrics">${p.proofMetrics}</p>
            <p class="limit"><strong>Honest limit:</strong> ${p.honestLimit}</p>
            <div class="stack">${p.stack.map((s) => `<span>${s}</span>`).join("")}</div>
            <div class="card-actions">
              <button type="button" class="btn-verify" data-project-id="${p.id}">Run Live Probe</button>
              ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener">Live Demo</a>` : ""}
              ${p.githubRepo ? `<a href="https://github.com/${p.githubRepo}" target="_blank" rel="noopener">GitHub</a>` : ""}
            </div>
          </article>
        `;
      }).join("");

      projectsGrid.querySelectorAll(".btn-verify").forEach((btn) => {
        btn.addEventListener("click", async () => {
          btn.disabled = true;
          btn.textContent = "Probing...";
          await App.page.verifyProject(btn.dataset.projectId);
        });
      });
    }

    const slotsList = document.querySelector("#slots-list");
    if (slotsList) {
      slotsList.innerHTML = App.state.slots.map((s) => `
        <li class="slot-item ${s.booked ? "booked" : ""}">
          <div>
            <strong>${s.label}</strong>
            <span>${s.focus}</span>
          </div>
          <span class="slot-status">${s.booked ? "Reserved" : "Open"}</span>
        </li>
      `).join("");
    }

    const slotSelect = document.querySelector("#slot-select");
    if (slotSelect) {
      const openSlots = App.state.slots.filter((s) => !s.booked);
      slotSelect.innerHTML = openSlots.length
        ? openSlots.map((s) => `<option value="${s.id}">${s.label} - ${s.focus}</option>`).join("")
        : `<option value="">No open slots remaining</option>`;
    }

    const bookingsList = document.querySelector("#bookings-list");
    if (bookingsList) {
      bookingsList.innerHTML = App.state.bookings.length
        ? App.state.bookings.map((b) => `
            <li class="booking-item">
              <strong>${b.confirmationId}</strong>: ${b.recruiterName} (${b.company} - ${b.roleTitle}) · <em>${b.slotLabel}</em>
            </li>
          `).join("")
        : `<li class="muted">No interviews booked in this session yet. Use the form or ask the ProofFolio Agent below.</li>`;
    }
  }

  static initUI() {
    if (typeof document === "undefined") return;
    App.render();
    const form = document.querySelector("#manual-booking-form");
    const feedback = document.querySelector("#booking-feedback");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const res = App.page.bookInterview({
          recruiterName: data.get("recruiterName"),
          company: data.get("company"),
          recruiterEmail: data.get("recruiterEmail"),
          roleTitle: data.get("roleTitle"),
          slotId: data.get("slotId"),
          expectedVersion: App.state.bookingVersion
        });
        if (feedback) {
          feedback.textContent = res.ok
            ? `Booked! Confirmation ID: ${res.booking.confirmationId}`
            : `Refused: ${res.reason}`;
          feedback.className = res.ok ? "feedback ok" : "feedback err";
        }
        if (res.ok) form.reset();
      });
    }
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", App.initUI);
  } else {
    App.initUI();
  }
}
