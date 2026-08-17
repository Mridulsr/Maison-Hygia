import { PortfolioPillar, ExampleProject, TechToolItem } from '../types';

export const PORTFOLIO_PILLARS: PortfolioPillar[] = [
  {
    id: 'skincare',
    title: 'SKINCARE',
    subtitle: 'Cellular Restoration & High-Potency Botanical Actives',
    tagline: 'Formulated with cold-pressed Himalayan florals, Kashmiri saffron, and bio-fermented hyaluronic complex.',
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80',
    badge: 'Pillar 01',
    highlightProducts: [
      'Intense Repair Face Serum (30 ml / 1 fl. oz.)',
      'Gentle Radiant Glow Face Scrub (100 ml / 3.4 fl. oz.)',
      'Chrono-Night Restorative Crème (50 ml)',
      'Edelweiss Radiance Barrier Nectar (30 ml)'
    ],
    description: 'Slow-crafted elixirs designed to optimize skin barrier longevity, restore dermal lipid density, and deliver an incandescent radiant glow through clinical botanical bio-ferments.'
  },
  {
    id: 'bath_body',
    title: 'BATH & BODY',
    subtitle: 'Nourishing Botanicals & Ayurvedic Body Rituals',
    tagline: 'Infused with wild French neroli, atlas cedarwood, Mysore sandalwood, and Himalayan pink salt.',
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1000&q=80',
    badge: 'Pillar 02',
    highlightProducts: [
      'Nourishing Botanical Body Wash (500 ml / 16 fl. oz.)',
      'Oil-Based Ayurvedic Body Scrub (400 g / 14.1 oz.)',
      'Detox & Muscle Relaxation Bath Salt (500 g / 17.6 oz.)',
      'Himalayan Cedarwood Body Elixir (200 ml)'
    ],
    description: 'Transforming daily bathing into an intentional restorative ceremony. Gentle lipid-replenishing washes, raw sugar body scrubs, and mineral-rich bath salts.'
  },
  {
    id: 'wellness_nutrition',
    title: 'WELLNESS NUTRITION',
    subtitle: 'Ritual Clusters, Adaptogenic Nourishment & Superfoods',
    tagline: 'Handcrafted with heirloom nuts, Lakadong turmeric, Grade A saffron, and raw wildflower honey.',
    image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&w=1000&q=80',
    badge: 'Pillar 03',
    highlightProducts: [
      'Rose Saffron Almond Clusters (Antioxidant • Energy)',
      'Turmeric Cashew Clusters (Immunity • Digestion)',
      'Evening Calm™ Walnut Chamomile Mix (150 g / 5.29 oz.)',
      'Hydrolyzed Marine Collagen Bio-Elixir (30 Sachets)'
    ],
    description: 'Nourishment from within. Crunchy slow-roasted heirloom nuts paired with potent adaptogens to ignite digestive fire (Agni), sustain physical vitality, and induce deep nocturnal recovery.'
  },
  {
    id: 'home_lifestyle',
    title: 'HOME & LIFESTYLE',
    subtitle: 'Sanctuary Aromatics, Ceramic Diffusers & Pure Soy Botanicals',
    tagline: 'Aromatherapeutic living essentials engineered to harmonize mind and habitat.',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=1000&q=80',
    badge: 'Pillar 04',
    highlightProducts: [
      'Artisanal Ceramic Ultrasonic Diffuser (Matte Stone)',
      'Hand-Poured Soy Botanical Candle (Mysore Sandal & Neroli)',
      'Nocturnal Pillow & Linen Hydrosol Mist (100 ml)',
      'Sacred Oudh & Frankincense Incense Sticks (40 count)'
    ],
    description: 'Elevate your living space into a tranquil restorative sanctuary. Clean-burning soy waxes, artisan ceramic vessels, and therapeutic botanical mists.'
  },
  {
    id: 'personal_care',
    title: 'PERSONAL CARE',
    subtitle: 'Aluminum-Free Deodorants, Scalp Tonics & Lip Nectars',
    tagline: 'Clean daily care formulated without endocrine disruptors, sulfates, or synthetic parabens.',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=80',
    badge: 'Pillar 05',
    highlightProducts: [
      'Rosemary & Bhringraj Restorative Scalp Oil (50 ml)',
      'Probiotic Botanical Cream Deodorant (Eucalyptus & Mint)',
      'Wild Honey & Saffron Lip Nectar Polish (15 g)',
      'Organic Vetiver & Sandalwood Hand Balm (75 ml)'
    ],
    description: 'Everyday hygiene refined to high biological standards. Clean scalp elixirs, prebiotic deodorants, and deeply replenishing hand and lip salves.'
  }
];

