export const SOCIAL_LINKS = {
  github: 'https://github.com/SanchitKRai',
  linkedin: 'https://www.linkedin.com/in/sanchit-kumar-rai/',
  email: 'sanchit.kumar.rai.skr@gmail.com',
  resume: './Sanchit_Kumar_Rai_Resume.pdf',
}

export const projects = [
  {
    id: 'healthspan-passport',
    title: 'Healthspan Passport — Clinical Biomarker & Biological Age Platform',
    shortTitle: 'Healthspan Passport',
    category: 'Bioinformatics & Healthcare AI',
    badge: 'Healthcare AI / HL7 FHIR R4',
    tagline: 'From blood test reports to biological age, preventive flags, and clinician handoff.',
    overview: 'Ingests blood test PDFs or scans, standardizes 25+ clinical biomarkers, computes the Levine et al. (2018) PhenoAge model, and exports a one-page telemedicine summary PDF and HL7 FHIR R4 Observation Bundle.',
    metrics: [
      { label: 'Biomarkers', value: '25+ Panels' },
      { label: 'Automated Tests', value: '136 pytest' },
      { label: 'Interoperability', value: 'HL7 FHIR R4' }
    ],
    tech: ['Python', 'FastAPI', 'Next.js 15', 'RapidOCR', 'Pydantic V2', 'HL7 FHIR R4'],
    image: './images/project-healthspan.jpg',
    visualCode: 'HL7-FHIR // PHENOAGE',
    featured: true,
    highlights: [
      'Extracts and normalizes 25+ clinical biomarkers from vector PDFs (pdfplumber) and scanned reports (RapidOCR) with Pydantic V2 validation.',
      'Computes the published Levine et al. (2018) PhenoAge biological age model alongside deterministic guideline-backed Next Steps screening navigation.',
      'Provides an interactive AI Companion chat (POST /api/chat) and exports a one-page telemedicine doctor PDF plus HL7 FHIR R4 Observation Bundle.',
      'Verified by a 136-test pytest suite covering extraction contracts, unit normalization, and clinical rule boundaries.'
    ],
    liveUrl: 'https://heathspan.vercel.app/',
    githubUrl: 'https://github.com/SanchitKRai/Healthspan-Passport'
  },
  {
    id: 'docklens',
    title: 'DockLens — Ligand-Based Binding Affinity Screening',
    shortTitle: 'DockLens',
    category: 'Bioinformatics & Healthcare AI',
    badge: 'Computational Biology / ML',
    tagline: 'Ligand-based surrogate model predicting binding affinity from SMILES strings with SHAP explanations.',
    overview: 'Paste a SMILES string and pick a target (CDK2, AChE, or DPP-4) to get a screening-stage binding affinity prediction in seconds, paired with SHAP descriptor attribution and 3D molecular visualization.',
    metrics: [
      { label: 'Targets', value: 'CDK2 / AChE / DPP-4' },
      { label: 'Explainability', value: 'SHAP' },
      { label: 'Models', value: 'RF & XGBoost' }
    ],
    tech: ['Python', 'RDKit', 'scikit-learn', 'XGBoost', 'SHAP', 'Streamlit'],
    image: './images/project-docklens.png',
    featured: true,
    highlights: [
      'Engineered ligand-based surrogate screening pipeline converting SMILES strings into molecular descriptors and fingerprints via RDKit.',
      'Supports multi-target affinity screening across CDK2 (Random Forest), AChE (XGBoost), and DPP-4 (XGBoost) with matching featurization.',
      'Integrates SHAP descriptor attributions and an in-browser 3D molecular viewer to inspect structural drivers of predicted affinity.',
      'Deployed as an interactive Streamlit application clearly scoped as a screening-stage research signal.'
    ],
    liveUrl: 'https://docklens-bioedge.streamlit.app/',
    githubUrl: 'https://github.com/SanchitKRai/Docklens'
  },
  {
    id: 'type2-diabetes-twin',
    title: 'Type 2 Diabetes Digital Twin — 2-Hour Glucose Spike Forecasting',
    shortTitle: 'T2D Digital Twin',
    category: 'Bioinformatics & Healthcare AI',
    badge: 'Health Data / XGBoost / SHAP',
    tagline: 'Patient-level digital twin PoC predicting glucose spike risk 2 hours ahead from synthetic EHR, CGM, and wearable signals.',
    overview: 'Combines simulated Electronic Health Record (EHR) data with synthetic CGM, activity, and sleep telemetry using XGBoost, patient-level validation, and SHAP explainability in an interactive Streamlit dashboard.',
    metrics: [
      { label: 'Forecast Horizon', value: '2 Hours Ahead' },
      { label: 'Data Fusion', value: 'EHR + CGM + Wearables' },
      { label: 'Model Core', value: 'XGBoost + SHAP' }
    ],
    tech: ['Python', 'XGBoost', 'SHAP', 'Streamlit', 'Time-Series'],
    image: './images/project-diabetes-twin.png',
    featured: true,
    highlights: [
      'Fuses simulated EHR context with synthetic continuous glucose monitoring (CGM), physical activity, and sleep signals.',
      'Trains an XGBoost model with patient-level validation to estimate whether glucose will exceed a target threshold 2 hours ahead.',
      'Uses SHAP explanations to surface individual feature contributions driving each patient-level risk estimate.',
      'Submitted to the Happiest Health Digital Twin Challenge 2026 and deployed as an interactive Streamlit PoC.'
    ],
    liveUrl: 'https://type2diabetes-digitaltwin.streamlit.app/',
    githubUrl: 'https://github.com/SanchitKRai/Type2Diabetes-DigitalTwin'
  },
  {
    id: 'ev-charging-analytics',
    title: 'EV Charging Analytics — Demand Forecasting & Power BI',
    shortTitle: 'EV Charging Analytics',
    category: 'Data Science & Analytics',
    badge: 'Time-Series Forecasting / BI',
    tagline: 'End-to-end EV charging session analytics, multi-horizon demand forecasting, and interactive Power BI reporting.',
    overview: 'Transforms raw EV charging session logs into a daily time series, compares forecasting models using RMSE and MAPE, generates 30/90/365-day demand forecasts, and presents operational insights in Power BI.',
    metrics: [
      { label: 'Forecast RMSE', value: '3,782.32 kWh' },
      { label: 'Forecast MAPE', value: '16.57%' },
      { label: 'Horizons', value: '30 / 90 / 365d' }
    ],
    tech: ['Python', 'Time-Series', 'EDA', 'Power BI', 'RMSE / MAPE'],
    visualCode: 'TS-FORECAST // BI',
    featured: true,
    highlights: [
      'Cleaned and aggregated raw EV charging session records into a structured daily time-series dataset.',
      'Conducted exploratory data analysis across weekday/weekend utilization, monthly seasonality, and growth trends.',
      'Benchmarked multiple forecasting approaches using RMSE (3,782.32 kWh) and MAPE (16.57%) to generate 30, 90, and 365-day projections.',
      'Built an interactive Power BI dashboard translating forecast outputs into charging infrastructure planning insights.'
    ],
    githubUrl: 'https://github.com/SanchitKRai/EV-Charging-Analytics'
  },
  {
    id: 'genome-explorer',
    title: 'Genome Explorer AI — 3D Double-Helix & Sequence Analysis',
    shortTitle: 'Genome Explorer AI',
    category: 'Bioinformatics & Healthcare AI',
    badge: '3D Genomics / FastAPI',
    tagline: 'Interactive 3D double-helix visualizer, 6-frame ORF scanner, point-mutation simulator, and AI genetics tutor.',
    overview: 'Full-stack bioinformatics workspace pairing a React Three Fiber InstancedMesh 3D helix viewport and Zustand state with a FastAPI + Biopython backend for GC%, molecular weight, 6-frame ORF scanning, and codon mutation effects.',
    metrics: [
      { label: '3D Viewport', value: 'R3F InstancedMesh' },
      { label: 'ORF Scanner', value: '6-Frame' },
      { label: 'Backend API', value: 'FastAPI + Biopython' }
    ],
    tech: ['React', 'TypeScript', 'Three.js / R3F', 'FastAPI', 'Biopython', 'Zustand'],
    image: './images/project-genome-explorer.jpg',
    visualCode: '3D-HELIX // BIOPYTHON',
    featured: true,
    highlights: [
      'Built an interactive 3D double-helix viewport using React Three Fiber (InstancedMesh up to 300 bp) with OrbitControls.',
      'Implemented FastAPI + Biopython endpoints (/api/analyze, /api/orfs, /api/mutate) for SeqIO parsing, GC%, ssDNA molecular weight, and 6-frame ORF translation.',
      'Added a point-mutation and codon-effect simulator alongside a rate-limited, cached OpenRouter AI genetics tutor (/api/explain).',
      'Designed a three-panel bioinformatics workspace managed with TypeScript and Zustand.'
    ],
    githubUrl: 'https://github.com/SanchitKRai/Genome-explorer'
  },
  {
    id: 'hr-attrition-analysis',
    title: 'HR Attrition Analysis — Microsoft Fabric & Power BI',
    shortTitle: 'HR Attrition Analysis',
    category: 'Data Science & Analytics',
    badge: 'Microsoft Fabric / Power BI',
    tagline: 'End-to-end workforce attrition analytics built on Microsoft Fabric and Power BI.',
    overview: 'Identifies workforce attrition patterns across departments and roles using Microsoft Fabric data pipelines, Power BI KPI modeling, and Row-Level Security (RLS) governance.',
    metrics: [
      { label: 'Platform', value: 'Microsoft Fabric' },
      { label: 'BI Layer', value: 'Power BI + RLS' },
      { label: 'Focus', value: 'Retention Drivers' }
    ],
    tech: ['Microsoft Fabric', 'Power BI', 'SQL', 'Data Modeling', 'RLS'],
    visualCode: 'FABRIC // POWER-BI',
    featured: true,
    highlights: [
      'Architected an end-to-end HR analytics pipeline in Microsoft Fabric feeding an interactive Power BI reporting layer.',
      'Structured attrition KPIs and segment breakdowns to surface high-risk cohorts by role, tenure, and department.',
      'Implemented a Row-Level Security (RLS) model so leadership and regional stakeholders view scoped workforce metrics.'
    ],
    githubUrl: 'https://github.com/SanchitKRai/HR-attrition-analysis'
  },
  {
    id: 'pharmacogenomics-explainer',
    title: 'Pharmacogenomics Explainer — Browser-Side Genotype & VCF Parser',
    shortTitle: 'Pharmacogenomics Explainer',
    category: 'Bioinformatics & Healthcare AI',
    badge: 'Bioinformatics / Secondary',
    tagline: 'Client-side 23andMe, AncestryDNA, and single-sample VCF parser with CPIC and dbSNP context.',
    overview: 'Educational research prototype that parses consumer genotype TXT/TSV exports and single-sample VCF files entirely in the browser, tracks no-calls and build coordinates (GRCh37/GRCh38), and links CPIC and dbSNP references.',
    metrics: [
      { label: 'Formats', value: 'TXT / TSV / VCF' },
      { label: 'Privacy', value: '100% Client-Side' },
      { label: 'References', value: 'CPIC + dbSNP' }
    ],
    tech: ['JavaScript', 'VCF Parsing', 'GRCh37 / GRCh38', 'CPIC', 'dbSNP'],
    image: './images/project-pharmacogenomics.jpg',
    visualCode: 'VCF-PARSER // CPIC',
    featured: false,
    highlights: [
      'Auto-detects 4-column TXT/TSV, AncestryDNA 5-column exports, and single-sample VCF files directly in the browser with zero server upload.',
      'Explicitly tracks no-calls (--, 00, missing VCF genotypes), indels, malformed rows, and duplicate rsIDs without overstating clinical claims.',
      'Labels GRCh37/hg19 or GRCh38/hg38 using exact chromosome/position matches and links curated markers to CPIC and dbSNP sources.'
    ],
    githubUrl: 'https://github.com/SanchitKRai/Pharmacogenomics-explainer'
  }
];

