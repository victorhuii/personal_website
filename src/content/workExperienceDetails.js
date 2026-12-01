// Concise case studies drawn from the experience details in siteContent.js.
// Keep evaluation scope with metrics; do not substitute platform scale for project scale.
export const WORK_EXPERIENCE_DETAILS = {
  "Berkeley Division of Undergraduate Education": {
    focus: "Student data for campus decisions",
    contribution: [
      "Built Tableau dashboards from 10,000+ undergraduate survey responses, with program and course drill-downs for the Chancellor and Vice Provost.",
      "Analyzed 100,000+ student records and survey responses in Python and Pandas. Added validation checks and reconciled reporting figures in SQL and Excel before release.",
      "Worked with department leads to define KPIs and turn the analysis into recommendations for campus initiatives.",
    ],
    outcomes: [
      "Saved 2 hours of executive meeting preparation per meeting across 7+ departments.",
      "Caught 1,800 duplicate or inconsistent records before reporting.",
      "Informed initiatives reaching 30,000+ students.",
    ],
  },
  "Berkeley Seismological Laboratory": {
    focus: "Measuring changes beneath California",
    contribution: [
      "Built Python workflows for waveform quality checks, noise filtering, and resampling to 20 Hz before station-pair cross-correlation.",
      "Supported cloud-based cross-correlation and analyzed the resulting seismic velocity time series.",
      "Compared measurements with published findings for Parkfield, Los Angeles, and Ridgecrest.",
    ],
    outcomes: [
      "Standardized waveforms from 1,000+ California stations for downstream analysis.",
      "Supported analysis of a 100+ TB dataset spanning 2008–2025.",
      "Validated velocity measurements against published results in three California regions.",
    ],
  },
  VRChat: {
    focus: "Understanding activity inside virtual worlds",
    contribution: [
      "Built FastAPI services to track user sessions and log real-time world events.",
      "Created Pandas and PostgreSQL pipelines for session duration and interaction frequency metrics.",
      "Built a Next.js, Node.js, and Plotly dashboard to monitor live system metrics and investigate session behavior.",
    ],
    outcomes: [
      "Processed interaction data in instances with 20–80 concurrent users per session.",
      "Reduced debugging time by making active-session performance visible in one monitoring dashboard.",
    ],
  },
  "Certis Oncology": {
    focus: "Helping cancer researchers query tumor data",
    contribution: [
      "Built a Python and PostgreSQL ETL pipeline to clean tumor metadata. Used per-user schemas to isolate client data and support reproducible research queries.",
      "Led 13 engineers and designers integrating natural-language queries and structured graphs into a tumor-model research tool.",
      "Reviewed incorrect answers in an offline evaluation, identified recurring errors, and refined prompts using those findings and researcher feedback.",
    ],
    outcomes: [
      "Improved query accuracy from 71% to 90% on an offline set of 150 test questions. This measures query responses, not clinical outcomes.",
      "Delivered plain-English data exploration for researchers at 10+ clients.",
    ],
  },
  "BLCK UNICRN": {
    focus: "Finding patterns in customer behavior",
    contribution: [
      "Segmented 1,200+ users with K-means, feature engineering, and dimensionality reduction in Python and SQL on AWS.",
      "Designed A/B tests and trained subscription and lifetime-value models with cross-validation and hyperparameter tuning.",
      "Automated AUC, precision, recall, and RMSE tracking to help the team identify changes in model performance.",
    ],
    outcomes: [
      "Reached an AUC of 0.84 against a 0.71 baseline for subscription prediction.",
      "Compared weekly retention across behavioral cohorts during a period when retention rose 8%; the increase is not attributed solely to the models.",
    ],
  },
  Recidiviz: {
    focus: "Making client check-ins easier to review",
    contribution: [
      "Built a TypeScript, LangChain, and Twilio workflow that turned 100+ weekly case notes into personalized SMS check-ins and flagged urgent needs.",
      "Implemented Firebase pipelines with topic schemas, confidence scoring, and scheduling logic to prioritize high-risk cases.",
      "Built case-note entry, chat logs, an evaluation framework, and Google Calendar scheduling for officer review.",
    ],
    outcomes: [
      "Reduced manual message-drafting time by 60% and officer follow-up delays by 40%.",
      "Enabled structured review of 200+ client interactions per month.",
    ],
  },
  "Lafayette Square": {
    focus: "Economic data, ready for investment reports",
    contribution: [
      "Built Flask REST APIs on Snowflake for demographic and economic data, including housing costs and homeownership by district, city, and state.",
      "Integrated SQL pipelines with an admin dashboard and an automatic PDF generator, with adjustable report styling.",
    ],
    outcomes: [
      "Reduced query runtime by approximately 30% and improved data reliability for 20+ clients.",
      "Enabled investment teams to generate customizable reports directly from the dashboard.",
    ],
  },
  PayPal: {
    focus: "Connecting product requirements to engineering progress",
    contribution: [
      "Built a Next.js dashboard for PRD readiness metrics, review results, and feedback trends across document drafts.",
      "Connected Jira Epics and Stories, GitHub activity, and Slack updates through REST APIs to an OpenAI chatbot for contextual progress summaries.",
      "Used CrewAI and LangChain to consolidate multi-agent requirements reviews into structured critiques.",
    ],
    outcomes: [
      "Gave product and engineering teams one place to compare PRD readiness and prioritize documentation improvements.",
      "Made engineering updates and requirements feedback easier to review alongside the relevant PRD.",
    ],
  },
  "Mindful Quality": {
    focus: "Language models for pharmaceutical documents",
    contribution: [
      "Developed pharmaceutical language-model workflows using PyTorch and Transformers, with exploratory analysis, feature engineering, and hyperparameter tuning.",
      "Researched and fine-tuned T5 and BART for document classification and report generation, including custom tokenization for compliance-related documents.",
    ],
    outcomes: [
      "Adapted NLP models to pharmaceutical document classification and report-generation tasks.",
      "Supported compliance automation and document-processing workflows for clients in the US and India.",
    ],
  },
};
