export interface WorkCase {
  id: string;
  year: string;
  title: string;
  domain: string;
  thesis: string;
  image: string;
  imageAlt: string;
  stackLine: string;
  metrics: readonly { label: string; value: string }[];
  premise: string;
  architecture: string;
  resolution: string;
}

export interface AboutHighlight {
  id: 'education' | 'focus' | 'goal';
  label: string;
  value: string;
  meta?: string;
}

export interface SkillItem {
  id: string;
  name: string;
  detail: string;
  tag: 'Core' | 'Daily' | 'Applied' | 'Strength';
}

export interface SkillGroup {
  id: string;
  num: string;
  category: string;
  subtitle: string;
  items: readonly SkillItem[];
}

export const SITE_INFO = {
  mark: 'KK.',
  name: 'Krish Kushvaha',
  characterImage: '/images/krish-hero-character.png',
  characterAlt:
    'Illustrated portrait of Krish wearing black-framed glasses, dark hoodie with KK mark, over-ear headphones, and backpack.',
  availability: 'Available for 2027 Graduate & Analyst Roles',
  location: '[City / Remote — IN]',
  email: 'krish.kushvaha@example.com',
  githubUrl: '#github-placeholder',
  linkedinUrl: '#linkedin-placeholder',
  socials: [
    { id: 'github', label: 'GitHub', href: '#github-placeholder' },
    { id: 'linkedin', label: 'LinkedIn', href: '#linkedin-placeholder' },
    { id: 'kaggle', label: 'Kaggle', href: '#kaggle-placeholder' },
    { id: 'leetcode', label: 'LeetCode', href: '#leetcode-placeholder' },
    { id: 'coffee', label: 'Buy Me a Coffee', href: '#coffee-placeholder' },
  ],
} as const;

export const ABOUT_DATA = {
  indexLabel: '/ 02',
  displayLeft: 'About',
  displayRight: 'Me',
  greetingLead: 'I’m Krish',
  greetingAccent: 'Kushvaha',
  bio: 'A final-year Computer Engineering student (Class of 2027) focused on Data Analysis. I enjoy turning raw data into clear insights and real-world solutions.',
  highlights: [
    {
      id: 'education',
      label: 'Education',
      value: 'MBIT College · CVM University',
      meta: 'B.E. CE ’27 · 8.57 CGPA',
    },
    { id: 'focus', label: 'Focus Area', value: 'Data Analysis' },
    { id: 'goal', label: 'Goal', value: 'Data Analyst Role' },
  ] as readonly AboutHighlight[],
} as const;

export const WORKS_DATA: readonly WorkCase[] = [
  {
    id: 'transit-pulse',
    year: '2026',
    title: 'Transit Pulse',
    domain: 'Spatial Telemetry & Analytics',
    thesis:
      'Isolating cascading headway bunching across 4.2M simulated commuter pings using DuckDB window pipelines.',
    image: '/images/work-01.jpg',
    imageAlt:
      'Sculptural layered smoked-glass topographic contours with vermilion and cobalt light vectors.',
    stackLine: 'DuckDB · SQL Windowing · Python · Time-Series Diagnostics',
    metrics: [
      { label: 'Sample Volume', value: '4.2M rows' },
      { label: 'Query Runtime', value: '380 ms' },
      { label: 'Delay Variance', value: '-27%' },
    ],
    premise:
      'Placeholder case study demonstrating geospatial cleaning, anomaly detection on GPS drift, and concise operational reporting.',
    architecture:
      'Partitioned Parquet ingestion fed into DuckDB sessionization CTEs, computing rolling 15-minute route delay percentiles without external clusters.',
    resolution:
      'Produced dispatch threshold indicators identifying the earliest corridor segments where schedule slippage propagates.',
  },
  {
    id: 'lattice-ir',
    year: '2025',
    title: 'Lattice IR',
    domain: 'Systems & Query Optimization',
    thesis:
      'Visualizing intermediate AST lowering and predicate pushdown transformations in a lightweight query planner.',
    image: '/images/work-02.jpg',
    imageAlt:
      'Brutalist machined aluminum blocks arranged symmetrically under architectural gallery lighting.',
    stackLine: 'TypeScript · Relational Algebra · Custom Parser',
    metrics: [
      { label: 'Pass Rules', value: '14 stages' },
      { label: 'Scan Reduction', value: '3.4x' },
      { label: 'Trace Latency', value: '4 ms' },
    ],
    premise:
      'Placeholder systems-engineering study bridging computer engineering coursework with analytical query execution internals.',
    architecture:
      'Immutable plan nodes pass through filter pushdown and projection pruning passes while capturing diff snapshots at every step.',
    resolution:
      'Made predicate reordering and join cost spikes transparent step-by-step for learners and technical reviewers.',
  },
  {
    id: 'prism-drift',
    year: '2025',
    title: 'Prism Drift',
    domain: 'Statistical Modeling',
    thesis:
      'Quantile decomposition and rolling forecast attribution across skewed regional demand series.',
    image: '/images/work-03.jpg',
    imageAlt:
      'Frosted obsidian glass cylinder dispersing crisp spectral light across brushed dark stone.',
    stackLine: 'Python · Pandas · Quantile Regression · Variance Attribution',
    metrics: [
      { label: 'Backtest Windows', value: '24 mos' },
      { label: 'Pinball Loss', value: '0.041' },
      { label: 'SKU Coverage', value: '1,240' },
    ],
    premise:
      'Placeholder analytics study replacing opaque point forecasts with clear confidence intervals and seasonal residual attribution.',
    architecture:
      'Segmented SKU velocity tiers before training calibrated gradient-boosted quantile models on calendar and lag signals.',
    resolution:
      'Equipped planners with clean risk-band outputs separating structural demand shifts from holiday spikes.',
  },
  {
    id: 'resonance-field',
    year: '2026',
    title: 'Resonance Field',
    domain: 'Interactive Systems & Visuals',
    thesis:
      'High-frame-rate analytical canvas tooling designed for crisp interaction without visual clutter.',
    image: '/images/work-04.jpg',
    imageAlt:
      'Dark matte wave monolith with subtle light contours sculpted against charcoal stone.',
    stackLine: 'React · TypeScript · Motion · Data Visualization',
    metrics: [
      { label: 'Frame Budget', value: '60 fps' },
      { label: 'Bundle Size', value: '64 kB' },
      { label: 'Accessibility', value: 'AA' },
    ],
    premise:
      'Placeholder product-engineering study combining visual restraint with responsive interface mechanics.',
    architecture:
      'Decoupled state stores from canvas/animation loops so smooth transitions respect reduced-motion preferences.',
    resolution:
      'Delivered an unobtrusive, recruiter-friendly web artifact built around legible typography and low cognitive load.',
  },
];

