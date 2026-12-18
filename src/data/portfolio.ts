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
}

export interface ServiceOffering {
  id: string;
  num: string;
  title: string;
  description: string;
  deliverables: readonly string[];
  stack: readonly string[];
}

export const SITE_INFO = {
  mark: 'KK.',
  name: 'Krish Kushvaha',
  characterImage: '/images/krish-hero-character.png',
  characterAlt:
    'Illustrated portrait of Krish wearing black-framed glasses, dark hoodie with KK mark, over-ear headphones, and backpack.',
  availability: 'Available for 2026 Graduate & Analyst Roles',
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
  bio: 'A final-year Computer Engineering student with a strong interest in Data Analysis. I enjoy turning raw data into meaningful insights and real-world solutions.',
  highlights: [
    { id: 'education', label: 'Education', value: 'B.E. (CE) — Final Year' },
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

export const SERVICE_OFFERINGS: readonly ServiceOffering[] = [
  {
    id: 'analytics',
    num: '01',
    title: 'Exploratory & Product Analytics',
    description:
      'Turning raw behavioral logs, event streams, and messy tables into clear diagnoses, cohort benchmarks, and decision-ready narratives.',
    deliverables: ['SQL / DuckDB Funnel Audits', 'Cohort & Retention Modeling', 'Metric Definition Specs'],
    stack: ['SQL', 'DuckDB', 'Pandas', 'dbt'],
  },
  {
    id: 'reporting',
    num: '02',
    title: 'Statistical & BI Reporting',
    description:
      'Building transparent KPI frameworks, forecast uncertainty bands, and focused executive dashboards free of vanity clutter.',
    deliverables: ['Python EDA & Notebooks', 'Power BI / Tableau Systems', 'Experiment Readouts'],
    stack: ['Python', 'Power BI', 'Tableau', 'A/B Testing'],
  },
  {
    id: 'engineering',
    num: '03',
    title: 'Engineering-Grade Frontend UI',
    description:
      'Crafting fast, accessible interactive web interfaces and analytical data tools backed by solid React and TypeScript structure.',
    deliverables: ['React & TypeScript UI', 'Interactive Data Tools', 'Performance Optimization'],
    stack: ['React', 'TypeScript', 'Tailwind', 'Motion'],
  },
];
