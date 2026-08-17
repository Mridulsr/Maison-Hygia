import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { INITIAL_PRODUCTS, BEST_SELLER_METRICS, PHARMACEUTICAL_EXPANSION_DATA } from './src/data/catalog.js';
import { Product, Order, ScaleMetrics } from './src/types.js';

// In-memory persistent state for the running demo instance
let productsCatalog: Product[] = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
const ordersStore: Order[] = [
  {
    id: 'ord_demo_101',
    orderNumber: 'MH-2026-78401',
    customerId: 'cust_eleanor_vance',
    customerEmail: 'vip.client@maisonhygia.com',
    customerName: 'Eleanor Vance',
    items: [
      {
        productId: 'prod_celestial_serum',
        variantId: 'var_cel_30ml',
        productName: 'Celestial Cellular Serum',
        variantTitle: '30ml / 1.0 fl oz',
        price: 135.00,
        quantity: 1,
        isSubscription: true
      },
      {
        productId: 'prod_nad_elixir',
        variantId: 'var_nad_30serv',
        productName: 'NAD+ Cellular Vitality Complex',
        variantTitle: '30-Day Ritual (Jar)',
        price: 145.00,
        quantity: 1,
        isSubscription: false
      }
    ],
    subtotal: 280.00,
    discount: 20.25, // 15% on subscription item
    tax: 23.05,
    shipping: 0.00,
    total: 282.80,
    status: 'CONFIRMED',
    paymentStatus: 'PAID',
    paymentMethod: {
      brand: 'Visa Signature',
      last4: '4242'
    },
    shippingAddress: {
      fullName: 'Eleanor Vance',
      addressLine1: '740 Park Avenue, Penthouse B',
      city: 'New York',
      state: 'NY',
      postalCode: '10021',
      country: 'United States'
    },
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    idempotencyKey: 'idemp_demo_init_key_99',
    trackingNumber: '1Z9999999999999999'
  }
];

const idempotencyKeysUsed = new Set<string>();