export const EXAMPLE_PROJECTS: ExampleProject[] = [
  {
    id: 'proj_wellness_marketplace',
    number: '01',
    title: 'Wellness Marketplace',
    tagline: 'Build a multi-vendor marketplace platform for wellness products and services.',
    description: 'Architected a headless multi-vendor digital commerce engine capable of onboarding certified botanical and clinical wellness suppliers. Features unified cart checkout, multi-vendor commission splits, automated vendor payouts, and verified supplier certifications.',
    architectureTier: 'Full-Stack Composable Commerce',
    coreTech: ['React 19', 'Node.js', 'PostgreSQL', 'Stripe Connect', 'GraphQL'],
    businessImpact: 'Unifies 40+ curated Ayurvedic and clinical biotech partners with zero friction.',
    features: [
      'Multi-vendor supplier portal with automated KYC & cGMP verification',
      'Unified single-cart checkout with split escrow payouts',
      'Real-time multi-warehouse inventory reservation and shipping routing',
      'Tiered vendor commission calculations and instant PDF GST invoicing'
    ],
    status: 'Production Live',
    demoType: 'marketplace'
  },
  {
    id: 'proj_partner_dashboard',
    number: '02',
    title: 'Partner Dashboard',
    tagline: 'Create a partner portal to manage listings, orders, and insights in one place.',
    description: 'An executive partner analytics and operations workspace allowing botanical cultivators, clinical laboratories, and retail distribution partners to manage inventory allocations, view real-time sales telemetry, and track fulfillment SLA benchmarks.',
    architectureTier: 'Enterprise Portal & Telemetry Hub',
    coreTech: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'AWS Lambda'],
    businessImpact: 'Reduces partner onboarding time by 75% and provides sub-second inventory sync.',
    features: [
      'Live SKU telemetry, batch tracking, and expiry date monitoring',
      'Automated replenishment triggers based on predictive sales velocity',
      'Custom margin calculators and automated revenue share reports',
      'Integrated physician & clinic referral tracking dashboard'
    ],
    status: 'Active Enterprise Portal',
    demoType: 'partner_dashboard'
  },
  {
    id: 'proj_smart_recommendations',
    number: '03',
    title: 'Smart Recommendation Engine',
    tagline: 'Develop AI-driven recommendations to personalize user experiences and increase engagement.',
    description: 'Powered by Gemini AI and algorithmic skin barrier & circadian modeling. Takes diagnostic lifestyle inputs, skin microbiome assessments, and nutritional needs to formulate customized AM/PM multi-category wellness rituals.',
    architectureTier: 'Server-Side Machine Intelligence',
    coreTech: ['Gemini 2.5', 'Python', 'Vector Embeddings', 'Node.js', 'Redis'],
    businessImpact: 'Boosts average order value (AOV) by 38% and repeat subscription rate to 84.5%.',
    features: [
      'Multi-variable diagnostic questionnaire with real-time skin typing',
      'Algorithmic ritual builder combining topical beauty and inner nutrition',
      'Pareto-optimal product ranking balancing efficacy, trust, and margins',
      'Dynamic ingredient interaction conflict prevention engine'
    ],
    status: 'Core Engine',
    demoType: 'recommendation'
  },
  {
    id: 'proj_platform_scalability',
    number: '04',
    title: 'Platform Scalability Project',
    tagline: 'Design and optimize backend infrastructure to support growth and reliability.',
    description: 'A 100,000 daily visitor resilient infrastructure deployment featuring Cloudflare Edge caching with Stale-While-Revalidate, AWS RDS Proxy connection pooling, Redis semaphore atomic inventory locks, and decoupled asynchronous queue checkout.',
    architectureTier: 'High-Concurrency Cloud Architecture',
    coreTech: ['Cloudflare Enterprise', 'AWS Aurora Postgres', 'Redis Cluster', 'Docker', 'Kubernetes'],
    businessImpact: 'Maintains sub-20ms latency and 99.99% uptime during 200x traffic surges.',
    features: [
      'P99 latency slashed from 1,240ms down to 18ms under 400 RPS loads',
      'Eliminates database row-lock deadlocks during flash limited-edition drops',
      'Auto-scales container pods across US, Europe, and India regions',
      'Comprehensive synthetic load testing and Chaos Engineering telemetry'
    ],
    status: 'Deployed at Scale',
    demoType: 'scalability'
  },
  {
    id: 'proj_secure_checkout',
    number: '05',
    title: 'Secure Checkout Experience',
    tagline: 'Improve payment flows and security.',
    description: 'A high-converting 1-click checkout system compliant with PCI-DSS Level 1. Features tokenized card inputs, Apple Pay & Google Pay express integration, automated multi-region tax calculations, and 24-hour UUID idempotency keys to prevent duplicate billing.',
    architectureTier: 'Zero-Trust Financial Gateway',
    coreTech: ['Stripe Elements', 'JWT Auth', 'AES-256 KMS', 'PostgreSQL', 'WebAuthn'],
    businessImpact: 'Cuts cart abandonment by 24% while guaranteeing zero credit card liability.',
    features: [
      'Out-of-scope PCI-DSS tokenization preventing card data from touching servers',
      'Client-side idempotency keys with atomic Redis reservation verification',
      'Automated sales tax and multi-currency conversion (USD, INR, EUR, GBP)',
      'One-touch biometric passkey login and verified shipping address validation'
    ],
    status: 'PCI Compliant',
    demoType: 'checkout'
  }
];

