document.addEventListener("DOMContentLoaded", () => {
  // Set footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Scroll reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Hero moving neural-orbital graphic with z-depth & comet pulses
  const canvas = document.getElementById("heroNetworkCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: null, y: null };

    const colors = ["#818cf8", "#38bdf8", "#34d399", "#a5b4fc"];
    const nodes = Array.from({ length: 30 }, (_, i) => {
      const z = 0.45 + (i % 5) * 0.14;
      return {
        x: 0.08 + Math.random() * 0.84,
        y: 0.1 + Math.random() * 0.8,
        vx: (Math.random() - 0.5) * 0.0012 * z,
        vy: (Math.random() - 0.5) * 0.0012 * z,
        z,
        r: 1.8 + z * 2.1,
        color: colors[i % colors.length],
        phase: Math.random() * Math.PI * 2
      };
    });

    const pulses = Array.from({ length: 14 }, (_, i) => ({
      from: i % nodes.length,
      to: (i * 7 + 5) % nodes.length,
      t: Math.random(),
      speed: 0.0045 + Math.random() * 0.004,
      color: i % 2 === 0 ? "#34d399" : "#38bdf8"
    }));

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    });

    canvas.addEventListener("mouseleave", () => {
      pointer.x = null;
      pointer.y = null;
    });

    window.addEventListener("resize", resize);
    resize();

    function quadPoint(a, b, t) {
      const cx = (a.px + b.px) * 0.5 + (a.py - b.py) * 0.12;
      const cy = (a.py + b.py) * 0.5 + (b.px - a.px) * 0.12;
      const inv = 1 - t;
      return {
        x: inv * inv * a.px + 2 * inv * t * cx + t * t * b.px,
        y: inv * inv * a.py + 2 * inv * t * cy + t * t * b.py,
        cx,
        cy
      };
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0.06 || n.x > 0.94) n.vx *= -1;
        if (n.y < 0.08 || n.y > 0.92) n.vy *= -1;
        n.px = n.x * width;
        n.py = n.y * height;

        if (pointer.x !== null) {
          const dx = pointer.x - n.px;
          const dy = pointer.y - n.py;
          const dist = Math.hypot(dx, dy);
          if (dist < 130 && dist > 1) {
            n.px += dx * 0.09 * n.z;
            n.py += dy * 0.09 * n.z;
          }
        }
      });

      const maxDist = Math.min(width, height) * 0.37;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dist = Math.hypot(a.px - b.px, a.py - b.py);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.34 * ((a.z + b.z) * 0.5);
            const cx = (a.px + b.px) * 0.5 + (a.py - b.py) * 0.12;
            const cy = (a.py + b.py) * 0.5 + (b.px - a.px) * 0.12;
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.quadraticCurveTo(cx, cy, b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Comet-tail data pulses along curved paths
      pulses.forEach((p) => {
        p.t += p.speed;
        if (p.t >= 1) {
          p.t = 0;
          p.from = p.to;
          p.to = Math.floor(Math.random() * nodes.length);
        }
        const a = nodes[p.from];
        const b = nodes[p.to];

        for (let step = 4; step >= 0; step--) {
          const tt = Math.max(0, p.t - step * 0.025);
          const pt = quadPoint(a, b, tt);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.5 - step * 0.4, 0, Math.PI * 2);
          ctx.globalAlpha = 1 - step * 0.2;
          ctx.fillStyle = p.color;
          if (step === 0) {
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 12;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1;
        }
      });

      nodes.forEach((n) => {
        const pulse = Math.sin(time * 0.0025 + n.phase) * 0.65;
        ctx.beginPath();
        ctx.arc(n.px, n.py, Math.max(1.4, n.r + pulse), 0, Math.PI * 2);
        ctx.globalAlpha = 0.45 + n.z * 0.55;
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = 12 * n.z;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;
      });

      requestAnimationFrame(draw);
    }

    requestAnimationFrame(draw);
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
      title: "AI Strategy & Roadmapping",
      lead: "An objective, financially grounded 12-month AI blueprint tailored to your P&L and stack.",
      deliverables: [
        "Workflow audit & time-cost modeling",
        "Build vs. buy vs. fine-tune matrix",
        "Data readiness & security gap review",
        "Prioritized 90-day pilot portfolio"
      ],
      timeline: "2–3 Weeks",
      audience: "C-Suite & VP Engineering"
    },
    agents: {
      badge: "02 / AUTOMATION",
      title: "Custom Agents & Workflow Automation",
      lead: "Reliable multi-step agents wired into your ERP, CRM, and internal APIs with human-in-the-loop controls.",
      deliverables: [
        "Tool-calling agents with deterministic guardrails",
        "Native Salesforce, SAP, Jira & Slack integrations",
        "Approval queues for high-stakes actions",
        "Production retry & fallback logic"
      ],
      timeline: "6–10 Weeks",
      audience: "Operations & RevOps"
    },
    rag: {
      badge: "03 / KNOWLEDGE",
      title: "Enterprise Knowledge & RAG",
      lead: "Turn scattered docs, wikis, and databases into an instant, permission-aware answer engine with citations.",
      deliverables: [
        "Hybrid semantic + keyword search with reranking",
        "Document-level ACL & role-based access",
        "Inline source citations to prevent hallucinations",
        "Connectors for SharePoint, Confluence, Drive & SQL"
      ],
      timeline: "4–8 Weeks",
      audience: "Legal, Research & Support"
    },
    governance: {
      badge: "04 / GOVERNANCE",
      title: "Governance, Evals & MLOps",
      lead: "Ship AI with automated evaluation harnesses, cost/latency telemetry, and enterprise security controls.",
      deliverables: [
        "Golden-dataset evals & CI/CD regression tests",
        "Prompt injection defense & PII redaction",
        "Token cost optimization & model routing",
        "SOC2 & EU AI Act compliance readiness"
      ],
      timeline: "3–6 Weeks",
      audience: "CTO, CISO & Platform Teams"
    },
    enablement: {
      badge: "05 / ENABLEMENT",
      title: "Workforce Enablement",
      lead: "Equip your executives, engineers, and frontline teams to build, operate, and champion AI internally.",
      deliverables: [
        "Executive AI literacy & governance briefings",
        "Hands-on engineering workshops (RAG, agents, evals)",
        "Role-specific playbooks for non-technical teams",
        "Internal AI Champion network setup"
      ],
      timeline: "2–4 Weeks",
      audience: "All Business Units & L&D"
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
            <div><span class="meta-label">Timeline</span><strong>${data.timeline}</strong></div>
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
      summary: "Deploy a cited knowledge assistant and ticket-routing pipeline.",
      hoursBase: { growth: "4,500+ hrs", midmarket: "14,000+ hrs", enterprise: "45,000+ hrs" }
    },
    knowledge: {
      title: "Permission-Aware Knowledge Engine",
      summary: "Unify SharePoint, Confluence, and PDFs into a cited search interface.",
      hoursBase: { growth: "3,800+ hrs", midmarket: "12,500+ hrs", enterprise: "38,000+ hrs" }
    },
    engineering: {
      title: "QA, PR Review & Migration Agents",
      summary: "Accelerate delivery with repo-aware assistants and automated CI/CD evals.",
      hoursBase: { growth: "3,200+ hrs", midmarket: "10,500+ hrs", enterprise: "32,000+ hrs" }
    },
    finance: {
      title: "Contract & Compliance Extraction Pipeline",
      summary: "Extract clauses, flag deviations, and route exceptions with full audit trails.",
      hoursBase: { growth: "2,900+ hrs", midmarket: "9,800+ hrs", enterprise: "29,000+ hrs" }
    }
  };

  const maturityProfiles = {
    siloed: {
      badge: "Readiness: Foundation",
      timeline: "8–10 Weeks",
      milestone: "Data & Workflow Audit",
      note: "Connects core document stores without waiting for a warehouse overhaul."
    },
    cloud: {
      badge: "Readiness: High",
      timeline: "6–8 Weeks",
      milestone: "2-Week Audit",
      note: "Uses your existing cloud APIs to ship a live production pilot fast."
    },
    warehouse: {
      badge: "Readiness: Accelerated",
      timeline: "4–6 Weeks",
      milestone: "Pilot Sprint",
      note: "Leverages your unified data layer for rapid multi-step agent rollout."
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
      const title = document.getElementById("recTitle").textContent;
      const timeline = document.getElementById("recTimeline").textContent;
      const summary = `Interested in: ${title} (Org size: ${state.size}, Data maturity: ${state.maturity}, Est. timeline: ${timeline}).`;
      prefillBtn.setAttribute("href", `briefing.html?pilot=${encodeURIComponent(summary)}`);
    });
  }

  // Prefill briefing form from URL query parameters (on briefing.html)
  const goalField = document.getElementById("goal");
  if (goalField && window.location.search) {
    const params = new URLSearchParams(window.location.search);
    const pilot = params.get("pilot");
    const role = params.get("role");
    if (pilot) {
      goalField.value = pilot;
    } else if (role) {
      goalField.value = `Applying for: ${role}\n\nLink to LinkedIn / GitHub / Portfolio: `;
    }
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

      const subject = encodeURIComponent(`Stratum AI Briefing Request — ${company}`);
      const body = encodeURIComponent(
        `Name: ${name}\nWork Email: ${email}\nCompany: ${company}\nRole: ${role || "N/A"}\n\nTarget Workflows:\n${goal || "Executive briefing"}`
      );

      formStatus.className = "form-status success";
      formStatus.innerHTML = `Brief prepared for <strong>${name}</strong> (${company}). <a href="mailto:hello@stratum.example?subject=${subject}&body=${body}" style="text-decoration:underline;color:#34d399;">Open in email client</a>.`;
    });
  }
});
