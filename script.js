document.addEventListener("DOMContentLoaded", () => {
  // Set footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile navigation toggle
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Capabilities tabs
  const capabilityData = {
    strategy: {
      badge: "01 / STRATEGY",
      title: "AI Strategy & Opportunity Roadmapping",
      lead: "Cut through the hype with an objective, financially grounded 12-month AI blueprint tailored to your P&L and technical reality.",
      deliverables: [
        "Department-by-department workflow audit & time-cost modeling",
        "Build vs. buy vs. fine-tune decision matrix",
        "Data readiness & infrastructure gap assessment",
        "Prioritized 90-day pilot portfolio with projected ROI"
      ],
      timeline: "2–3 Weeks",
      audience: "C-Suite, VPs of Ops & Engineering"
    },
    agents: {
      badge: "02 / AUTOMATION",
      title: "Custom AI Agents & Workflow Automation",
      lead: "Deploy reliable multi-step agents that read documents, call internal APIs, update ERP/CRM records, and escalate edge cases to humans.",
      deliverables: [
        "Tool-calling agent architectures with deterministic guardrails",
        "Native integrations for Salesforce, SAP, Jira, Slack & custom APIs",
        "Human-in-the-loop approval queues for high-stakes actions",
        "Automated fallback & retry logic for production reliability"
      ],
      timeline: "6–10 Weeks",
      audience: "Operations, Supply Chain & RevOps"
    },
    rag: {
      badge: "03 / KNOWLEDGE",
      title: "Enterprise Knowledge & Retrieval (RAG)",
      lead: "Turn scattered PDFs, wikis, policies, and databases into an instant, permission-aware answer engine with verifiable citations.",
      deliverables: [
        "Hybrid semantic + keyword search pipelines with reranking",
        "Strict document-level ACL & role-based access enforcement",
        "Inline source citations to eliminate hallucination risk",
        "Automated ingestion connectors (SharePoint, Confluence, Drive, SQL)"
      ],
      timeline: "4–8 Weeks",
      audience: "Legal, Research, Support & Engineering"
    },
    governance: {
      badge: "04 / GOVERNANCE",
      title: "AI Governance, Evals & MLOps",
      lead: "Ship AI with confidence using automated evaluation harnesses, cost/latency telemetry, and enterprise security controls.",
      deliverables: [
        "Golden-dataset evaluation suites & regression testing in CI/CD",
        "Prompt injection defense, PII redaction & output guardrails",
        "Token cost optimization, caching & model routing",
        "Compliance documentation aligned with SOC2 & EU AI Act"
      ],
      timeline: "3–6 Weeks",
      audience: "CTO, CISO & Platform Engineering"
    },
    enablement: {
      badge: "05 / ENABLEMENT",
      title: "Workforce Enablement & Change Management",
      lead: "Technology only creates value when your people use it. We equip your teams to build, operate, and champion AI internally.",
      deliverables: [
        "Executive AI literacy & governance briefings",
        "Hands-on engineering workshops (RAG, agents, evals)",
        "Role-specific playbooks for non-technical departments",
        "Internal AI Champion network setup & office hours"
      ],
      timeline: "2–4 Weeks",
      audience: "All Business Units & HR / L&D"
    }
  };

  const tabButtons = document.querySelectorAll(".cap-tab");
  const detailCard = document.getElementById("capDetailCard");

  if (tabButtons.length && detailCard) {
    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-tab");
        const data = capabilityData[key];
        if (!data) return;

        tabButtons.forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        detailCard.innerHTML = `
          <div class="cap-badge mono-tag">${data.badge}</div>
          <h3>${data.title}</h3>
          <p class="cap-lead">${data.lead}</p>
          <ul class="cap-deliverables">
            ${data.deliverables.map((item) => `<li>${item}</li>`).join("")}
          </ul>
          <div class="cap-meta">
            <div><span class="meta-label">Typical Timeline</span><strong>${data.timeline}</strong></div>
            <div><span class="meta-label">Ideal For</span><strong>${data.audience}</strong></div>
          </div>
        `;
      });
    });
  }

  // Interactive Readiness & ROI Estimator
  const state = {
    size: "midmarket",
    focus: "ops",
    maturity: "cloud"
  };

  const focusProfiles = {
    ops: {
      title: "Enterprise RAG & Support Triage Copilot",
      summary: "Deploy a cited knowledge assistant and automated ticket-routing pipeline that resolves tier-1 inquiries and drafts complex responses.",
      hoursBase: { growth: "4,500+ hrs", midmarket: "14,000+ hrs", enterprise: "45,000+ hrs" }
    },
    knowledge: {
      title: "Permission-Aware Internal Knowledge Engine",
      summary: "Unify SharePoint, Confluence, PDFs, and internal wikis into a single cited search & synthesis interface with strict access controls.",
      hoursBase: { growth: "3,800+ hrs", midmarket: "12,500+ hrs", enterprise: "38,000+ hrs" }
    },
    engineering: {
      title: "Automated QA, PR Review & Legacy Migration Agents",
      summary: "Accelerate delivery with repo-aware coding assistants, automated test generation, and CI/CD evaluation pipelines.",
      hoursBase: { growth: "3,200+ hrs", midmarket: "10,500+ hrs", enterprise: "32,000+ hrs" }
    },
    finance: {
      title: "Contract, Compliance & Document Extraction Pipeline",
      summary: "Extract structured clauses, flag policy deviations, and route high-risk exceptions to legal or finance reviewers with full audit trails.",
      hoursBase: { growth: "2,900+ hrs", midmarket: "9,800+ hrs", enterprise: "29,000+ hrs" }
    }
  };

  const maturityProfiles = {
    siloed: {
      badge: "Readiness: Foundation",
      timeline: "8–10 Weeks",
      milestone: "Data & Workflow Audit",
      note: "We'll start by connecting your core document stores so you can ship value without a multi-year warehouse overhaul."
    },
    cloud: {
      badge: "Readiness: High",
      timeline: "6–8 Weeks",
      milestone: "2-Week Workflow Audit",
      note: "With cloud SaaS APIs in place, you can move directly to a production pilot with live telemetry."
    },
    warehouse: {
      badge: "Readiness: Accelerated",
      timeline: "4–6 Weeks",
      milestone: "Architecture & Pilot Sprint",
      note: "Your unified data layer enables rapid deployment of multi-step agents and automated evaluation harnesses."
    }
  };

  function updateEstimator() {
    const profile = focusProfiles[state.focus];
    const mat = maturityProfiles[state.maturity];

    document.getElementById("recTitle").textContent = profile.title;
    document.getElementById("recSummary").textContent = `${profile.summary} ${mat.note}`;
    document.getElementById("readinessBadge").textContent = mat.badge;
    document.getElementById("recTimeline").textContent = mat.timeline;
    document.getElementById("recHours").textContent = profile.hoursBase[state.size];
    document.getElementById("recMilestone").textContent = mat.milestone;
  }

  function setupPills(containerId, stateKey) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const buttons = container.querySelectorAll(".pill-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state[stateKey] = btn.getAttribute("data-value");
        updateEstimator();
      });
    });
  }

  setupPills("sizeSelector", "size");
  setupPills("maturitySelector", "maturity");

  const focusSelect = document.getElementById("focusArea");
  if (focusSelect) {
    focusSelect.addEventListener("change", (e) => {
      state.focus = e.target.value;
      updateEstimator();
    });
  }

  const prefillBtn = document.getElementById("prefillContactBtn");
  if (prefillBtn) {
    prefillBtn.addEventListener("click", () => {
      const goalField = document.getElementById("goal");
      if (goalField) {
        const title = document.getElementById("recTitle").textContent;
        const timeline = document.getElementById("recTimeline").textContent;
        goalField.value = `Interested in: ${title} (Org size: ${state.size}, Data maturity: ${state.maturity}, Est. timeline: ${timeline}).`;
      }
    });
  }

  updateEstimator();

  // Contact Form Handling
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const company = document.getElementById("company").value.trim();
      const role = document.getElementById("role").value.trim();
      const goal = document.getElementById("goal").value.trim();

      if (!name || !email || !company || !email.includes("@")) {
        formStatus.className = "form-status error";
        formStatus.textContent = "Please enter your name, a valid work email, and your company name.";
        return;
      }

      const subject = encodeURIComponent(`AI Transformation Discovery Request — ${company}`);
      const body = encodeURIComponent(
        `Name: ${name}\nWork Email: ${email}\nCompany: ${company}\nRole: ${role || "N/A"}\n\nTransformation Goals:\n${goal || "General executive briefing"}`
      );

      formStatus.className = "form-status success";
      formStatus.innerHTML = `Brief prepared for <strong>${name}</strong> (${company}). <a href="mailto:hello@strata-ai.example?subject=${subject}&body=${body}" style="text-decoration:underline;color:#34d399;">Open in your email client</a> to send directly.`;
    });
  }
});