export const TECH_TOOLS: TechToolItem[] = [
  {
    id: 'tool_react',
    name: 'React 19',
    category: 'Frontend',
    description: 'Component-driven luxury presentation layer with concurrent rendering and instant UI transitions.',
    iconName: 'Code2',
    usageRole: 'Storefront UI, interactive dashboards, and design system components.'
  },
  {
    id: 'tool_nodejs',
    name: 'Node.js',
    category: 'Backend',
    description: 'High-throughput asynchronous non-blocking event-driven backend microservice architecture.',
    iconName: 'Server',
    usageRole: 'API Gateway, authentication services, order state machines, and cart math.'
  },
  {
    id: 'tool_python',
    name: 'Python',
    category: 'Backend',
    description: 'Data science, biomarker telemetry analytics, machine learning, and AI diagnostic pipelines.',
    iconName: 'Terminal',
    usageRole: 'Biomarker clinical algorithms, metabolic modeling, and batch analytics.'
  },
  {
    id: 'tool_aws',
    name: 'AWS',
    category: 'Cloud & DevOps',
    description: 'Enterprise cloud hosting (ECS, Aurora Serverless, SQS queues, KMS secret encryption).',
    iconName: 'Cloud',
    usageRole: 'Multi-AZ database clusters, serverless computing, and secure cloud storage.'
  },
  {
    id: 'tool_docker',
    name: 'Docker',
    category: 'Cloud & DevOps',
    description: 'Immutable container packaging ensuring deterministic local dev and production builds.',
    iconName: 'Package',
    usageRole: 'Microservice packaging, containerized CI/CD builds, and isolated environments.'
  },
  {
    id: 'tool_postgres',
    name: 'PostgreSQL',
    category: 'Database',
    description: 'Relational ACID database engine with JSONB indexing for variant and inventory integrity.',
    iconName: 'Database',
    usageRole: 'Orders, inventory stock balances, customer loyalty ledgers, and transactions.'
  },
  {
    id: 'tool_mongodb',
    name: 'MongoDB',
    category: 'Database',
    description: 'Document-oriented database for flexible product attribute matrices and content feeds.',
    iconName: 'Layers',
    usageRole: 'Dynamic catalog schemas, customer diagnostic survey logs, and content blogs.'
  },
  {
    id: 'tool_graphql',
    name: 'GraphQL',
    category: 'API & Query',
    description: 'Typed declarative query schema enabling zero over-fetching and stitched federated graphs.',
    iconName: 'Cpu',
    usageRole: 'Storefront catalog queries, user profile fetching, and unified search.'
  },
  {
    id: 'tool_kubernetes',
    name: 'Kubernetes',
    category: 'Cloud & DevOps',
    description: 'Container orchestration platform managing horizontal pod auto-scaling and zero-downtime rolls.',
    iconName: 'Cpu',
    usageRole: 'Auto-scaling web and worker pods during flash drops and traffic surges.'
  },
  {
    id: 'tool_figma',
    name: 'Figma',
    category: 'Design & UX',
    description: 'Artisanal luxury design system, responsive grid layouts, and design-to-code precision.',
    iconName: 'Sparkles',
    usageRole: 'Design tokens, editorial typography scales, and interactive prototype validation.'
  }
];