export const achievements = [
  {
    challenge: 'Build 2036',
    host: 'TiE Global Summit 2026 (Hybrid)',
    project: 'Healthspan Passport',
    date: 'Nov 30, 2026',
    status: 'Submitted',
    repoUrl: 'https://github.com/SanchitKRai/Healthspan-Passport',
    liveUrl: 'https://heathspan.vercel.app/'
  },
  {
    challenge: 'Digital Twin Challenge 2026',
    host: 'Happiest Health (Unstop)',
    project: 'Type 2 Diabetes Digital Twin',
    date: 'Oct 18, 2026',
    status: 'Submitted',
    repoUrl: 'https://github.com/SanchitKRai/Type2Diabetes-DigitalTwin',
    liveUrl: 'https://type2diabetes-digitaltwin.streamlit.app/'
  },
  {
    challenge: 'SupeRR Selector Season 2 (IPL 2027)',
    host: 'Rajasthan Royals (Unstop)',
    project: 'RR War Room',
    date: 'Nov 16, 2026',
    status: 'Submitted',
    repoUrl: 'https://github.com/SanchitKRai/RR-auction',
    liveUrl: 'https://rr-chi-taupe.vercel.app'
  },
  {
    challenge: 'Future Health Digital Innovation',
    host: 'Hack2skill (Hybrid)',
    project: "LOC — Men's Health Check",
    date: 'Nov 20, 2026',
    status: 'Submitted',
    repoUrl: 'https://github.com/SanchitKRai/future-health-male-triage',
    liveUrl: null
  },
  {
    challenge: 'College Society Challenge',
    host: 'University Challenge',
    project: 'BIOVERSE',
    date: 'Oct 2026',
    status: 'Built',
    repoUrl: 'https://github.com/SanchitKRai/BIOVERSE',
    liveUrl: null
  },
  {
    challenge: 'Build with Google Gemini',
    host: 'Google / Hack2skill (Virtual)',
    project: 'VyaparFlow — Voice-Driven Agentic Workflow Automation',
    date: 'Dec 03, 2026',
    status: 'In Progress',
    repoUrl: null,
    liveUrl: null
  }
];

