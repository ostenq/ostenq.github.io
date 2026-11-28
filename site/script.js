{
  // ---------- Content (edit here to update the site) ----------
  // cat: "work", "school" or "comp" (used by the filter buttons)
  const projects = [
    {
      cat: "work",
      badge: "Internship · Accenture · 2026",
      title: "SQL & Power BI reporting for clients",
      text: "In the Reports department, I bridge backend databases and front-end BI, taking each report from client requirements to UAT sign-off.",
      points: [
        "Stored procedures that join transactional and reference tables to feed Power BI and paginated reports",
        "Multi-select filters built in SQL: NULL-default parameters plus a function that splits comma-separated input into a table",
        "Requirements meetings with clients, then Show and Tell prototype reviews and UAT",
        "A test-login reference sheet that cut testing time"
      ],
      tags: ["SQL stored procedures", "Power BI", "Paginated reports", "UAT"]
    },
    {
      cat: "comp",
      badge: "Category Finalist",
      win: true,
      title: "PolyFinTech100 API Hackathon 2024",
      text: "Team 404 Brain Not Found (five members) reached the Category Finals in the Decentralised Finance track, organised by Temasek Polytechnic and supported by MAS.",
      points: [
        "Identified the UX problems holding DeFi back: confusing concepts, complicated interfaces and poor accessibility",
        "Designed an FAQ, UX shortcuts with a step-by-step guide, and a mobile version of the platform",
        "Costed the build at up to US$95,000 over 18 to 30 weeks and modelled transaction-fee revenue"
      ],
      tags: ["FinTech", "DeFi", "UX design", "Business case"]
    },
    {
      cat: "school",
      badge: "Grade A",
      win: true,
      module: "Data Storytelling · 2025",
      title: "OCBC customer service storytelling dashboard",
      text: "Analysed 657,766 OCBC branch and phone interactions (2023 to 2025) to find why service quality varies, then told the story in a Tableau dashboard.",
      points: [
        "Combined three years of data with a union and a left join to branch locations, then profiled and fixed nulls, duplicates and inconsistent labels",
        "Found phone resolves far more cases than branches (58% vs 17%), while branches take longer and score lower on feedback",
        "Redesigned charts for clearer hierarchy and colour, and structured the dashboard as what, when, how, with a storyline built on Freytag's Pyramid"
      ],
      tags: ["Tableau", "Data storytelling", "Data profiling", "Dashboard design"]
    },
    {
      cat: "school",
      badge: "Grade A",
      win: true,
      module: "Text & Social Media Analytics · 2026",
      title: "Mental-health themes on Reddit",
      text: "Found the recurring themes and misconceptions in Reddit mental-health comments, and compared how they differ across communities.",
      points: [
        "Cleaned text in Python (emoji to text, regex to strip links, mentions and bot templates), then built TF-IDF 1–3 gram features",
        "Clustered with K-Means in Alteryx into three themes: OCD & diagnostic uncertainty, panic & medication, and support-seeking & recovery",
        "VADER sentiment showed misconception posts read more positive than corrections (0.14 vs 0.01), which may help misinformation spread",
        "Recommended Myth vs Fact cards and community-specific resources"
      ],
      tags: ["Python", "NLP", "TF-IDF", "K-Means", "Alteryx", "Sentiment analysis"]
    },
    {
      cat: "school",
      badge: "Grade A",
      win: true,
      module: "Data Warehousing & Business Intelligence · 2025",
      title: "Car sales data warehouse",
      text: "Designed a star schema in MySQL and built the ETL in Alteryx to bring five car-sales sources into one warehouse ready for BI.",
      points: [
        "Loaded Excel, CSV and JSON sources; parsed JSON with Text to Columns and Cross Tab; set data types and handled missing values",
        "Added surrogate keys and joined the fact and dimension tables for analysis",
        "Found Sedans led revenue while Wagons delivered the highest profit, with peaks in spring and May",
        "Used ChatGPT and Gemini for schema drafts and sample data, then corrected their mistakes by hand"
      ],
      tags: ["MySQL", "Star schema", "Alteryx", "ETL", "BI"]
    },
    {
      cat: "comp",
      badge: "NUS · 2025",
      title: "From Blue Light to a Goodnight",
      text: "A statistics poster for the NUS Statistics Poster Competition 2025 (team Big D(ata)) on how screen time before bed affects sleep quality and sleep disorders.",
      points: [
        "Found that 54.3% of respondents use a blue light filter, yet sleep quality drops sharply within the first 40 to 60 minutes of pre-sleep exposure",
        "Showed a strong negative link between pre-sleep social media use and sleep quality",
        "Proposed adding a rewarded Sleep Mode to the Healthy 365 app, backed by MOH's 2024 physical activity data"
      ],
      tags: ["Statistics", "Data storytelling", "Poster design", "Policy"]
    },
    {
      cat: "comp",
      badge: "SUSS · 2025",
      title: "SUSS Analytics & Visualisation Challenge",
      text: "After a training day at SUSS, team Big D(ata) had one week to analyse the challenge dataset and build a dashboard to present to the judges.",
      points: [
        "Built a Tableau sales dashboard: total sales, net items sold, and sales by product type, vendor and month",
        "Ranked the top 5 and bottom 5 products to show where to focus"
      ],
      tags: ["Tableau", "Sales analytics", "Dashboard design"]
    },
    {
      cat: "school",
      soon: true,
      badge: "Coming soon",
      title: "Next project",
      text: "More school and personal projects are on the way.",
      points: [],
      tags: []
    }
  ];

  const experience = [
    {
      when: "Mar 2026 – Feb 2027",
      role: "Data Engineer Intern",
      org: "Accenture · Internship · Singapore (hybrid)",
      points: [
        "Write and optimise SQL stored procedures as data sources for client reports",
        "Design and deploy interactive Power BI and paginated reports",
        "Turn client requirements into database logic, then present prototypes and run UAT"
      ]
    },
    {
      when: "Sep 2025 – Feb 2026",
      role: "SGO Retail Associate",
      org: "Resorts World Sentosa · Part-time · Singapore",
      points: [
        "Served guests and handled enquiries while keeping cash and transactions accurate",
        "Rotated across operations and ticketing to cover business needs",
        "Suggested workplace improvements that helped team well-being and efficiency"
      ]
    },
    {
      when: "Oct – Dec 2022",
      role: "Retail Assistant",
      org: "RecruitFirst, placed at UNIQLO · Full-time · Singapore",
      points: [
        "Replenished stock, helped customers and kept the sales floor and stockroom in order"
      ]
    }
  ];

  const education = [
    {
      when: "2024 – 2027",
      role: "Temasek Polytechnic",
      org: "Diploma in Big Data & Analytics (Year 3)",
      points: [
        "Leadership: Assistant Head of Events, Big Data & Analytics Student Interest Group (2025); Class Treasurer (2024)",
        "CCA Recognition Award (Leadership) from the Big Data & Analytics Student Interest Group, with an Excellent CCA grade",
        "Organised Digital Kampung 2025 at Tampines West CC, a habit-tracker workshop with ESH, and IIT Campus Care Network Day 2024",
        "Assistant organiser for the TP x VJC Hackathon 2026 and Eat. Play. Live 2025",
        "Student facilitator for a Lego analytics workshop, the Youth Digital Currency Programme and Year 1 induction; ambassador and speaker at TP Open House",
        "Completed the Outward Bound Singapore TP Leadership Programme and Temasek LEAD Core",
        "Modules include Data Warehousing & Business Intelligence, Text & Social Media Analytics and Data Storytelling"
      ]
    },
    {
      when: "2019 – 2023",
      role: "Serangoon Secondary School",
      org: "GCE N- and O-Level",
      points: [
        "Chairperson, Chinese Ensemble (2021, 2022)",
        "Helped organise the Chinese Ensemble's CCA open house (2022): designed the poster, made the presentation slides and performed demos for prospective juniors",
        "Led the Guzheng section at the Singapore Youth Festival Arts Presentation: Certificate of Accomplishment (2021) and Commendation (2023)",
        "Co-curricular attainment: Excellent"
      ]
    }
  ];

  const skills = [
    { title: "Data engineering", items: ["SQL", "Stored procedures", "MySQL", "Data warehousing", "ETL", "Star schemas", "Data cleaning"] },
    { title: "Analytics & AI", items: ["Python", "Machine learning", "NLP", "Clustering", "Sentiment analysis", "AI", "Alteryx", "KNIME"] },
    { title: "Visualisation", items: ["Power BI", "Paginated reports", "Tableau", "Data storytelling"] },
    { title: "Working with people", items: ["Teamwork", "Leadership", "Client communication", "Requirements gathering", "Presenting", "Prototyping", "Acting on feedback", "Customer service"] }
  ];

  const awards = [
    {
      title: "Polytechnic",
      items: [
        ["CCA Recognition Award (Leadership), TP", "2026"],
        ["AI Skills Fest", "2026"],
        ["Outward Bound Singapore TP Leadership Programme", "2025"],
        ["NUS Statistics Poster Competition", "2025"],
        ["Alteryx Micro-Credential: Data Manipulation", "2025"],
        ["Alteryx Micro-Credential: General Knowledge", "2025"],
        ["SUSS Analytics & Visualisation Challenge", "2025"],
        ["PolyFinTech100 API Hackathon, InsurTech category", "2025"],
        ["IIT Sports League Tug of War, 1st runner-up", "2024, 2025"],
        ["PolyFinTech100 API Hackathon, Category Finalist", "2024"],
        ["Basic Proficiency in KNIME Analytics Platform", "2024"],
        ["Windows 11: Security", "2024"]
      ]
    },
    {
      title: "Secondary school",
      items: [
        ["Co-curricular attainment: Excellent", "2023"],
        ["SYF Arts Presentation, Certificate of Commendation", "2023"],
        ["Star of the Term (Excellence)", "2023"],
        ["Edusave Merit Bursary", "2022–23"],
        ["Edusave Award for Achievement, Good Leadership and Service", "2021–22"],
        ["Young Engineer Award", "2022"],
        ["Singapore Math Kangaroo Contest", "2022"],
        ["Edusave Scholarship", "2020–21"],
        ["SYF Arts Presentation, Certificate of Accomplishment", "2021"],
        ["MOE Music CCA Student Leadership Programme", "2021"],
        ["Edusave Good Progress Award", "2019"]
      ]
    }
  ];

  const quotes = [
    ["Osten is a driven individual who strives for excellence in his work.", "Character"],
    ["Under his mature and stable leadership, both Guzheng and Percussion members were able to bond well.", "Leadership, Chinese Ensemble"],
    ["Despite his achievements, Osten remained humble and accepted feedback for continuous improvement.", "Attitude"]
  ];

  const icon = {
    guitar: '<path d="M14 10l6-6M18 2l4 4"/><path d="M11 9a4 4 0 0 0-5 1 3 3 0 0 0-3 3c0 4 4 8 8 8a3 3 0 0 0 3-3 4 4 0 0 0 1-5z"/><circle cx="10" cy="14" r="1.5"/>',
    piano: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 4v9M12 4v9M16 4v9M8 13v7M12 13v7M16 13v7"/>',
    guzheng: '<path d="M3 17C7 9 15 7 21 7"/><path d="M5 18c4-6 10-8 16-8M7 19c4-4 9-6 14-6"/><path d="M3 17l2 3h16"/>',
    gym: '<path d="M6 8v8M18 8v8M3 10v4M21 10v4M6 12h12"/>',
    run: '<circle cx="15" cy="4.5" r="1.8"/><path d="M8 21l3-6 3 2 1 5M6 11l4-3 4 1 2 4 3 1"/>'
  };
  const hobbies = [
    ["guitar", "Guitar", "Strings and chords"],
    ["piano", "Piano", "Keys and melody"],
    ["guzheng", "Guzheng", "Chinese zither"],
    ["gym", "Gym", "Strength training"],
    ["run", "Running", "Park connector loops"]
  ];

  // ---------- Rendering ----------
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  $("#projectGrid").innerHTML = projects.map(p => `
    <article class="card reveal${p.soon ? " soon" : ""}" data-cat="${esc(p.cat)}">
      <span class="badge${p.win ? " win" : ""}">${esc(p.badge)}</span>
      ${p.module ? `<span class="module">${esc(p.module)}</span>` : ""}
      <h3>${esc(p.title)}</h3>
      <p>${esc(p.text)}</p>
      ${p.points.length ? `<ul${p.featured ? ' class="feat"' : ""}>${p.points.map(x => Array.isArray(x) ? `<li><strong>${esc(x[0])}</strong>${esc(x[1])}</li>` : `<li>${esc(x)}</li>`).join("")}</ul>` : ""}
      ${p.link ? `<a class="more" href="${esc(p.link.href)}" target="_blank" rel="noopener">${esc(p.link.label)} →</a>` : ""}
      ${p.tags.length ? `<div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>` : ""}
    </article>`).join("");

  const timeline = list => list.map(e => `
    <li class="reveal">
      <div class="when">${esc(e.when)}</div>
      <h3>${esc(e.role)}</h3>
      <div class="org">${esc(e.org)}</div>
      ${e.summary ? `<p class="sum">${esc(e.summary)}</p>` : ""}
      <ul>${e.points.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    </li>`).join("");
  $("#timeline").innerHTML = timeline(experience);
  $("#eduTimeline").innerHTML = timeline(education);

  $("#skillGrid").innerHTML = skills.map(s => `
    <div class="skill reveal"><h3>${esc(s.title)}</h3>
      <div class="chips">${s.items.map(i => `<span>${esc(i)}</span>`).join("")}</div></div>`).join("");

  $("#awardGrid").innerHTML = awards.map(a => `
    <div class="award reveal"><h3>${esc(a.title)}</h3>
      <ul>${a.items.map(([n, y]) => `<li><span>${esc(n)}</span><span>${esc(y)}</span></li>`).join("")}</ul></div>`).join("");

  $("#quoteGrid").innerHTML = quotes.map(([q, c]) => `
    <figure class="quote reveal"><p>${esc(q)}</p><figcaption>${esc(c)}</figcaption></figure>`).join("");

  $("#hobbyList").innerHTML = hobbies.map(([k, n, d]) => `
    <li class="reveal"><svg viewBox="0 0 24 24" aria-hidden="true">${icon[k]}</svg>${esc(n)}<small>${esc(d)}</small></li>`).join("");

  // ---------- Interactions ----------
  // Project filters
  const filterBtns = [...document.querySelectorAll(".filters button")];
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    const f = btn.dataset.f;
    filterBtns.forEach(b => b.setAttribute("aria-pressed", b === btn));
    document.querySelectorAll("#projectGrid .card").forEach(c => {
      c.hidden = !(f === "all" || c.dataset.cat === f);
    });
  }));

  // Scroll reveal, staggered within each group
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
      el.style.transitionDelay = Math.min(sibs.indexOf(el), 5) * 90 + "ms";
      el.classList.add("in");
      revealObs.unobserve(el);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

  // Nav background + active link
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  const links = [...document.querySelectorAll(".links a")];
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("section[id],footer[id]").forEach(s => secObs.observe(s));

  // Ripples where you click in the hero
  const hero = $(".hero");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  hero.addEventListener("pointerdown", e => {
    if (calm || e.target.closest("a,button")) return;
    const r = hero.getBoundingClientRect();
    const d = document.createElement("span");
    d.className = "ripple";
    d.style.left = e.clientX - r.left + "px";
    d.style.top = e.clientY - r.top + "px";
    hero.appendChild(d);
    setTimeout(() => d.remove(), 1000);
  });

  // Gentle parallax on the sun and waves
  if (!calm) {
    const sun = $(".portrait"), sea = $(".sea");
    addEventListener("scroll", () => {
      const y = Math.min(scrollY, 900);
      sun.style.translate = `0 ${y * 0.25}px`;
      sea.style.translate = `0 ${y * 0.1}px`;
    }, { passive: true });
  }

  // Copy email
  const copyBtn = $("#copyMail");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("ostenquah72@gmail.com");
      copyBtn.textContent = "Copied!";
    } catch {
      copyBtn.textContent = "ostenquah72@gmail.com";
    }
    setTimeout(() => (copyBtn.textContent = "Copy email"), 2000);
  });

  $("#yr").textContent = new Date().getFullYear();
}