export const BRAND_CAREERS_DATA = {
  quote: "Wellness is a journey we take together. Let's make the world a healthier, kinder, and more beautiful place.",
  legalEntity: "MAISON HYGIA USA • A Brand of The Anvi Brand LLC",
  tagline: "Rooted in Nature. Designed for Life.",
  website: "https://www.maisonhygia.com/",
  websiteDisplay: "www.maisonhygia.com",
  careersUrl: "https://www.maisonhygia.com/careers",
  email: "careers@maisonhygia.com",
  generalContact: "careers@maisonhygia.com",
  socials: {
    instagram: "Maison Hygia",
    instagramUrl: "https://instagram.com/maisonhygia",
    linkedin: "Maison Hygia",
    linkedinUrl: "https://www.linkedin.com/in/maison-hygia-6b8553428/"
  },
  openRoles: [
    {
      id: 'role_fullstack_engineer',
      title: 'Senior Full-Stack Commerce Engineer',
      location: 'Pune Tech HQ / Remote (US / India)',
      department: 'Engineering & Architecture',
      type: 'Full-Time',
      description: 'Lead headless commerce microservices, high-concurrency cart engines, and global edge deployments.'
    },
    {
      id: 'role_botanical_formulator',
      title: 'Lead Ayurvedic Botanical Formulator & Clinical Chemist',
      location: 'Uttarakhand Botanical Sanctuary & Kanpur Bio-Park',
      department: 'R&D / Formulations',
      type: 'Full-Time',
      description: 'Develop next-generation clean botanical body care and lipid-barrier restoring facial elixirs.'
    },
    {
      id: 'role_product_designer',
      title: 'Senior Luxury UI/UX & Brand Designer',
      location: 'New York / Geneva / Remote',
      department: 'Design & Brand',
      type: 'Full-Time',
      description: 'Craft timeless, typography-focused digital shopping experiences, packaging ergonomics, and brand systems.'
    },
    {
      id: 'role_partner_manager',
      title: 'Global Wellness Marketplace & Partner Operations Lead',
      location: 'Pune / Mumbai / New York',
      department: 'Business & Partner Operations',
      type: 'Full-Time',
      description: 'Scale our multi-vendor wellness ecosystem, manage supplier relationships, and oversee distribution.'
    }
  ]
};