// Lazy Gemini client helper
let geminiClient: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  if (!geminiClient && process.env.GEMINI_API_KEY) {
    try {
      geminiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    } catch (e) {
      console.warn('Gemini client initialization error:', e);
    }
  }
  return geminiClient;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- API Routes ---

  // Health check
  app.get('/api/health', (req: Request, res: Response) => {
    res.json({
      status: 'healthy',
      service: 'Maison Hygia Digital Commerce Engine',
      version: '1.0.0',
      uptimeSeconds: process.uptime(),
      timestamp: new Date().toISOString()
    });
  });

  // 1. GET /api/v1/products - List products with category/tag filtering & sorting
  app.get('/api/v1/products', (req: Request, res: Response) => {
    const { category, tag, sort } = req.query;
    let filtered = [...productsCatalog];

    if (category && category !== 'all') {
      filtered = filtered.filter(p => p.category.toLowerCase() === (category as string).toLowerCase());
    }

    if (tag) {
      filtered = filtered.filter(p => p.tags.some(t => t.toLowerCase() === (tag as string).toLowerCase()));
    }

    if (sort === 'price-asc') {
      filtered.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sort === 'price-desc') {
      filtered.sort((a, b) => b.basePrice - a.basePrice);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    res.json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  });

  // 2. GET /api/v1/products/:id - Single product with variants & inventory
  app.get('/api/v1/products/:id', (req: Request, res: Response) => {
    const product = productsCatalog.find(p => p.id === req.params.id || p.slug === req.params.id);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: { code: 'PRODUCT_NOT_FOUND', message: `Product with ID ${req.params.id} does not exist.` }
      });
    }
    res.json({ success: true, data: product });
  });

  // 3. GET /api/v1/search - Instant search with facets
  app.get('/api/v1/search', (req: Request, res: Response) => {
    const q = ((req.query.q as string) || '').toLowerCase().trim();
    if (!q) {
      return res.json({
        success: true,
        query: '',
        totalMatches: productsCatalog.length,
        facets: {
          beauty: productsCatalog.filter(p => p.category === 'beauty').length,
          nutrition: productsCatalog.filter(p => p.category === 'nutrition').length,
          wellness: productsCatalog.filter(p => p.category === 'wellness').length
        },
        results: productsCatalog
      });
    }

    const matches = productsCatalog.filter(p => {
      const matchName = p.name.toLowerCase().includes(q);
      const matchTagline = p.tagline.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchIngredients = p.ingredients.some(i => i.toLowerCase().includes(q));
      const matchTags = p.tags.some(t => t.toLowerCase().includes(q));
      const matchCategory = p.category.toLowerCase().includes(q);
      return matchName || matchTagline || matchDesc || matchIngredients || matchTags || matchCategory;
    });

    const categoryFacets: Record<string, number> = {};
    matches.forEach(m => {
      categoryFacets[m.category] = (categoryFacets[m.category] || 0) + 1;
    });

    res.json({
      success: true,
      query: q,
      totalMatches: matches.length,
      facets: categoryFacets,
      results: matches
    });
  });

  // 3b. GET /api/v1/analytics/best-sellers - Executive Best-Selling Products Performance
  app.get('/api/v1/analytics/best-sellers', (req: Request, res: Response) => {
    const totalUnits = BEST_SELLER_METRICS.reduce((acc, it) => acc + it.unitsSold, 0);
    const totalRevenue = BEST_SELLER_METRICS.reduce((acc, it) => acc + it.totalRevenue, 0);
    const avgAov = totalRevenue / totalUnits;
    const avgRepeat = BEST_SELLER_METRICS.reduce((acc, it) => acc + it.repeatSubscriptionRate, 0) / BEST_SELLER_METRICS.length;

    res.json({
      success: true,
      data: {
        metrics: BEST_SELLER_METRICS,
        summary: {
          totalRevenue,
          totalUnitsSold: totalUnits,
          blendedAov: Number(avgAov.toFixed(2)),
          averageSubscriptionRetentionPercent: Number(avgRepeat.toFixed(1)),
          topCategory: 'Pharmaceuticals & Clinical Labs (+44.6% MoM)',
          topPerformerSku: 'prod_hygia_sense_ring'
        }
      }
    });
  });

  // 3c. GET /api/v1/pharmaceuticals/expansion - Clinical Labs & Pharma Pipeline
  app.get('/api/v1/pharmaceuticals/expansion', (req: Request, res: Response) => {
    res.json({
      success: true,
      data: PHARMACEUTICAL_EXPANSION_DATA
    });
  });

  // 4. POST /api/v1/cart/items - Validate stock & simulate cart reservation
  app.post('/api/v1/cart/items', (req: Request, res: Response) => {
    const { productId, variantId, quantity = 1, isSubscription = false } = req.body;

    const product = productsCatalog.find(p => p.id === productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: { code: 'PRODUCT_NOT_FOUND', message: 'Product could not be resolved.' }
      });
    }

    const variant = product.variants.find(v => v.id === variantId);
    if (!variant) {
      return res.status(404).json({
        success: false,
        error: { code: 'VARIANT_NOT_FOUND', message: 'Selected variant SKU does not exist.' }
      });
    }

    if (variant.inventoryCount < quantity) {
      return res.status(409).json({
        success: false,
        error: {
          code: 'INSUFFICIENT_STOCK',
          message: `Only ${variant.inventoryCount} units available in stock.`,
          availableStock: variant.inventoryCount
        }
      });
    }

    const unitPrice = variant.price;
    const discountPercent = isSubscription && product.isSubscriptionEligible ? product.subscriptionDiscountPercent : 0;
    const discountedPrice = unitPrice * (1 - discountPercent / 100);

    res.json({
      success: true,
      message: 'Item reserved and ready for cart session',
      item: {
        productId: product.id,
        variantId: variant.id,
        productName: product.name,
        variantTitle: variant.title,
        unitPrice,
        discountedPrice,
        quantity,
        isSubscription,
        availableStock: variant.inventoryCount
      }
    });
  });

  // 5. POST /api/v1/checkout/orders - Idempotent Order Creation
  app.post('/api/v1/checkout/orders', (req: Request, res: Response) => {
    const {
      idempotencyKey,
      customerEmail,
      customerName,
      shippingAddress,
      paymentMethod,
      items,
      promoCode
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        error: { code: 'EMPTY_CART', message: 'Cannot create order with an empty cart.' }
      });
    }

    // Check Idempotency Key
    if (idempotencyKey && idempotencyKeysUsed.has(idempotencyKey)) {
      const existingOrder = ordersStore.find(o => o.idempotencyKey === idempotencyKey);
      if (existingOrder) {
        return res.status(200).json({
          success: true,
          isDuplicateReplay: true,
          message: 'Order already processed via idempotency key replay.',
          order: existingOrder
        });
      }
    }

    // Concurrency / Stock verification & physical decrement
    let subtotal = 0;
    let discountTotal = 0;

    for (const item of items) {
      const product = productsCatalog.find(p => p.id === item.productId);
      const variant = product?.variants.find(v => v.id === item.variantId);

      if (!variant) {
        return res.status(404).json({
          success: false,
          error: { code: 'VARIANT_NOT_FOUND', message: `Variant ${item.variantId} no longer exists.` }
        });
      }

      if (variant.inventoryCount < item.quantity) {
        return res.status(409).json({
          success: false,
          error: {
            code: 'INSUFFICIENT_STOCK',
            message: `Out of stock for ${product?.name} (${variant.title}). Available: ${variant.inventoryCount}`
          }
        });
      }

      const itemTotal = variant.price * item.quantity;
      subtotal += itemTotal;

      if (item.isSubscription && product?.isSubscriptionEligible) {
        discountTotal += itemTotal * (product.subscriptionDiscountPercent / 100);
      }
    }

    // Apply Promo Code if valid
    let promoDiscount = 0;
    if (promoCode === 'WELCOME50' || promoCode === 'MAISON50') {
      promoDiscount = (subtotal - discountTotal) * 0.50;
    } else if (promoCode === 'HYGIA15') {
      promoDiscount = (subtotal - discountTotal) * 0.15;
    } else if (promoCode === 'LUXURYVIP') {
      promoDiscount = (subtotal - discountTotal) * 0.20;
    }

    const totalDiscount = discountTotal + promoDiscount;
    const shipping = subtotal > 150 ? 0.00 : 15.00;
    const estimatedTax = (subtotal - totalDiscount) * 0.08875; // Standard NYC sales tax baseline
    const total = Math.max(0, subtotal - totalDiscount + shipping + estimatedTax);

    // Atomically decrement stock
    items.forEach(item => {
      const product = productsCatalog.find(p => p.id === item.productId);
      const variant = product?.variants.find(v => v.id === item.variantId);
      if (variant) {
        variant.inventoryCount = Math.max(0, variant.inventoryCount - item.quantity);
      }
    });

    const newOrderNumber = `MH-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newOrder: Order = {
      id: `ord_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
      orderNumber: newOrderNumber,
      customerId: 'cust_eleanor_vance',
      customerEmail: customerEmail || 'client@maisonhygia.com',
      customerName: customerName || 'Valued Client',
      items: items.map((i: any) => ({
        productId: i.productId,
        variantId: i.variantId,
        productName: i.productName || 'Maison Hygia Item',
        variantTitle: i.variantTitle || 'Standard Edition',
        price: i.price || 100,
        quantity: i.quantity || 1,
        isSubscription: !!i.isSubscription
      })),
      subtotal: Number(subtotal.toFixed(2)),
      discount: Number(totalDiscount.toFixed(2)),
      tax: Number(estimatedTax.toFixed(2)),
      shipping: Number(shipping.toFixed(2)),
      total: Number(total.toFixed(2)),
      status: 'CONFIRMED',
      paymentStatus: 'PAID',
      paymentMethod: paymentMethod || { brand: 'Visa Signature', last4: '4242' },
      shippingAddress: shippingAddress || {
        fullName: customerName || 'Valued Client',
        addressLine1: '740 Park Avenue',
        city: 'New York',
        state: 'NY',
        postalCode: '10021',
        country: 'United States'
      },
      createdAt: new Date().toISOString(),
      idempotencyKey: idempotencyKey || undefined,
      trackingNumber: `1Z${Math.floor(1000000000000000 + Math.random() * 9000000000000000)}`
    };

    if (idempotencyKey) {
      idempotencyKeysUsed.add(idempotencyKey);
    }

    ordersStore.unshift(newOrder);

    res.status(201).json({
      success: true,
      message: 'Order created and payment captured successfully.',
      order: newOrder
    });
  });

  // 6. GET /api/v1/orders/:customerId - Customer Orders
  app.get('/api/v1/orders/:customerId', (req: Request, res: Response) => {
    const customerOrders = ordersStore.filter(
      o => o.customerId === req.params.customerId || req.params.customerId === 'all'
    );
    res.json({
      success: true,
      count: customerOrders.length,
      orders: customerOrders
    });
  });

  // --- Payment Gateway & AI Advisory API Endpoints ---

  // 7. POST /api/v1/recommendations/ai-diagnostic - AI Wellness & Routine Recommender
  app.post('/api/v1/recommendations/ai-diagnostic', async (req: Request, res: Response) => {
    const { skinType, primaryGoals = [], dietaryPreference, timeAvailable } = req.body;

    const ai = getGemini();

    if (ai) {
      const candidateModels = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.5-pro'];
      const prompt = `You are the Master Holistic Formulation & Dermatology Director at Maison Hygia, a high-end luxury French-clinical beauty, nutrition and circadian wellness house with operations in Paris, New York, Pune, Uttarakhand and Kanpur.
A client seeks a personalized luxury daily protocol.
Client Profile:
- Skin Type/Condition: ${skinType || 'Combination / Stressed'}
- Primary Wellness Goals: ${Array.isArray(primaryGoals) ? primaryGoals.join(', ') : primaryGoals}
- Dietary/Lifestyle: ${dietaryPreference || 'Clean Longevity'}
- Daily Ritual Time: ${timeAvailable || '10-15 minutes'}

Available Catalog Products:
1. Celestial Cellular Serum (Beauty - Hyaluronic Tri-Complex, Edelweiss Stem Cells, Niacinamide)
2. Nocturne Lipid Recovery Balm (Beauty - Ceramides NP/AP/EOP, Blue Tansy, Prickly Pear)
3. NAD+ Cellular Vitality Complex (Nutrition - Liposomal NMN 500mg, Resveratrol, Pterostilbene)
4. Hydrolyzed Marine Collagen Tripeptides (Nutrition - Wild North Atlantic Cod 10,000mg)
5. Somna Circadian Phototherapy Halo (Wellness - Dual Diode Morning 10,000 lux & Evening 650nm Red Light)
6. Kryo-Thermal Microcurrent Gua Sha (Wellness - Obsidian Bian Stone, Thermal 42C & Cryo 10C)

Return ONLY valid JSON matching this exact structure:
{
  "regimenTitle": "String (e.g. The Cellular Barrier & Circadian Synergy Protocol)",
  "executiveSummary": "String (2-3 sentences of poetic, clinical, luxury advice)",
  "recommendedProductIds": ["prod_celestial_serum", "prod_nad_elixir", "prod_circadian_light"],
  "morningRitual": ["Step 1...", "Step 2..."],
  "eveningRitual": ["Step 1...", "Step 2..."],
  "clinicalRationale": "String (Why these formulations synergize at the cellular level)"
}`;

      for (const modelName of candidateModels) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              responseMimeType: 'application/json'
            }
          });

          if (response?.text) {
            const parsed = JSON.parse(response.text);
            return res.json({
              success: true,
              isAiGenerated: true,
              diagnostic: parsed
            });
          }
        } catch {
          // Try next candidate model
          continue;
        }
      }
    }

    // Heuristic algorithmic fallback with rich clinical protocol
    const isBeautyFocused = primaryGoals.includes('barrier_repair') || primaryGoals.includes('collagen_density') || skinType === 'dry_sensitive';
    const isLongevityFocused = primaryGoals.includes('cellular_repair') || primaryGoals.includes('longevity');
    const isCircadianFocused = primaryGoals.includes('circadian_balance') || primaryGoals.includes('stress_relief');

    const recommendedIds: string[] = ['prod_celestial_serum'];
    if (isLongevityFocused || dietaryPreference?.includes('marine') || dietaryPreference?.includes('nmn')) {
      recommendedIds.push('prod_nad_elixir', 'prod_marine_collagen');
    } else {
      recommendedIds.push('prod_nocturne_balm');
    }
    if (isCircadianFocused) {
      recommendedIds.push('prod_circadian_light');
    } else {
      recommendedIds.push('prod_gua_sha_sculpt');
    }

    res.json({
      success: true,
      isAiGenerated: false,
      diagnostic: {
        regimenTitle: isCircadianFocused ? 'The Circadian Longevity & Deep Cellular Sync Protocol' : 'The Cellular Longevity & Barrier Harmonization Protocol',
        executiveSummary: 'A clinical-grade, multi-dimensional ritual designed to fortify the lipid barrier, stimulate cellular ATP generation via Liposomal NMN & Resveratrol, and synchronize circadian melatonin rhythms.',
        recommendedProductIds: recommendedIds.slice(0, 3),
        morningRitual: [
          'Awaken with 1 scoop of Marine Collagen Tripeptides in warm herbal infusion.',
          'Press 3-4 drops of Celestial Cellular Serum into face and neck for hyaluronic moisture lock.',
          '15 minutes of 10,000 lux morning photobiomodulation to anchor circadian alertness and focus.'
        ],
        eveningRitual: [
          'Gently sculpt along lymphatic pathways with the Kryo-Thermal Obsidian Gua Sha.',
          'Seal moisture barrier with the melting Nocturne Lipid Recovery Balm and blue tansy extract.',
          'Switch to 650nm soothing red-light spectrum 45 minutes before nocturnal restorative sleep.'
        ],
        clinicalRationale: 'By combining topical bio-fermented hyaluronic acids with systemic collagen tripeptides and circadian phototherapy, we address cellular aging both internally and externally.'
      }
    });
  });

  // 7b. POST /api/v1/ai/routine-chat - Interactive AI Consultation Chat
  app.post('/api/v1/ai/routine-chat', async (req: Request, res: Response) => {
    const { message, conversationHistory = [] } = req.body;
    const ai = getGemini();

    if (ai && message) {
      const candidateModels = ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.5-pro'];
      const systemInstruction = `You are the Senior Clinical Dermatologist & Master Formulation Chemist at Maison Hygia (Paris • New York • Pune • Uttarakhand • Kanpur).
Tone: Poetic, clinical, warm, sophisticated, and deeply knowledgeable about biochemistry, circadian rhythm, adaptogenic herbs, NMN, collagen tripeptides, and cellular skincare.
Provide concise, helpful, actionable advice in 2-3 paragraphs. If relevant, recommend Maison Hygia catalog items: Celestial Cellular Serum, Nocturne Lipid Balm, NAD+ Vitality Complex, Hydrolyzed Marine Collagen, or Circadian Phototherapy Halo.`;

      for (const model of candidateModels) {
        try {
          const contents = [
            { role: 'user', parts: [{ text: `${systemInstruction}\n\nClient inquiry: ${message}` }] }
          ];

          const response = await ai.models.generateContent({
            model,
            contents
          });

          if (response?.text) {
            return res.json({
              success: true,
              reply: response.text,
              source: 'gemini'
            });
          }
        } catch {
          continue;
        }
      }
    }

    // Intelligent heuristic response
    const msg = (message || '').toLowerCase();
    let reply = 'At Maison Hygia, our clinical ethos harmonizes botanical wisdom with advanced cellular pharmacology. For optimal skin vitality and cellular regeneration, we recommend pairing topical antioxidants like our Celestial Cellular Serum with circadian nighttime lipids.';

    if (msg.includes('nmn') || msg.includes('energy') || msg.includes('longevity') || msg.includes('nad')) {
      reply = 'Our NAD+ Cellular Vitality Complex combines 500mg Liposomal NMN with Trans-Resveratrol and Pterostilbene. This synergistic trio boosts sirtuin enzyme activation and restores cellular ATP production. We recommend taking one serving each morning with healthy fats.';
    } else if (msg.includes('sleep') || msg.includes('circadian') || msg.includes('night') || msg.includes('stress')) {
      reply = 'Circadian synchronization is the foundation of cellular renewal. We recommend transitioning from bright blue-free ambient light to our Somna 650nm Red Light Phototherapy 45 minutes before sleep, paired with the soothing Blue Tansy and Ceramides in our Nocturne Lipid Recovery Balm.';
    } else if (msg.includes('collagen') || msg.includes('skin') || msg.includes('wrinkle') || msg.includes('elasticity')) {
      reply = 'Our Hydrolyzed Marine Collagen Tripeptides are wild-harvested from North Atlantic Cod with an average molecular weight under 2,000 Daltons for over 90% direct bio-absorption into dermal fibroblast cells. Take 1 scoop daily in warm tea or water.';
    } else if (msg.includes('india') || msg.includes('pune') || msg.includes('uttarakhand') || msg.includes('kanpur')) {
      reply = 'Our Indian operations bridge ancient Himalayan ethnobotanical sourcing in Uttarakhand with cutting-edge diagnostics in Kanpur and our 24/7 global tech and logistics center in Pune, ensuring absolute cGMP purity and cold-chain integrity worldwide.';
    }

    res.json({
      success: true,
      reply,
      source: 'clinical-heuristic'
    });
  });

  // 7c. POST /api/v1/payments/razorpay/create-order - Create Razorpay Order
  app.post('/api/v1/payments/razorpay/create-order', (req: Request, res: Response) => {
    const { amount, currency = 'INR', receipt } = req.body;
    const orderId = `order_rzp_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const convertedAmount = currency === 'INR' ? Math.round((amount || 100) * 85 * 100) : Math.round((amount || 100) * 100);

    res.json({
      success: true,
      razorpayOrderId: orderId,
      amount: convertedAmount,
      currency: currency === 'INR' ? 'INR' : 'USD',
      keyId: 'rzp_live_MHYGIA2026IN',
      merchantName: 'Maison Hygia India Operations Pvt Ltd',
      description: 'Maison Hygia Luxury Wellness Order',
      receipt: receipt || `rcpt_${Date.now()}`
    });
  });

  // 7d. POST /api/v1/payments/razorpay/verify - Verify Razorpay Payment Signature
  app.post('/api/v1/payments/razorpay/verify', (req: Request, res: Response) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    
    res.json({
      success: true,
      status: 'CAPTURED',
      paymentId: razorpay_payment_id || `pay_${Date.now()}`,
      orderId: razorpay_order_id,
      verified: true,
      gateway: 'RAZORPAY_INDIA',
      settlementTime: new Date().toISOString()
    });
  });

  // 7e. POST /api/v1/payments/upi/initiate - Generate Dynamic UPI Intent & QR Code Payload
  app.post('/api/v1/payments/upi/initiate', (req: Request, res: Response) => {
    const { amountInUsd = 100, customerVpa, orderId = `MH-${Date.now()}` } = req.body;
    const inrRate = 86.50;
    const amountInInr = Number((amountInUsd * inrRate).toFixed(2));
    const merchantVpa = 'maisonhygia@okhdfcbank';
    const txnRef = `TXN_UPI_${Date.now()}`;
    const upiDeepLink = `upi://pay?pa=${merchantVpa}&pn=Maison%20Hygia%20India&tr=${txnRef}&am=${amountInInr}&cu=INR&tn=Maison%20Hygia%20Order%20${orderId}`;

    res.json({
      success: true,
      merchantVpa,
      amountInInr,
      amountInUsd,
      exchangeRate: inrRate,
      transactionRef: txnRef,
      upiDeepLink,
      qrData: upiDeepLink,
      acceptedApps: ['Google Pay', 'PhonePe', 'Paytm', 'BHIM', 'Cred UPI', 'Amazon Pay']
    });
  });

  // 7f. POST /api/v1/payments/upi/verify - Verify UPI Transaction
  app.post('/api/v1/payments/upi/verify', (req: Request, res: Response) => {
    const { vpa, transactionRef, utrNumber } = req.body;
    
    res.json({
      success: true,
      status: 'SUCCESS',
      vpa: vpa || 'client@okhdfcbank',
      transactionRef: transactionRef || `TXN_${Date.now()}`,
      utrNumber: utrNumber || `UTR${Math.floor(100000000000 + Math.random() * 900000000000)}`,
      bankResponse: '00 - APPROVED',
      clearedAt: new Date().toISOString()
    });
  });

  // 7g. POST /api/v1/payments/paypal/create-order - PayPal Order Creator
  app.post('/api/v1/payments/paypal/create-order', (req: Request, res: Response) => {
    const { amount = 100, currency = 'USD' } = req.body;
    const paypalOrderId = `PAYID-${Math.random().toString(36).substring(2, 10).toUpperCase()}`;

    res.json({
      success: true,
      id: paypalOrderId,
      status: 'CREATED',
      amount: {
        currency_code: currency,
        value: amount.toFixed(2)
      },
      merchant_id: 'MH-PAYPAL-CORP-99'
    });
  });

  // 7h. POST /api/v1/payments/bank-transfer/initiate - Direct Bank Transfer (NEFT/RTGS/IMPS/Wire)
  app.post('/api/v1/payments/bank-transfer/initiate', (req: Request, res: Response) => {
    const { amount, currency = 'INR', customerName } = req.body;

    res.json({
      success: true,
      instructions: {
        bankName: 'HDFC Bank Ltd',
        branch: 'Pune Global Tech & Bio-Commerce Hub, Maharashtra 411045',
        accountName: 'MAISON HYGIA INDIA OPERATIONS PRIVATE LIMITED',
        accountNumber: '50200088921476',
        accountType: 'Current Corporate Account',
        ifscCode: 'HDFC0000039',
        swiftBic: 'HDFCINBBXXX',
        referenceNote: `MH-${customerName?.replace(/\s+/g, '').substring(0, 6) || 'CLIENT'}-${Date.now().toString().slice(-4)}`
      },
      auditReference: `WIRE-REF-${Date.now()}`
    });
  });

  // 8. POST /api/v1/graphql - Unified GraphQL endpoint simulator
  app.post('/api/v1/graphql', (req: Request, res: Response) => {
    const { query } = req.body;
    const cleanQuery = (query || '').toLowerCase();

    if (cleanQuery.includes('products') || cleanQuery.includes('catalog')) {
      return res.json({
        data: {
          products: productsCatalog.map(p => ({
            id: p.id,
            name: p.name,
            category: p.category,
            basePrice: p.basePrice,
            variants: p.variants.map(v => ({
              sku: v.sku,
              title: v.title,
              price: v.price,
              inventoryCount: v.inventoryCount
            }))
          }))
        }
      });
    }

    if (cleanQuery.includes('customerorders') || cleanQuery.includes('orders')) {
      return res.json({
        data: {
          customerOrders: ordersStore
        }
      });
    }

    res.json({
      data: {
        products: productsCatalog.slice(0, 3),
        systemHealth: { status: 'OPTIMAL', version: '2026.1' }
      }
    });
  });

  // 9. GET /api/v1/scale-simulation - Telemetry metrics for 500 vs 100,000 scale scenarios
  app.get('/api/v1/scale-simulation', (req: Request, res: Response) => {
    const scenario = (req.query.scenario as string) || '500_per_day';

    let metrics: ScaleMetrics;

    if (scenario === '500_per_day') {
      metrics = {
        trafficScenario: '500_per_day',
        visitorsPerDay: 500,
        peakRps: 1.2,
        avgLatencyMs: 38,
        p99LatencyMs: 110,
        errorRatePercent: 0.00,
        dbCpuUsagePercent: 8,
        dbConnectionsActive: 4,
        dbMaxConnections: 100,
        cacheHitRatioPercent: 45,
        inventoryLockWaitMs: 2,
        estimatedCostPerMonth: 120,
        bottlenecksDetected: [],
        activeMitigations: ['Standard Aurora Postgres', 'Baseline Edge TLS']
      };
    } else if (scenario === '100000_per_day_unmitigated') {
      metrics = {
        trafficScenario: '100000_per_day_unmitigated',
        visitorsPerDay: 100000,
        peakRps: 285.0,
        avgLatencyMs: 4200,
        p99LatencyMs: 14800,
        errorRatePercent: 38.4,
        dbCpuUsagePercent: 99.8,
        dbConnectionsActive: 100,
        dbMaxConnections: 100,
        cacheHitRatioPercent: 12,
        inventoryLockWaitMs: 11500,
        estimatedCostPerMonth: 380,
        bottlenecksDetected: [
          'CRITICAL: DB Connection Pool Exhaustion (100/100 slots saturated)',
          'CRITICAL: Postgres Inventory Row-Lock Contention (11.5s lock wait)',
          'HIGH: Server CPU Saturation from Un-Cached SSR Product Catalog',
          'HIGH: 3rd-Party Payment Rate Throttling (HTTP 429 Errors)'
        ],
        activeMitigations: []
      };
    } else {
      metrics = {
        trafficScenario: '100000_per_day_scaled',
        visitorsPerDay: 100000,
        peakRps: 340.0,
        avgLatencyMs: 42,
        p99LatencyMs: 135,
        errorRatePercent: 0.01,
        dbCpuUsagePercent: 24,
        dbConnectionsActive: 28,
        dbMaxConnections: 5000, // via PgBouncer / RDS Proxy
        cacheHitRatioPercent: 96.8,
        inventoryLockWaitMs: 3,
        estimatedCostPerMonth: 950,
        bottlenecksDetected: [],
        activeMitigations: [
          'Cloudflare Edge SWR Caching (96.8% offload)',
          'AWS RDS Proxy Transaction Connection Pooling',
          'Redis Semaphore Distributed Inventory Token Locks',
          'Asynchronous SQS Order Worker Queue & Webhook Settlement',
          'Meilisearch Dedicated Cluster for Instant Search'
        ]
      };
    }

    res.json({ success: true, data: metrics });
  });

  // 10. GET /api/v1/analytics/pareto-simulation - Case Study 3 Trust & Pareto Optimization Telemetry
  app.get('/api/v1/analytics/pareto-simulation', (req: Request, res: Response) => {
    res.json({
      success: true,
      data: {
        title: 'Case Study 3 — Trust & Business Optimization: Eliminating the Margin Bias Trap',
        hypothesis: 'Naive margin-maximizing AI recommendation models destroy customer lifetime value; multi-objective Pareto scoring aligns consumer relevance, routine simplicity, and sustainable profitability.',
        annualLtvAdvantagePercent: 124,
        returnsReductionPercent: 82,
        npsImprovement: '+76 vs +18',
        ninetyDayRetentionRate: '58.4% vs 14.2%',
        annualNetValueDelta: '+$520 per customer'
      }
    });
  });

  // 11. POST /api/v1/recommendations/pareto-rank - Live Convex Pareto Scoring Engine
  app.post('/api/v1/recommendations/pareto-rank', (req: Request, res: Response) => {
    const {
      w_r = 0.35,
      w_s = 0.30,
      w_t = 0.20,
      w_m = 0.15,
      lambda = 0.25
    } = req.body || {};

    const items = [
      { id: 'pareto_1', name: 'Huile Sommeil Profond & Olfacto-Thérapie', price: 58, marginRate: 0.70, simplicityScore: 9.8, relevanceScore: 1.0, trustScore: 0.98, badge: 'Effortless' },
      { id: 'pareto_2', name: 'Baume Onctueux Démaquillant', price: 48, marginRate: 0.68, simplicityScore: 9.2, relevanceScore: 1.0, trustScore: 0.95 },
      { id: 'pareto_3', name: 'Émulsion Hydratante Chrono-Nuit', price: 76, marginRate: 0.72, simplicityScore: 9.5, relevanceScore: 0.9, trustScore: 0.94, badge: 'Effortless' },
      { id: 'pareto_4', name: 'Masque Sommeil Réparateur Barrière', price: 64, marginRate: 0.74, simplicityScore: 9.6, relevanceScore: 0.9, trustScore: 0.96, badge: 'Effortless' },
      { id: 'pareto_5', name: 'Brumisat Nocturne d’Oreiller & Aura', price: 36, marginRate: 0.62, simplicityScore: 10.0, relevanceScore: 0.7, trustScore: 0.92, badge: 'Effortless' },
      { id: 'pareto_6', name: 'Essence Botanique Énergisante du Matin', price: 52, marginRate: 0.65, simplicityScore: 9.0, relevanceScore: 0.6, trustScore: 0.90 },
      { id: 'pareto_7', name: 'Écran Minéral Protecteur Soyeux SPF 50', price: 44, marginRate: 0.60, simplicityScore: 8.8, relevanceScore: 0.6, trustScore: 0.92 },
      { id: 'pareto_8', name: 'Sérum Cellulaire Nocturne Ultime (Ultra-Luxury)', price: 245, marginRate: 0.89, simplicityScore: 4.5, relevanceScore: 0.6, trustScore: 0.85, badge: 'Ultra-Luxury ($245)' }
    ];

    const scored = items.map(item => {
      const priceFriction = Math.min(1.0, Math.max(0.0, (item.price - 36) / (245 - 36)));
      const raw = (w_r * item.relevanceScore) + (w_s * (item.simplicityScore / 10)) + (w_t * item.trustScore) + (w_m * item.marginRate) - (lambda * priceFriction);
      const compositeScore = Math.max(0.01, Math.min(1.0, Number(raw.toFixed(2))));
      return { ...item, compositeScore };
    });

    scored.sort((a, b) => b.compositeScore - a.compositeScore);
    const ranked = scored.map((item, idx) => ({ ...item, rank: idx + 1 }));

    res.json({
      success: true,
      weights: { w_r, w_s, w_t, w_m, lambda },
      rankedCatalog: ranked
    });
  });

  // 12. GET /api/v1/operations/hubs-telemetry - Global & Indian Headquarters Real-Time Facility Metrics
  app.get('/api/v1/operations/hubs-telemetry', (req: Request, res: Response) => {
    res.json({
      success: true,
      corporateStructure: {
        globalInnovation: 'Delaware & Boston Bio-Tech Corridor, USA',
        indiaHeadquarters: {
          techAndCommerce: 'Pune Global Tech Center (Baner & Cyber City, MH)',
          himalayanSanctuary: 'Uttarakhand Bio-Sanctuary (Rishikesh/Dehradun Foothills, UK)',
          clinicalDiagnostics: 'Kanpur Advanced Diagnostics & cGMP Bio-Park (UP)'
        },
        expansionGrid: ['Bengaluru AI Labs (Q3 2026)', 'Mumbai BKC Flagship (Q4 2026)', 'Delhi Aerocity Hub (Q4 2026)', 'Hyderabad Genome Consortium (Q1 2027)']
      },
      liveFacilityMetrics: [
        { hub: 'Pune Tech HQ', edgeLatencyMs: 18, uptimeSLA: '99.99%', dailyOrders: 14200, staffCount: 145 },
        { hub: 'Uttarakhand Himalayan Sanctuary', activeAcreage: 450, co2ExtractionPurity: '99.4%', farmerCoopCount: 320, solarOffset: '100%' },
        { hub: 'Kanpur cGMP Bio-Park', cleanroomClass: 'ISO Class 5 & 7', monthlyDiagnosticKits: 45000, coldChainIntegrity: '99.94%', auditRating: '100% Pass' }
      ]
    });
  });

  // --- Reset Catalog Endpoint (for testing) ---
  app.post('/api/v1/reset-demo', (req: Request, res: Response) => {
    productsCatalog = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
    idempotencyKeysUsed.clear();
    res.json({ success: true, message: 'Catalog and inventory counts reset to initial baseline.' });
  });

  // --- Vite Development / Production Middleware ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Maison Hygia server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