export const services = [
  {
    category: 'Data Science, ML & Bioinformatics',
    title: 'Predictive Modeling & Life Sciences',
    description: 'Turning high-dimensional biological, clinical, and operational datasets into validated predictive models, explainable pipelines, and reproducible tools.',
    offerings: [
      { title: 'Clinical & Healthcare AI Systems', desc: 'Biomarker extraction, PhenoAge modeling, HL7 FHIR R4 interoperability, and explainable risk forecasting (XGBoost, SHAP).' },
      { title: 'Computational Biology & Cheminformatics', desc: 'Ligand-based binding affinity surrogates (RDKit, scikit-learn), 3D sequence/ORF analysis (Biopython), and VCF/genotype parsing.' },
      { title: 'Time-Series Forecasting & Analytics', desc: 'End-to-end EDA, demand forecasting evaluated with RMSE/MAPE, and executive dashboards in Power BI & Microsoft Fabric.' },
      { title: 'Reproducible Validation & Testing', desc: 'Patient-level and held-out validation splits, Pydantic contract checks, and automated pytest suites.' }
    ]
  },
  {
    category: 'Full-Stack ML & Data Engineering',
    title: 'Production APIs & Interactive Consoles',
    description: 'Bridging notebooks and real users with fast inference APIs, type-safe frontends, and interactive scientific visualization.',
    offerings: [
      { title: 'FastAPI & Python ML Backends', desc: 'Serving trained scikit-learn, XGBoost, and Biopython pipelines through structured REST endpoints and validation contracts.' },
      { title: 'Interactive Data & 3D Web Apps', desc: 'Building responsive consoles in React, Next.js, TypeScript, Streamlit, and Three.js / React Three Fiber.' },
      { title: 'Privacy-First Client-Side Processing', desc: 'In-browser parsing and analysis for sensitive genomic (VCF/TSV) and tabular datasets without server-side data retention.' },
      { title: 'Automated Testing & CI/CD', desc: 'Clean repository architecture, GitHub Actions deployment workflows, and transparent technical documentation.' }
    ]
  }
];

