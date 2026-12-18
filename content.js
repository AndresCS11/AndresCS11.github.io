// ============================================================
//  ALL SITE CONTENT LIVES HERE. Edit this file only.
//  Project pictures: drop a screenshot in images/ with the name each project lists.
//  Use **double asterisks** to bold a phrase in paragraphs.
// ============================================================

window.CONTENT = {
  // ---------- Basics ----------
  name: "Andrés Castro Siller",
  role: "Business & Data Analyst",
  tagline: "Business Analyst · Data, Operations & AI",
  headline: "I turn messy operational data into decisions, and automate the work in between.",
  intro:
    "Business Analyst with 7+ years working with data across food delivery, operations, and applied research. I pair SQL, Python, and BI with hands-on LLM tooling to build dashboards, automations, and AI tools that help teams move faster with confidence.",
  photo: "images/profile.jpg", // add your photo here; initials show until you do
  resume: "Andres Castro Siller - Resume.pdf",

  // ---------- About ----------
  about: [
    "I'm a **Business Analyst at DiDi** in Mexico City, working in Finance Marketing Operations for the food delivery business. I partner with Ops, Data Science, and Data Warehouse teams to translate business questions into dashboards, executive reports, and KPIs that leadership, locally and at headquarters in China, actually uses.",
    "My path is unusual, and it's my edge: a **Master's in Data Science** and a B.S. in Biology (biostatistics), years of designing field experiments for clients like the USDA and US Forest Service, then running operations for a 20-person business. I've been the person collecting the data, modeling it, and living with the decisions it drives.",
    "My superpower is **finding the root cause behind a number** and building the system that keeps it from breaking again, whether that's a Power BI dashboard, a Python pipeline, or an LLM tool that does the reading for you.",
  ],
  stats: [
    { value: "DiDi", label: "Business Analyst, today" },
    { value: "+25%", label: "monthly production after root-cause redesign" },
    { value: "1M+", label: "data points under automated QA" },
    { value: "C2", label: "English · native Spanish · bilingual" },
  ],

  // ---------- 01 Professional ----------
  professional: [
    {
      category: "Food Delivery · AI / LLMs",
      meta: "DiDi · Business Analyst · 2026–present",
      title: "Competitor Intelligence Engine",
      image: "images/competitor-intel.jpg", // card + case-study picture (optional)
      hook: "An AI tool that reads the market news on Uber, Rappi and DiDi so the team doesn't have to, and cites every claim.",
      impact: "Daily cited briefs, multi-model",
      tags: ["Python", "OpenAI", "Claude", "Gemini", "LLMs", "Market Intelligence"],
      link: "https://github.com/andrescastrosiller/mx-delivery-briefs",
      story: {
        context:
          "Mexico's delivery and ride-hailing market moves fast: pricing changes, promotions, and partner deals from Uber, Rappi and DiDi land in the news daily. Keeping track of it was manual reading spread across many sources.",
        problem:
          "Competitor moves were tracked late and inconsistently, and a generic AI summary isn't trustworthy enough to put in front of decision-makers if nobody can check where a claim came from.",
        approach: [
          "Built a Python pipeline that scrapes news coverage on Uber, Rappi and DiDi.",
          "Generates structured briefs with LLMs (OpenAI, Claude, Gemini), focused on **pricing, promotions and market moves**.",
          "Compared models side by side on brief quality and cost per run to pick the right model for the job.",
        ],
        decision:
          "Every statement in a brief **links back to its source article**. Traceability over polish: a brief people can verify is a brief people will act on.",
        outcome:
          "Faster, more consistent tracking of competitor pricing, promotions and market moves, delivered as cited briefs instead of ad-hoc reading.",
        learned:
          "Model choice is a product decision, not a technical one, and the cheapest model that meets the quality bar wins.",
      },
    },
    {
      category: "Food Delivery · BI & KPIs",
      meta: "DiDi · Business Analyst · 2026–present",
      title: "Finance Marketing Ops Dashboards",
      image: "images/didi-dashboards.jpg", // card + case-study picture (optional)
      hook: "Connecting operational metrics to the KPIs leadership cares about, from data warehouse to executive report.",
      impact: "Automated recurring reporting",
      tags: ["SQL", "Python", "Power BI", "KPI Design", "Stakeholder Management"],
      story: {
        context:
          "In Finance Marketing Operations for food delivery, decisions depend on linking what happens operationally, like partners, orders and promotions, to business KPIs across units.",
        problem:
          "Business needs arrived as questions from many teams; the answers lived in large datasets that had to be extracted, modeled and explained, often on recurring cycles.",
        approach: [
          "Partner with Ops, Data Science and Data Warehouse teams to turn business needs into dashboard and report requirements.",
          "Own the **end-to-end data lifecycle**: extracting, modeling and analyzing large-scale datasets with Python and SQL.",
          "Automate recurring reports and document the logic behind every metric for traceability.",
          "Monitor KPIs and partner performance in Power BI, diagnosing anomalies and escalating to stakeholders and headquarters in China.",
        ],
        decision:
          "Documenting metric logic alongside the dashboards, so any number can be traced and defended, not just displayed.",
        outcome:
          "Recurring reports run automatically, anomalies are caught and escalated sooner, and stakeholders share one definition of each KPI.",
      },
    },
    {
      category: "Operations · Process Redesign",
      meta: "Anillos a la Medida · Operations & Administration Manager · 2025",
      title: "Production Root-Cause Redesign",
      image: "images/production-redesign.jpg", // card + case-study picture (optional)
      hook: "Raising monthly production 25% by fixing where the resources went, not by adding more.",
      impact: "Production +25% · team of 20",
      tags: ["Root Cause Analysis", "Operations", "Budgeting", "Supply Chain", "Leadership"],
      story: {
        metrics: [
          { value: "+25%", label: "monthly production" },
          { value: "20", label: "people supervised" },
        ],
        context:
          "A family business selling construction materials, with manufacturing, suppliers, clients and a cross-functional team of 20 to coordinate day to day.",
        problem:
          "Production output was below what the team and equipment should have been able to deliver, and budget variances on materials were hard to see.",
        approach: [
          "Ran **root cause analysis** across manufacturing and supply-chain workflows to find where capacity was being lost.",
          "Re-allocated people and resources to the actual bottlenecks.",
          "Designed internal frameworks to monitor budget variances and material investments.",
          "Managed daily operations, budgeting and client/supplier coordination, resolving issues in real time.",
        ],
        decision:
          "Re-allocating existing resources instead of adding headcount or equipment, because the constraint was the flow, not the capacity.",
        outcome:
          "Monthly production up **25%**, with clearer visibility into costs and improved overall cost-efficiency.",
      },
    },
    {
      category: "Data Science · Data Engineering",
      meta: "University of Oregon · Data Science, Field Coordinator · 2023–2024",
      title: "Automated QA for 1M+ Data Points",
      image: "images/oregon-qa.jpg", // card + case-study picture (optional)
      hook: "Making large field experiments reliable enough to report to the USDA, US Forest Service and Weyerhaeuser.",
      impact: "1M+ data points automated",
      tags: ["SQL", "Python", "R", "QGIS", "Power BI", "Tableau"],
      story: {
        context:
          "Large-scale field experiments and predictive models, with results reported to the USDA, the US Forest Service and Weyerhaeuser.",
        problem:
          "Over a million spatial and tabular data points had to be processed and quality-checked; doing it by hand was slow and error-prone.",
        approach: [
          "Built and maintained spatial and tabular databases with SQL, Python and QGIS.",
          "Wrote scripts to **automate processing and quality control** of 1M+ data points.",
          "Designed experiments and predictive models in R.",
          "Built Power BI and Tableau dashboards to track project execution for non-technical stakeholders.",
        ],
        outcome:
          "Reliable, reproducible data for client reporting, and dashboards that turned technical findings into clear insights.",
      },
    },
    {
      category: "Research Consulting · Client Management",
      meta: "ECOSUR · Research Consultant · 2018–2023",
      title: "Environmental Risk Analytics",
      image: "images/ecosur.jpg", // card + case-study picture (optional)
      hook: "Leading a team of 10 and a 500K-record database to deliver data-backed insights to executive clients.",
      impact: "500K-record database · team of 10",
      tags: ["Predictive Modeling", "GIS", "Database Design", "Client Management", "Events"],
      story: {
        context:
          "Environmental risk assessments for executive clients at El Colegio de la Frontera Sur (ECOSUR) in Chiapas.",
        approach: [
          "Supervised a team of 10 professionals and served as main client contact.",
          "Created and maintained a **500K-record database**, integrating analytics, geographic mapping and predictive modeling.",
          "Coordinated logistics for the 2020 VII Fair Trade International Symposium with the EU (**600 participants**), the Mesoamerican Native Bee Committee and the Bombus 3.0 Congress, and delivered training courses.",
        ],
        outcome:
          "Data-backed recommendations to mitigate environmental risks, and successful delivery of international events.",
      },
    },
  ],

  // ---------- 02 Personal ----------
  personal: [
    {
      category: "AI Agents · Deep Research",
      meta: "Personal Project · Builder · GitHub · 2026",
      title: "Deep Research Briefs",
      image: "images/deep-research.jpg", // card + case-study picture (optional)
      hook: "The next version of my competitor-intelligence tool: it reads the full articles, follows up the leads, and flags when sources disagree.",
      impact: "Research in rounds · cited briefs",
      tags: ["Python", "LLMs", "AI Agents", "Embeddings", "Web Scraping", "Gradio"],
      link: "https://github.com/andrescastrosiller/deep_market_research",
      story: {
        context:
          "My competitor briefs on Uber, DiDi and Rappi were built from headlines and the first lines of each page. That's often menus and cookie banners, not the story, and one company's figure could end up stated as fact.",
        problem:
          "A brief is only as good as what the model reads. I wanted it to research like an analyst: read the whole article, know who said what, chase the leads, and notice when two sources don't agree.",
        approach: [
          "A cheap, fast model **reads every article in full** and returns a claims ledger: each claim with who makes it, so the brief writes \"Rappi says…\" instead of turning a company's number into fact.",
          "**Follow-up searches in rounds**, inspired by llm_osint: first from the headlines, then exact searches for the names and case numbers found in the articles, which surface primary sources the headlines miss.",
          "With no model call, it separates **original reports from copies** (\"4 outlets, 1 original report\") and sends figures that disagree to an **Outstanding questions** section.",
          "A free multilingual **embeddings** model groups reworded or translated headlines of the same story, and an **analyst agent** adds a 12-month view and a forecast.",
          "Cut the Claude bill with a smaller digest, lower thinking effort and **prompt caching** in the analyst agent.",
        ],
        decision:
          "Spend on reading, not writing: the research step runs on the cheapest model (well under a cent per run) and pages are cached, so the expensive model only does what it's best at.",
        outcome:
          "Briefs that cite primary sources, show where the evidence is thin, and can be checked line by line against exactly what the model was given. It runs from the terminal, a notebook or a web app.",
        learned:
          "Most of the quality came from better inputs and plain-Python checks, not a bigger model.",
      },
    },
    {
      category: "Data Engineering · SQL",
      meta: "Personal Project · Builder · GitHub",
      title: "Modern SQL Data Warehouse",
      image: "images/sql-warehouse.jpg", // card + case-study picture (optional)
      hook: "A data warehouse in SQL Server, from raw sources to analytics-ready models.",
      impact: "ETL → model → analytics",
      tags: ["SQL Server", "T-SQL", "ETL", "Data Modeling"],
      link: "https://github.com/andrescastrosiller/sql-data-warehouse-project",
      story: {
        context: "A hands-on build of the full warehouse lifecycle, the same layer I depend on every day as an analyst.",
        approach: [
          "Designed ETL processes to load and clean raw data.",
          "Modeled the data for analytics.",
          "Paired with a companion repo of analytical SQL: change over time, cumulative and performance analysis, segmentation and part-to-whole.",
        ],
        outcome: "An end-to-end reference for how analytics-ready data gets built, not just queried.",
      },
    },
    {
      category: "Machine Learning · Finance",
      meta: "Capstone · George Brown Polytechnic · 2025",
      title: "Stock Prediction & Sector Analysis",
      image: "images/stock-prediction.jpg", // card + case-study picture (optional)
      hook: "A data-driven approach to stock market forecasting and sector performance analysis.",
      impact: "Capstone project",
      tags: ["Python", "Forecasting", "Jupyter", "Machine Learning"],
      link: "https://github.com/andrescastrosiller/Capstone-Project-for-Stock-Prediction-Model",
      story: {
        context: "Capstone for the Analytics for Business Decision Making graduate certificate (GPA 3.7).",
        approach: ["Built forecasting models for stock prices in Python.", "Analyzed performance across market sectors."],
        outcome: "Applied forecasting and analysis end to end on real market data.",
      },
    },
    {
      category: "IoT · Research · Python",
      meta: "Master's Thesis · ECOSUR · 2021–2023",
      title: "Automated Bumblebee Nest Monitoring",
      image: "images/bumblebee.jpg", // card + case-study picture (optional)
      hook: "Raspberry Pi sensors that watched bumblebee nests around the clock to measure how pesticides change their behavior.",
      impact: "Master's in Data Science · 9.5/10",
      tags: ["Raspberry Pi", "Linux", "Python", "Pandas", "R", "Sensors"],
      story: {
        context:
          "Thesis: spatio-temporal monitoring of neo-tropical bumblebee nest behavior under the influence of pesticides.",
        approach: [
          "Built automated monitoring systems on Raspberry Pi and Linux.",
          "Processed the sensor data with Python (Pandas, NumPy).",
          "Modeled behavior over space and time in R.",
        ],
        outcome: "Continuous, automated data collection in place of manual observation, and the foundation of my data career.",
      },
    },
    {
      category: "NLP · Automation",
      meta: "Personal Projects · Builder · GitHub",
      title: "Sentiment Analysis & Web Automation",
      image: "images/automation.jpg", // card + case-study picture (optional)
      hook: "Smaller builds for practicing NLP and scraping: product-review sentiment, a price-drop tracker, and browser automation.",
      impact: "Python toolkit",
      tags: ["NLP", "BeautifulSoup", "Selenium", "Python"],
      link: "https://github.com/andrescastrosiller",
      story: {
        approach: [
          "**Flipkart Sentiment Analysis**: classifying product-review sentiment in Python.",
          "**Amazon Price Tracker**: monitors products and alerts when the price drops below a target (Requests + BeautifulSoup).",
          "**LinkedIn Job Scraper**: Selenium browser automation for job search.",
          "**Power BI & Tableau dashboards**: collections of reports and visual analyses.",
        ],
        outcome: "The scraping and automation skills behind the Competitor Intelligence Engine started here.",
      },
    },
  ],

  // ---------- 03 How I Think ----------
  // DRAFTS based on your résumé. Rewrite them in your own voice.
  thinking: [
    {
      label: "Fix the data before the model",
      title: "Why I automated quality control before building a single model",
      body: [
        "At the University of Oregon, our field experiments fed results to the USDA, the US Forest Service and Weyerhaeuser. The exciting part was the predictive modeling. But the data behind it was over **1 million** spatial and tabular data points, collected in the field and checked by hand.",
        "Manual checks don't scale, and a model is only as trustworthy as its inputs. So before modeling anything, I built the foundation: SQL and QGIS databases, plus Python scripts that **automated processing and quality control** across every data point. Then came the models in R and the Power BI and Tableau dashboards for stakeholders.",
        "The lesson I carry into every analysis: nobody acts on an insight they can't trust. The unglamorous work of making data reliable is what makes the dashboards and models worth looking at.",
      ],
    },
    {
      label: "Trust is the product",
      body: [
        "An AI summary nobody can verify is a liability. When I built the competitor-intelligence tool, every claim in a brief **links to its source**, and I compared models on quality and cost before choosing one. The same rule applies to dashboards: I document the logic behind each metric so any number can be traced and defended.",
      ],
    },
    {
      label: "Translate, don't just report",
      body: [
        "I've presented findings to the USDA, executive clients, and headquarters in China. The common thread: stakeholders don't need more charts, they need the **one insight that changes their decision**, in their language. Being bilingual (C2 English, native Spanish) helps; starting from the decision instead of the data helps more.",
      ],
    },
  ],

  // ---------- Contact ----------
  email: "acastrosiller@gmail.com",
  links: [
    { label: "GitHub", url: "https://github.com/andrescastrosiller" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/andrescastrosiller/" },
  ],
};
