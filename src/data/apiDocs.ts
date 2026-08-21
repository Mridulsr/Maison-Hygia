export interface EndpointDoc {
  id: string;
  name: string;
  method: 'GET' | 'POST' | 'DELETE' | 'GRAPHQL';
  path: string;
  description: string;
  category: 'Catalog & Search' | 'Cart & Inventory' | 'Orders & Checkout' | 'AI & Diagnostics' | 'Analytics & Pharma' | 'GraphQL';
  samplePayload?: string;
  defaultParams?: Record<string, string>;
  expectedResponseExample: string;
}

export const API_DOCS: EndpointDoc[] = [
  {
    id: 'get-hubs-telemetry',
    name: 'India & Global HQ Facility Telemetry',
    method: 'GET',
    path: '/api/v1/operations/hubs-telemetry',
    description: 'Retrieves live facility metrics, workforce status, and clinical cleanroom certification across Pune Tech HQ, Uttarakhand Himalayan Sanctuary, Kanpur cGMP Bio-Park, and Boston Labs.',
    category: 'Analytics & Pharma',
    expectedResponseExample: `{
  "success": true,
  "corporateStructure": {
    "globalInnovation": "Delaware & Boston Bio-Tech Corridor, USA",
    "indiaHeadquarters": {
      "techAndCommerce": "Pune Global Tech Center (Baner & Cyber City, MH)",
      "himalayanSanctuary": "Uttarakhand Bio-Sanctuary (Rishikesh/Dehradun Foothills, UK)",
      "clinicalDiagnostics": "Kanpur Advanced Diagnostics & cGMP Bio-Park (UP)"
    },
    "expansionGrid": ["Bengaluru AI Labs (Q3 2026)", "Mumbai BKC Flagship (Q4 2026)", "Delhi Aerocity Hub (Q4 2026)", "Hyderabad Genome Consortium (Q1 2027)"]
  },
  "liveFacilityMetrics": [
    { "hub": "Pune Tech HQ", "edgeLatencyMs": 18, "uptimeSLA": "99.99%", "dailyOrders": 14200, "staffCount": 145 },
    { "hub": "Uttarakhand Himalayan Sanctuary", "activeAcreage": 450, "co2ExtractionPurity": "99.4%", "farmerCoopCount": 320, "solarOffset": "100%" },
    { "hub": "Kanpur cGMP Bio-Park", "cleanroomClass": "ISO Class 5 & 7", "monthlyDiagnosticKits": 45000, "coldChainIntegrity": "99.94%", "auditRating": "100% Pass" }
  ]
}`
  },
  {
    id: 'get-pareto-simulation',
    name: 'Case Study 3: Pareto Optimization Telemetry',
    method: 'GET',
    path: '/api/v1/analytics/pareto-simulation',
    description: 'Retrieves econometric evidence comparing Margin-Greedy vs Trust-Balanced Pareto policies (+124% 365-day LTV, -82% return rates).',
    category: 'Analytics & Pharma',
    expectedResponseExample: `{
  "success": true,
  "data": {
    "title": "Case Study 3 — Trust & Business Optimization: Eliminating the Margin Bias Trap",
    "annualLtvAdvantagePercent": 124,
    "returnsReductionPercent": 82,
    "npsImprovement": "+76 vs +18",
    "ninetyDayRetentionRate": "58.4% vs 14.2%"
  }
}`
  },
  {
    id: 'post-pareto-rank',
    name: 'Calculate Pareto Catalog Rank (Custom Weights)',
    method: 'POST',
    path: '/api/v1/recommendations/pareto-rank',
    description: 'Calculates dynamic multi-objective Pareto composite scores across the 8 benchmark SKUs based on relevance, simplicity, trust, margin, and price friction penalty.',
    category: 'Analytics & Pharma',
    samplePayload: JSON.stringify({
      w_r: 0.35,
      w_s: 0.30,
      w_t: 0.20,
      w_m: 0.15,
      lambda: 0.25
    }, null, 2),
    expectedResponseExample: `{
  "success": true,
  "weights": { "w_r": 0.35, "w_s": 0.3, "w_t": 0.2, "w_m": 0.15, "lambda": 0.25 },
  "rankedCatalog": [
    {
      "rank": 1,
      "id": "pareto_1",
      "name": "Huile Sommeil Profond & Olfacto-Thérapie",
      "price": 58,
      "marginRate": 0.70,
      "simplicityScore": 9.8,
      "compositeScore": 0.94
    }
  ]
}`
  },
  {
    id: 'get-best-sellers',
    name: 'Executive Best-Sellers Analytics',
    method: 'GET',
    path: '/api/v1/analytics/best-sellers',
    description: 'Returns real-time revenue telemetry, unit velocities, repeat subscription rates, and inventory days for top-performing Maison Hygia products.',
    category: 'Analytics & Pharma',
    expectedResponseExample: `{
  "success": true,
  "data": {
    "summary": {
      "totalRevenue": 15224560,
      "totalUnitsSold": 111970,
      "blendedAov": 135.97,
      "averageSubscriptionRetentionPercent": 76.4,
      "topCategory": "Pharmaceuticals & Clinical Labs (+44.6% MoM)"
    }
  }
}`
  },
  {
    id: 'get-pharma-expansion',
    name: 'Clinical Pharma & Research Pipeline',
    method: 'GET',
    path: '/api/v1/pharmaceuticals/expansion',
    description: 'Retrieves the 4 core clinical ecosystem pillars, active Phase I-III trial status, and doctor advisory consortium details.',
    category: 'Analytics & Pharma',
    expectedResponseExample: `{
  "success": true,
  "data": {
    "title": "Maison Hygia Pharmaceuticals & Clinical Diagnostics",
    "pillars": [
      { "title": "Hygia Clinic & Labs", "metrics": "54 Biomarkers • CLIA Accredited" },
      { "title": "Hygia Sense Ring", "metrics": "Medical PPG • Titanium Grade 5" }
    ]
  }
}`
  },
  {
    id: 'get-products',
    name: 'List Products (Faceted Catalog)',
    method: 'GET',
    path: '/api/v1/products',
    description: 'Retrieves all active Maison Hygia luxury products with nested variant matrices, pricing, stock levels, and category filtering.',
    category: 'Catalog & Search',
    defaultParams: { category: 'all', sort: 'featured' },
    expectedResponseExample: `{
  "success": true,
  "count": 6,
  "data": [
    {
      "id": "prod_celestial_serum",
      "slug": "celestial-cellular-restoration-serum",
      "name": "Celestial Cellular Serum",
      "category": "beauty",
      "basePrice": 135.00,
      "variants": [
        {
          "id": "var_cel_30ml",
          "sku": "HYG-CEL-30ML",
          "title": "30ml / 1.0 fl oz",
          "price": 135.00,
          "inventoryCount": 42
        }
      ]
    }
  ]
}`
  },
  {
    id: 'search-products',
    name: 'Search Catalog (Instant Typo-Tolerant)',
    method: 'GET',
    path: '/api/v1/search',
    description: 'Searches product names, taglines, ingredients, and tags with typo tolerance, instant matching, and category facet breakdowns.',
    category: 'Catalog & Search',
    defaultParams: { q: 'collagen' },
    expectedResponseExample: `{
  "success": true,
  "query": "collagen",
  "totalMatches": 1,
  "facets": {
    "categories": { "nutrition": 1 }
  },
  "results": [
    {
      "id": "prod_marine_collagen",
      "name": "Hydrolyzed Marine Collagen Tripeptides",
      "category": "nutrition",
      "basePrice": 88.00
    }
  ]
}`
  },
  {
    id: 'post-cart-item',
    name: 'Add Item to Cart (Atomic Stock Check)',
    method: 'POST',
    path: '/api/v1/cart/items',
    description: 'Atomically verifies inventory availability for variant SKU and adds or increments quantity in active cart session.',
    category: 'Cart & Inventory',
    samplePayload: JSON.stringify({
      productId: 'prod_celestial_serum',
      variantId: 'var_cel_30ml',
      quantity: 1,
      isSubscription: true
    }, null, 2),
    expectedResponseExample: `{
  "success": true,
  "message": "Item successfully reserved and added to cart",
  "cart": {
    "itemsCount": 1,
    "subtotal": 135.00,
    "subscriptionDiscount": 20.25,
    "shipping": 0.00,
    "estimatedTax": 10.19,
    "total": 124.94
  }
}`
  },
  {
    id: 'post-create-order',
    name: 'Create & Finalize Order (Idempotent Checkout)',
    method: 'POST',
    path: '/api/v1/checkout/orders',
    description: 'Processes payment token, verifies customer details, locks order snapshot, decrements physical inventory stock, and generates official order confirmation.',
    category: 'Orders & Checkout',
    samplePayload: JSON.stringify({
      idempotencyKey: 'idemp_' + Math.random().toString(36).substring(2, 9),
      customerEmail: 'vip.client@maisonhygia.com',
      customerName: 'Eleanor Vance',
      shippingAddress: {
        fullName: 'Eleanor Vance',
        addressLine1: '740 Park Avenue, Penthouse B',
        city: 'New York',
        state: 'NY',
        postalCode: '10021',
        country: 'United States'
      },
      paymentMethod: {
        brand: 'PayPal Express 1-Touch (eleanor.vance@paypal.me)',
        last4: 'PAYP'
      },
      items: [
        {
          productId: 'prod_celestial_serum',
          variantId: 'var_cel_30ml',
          quantity: 1,
          isSubscription: true
        }
      ],
      promoCode: 'HYGIA15'
    }, null, 2),
    expectedResponseExample: `{
  "success": true,
  "orderNumber": "MH-2026-89412",
  "status": "CONFIRMED",
  "paymentStatus": "PAID",
  "total": 114.75,
  "createdAt": "2026-08-16T12:00:00.000Z"
}`
  },
  {
    id: 'paypal-create-order',
    name: 'PayPal V2 Create Smart Order',
    method: 'POST',
    path: '/api/v1/payments/paypal/create-order',
    description: 'Initiates a PayPal Smart order with purchase units, tax breakdown, intent: CAPTURE, and approval link.',
    category: 'Orders & Checkout',
    samplePayload: JSON.stringify({
      amount: 176.00,
      currency: 'USD',
      intent: 'CAPTURE',
      customer: {
        email: 'vip.client@maisonhygia.com',
        name: 'Eleanor Vance'
      }
    }, null, 2),
    expectedResponseExample: `{
  "success": true,
  "id": "PAYID-DEMO9981",
  "status": "CREATED",
  "intent": "CAPTURE",
  "links": [
    { "href": "https://www.sandbox.paypal.com/checkoutnow?token=PAYID-DEMO9981", "rel": "approve", "method": "GET" },
    { "href": "/api/v1/payments/paypal/capture-order", "rel": "capture", "method": "POST" }
  ]
}`
  },
  {
    id: 'paypal-capture-order',
    name: 'PayPal V2 Capture Authorized Order',
    method: 'POST',
    path: '/api/v1/payments/paypal/capture-order',
    description: 'Captures funds from an approved PayPal order token, verifies status COMPLETED, and issues final transaction capture ID.',
    category: 'Orders & Checkout',
    samplePayload: JSON.stringify({
      orderId: 'PAYID-DEMO9981',
      amount: 176.00,
      payer: {
        email_address: 'eleanor.vance@paypal.me',
        given_name: 'Eleanor',
        surname: 'Vance'
      }
    }, null, 2),
    expectedResponseExample: `{
  "success": true,
  "id": "PAYID-DEMO9981",
  "status": "COMPLETED",
  "captureId": "CAP-889123",
  "gateway": "PAYPAL_EXPRESS",
  "settledAt": "2026-08-21T12:00:00.000Z"
}`
  },
  {
    id: 'get-customer-orders',
    name: 'Get Customer Orders History',
    method: 'GET',
    path: '/api/v1/orders/cust_eleanor_vance',
    description: 'Retrieves all historical purchases, shipment tracking numbers, and recurring subscription statuses for a given customer profile.',
    category: 'Orders & Checkout',
    defaultParams: { limit: '5' },
    expectedResponseExample: `{
  "success": true,
  "customerId": "cust_eleanor_vance",
  "orders": [
    {
      "orderNumber": "MH-2026-89412",
      "total": 114.75,
      "status": "CONFIRMED",
      "trackingNumber": "1Z9999999999999999"
    }
  ]
}`
  },
  {
    id: 'ai-routine-diagnostic',
    name: 'AI Personalized Routine Diagnostic',
    method: 'POST',
    path: '/api/v1/recommendations/ai-diagnostic',
    description: 'Synthesizes holistic skin condition, sleep quality, and nutritional biomarkers to generate a personalized Maison Hygia wellness ritual with matched SKUs.',
    category: 'AI & Diagnostics',
    samplePayload: JSON.stringify({
      skinType: 'dry_sensitive',
      primaryGoals: ['cellular_repair', 'circadian_balance', 'collagen_density'],
      dietaryPreference: 'clean_marine'
    }, null, 2),
    expectedResponseExample: `{
  "success": true,
  "regimenName": "The Cellular Longevity & Barrier Repair Protocol",
  "ritualSummary": "A synergistic 3-step ritual combining nocturnal lipid replenishment with high-potency marine tripeptides.",
  "recommendedProducts": ["prod_celestial_serum", "prod_marine_collagen", "prod_circadian_light"]
}`
  },
  {
    id: 'graphql-gateway',
    name: 'GraphQL Unified Commerce Gateway',
    method: 'GRAPHQL',
    path: '/api/v1/graphql',
    description: 'Unified GraphQL endpoint enabling single-query extraction of products, stock availability, and dynamic cart pricing.',
    category: 'GraphQL',
    samplePayload: JSON.stringify({
      query: `query GetCatalogAndStock {
  products(category: "beauty") {
    id
    name
    basePrice
    variants {
      sku
      title
      price
      inventoryCount
    }
  }
}`
    }, null, 2),
    expectedResponseExample: `{
  "data": {
    "products": [
      {
        "id": "prod_celestial_serum",
        "name": "Celestial Cellular Serum",
        "basePrice": 135.00,
        "variants": [
          { "sku": "HYG-CEL-30ML", "title": "30ml / 1.0 fl oz", "price": 135.00, "inventoryCount": 42 }
        ]
      }
    ]
  }
}`
  }
];