export const processSteps = [
  {
    number: '01',
    name: 'Framing',
    title: 'Problem & Domain Audit',
    desc: 'Defining ground-truth targets, clinical or scientific boundaries, and auditing raw dataset quality and leakage risks.'
  },
  {
    number: '02',
    name: 'Architecture',
    title: 'Pipeline & System Design',
    desc: 'Selecting appropriate baselines, feature engineering strategies (RDKit, time-series lags, OCR), and API contracts.'
  },
  {
    number: '03',
    name: 'Build',
    title: 'Modular Engineering',
    desc: 'Writing reproducible Python ML/bioinformatics pipelines paired with clean FastAPI, Streamlit, or React/Next.js interfaces.'
  },
  {
    number: '04',
    name: 'Validate',
    title: 'Empirical Verification',
    desc: 'Evaluating generalization on held-out or patient-level splits, inspecting SHAP attributions, and running automated tests.'
  },
  {
    number: '05',
    name: 'Ship',
    title: 'Deployment & Documentation',
    desc: 'Deploying live demos on Vercel, Render, or Streamlit Cloud with clear scope, limitations, and reproducible setup docs.'
  }
];

export const personalityCards = [
  {
    id: 'clean',
    title: 'Clarity over noise.',
    subtitle: 'Scientific Precision',
    bg: 'bg-[#121c17] text-[#eae5d9] border-[#223b2c]',
    accent: '#d4a373',
    desc: 'Every interface is structured so complex clinical biomarkers, genomic sequences, and model outputs remain legible and verifiable.'
  },
  {
    id: 'human',
    title: 'Data, made human.',
    subtitle: 'Bio & Health Vitality',
    bg: 'bg-[#c5f13b] text-[#0c1a11] border-[#d8fc59]',
    accent: '#0c1a11',
    desc: 'Interactive 3D helices, molecular viewers, and explainable risk timelines that translate raw biological and telemetry signals into insight.'
  },
  {
    id: 'facts',
    title: 'Decisions, from facts.',
    subtitle: 'Evidence-First Rigor',
    bg: 'bg-[#080e0a] text-[#eae5d9] border-[#1a2d21]',
    accent: '#e2a84b',
    desc: 'No overstated claims. Prototypes backed by explicit evaluation metrics, SHAP attributions, automated tests, and honest scope boundaries.'
  }
];