export const SKILLS_MARQUEE: readonly string[] = [
  'Python',
  'SQL',
  'Power BI',
  'Tableau',
  'Pandas',
  'NumPy',
  'DuckDB',
  'PostgreSQL',
  'Excel',
  'Statistics',
  'FastAPI',
  'React',
];

export const SKILLS_DATA: readonly SkillGroup[] = [
  {
    id: 'analytics',
    num: '01',
    category: 'Data & Analytics',
    subtitle: 'Exploration, modeling & insights',
    items: [
      { id: 'python', name: 'Python', detail: 'EDA · Automation · Scripting', tag: 'Core' },
      { id: 'sql', name: 'SQL', detail: 'Joins · CTEs · Window Functions', tag: 'Daily' },
      { id: 'pandas', name: 'Pandas & NumPy', detail: 'Cleaning · Transformation', tag: 'Daily' },
      { id: 'stats', name: 'Statistics', detail: 'Probability · Hypothesis Testing', tag: 'Core' },
      { id: 'cleaning', name: 'Data Cleaning', detail: 'Outliers · Imputation · QA', tag: 'Daily' },
      { id: 'etl', name: 'ETL Workflows', detail: 'Repeatable Data Pipelines', tag: 'Applied' },
    ],
  },
  {
    id: 'bi-viz',
    num: '02',
    category: 'BI & Visualization',
    subtitle: 'Executive reporting & KPIs',
    items: [
      { id: 'powerbi', name: 'Power BI', detail: 'DAX · Interactive Dashboards', tag: 'Daily' },
      { id: 'tableau', name: 'Tableau', detail: 'Storytelling · Visual Views', tag: 'Applied' },
      { id: 'excel', name: 'Microsoft Excel', detail: 'Pivot Tables · Power Query', tag: 'Core' },
      { id: 'jupyter', name: 'Jupyter Notebook', detail: 'Reproducible Readouts', tag: 'Daily' },
    ],
  },
  {
    id: 'engineering',
    num: '03',
    category: 'Databases & Engineering',
    subtitle: 'Computer engineering foundation',
    items: [
      { id: 'postgres', name: 'PostgreSQL', detail: 'Schema Design · Indexing', tag: 'Core' },
      { id: 'duckdb', name: 'DuckDB', detail: 'Fast Local Analytical SQL', tag: 'Applied' },
      { id: 'cpp', name: 'C / C++', detail: 'DSA · Core Problem Solving', tag: 'Core' },
      { id: 'dbms', name: 'DBMS', detail: 'Normalization · Transactions', tag: 'Core' },
      { id: 'react', name: 'React & TypeScript', detail: 'Analytical Web Interfaces', tag: 'Applied' },
      { id: 'git-api', name: 'Git & FastAPI', detail: 'Version Control · REST APIs', tag: 'Daily' },
    ],
  },
  {
    id: 'soft-skills',
    num: '04',
    category: 'Soft Skills',
    subtitle: 'How I think & collaborate',
    items: [
      { id: 'analytical', name: 'Analytical Thinking', detail: 'Structured Root-Cause Breakdown', tag: 'Strength' },
      { id: 'storytelling', name: 'Data Storytelling', detail: 'Clear Insights for Non-Tech Teams', tag: 'Strength' },
      { id: 'problem-solving', name: 'Problem Solving', detail: 'Algorithmic & Practical Mindset', tag: 'Strength' },
      { id: 'collaboration', name: 'Team Collaboration', detail: 'Docs · Reviews · Ownership', tag: 'Strength' },
    ],
  },
];
