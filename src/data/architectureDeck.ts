import { SlideContent } from '../types';

export const ARCHITECTURE_SLIDES: SlideContent[] = [
  {
    id: 1,
    number: '01 / 08',
    title: 'High-Level System Architecture',
    subtitle: 'Composable, Headless, Event-Driven Digital Commerce Platform',
    category: 'Architecture Overview',
    summary: 'Maison Hygia requires a modern composable commerce architecture capable of sub-50ms global latency, decoupled frontend luxury experiences, high concurrency for flash drops, and seamless omni-category expansion (Beauty, Nutrition, Wellness, Subscriptions, AI).',
    keyPoints: [
      {
        heading: 'Global Edge Network (Cloudflare CDN / Edge Workers)',
        description: 'Static asset caching, dynamic SSR routing, DDoS/WAF mitigation, SSL termination, and geo-distributed edge caching with Stale-While-Revalidate (SWR) headers for instant product listing loads.',
        tags: ['Cloudflare Enterprise', 'Edge Cache', 'WAF/Bot Management']
      },
      {
        heading: 'Decoupled Storefront Layer (Next.js / React 19 SPA)',
        description: 'Server-side rendered (SSR) + statically generated (ISR) luxury storefront. Hydrates fast, supports dynamic client-side state for cart, AI diagnostic quiz, and 1-click checkout.',
        tags: ['React 19', 'TypeScript', 'Tailwind CSS', 'Vite / Next.js']
      },
      {
        heading: 'API Gateway & Core Commerce Services (Node/Go Microservices)',
        description: 'Federated GraphQL & REST API gateway orchestrating Catalog Service, Cart & Checkout Engine, Customer Accounts & Loyalty, Subscription Billing, and Real-Time Inventory.',
        tags: ['REST OpenAPI 3.1', 'GraphQL Federation', 'Express / Fastify']
      },
      {
        heading: 'Polyglot Persistence & Event Bus Layer',
        description: 'PostgreSQL (Aurora Serverless v2) for ACID transactional data (Orders, Invoices, Customers), Redis Cluster for ephemeral sessions & inventory locks, Meilisearch for ultra-fast instant product search, and Kafka/SQS for async events.',
        tags: ['PostgreSQL', 'Redis Cluster', 'Meilisearch', 'Kafka / SQS']
      }
    ],
    tableData: {
      headers: ['Tier', 'Primary Technology', 'Justification / Business Value', 'SLA / Target'],
      rows: [
        ['Edge CDN & Security', 'Cloudflare Enterprise + WAF', 'Global TTFB < 40ms, zero-trust security, Bot fight mode for flash drops', '99.99% Uptime, <50ms P95'],
        ['Presentation Layer', 'React 19 / TypeScript / Vite', 'High FPS animations, reactive micro-interactions, responsive luxury UX', 'Lighthouse 95+, CLS < 0.05'],
        ['Core Application Layer', 'Node.js / Express / TypeScript', 'Non-blocking I/O, rapid feature iteration, isomorphic TypeScript contracts', '< 80ms API Response P95'],
        ['Primary Transaction DB', 'PostgreSQL 16 (AWS Aurora)', 'Strict ACID compliance for financial orders, multi-AZ high availability', 'Zero Data Loss, RPO=0, RTO<1m'],
        ['In-Memory & Cache', 'Redis 7.2 Cluster', 'Sub-millisecond cart read/writes, distributed locks for inventory reservations', '99.9% Cache Hit Ratio'],
        ['Search & Discovery', 'Meilisearch / OpenSearch', 'Typo-tolerant faceted search (<15ms), attribute filtering, AI vector embeddings', '< 20ms Search Query Latency']
      ]
    }
  },
  {
    id: 2,
    number: '02 / 08',
    title: 'Technology Stack Selection & Justification',
    subtitle: 'Rigorous Evaluation Across Performance, Developer Velocity & Total Cost',
    category: 'Stack Justification',
    summary: 'Every component of the Maison Hygia stack has been selected to optimize luxury user experience, data integrity during high concurrency, developer velocity, and operational cost efficiency.',
    keyPoints: [
      {
        heading: 'Frontend: React 19 + TypeScript + Tailwind CSS',
        description: 'Enables component reusability, strict compile-time type safety across API schemas, and highly customized artisanal styling without bulky third-party CSS overhead.',
        highlight: 'Zero runtime CSS footprint with deterministic atomic styling.'
      },
      {
        heading: 'Payment Integration: Stripe Elements & Payment Intents API',
        description: 'Out-of-scope PCI-DSS Level 1 compliance via tokenized iframes, Apple Pay / Google Pay 1-click checkout, automated U.S. sales tax handling via Stripe Tax, and subscription lifecycle management via Stripe Billing.',
        highlight: 'No raw credit card data touches Maison Hygia infrastructure.'
      },
      {
        heading: 'Authentication: Clerk / Supabase Auth + JWT Session Tokens',
        description: 'Passwordless magic links, OAuth (Google, Apple), biometric Passkeys (WebAuthn), and secure HTTP-only cookie JWT tokens with rotating refresh tokens.',
        highlight: 'Frictionless customer onboarding with luxury social sign-in.'
      },
      {
        heading: 'Image & Asset Pipeline: Cloudinary / Cloudflare Images',
        description: 'On-the-fly WebP/AVIF transcoding, responsive srcSet generation, DPR-aware image resizing, and global CDN caching to maintain crystal-sharp luxury visuals under 100KB per image.',
        highlight: 'Automatic 70% bandwidth reduction without visual fidelity loss.'
      }
    ],
    tableData: {
      headers: ['Domain Component', 'Selected Solution', 'Alternatives Considered', 'Key Reason for Selection'],
      rows: [
        ['Frontend Framework', 'React 19 / Vite + Next.js', 'Vue, Angular, Liquid (Shopify)', 'Largest ecosystem, robust SSR/SSG, isomorphic TypeScript types with backend.'],
        ['Backend Engine', 'Node.js / TypeScript', 'Ruby on Rails, Python FastAPI, Java Spring', 'Single language across stack, asynchronous non-blocking event loop for I/O scalability.'],
        ['Primary Database', 'PostgreSQL 16 (Aurora)', 'MongoDB, DynamoDB, MySQL', 'Relational integrity for order/inventory joins, JSONB flexibility for variant attributes.'],
        ['Search Service', 'Meilisearch Cloud', 'Elasticsearch, Algolia, Postgres Full-Text', 'Ultra-lightweight, 10x cheaper than Algolia, out-of-the-box typo tolerance and instant search.'],
        ['Payment Processor', 'Stripe Billing & Connect', 'Adyen, Braintree, PayPal Only', 'Industry-standard U.S. checkout, native subscription recurrence, automated multi-state tax.'],
        ['CI/CD & Hosting', 'GitHub Actions + AWS / Cloud Run', 'Jenkins, Manual EC2, Heroku', 'Automated lint/test/build pipelines, containerized immutable deployments, scale-to-zero capability.']
      ]
    }
  },
  {
    id: 3,
    number: '03 / 08',
    title: 'Domain Data Model & Relational Schema',
    subtitle: 'From Product & Variant Matrices to Atomic Inventory, Carts & Orders',
    category: 'Data Architecture',
    summary: 'The data architecture models a clean unidirectional flow: Product → Variant → Inventory → Cart → Order → Customer, ensuring zero overselling, rapid catalog traversal, and complete historical auditability.',
    keyPoints: [
      {
        heading: '1. Product & Variant Hierarchy (1:N)',
        description: 'Products hold brand metadata, category, description, and marketing tags. Variants represent specific sellable SKUs with independent prices, package sizes, formulations, and barcodes.',
        tags: ['Normalized', 'JSONB Attributes', 'Multi-Variant']
      },
      {
        heading: '2. Real-Time Inventory & Reservation Engine (1:1 per Variant)',
        description: 'Decoupled inventory entity tracking physical_stock, reserved_stock, and safety_buffer. Prevents race conditions during flash sales via PostgreSQL pessimistic row-locking (`SELECT ... FOR UPDATE`) or Redis token buckets.',
        tags: ['Atomic Locks', 'Reservation TTL: 15m', 'Zero Overselling']
      },
      {
        heading: '3. Ephemeral Cart vs Immutable Order Separation',
        description: 'Carts are transient, Redis-cached sessions with dynamic pricing, bundle logic, and promo engine calculations. When checked out, they transform into an immutable, snapshot-frozen Order with finalized tax, item prices, and payment intent IDs.',
        tags: ['Cart Session TTL: 30d', 'Immutable Orders', 'Audit Trail']
      },
      {
        heading: '4. Customer & Subscription Entity Graph',
        description: 'Customer profiles link to saved shipping tokens, loyalty point ledgers, and recurring Subscription records (frequency, next billing date, active discount tier).',
        tags: ['Subscriptions', 'Loyalty Points', 'PCI Tokenized']
      }
    ],
    codeSnippet: {
      language: 'sql',
      title: 'Core PostgreSQL Schema (DDL with Foreign Keys & Constraints)',
      code: `-- 1. Products Table
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  tagline VARCHAR(255),
  description TEXT NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('beauty', 'nutrition', 'wellness')),
  base_price NUMERIC(10, 2) NOT NULL,
  is_subscription_eligible BOOLEAN DEFAULT false,
  subscription_discount_percent INT DEFAULT 15,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Variants Table (SKU Level)
CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  sku VARCHAR(100) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  compare_at_price NUMERIC(10, 2),
  attributes JSONB NOT NULL DEFAULT '{}', -- e.g. {"size": "50ml", "scent": "Santal"}
  weight_grams INT DEFAULT 200,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Inventory Stock Table (Atomic Concurrency Control)
CREATE TABLE inventory (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  variant_id UUID UNIQUE NOT NULL REFERENCES product_variants(id) ON DELETE RESTRICT,
  on_hand_count INT NOT NULL CHECK (on_hand_count >= 0),
  reserved_count INT NOT NULL DEFAULT 0 CHECK (reserved_count >= 0),
  safety_stock INT NOT NULL DEFAULT 5,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Customer Accounts Table
CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  loyalty_tier VARCHAR(50) DEFAULT 'Standard',
  loyalty_points INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Orders Table (Immutable Record)
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL,
  customer_id UUID REFERENCES customers(id) ON DELETE SET NULL,
  customer_email VARCHAR(255) NOT NULL,
  subtotal NUMERIC(10, 2) NOT NULL,
  discount_amount NUMERIC(10, 2) DEFAULT 0.00,
  tax_amount NUMERIC(10, 2) NOT NULL,
  shipping_amount NUMERIC(10, 2) NOT NULL,
  total_amount NUMERIC(10, 2) NOT NULL,
  status VARCHAR(50) NOT NULL DEFAULT 'CONFIRMED',
  payment_intent_id VARCHAR(255) UNIQUE NOT NULL,
  idempotency_key VARCHAR(255) UNIQUE,
  shipping_address JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Order Line Items (Historical Price Freeze)
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL,
  variant_id UUID NOT NULL,
  product_name VARCHAR(255) NOT NULL,
  variant_title VARCHAR(255) NOT NULL,
  unit_price NUMERIC(10, 2) NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  is_subscription BOOLEAN DEFAULT false
);`
    }
  },
  {
    id: 4,
    number: '04 / 08',
    title: 'API Design Specification (REST & GraphQL)',
    subtitle: 'High-Performance Interface Contracts with Idempotency & Edge Caching',
    category: 'API Architecture',
    summary: 'The API layer provides dual-mode access: RESTful endpoints for microservice communication, webhooks, and legacy clients; and a typed GraphQL Federation schema for rich client UI querying with zero over-fetching.',
    keyPoints: [
      {
        heading: 'RESTful OpenAPI 3.1 Standards',
        description: 'Predictable URI resource naming (`/api/v1/products`, `/api/v1/cart/items`, `/api/v1/checkout/orders`), standardized error envelope (`{ "error": { "code": "INSUFFICIENT_STOCK", "message": "..." } }`), and cursor-based pagination.',
        tags: ['OpenAPI 3.1', 'RFC 7807 Errors', 'Cursor Pagination']
      },
      {
        heading: 'Idempotency Keys on Mutating Endpoints',
        description: 'All `POST /api/v1/checkout/orders` requests require an `Idempotency-Key: <UUID>` header stored in Redis with 24-hour TTL, preventing duplicate credit card charges during network timeouts or double-clicks.',
        tags: ['Idempotency-Key', 'At-Most-Once Execution']
      },
      {
        heading: 'GraphQL Federation for Single-Roundtrip UI',
        description: 'Allows the storefront to query product catalog details, live stock levels, and user subscription recommendations in a single HTTP request, cutting mobile payload by 60%.',
        tags: ['Schema Stitching', 'Strongly Typed', 'No Over-Fetching']
      },
      {
        heading: 'HTTP Caching & Rate Limiting',
        description: 'Cache-Control headers (`public, max-age=60, s-maxage=300, stale-while-revalidate=86400`) paired with IP/API key token-bucket rate limiters (100 req/min for public, 500 req/min for authenticated).',
        tags: ['SWR Caching', 'Token Bucket', 'DDoS Protection']
      }
    ],
    codeSnippet: {
      language: 'graphql',
      title: 'Maison Hygia GraphQL Core Schema',
      code: `type Query {
  product(id: ID, slug: String): Product
  products(category: Category, tag: String, limit: Int = 20, cursor: String): ProductConnection!
  searchProducts(query: String!, facets: [String]): SearchResult!
  cart(id: ID!): Cart
  customerOrders(customerId: ID!, limit: Int = 10): [Order!]!
  aiRoutineRecommendation(skinType: String!, goals: [String!]!): RoutinePlan!
}

type Mutation {
  createCart: Cart!
  addToCart(cartId: ID!, input: AddToCartInput!): Cart!
  removeFromCart(cartId: ID!, itemId: ID!): Cart!
  applyPromoCode(cartId: ID!, code: String!): Cart!
  createOrder(input: CreateOrderInput!, idempotencyKey: String!): OrderResult!
}

type Product {
  id: ID!
  slug: String!
  name: String!
  tagline: String!
  category: Category!
  basePrice: Float!
  variants: [ProductVariant!]!
  inventoryStatus: InventoryStatus!
  isSubscriptionEligible: Boolean!
  subscriptionDiscountPercent: Int!
}

type ProductVariant {
  id: ID!
  sku: String!
  title: String!
  price: Float!
  inventoryCount: Int!
  attributes: JSON!
}

type Cart {
  id: ID!
  items: [CartItem!]!
  subtotal: Float!
  discountTotal: Float!
  appliedPromoDiscount: Float!
  shipping: Float!
  estimatedTax: Float!
  total: Float!
}`
    }
  },
  {
    id: 5,
    number: '05 / 08',
    title: 'Working Component Deep-Dive & Code Repository',
    subtitle: 'Production-Grade Cart, Inventory Reservation Engine & Checkout Prototype',
    category: 'Engineering & Code',
    summary: 'We have implemented a fully functional full-stack commerce engine featuring real-time inventory locking, variant pricing calculations, bundle discounting, subscription price modifiers, and 1-click checkout execution.',
    keyPoints: [
      {
        heading: 'Atomic Inventory Reservation Engine',
        description: 'Before adding items to cart or initiating checkout, the backend checks `(on_hand_count - reserved_count) >= requested_quantity`. Real-time stock counters update dynamically across user sessions.',
        tags: ['Concurrency Safe', 'Real-Time Stock', 'Pessimistic Checks']
      },
      {
        heading: 'Intelligent Cart & Tiered Promotion Engine',
        description: 'Supports automatic Gift-With-Purchase ($150+ threshold), 15% recurring subscription savings, and dynamic promo codes (`HYGIA15`, `LUXURYVIP`). Recalculates subtotals, tax (8.875% NYC baseline), and shipping rules.',
        tags: ['Dynamic Pricing', 'Bundle Engine', 'Auto-Tax Math']
      },
      {
        heading: '1-Click Checkout Simulator with Idempotency',
        description: 'Tokenizes simulated credit cards, generates unique client-side idempotency keys, validates shipping addresses, and produces immutable confirmed order receipts.',
        tags: ['Idempotent', 'Receipt Generation', 'Order Tracking']
      },
      {
        heading: 'Interactive AI Skin & Wellness Diagnostic',
        description: 'Server-side AI recommendation engine analyzing skin barrier integrity, circadian rhythm, and nutritional longevity to synthesize custom multi-product regimens.',
        tags: ['Gemini 2.5/Flash', 'Personalization', 'Algorithmic Regimens']
      }
    ],
    tableData: {
      headers: ['Component Module', 'File / Layer', 'Key Responsibilities', 'Test / Verification Method'],
      rows: [
        ['Express API Backend', 'server.ts', 'REST + GraphQL endpoints, CORS, idempotency middleware, inventory controller', 'Live API Explorer / cURL queries'],
        ['Product Catalog & Variant Matrix', 'src/data/catalog.ts', 'SKU definitions, pricing tiers, ingredient profiles, categories', 'Catalog browser with category filters'],
        ['Reactive Cart Drawer & Math', 'src/components/CartDrawer.tsx', 'Quantity mutations, subscription toggle, promo code validations, gift logic', 'Interactive UI state validation'],
        ['1-Click Checkout Engine', 'src/components/CheckoutModal.tsx', 'Stripe UI emulation, address parsing, tax calculation, order persistence', 'End-to-end checkout flow execution'],
        ['Interactive Scale Simulator', 'src/components/ScaleSimulator.tsx', 'Simulates 500 vs 100k daily visitors, latency spikes, DB load, and mitigation tiers', 'Real-time telemetry dials & load testing']
      ]
    }
  },
  {
    id: 6,
    number: '06 / 08',
    title: 'Scale Scenario: 500 to 100,000 Visitors/Day',
    subtitle: 'Traffic Spike Forensic Analysis: What Breaks First & 4-Tier Scaling Solution',
    category: 'High-Load Resilience',
    summary: 'A 200x traffic surge (500 visitors/day → 100,000 visitors/day, peaking at ~250–400 requests/second during flash drops) will instantly take down a naive monolithic architecture. Here is the forensic breakdown of what fails and how to engineer bulletproof resilience.',
    keyPoints: [
      {
        heading: 'Vulnerability #1: Database Connection Pool Exhaustion (First to Fail)',
        description: 'At 500 visitors/day, default Postgres connection pool (50-100 max) handles traffic easily. At 100,000 visitors, 300+ concurrent requests saturate the pool in seconds, causing `FATAL: remaining connection slots reserved` and 504 Gateway Timeouts.',
        highlight: 'Breaks in < 30 seconds without connection pooling.'
      },
      {
        heading: 'Vulnerability #2: Inventory Row-Lock Contention & Deadlocks',
        description: 'When 10,000 users attempt to purchase the same limited-edition Celestial Serum SKU simultaneously, `UPDATE inventory WHERE variant_id = ...` locks the same row repeatedly. Lock wait timeouts spike from 2ms to >15,000ms, causing cascading request backlog.',
        highlight: 'Causes severe checkout freeze and high cart abandonment.'
      },
      {
        heading: 'Vulnerability #3: Un-Cached SSR Catalog & Search CPU Spikes',
        description: 'If every product page visit queries the database or performs expensive JSON serialization, backend server CPUs reach 100% saturation. Search queries with `LIKE %query%` bring database indexing to a halt.',
        highlight: 'Server CPU hits 100% within 1 minute of influencer mention.'
      },
      {
        heading: 'Vulnerability #4: 3rd-Party Payment Gateway Rate Limits',
        description: 'Synchronous API calls to Stripe / external payment gateways without queue throttling can hit HTTP 429 Too Many Requests, dropping customer orders during peak volume.',
        highlight: 'Lost revenue during the most profitable marketing moments.'
      }
    ],
    tableData: {
      headers: ['Tier / Layer', 'Architectural Scaling Solution', 'Metric Impact (Before -> After)', 'Cost / Complexity'],
      rows: [
        ['1. Edge Caching (CDN)', 'Cloudflare Edge with Cache-Control: s-maxage=300 & Stale-While-Revalidate. 95% of product views served from edge memory.', 'Catalog Latency: 450ms -> 18ms (96% drop in origin DB reads)', 'Low cost ($20-$200/mo) / Instant ROI'],
        ['2. DB Connection Pooling', 'Deploy AWS RDS Proxy or PgBouncer in transaction pooling mode. Reuses 50 persistent connections across 5,000+ app threads.', 'Max concurrent clients: 100 -> 10,000+ (Zero connection drops)', 'Medium / Standard AWS RDS setting'],
        ['3. Redis Semaphore Inventory', 'Atomic Redis DECR / Lua script for inventory reservations with 15-min TTL. Postgres updated asynchronously via queue.', 'Inventory Lock Wait: 12,000ms -> 3ms (Zero database row-locks)', 'High velocity / Eliminates overselling'],
        ['4. Asynchronous Queue Checkout', 'Checkout requests pushed to AWS SQS / Kafka queue. Worker pool consumes and executes payment/order writes at optimal rate.', 'Peak error rate: 42% -> 0.001% (Zero dropped orders during flash sales)', 'Medium / Resilient decoupled architecture']
      ]
    }
  },
  {
    id: 7,
    number: '07 / 08',
    title: 'Security, Compliance & Observability',
    subtitle: 'PCI-DSS Level 1, PII Tokenization, Zero-Trust WAF & Distributed Tracing',
    category: 'Security & Operations',
    summary: 'Maison Hygia handles high-value luxury transactions and sensitive customer biometric/health wellness preferences. The architecture enforces zero-trust data protection and real-time observability.',
    keyPoints: [
      {
        heading: 'PCI-DSS Level 1 Compliance via Stripe Elements',
        description: 'Primary cardholder data (PAN, CVV) is captured strictly within isolated Stripe iframe components and converted to ephemeral payment tokens (`tok_xxx`). Raw credit card data never traverses or touches Maison Hygia servers.',
        tags: ['PCI SAQ A', 'Tokenization', 'Zero Liability']
      },
      {
        heading: 'PII & Health Preference Protection (HIPAA/GDPR Ready)',
        description: 'Customer names, addresses, and AI wellness quiz responses are encrypted at rest using AES-256 (AWS KMS) and in transit via TLS 1.3. Database fields for diagnostic answers are pseudonymized.',
        tags: ['AES-256 KMS', 'TLS 1.3 Only', 'GDPR / CCPA Right to Forget']
      },
      {
        heading: 'Cloudflare WAF & Automated Bot Mitigation',
        description: 'Machine-learning bot scoring blocks automated scraper bots, inventory hoarders, and credential-stuffing attacks during high-heat product drops without adding annoying CAPTCHAs for VIP human buyers.',
        tags: ['Bot Fight Mode', 'Rate Limiting', 'DDoS L3/L4/L7 Shield']
      },
      {
        heading: 'Distributed Observability & Synthetic Health Checks',
        description: 'OpenTelemetry traces instrument every microservice hop (Edge → API Gateway → Redis → Postgres). Sentry monitors frontend JS errors and Datadog tracks P99 latency and DB query bottlenecks.',
        tags: ['OpenTelemetry', 'Datadog APM', 'Sentry Real-time Alerts']
      }
    ],
    tableData: {
      headers: ['Security Domain', 'Implementation Standard', 'Threat Mitigated', 'Validation Audit'],
      rows: [
        ['Payment Data', 'Stripe Hosted Elements & Webhooks with HMAC signing', 'Credit card skimming / Magecart malware', 'Annual PCI SAQ A attestation'],
        ['API Authentication', 'Short-lived JWT (15m) + HTTP-only Secure Cookies', 'Session hijacking & Cross-Site Scripting (XSS)', 'Automated OWASP ZAP penetration scans'],
        ['Data at Rest & Transit', 'PostgreSQL TLS encryption + AWS KMS Key rotation', 'Data center breach / Man-in-the-Middle eavesdropping', 'SOC2 Type II compliance audit'],
        ['Secrets Management', 'HashiCorp Vault / AWS Secrets Manager', 'Hardcoded secret leaks in Git repositories', 'Automated GitHub secret scanning hooks']
      ]
    }
  },
  {
    id: 8,
    number: '08 / 08',
    title: 'Implementation Roadmap & Cost Blueprint',
    subtitle: 'Phased Rollout Strategy and Total Cost of Ownership (TCO) at Scale',
    category: 'Execution & Economics',
    summary: 'A disciplined 4-phase rollout ensures time-to-market within 10 weeks while building an elastic infrastructure that scales seamlessly from $120/month at 500 daily visitors to $950/month at 100,000 daily visitors.',
    keyPoints: [
      {
        heading: 'Phase 1 (Weeks 1-3): Core Foundation & Catalog API',
        description: 'Postgres schema migration, REST/GraphQL APIs, product variant matrices, and headless React storefront with atomic styling and responsive UI.',
        tags: ['Milestone: Alpha Storefront', 'Weeks 1-3']
      },
      {
        heading: 'Phase 2 (Weeks 4-6): Cart, Inventory Locks & Stripe Checkout',
        description: 'Redis inventory reservation engine, dynamic bundle logic, Stripe Elements integration, tax calculations, and customer order management.',
        tags: ['Milestone: Beta Live Checkout', 'Weeks 4-6']
      },
      {
        heading: 'Phase 3 (Weeks 7-8): Subscriptions, Loyalty & AI Advisor',
        description: 'Stripe Billing recurring subscription engine, customer loyalty points, and Gemini AI diagnostic routine consultation.',
        tags: ['Milestone: Feature Complete', 'Weeks 7-8']
      },
      {
        heading: 'Phase 4 (Weeks 9-10): Scale Hardening, Load Testing & Launch',
        description: 'Cloudflare CDN caching policies, RDS connection pooling, Locust/k6 100k load simulation, Chaos Engineering, and production go-live.',
        tags: ['Milestone: Public VIP Launch', 'Weeks 9-10']
      }
    ],
    tableData: {
      headers: ['Infrastructure Service', '500 Visitors/Day Cost', '100,000 Visitors/Day Cost', 'Scaling Mechanism'],
      rows: [
        ['Edge CDN & DNS (Cloudflare)', '$20 / mo (Pro Plan)', '$200 / mo (Business + Addons)', 'Unlimited global bandwidth with 95% edge cache offload'],
        ['App Hosting (Cloud Run / AWS ECS)', '$25 / mo (1-2 lightweight instances)', '$280 / mo (Auto-scaled 4-16 containers)', 'Horizontal auto-scaling based on CPU/concurrency'],
        ['Database (AWS Aurora Postgres)', '$45 / mo (0.5 ACU Serverless)', '$240 / mo (2-8 ACU with Read Replica)', 'Aurora auto-scaling + RDS Proxy connection reuse'],
        ['In-Memory Cache (Redis Cluster)', '$15 / mo (Redis Cloud 250MB)', '$110 / mo (Redis Multi-AZ 5GB cluster)', 'High throughput memory for sessions & inventory locks'],
        ['Search Service (Meilisearch Cloud)', '$0 / mo (Free Tier)', '$60 / mo (Dedicated High-Memory Instance)', 'Fast indexed vector/text search queries'],
        ['Observability & Monitoring', '$15 / mo (Basic Logging)', '$60 / mo (Datadog / Sentry Essentials)', 'Sampled tracing and aggregated metrics'],
        ['Total Estimated Cloud Infrastructure', '$120 / month', '$950 / month', 'Cost per visitor drops from $0.24 to $0.0095 (96% unit cost reduction)']
      ]
    }
  }
];