export const faqs = [
  {
    q: 'What roles and opportunities am I currently targeting?',
    a: 'I am targeting internships, research collaborations, and entry-level roles across Data Analysis, Data Science, Machine Learning, Bioinformatics, Computational Biology, and Healthcare AI.'
  },
  {
    q: 'How does a B.Sc. Life Sciences background shape my technical work?',
    a: 'Training in Life Sciences at the University of Delhi gives me direct fluency in molecular biology, genetics, and physiological systems—allowing me to design domain-aware features and respect biological and clinical boundaries rather than treating datasets as abstract numbers.'
  },
  {
    q: 'How do you validate models and avoid overstating prototype results?',
    a: 'I use held-out or patient-level validation splits, report concrete metrics (such as RMSE, MAPE, or R²), inspect feature attributions with SHAP, and explicitly document when a tool is a research or screening-stage prototype rather than a clinical product.'
  },
  {
    q: 'What is your primary technical stack?',
    a: 'For Data Science, ML, and Bioinformatics: Python, scikit-learn, XGBoost, SHAP, RDKit, Biopython, Pandas, SQL, Power BI, and Microsoft Fabric. For application engineering: FastAPI, Streamlit, React, Next.js, TypeScript, Tailwind CSS, and Three.js.'
  },
  {
    q: 'How can recruiters, labs, or collaborators get in touch?',
    a: 'You can reach me directly at sanchit.kumar.rai.skr@gmail.com, connect on LinkedIn (linkedin.com/in/sanchit-kumar-rai/), or explore my repositories on GitHub (@SanchitKRai).'
  }
];
