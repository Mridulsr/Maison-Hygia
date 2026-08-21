import React, { useState, useEffect } from 'react';
import { Product, ApiEndpointInfo, Order } from '../types';
import {
  Server,
  Activity,
  Terminal,
  Database,
  ShieldCheck,
  Send,
  RefreshCw,
  Copy,
  Check,
  Code2,
  Cpu,
  Layers,
  ArrowRight,
  Sparkles,
  ExternalLink,
  Lock,
  Globe,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  FileJson,
  Zap,
  Play
} from 'lucide-react';

interface BackendIntegrationSectionProps {
  products: Product[];
  onRefreshCatalog: () => void;
}

const AVAILABLE_ENDPOINTS: ApiEndpointInfo[] = [
  {
    id: 'backend_overview',
    method: 'GET',
    path: '/api/v1/backend/overview',
    category: 'Analytics & Telemetry',
    title: 'Server Overview & Architecture Health',
    description: 'Retrieves complete live architecture state, Node.js memory allocations, edge gateways latency, and database counters.'
  },
  {
    id: 'get_products',
    method: 'GET',
    path: '/api/v1/products',
    category: 'Catalog & Search',
    title: 'Get Full Product Catalog',
    description: 'Returns all SKUs with current inventory levels, clinical biomarkers, and multi-tier pricing.'
  },
  {
    id: 'search_catalog',
    method: 'GET',
    path: '/api/v1/search?q=hyaluronic',
    category: 'Catalog & Search',
    title: 'Sub-5ms Fuzzy Catalog Search',
    description: 'High-speed search across product names, ingredients, active bio-compounds, and tags.'
  },
  {
    id: 'ai_chat',
    method: 'POST',
    path: '/api/v1/ai/chat',
    category: 'AI & Diagnostics',
    title: 'Gemini 3.7 Flash AI Concierge & Formulation Director',
    description: 'Server-side multi-turn conversation with catalog grounding and clinical formulation directives.',
    defaultBody: {
      message: 'What is the biochemical rationale behind pairing Liposomal NMN with Trans-Resveratrol?'
    }
  },
  {
    id: 'ai_diagnostic',
    method: 'POST',
    path: '/api/v1/recommendations/ai-diagnostic',
    category: 'AI & Diagnostics',
    title: 'Clinical Routine & Diagnostic Protocol Generator',
    description: 'Generates morning/evening clinical skincare and longevity protocols based on individual patient profile.',
    defaultBody: {
      skinType: 'Dry & Sensitive (Himalayan Cold Climate)',
      primaryGoals: ['barrier_repair', 'cellular_repair', 'circadian_balance'],
      dietaryPreference: 'Clean Longevity (Wild Marine)',
      timeAvailable: '15 minutes'
    }
  },
  {
    id: 'get_orders',
    method: 'GET',
    path: '/api/v1/orders',
    category: 'Orders & Checkout',
    title: 'List All Orders & Revenue Ledger',
    description: 'Audit log of all placed customer transactions and fulfillment statuses.'
  },
  {
    id: 'update_inventory',
    method: 'PUT',
    path: '/api/v1/products/prod_celestial_serum/inventory',
    category: 'Orders & Checkout',
    title: 'Atomic Live Inventory Mutation',
    description: 'Directly modify the inventory stock count of a SKU in the server-side transactional database.',
    defaultBody: {
      newCount: 88
    }
  },
  {
    id: 'create_order',
    method: 'POST',
    path: '/api/v1/checkout/orders',
    category: 'Orders & Checkout',
    title: 'Atomic Idempotent Checkout',
    description: 'Places a new verified order with atomic stock decrement and idempotency protection.',
    defaultBody: {
      cart: {
        id: 'cart_test_backend_001',
        items: [
          {
            productId: 'prod_celestial_serum',
            variantId: 'var_celestial_50ml',
            quantity: 1,
            price: 88.00,
            isSubscription: false
          }
        ],
        subtotal: 88.00,
        discountTotal: 0,
        shipping: 0,
        estimatedTax: 7.81,
        total: 95.81
      },
      customer: {
        email: 'doctor@maisonhygia.com',
        firstName: 'Elena',
        lastName: 'Vance'
      },
      shippingAddress: {
        fullName: 'Dr. Elena Vance',
        addressLine1: '450 Lexington Ave, Suite 2400',
        city: 'New York',
        state: 'NY',
        postalCode: '10017',
        country: 'United States'
      },
      paymentMethod: {
        type: 'CARD',
        cardLast4: '4242'
      },
      idempotencyKey: `idemp_${Date.now()}`
    }
  },
  {
    id: 'paypal_config',
    method: 'GET',
    path: '/api/v1/payments/paypal/config',
    category: 'Payments',
    title: 'PayPal Gateway & Pay Later Config',
    description: 'Retrieves active PayPal REST credentials, Pay Later installment features, and supported global currencies.'
  },
  {
    id: 'paypal_create_order',
    method: 'POST',
    path: '/api/v1/payments/paypal/create-order',
    category: 'Payments',
    title: 'PayPal V2 Create Smart Order',
    description: 'Initiates a PayPal REST order with purchase units, breakdown, intent: CAPTURE, and approval link.',
    defaultBody: {
      amount: 176.00,
      currency: 'USD',
      intent: 'CAPTURE',
      customer: {
        email: 'vip.client@maisonhygia.com',
        name: 'Eleanor Vance'
      },
      items: [
        {
          name: 'Sérum Céleste & Éclat Solaire',
          unit_amount: { currency_code: 'USD', value: '176.00' },
          quantity: '1'
        }
      ]
    }
  },
  {
    id: 'paypal_capture_order',
    method: 'POST',
    path: '/api/v1/payments/paypal/capture-order',
    category: 'Payments',
    title: 'PayPal V2 Capture Authorized Order',
    description: 'Captures an authorized PayPal payment, verifying status: COMPLETED and generating a capture ID.',
    defaultBody: {
      orderId: 'PAYID-DEMO-2026-99',
      amount: 176.00,
      payer: {
        email_address: 'eleanor.vance@paypal.me',
        given_name: 'Eleanor',
        surname: 'Vance'
      }
    }
  },
  {
    id: 'razorpay_order',
    method: 'POST',
    path: '/api/v1/payments/razorpay/create-order',
    category: 'Payments',
    title: 'Create Razorpay INR Payment Intent',
    description: 'Generates an INR payment intent for Indian domestic banking and credit cards.',
    defaultBody: {
      amount: 145.00,
      currency: 'INR',
      receipt: 'rcpt_test_9981'
    }
  },
  {
    id: 'upi_initiate',
    method: 'POST',
    path: '/api/v1/payments/upi/initiate',
    category: 'Payments',
    title: 'Instant UPI Dynamic QR Generator',
    description: 'Generates NPCI compliant UPI deep-link payloads and payment parameters for Pune HQ settlements.',
    defaultBody: {
      amount: 4500,
      upiId: 'maisonhygia@okhdfcbank',
      orderId: 'ORD_UPI_LIVE_01'
    }
  },
  {
    id: 'hubs_telemetry',
    method: 'GET',
    path: '/api/v1/operations/hubs-telemetry',
    category: 'Analytics & Telemetry',
    title: 'Global Hubs & Facilities Telemetry',
    description: 'Live sensor telemetry from Pune Tech HQ, Uttarakhand Himalayan Sanctuary, and Kanpur cGMP Bio-Park.'
  },
  {
    id: 'graphql_query',
    method: 'POST',
    path: '/api/v1/graphql',
    category: 'GraphQL & Scale',
    title: 'Execute GraphQL Unified Query',
    description: 'High-throughput GraphQL query executing product lookup and inventory resolvers.',
    defaultBody: {
      query: `query GetLiveCatalog { products { id name basePrice isBestSeller variants { id title inventoryCount } } }`
    }
  }
];

export const BackendIntegrationSection: React.FC<BackendIntegrationSectionProps> = ({
  products,
  onRefreshCatalog
}) => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<ApiEndpointInfo>(AVAILABLE_ENDPOINTS[0]);
  const [requestMethod, setRequestMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>(selectedEndpoint.method);
  const [requestPath, setRequestPath] = useState<string>(selectedEndpoint.path);
  const [requestBodyText, setRequestBodyText] = useState<string>(
    selectedEndpoint.defaultBody ? JSON.stringify(selectedEndpoint.defaultBody, null, 2) : ''
  );
  
  // API Execution State
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [responseStatus, setResponseStatus] = useState<number | null>(null);
  const [responseStatusText, setResponseStatusText] = useState<string>('');
  const [responseDurationMs, setResponseDurationMs] = useState<number | null>(null);
  const [responseHeaders, setResponseHeaders] = useState<Record<string, string>>({});
  const [responseData, setResponseData] = useState<any>(null);
  const [copiedResponse, setCopiedResponse] = useState<boolean>(false);
  const [copiedCodeSnippet, setCopiedCodeSnippet] = useState<string | null>(null);

  // Active Main Tab
  const [activeTab, setActiveTab] = useState<'explorer' | 'database' | 'orders' | 'telemetry' | 'sdks'>('explorer');

  // Backend Overview Data
  const [overviewData, setOverviewData] = useState<any>(null);
  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [mutationSuccessToast, setMutationSuccessToast] = useState<string | null>(null);

  // Load initial backend overview
  const fetchOverview = async () => {
    try {
      const res = await fetch('/api/v1/backend/overview');
      const data = await res.json();
      setOverviewData(data);
    } catch (e) {
      console.warn('Failed to load overview:', e);
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/v1/orders');
      const data = await res.json();
      if (data.success && Array.isArray(data.orders)) {
        setOrdersList(data.orders);
      }
    } catch (e) {
      console.warn('Failed to load orders:', e);
    }
  };

  useEffect(() => {
    fetchOverview();
    fetchOrders();
    // Auto-execute default endpoint
    handleExecuteRequest(AVAILABLE_ENDPOINTS[0]);
  }, []);

  const handleSelectEndpoint = (ep: ApiEndpointInfo) => {
    setSelectedEndpoint(ep);
    setRequestMethod(ep.method);
    setRequestPath(ep.path);
    setRequestBodyText(ep.defaultBody ? JSON.stringify(ep.defaultBody, null, 2) : '');
  };

  const handleExecuteRequest = async (overrideEndpoint?: ApiEndpointInfo) => {
    const ep = overrideEndpoint || selectedEndpoint;
    const path = overrideEndpoint ? overrideEndpoint.path : requestPath;
    const method = overrideEndpoint ? overrideEndpoint.method : requestMethod;
    const bodyStr = overrideEndpoint
      ? (overrideEndpoint.defaultBody ? JSON.stringify(overrideEndpoint.defaultBody) : undefined)
      : (requestBodyText.trim() ? requestBodyText.trim() : undefined);

    setIsLoading(true);
    setResponseStatus(null);
    setResponseData(null);

    const startTime = performance.now();

    try {
      const options: RequestInit = {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-Client-Origin': 'Maison-Hygia-Live-Backend-Studio'
        }
      };

      if (method !== 'GET' && method !== 'HEAD' && bodyStr) {
        options.body = bodyStr;
      }

      const res = await fetch(path, options);
      const endTime = performance.now();
      setResponseDurationMs(Math.round(endTime - startTime));
      setResponseStatus(res.status);
      setResponseStatusText(res.statusText || (res.ok ? 'OK' : 'Error'));

      // Extract response headers
      const headersObj: Record<string, string> = {};
      res.headers.forEach((val, key) => {
        headersObj[key] = val;
      });
      setResponseHeaders(headersObj);

      const json = await res.json();
      setResponseData(json);

      // Refresh overview and catalog if it was a mutation
      if (method === 'POST' || method === 'PUT' || method === 'DELETE') {
        fetchOverview();
        fetchOrders();
        onRefreshCatalog();
      }
    } catch (err: any) {
      const endTime = performance.now();
      setResponseDurationMs(Math.round(endTime - startTime));
      setResponseStatus(500);
      setResponseStatusText('Internal Network Error');
      setResponseData({
        success: false,
        error: {
          message: err?.message || 'Failed to connect to backend server'
        }
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickStockUpdate = async (productId: string, variantId: string, delta: number) => {
    try {
      const res = await fetch(`/api/v1/products/${productId}/inventory`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ variantId, inventoryDelta: delta })
      });
      const data = await res.json();
      if (data.success) {
        setMutationSuccessToast(`Updated stock count for ${productId} to ${data.updatedInventoryCount} units`);
        setTimeout(() => setMutationSuccessToast(null), 3000);
        onRefreshCatalog();
        fetchOverview();
      }
    } catch (err) {
      console.warn('Stock update failed:', err);
    }
  };

  const handleResetCatalog = async () => {
    try {
      const res = await fetch('/api/v1/reset-demo', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setMutationSuccessToast('Database & catalog reset to baseline successfully.');
        setTimeout(() => setMutationSuccessToast(null), 3000);
        onRefreshCatalog();
        fetchOverview();
        fetchOrders();
      }
    } catch (err) {
      console.warn('Reset failed:', err);
    }
  };

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    if (type === 'response') {
      setCopiedResponse(true);
      setTimeout(() => setCopiedResponse(false), 2000);
    } else {
      setCopiedCodeSnippet(type);
      setTimeout(() => setCopiedCodeSnippet(null), 2000);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Toast Notification */}
      {mutationSuccessToast && (
        <div className="fixed top-24 right-6 z-50 bg-[#1C1A17] text-[#FAF8F5] px-5 py-3 rounded-2xl shadow-2xl border border-[#C5A880]/50 text-xs font-mono flex items-center gap-2.5 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
          <span>{mutationSuccessToast}</span>
        </div>
      )}

      {/* Hero Header */}
      <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-3xl p-6 sm:p-8 md:p-10 border border-[#3E3A34] shadow-2xl relative overflow-hidden">
        {/* Background glow accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#C5A880]/15 via-[#8C6D46]/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-gradient-to-tr from-emerald-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#C5A880]/20 text-[#C5A880] border border-[#C5A880]/40 flex items-center gap-1.5">
                <Server className="w-3 h-3" />
                Live Express & Gemini Engine
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                16 Live Endpoints Connected
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest bg-[#2E2A24] text-[#A89F91] border border-[#4A4338]">
                Port 3000 Ingress
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold tracking-tight text-[#FAF8F5]">
              Live Backend Architecture & API Studio
            </h1>

            <p className="text-xs sm:text-sm text-[#D5CEBF] leading-relaxed">
              Explore the real-time server-side architecture powering Maison Hygia. Execute live HTTP & GraphQL requests against our running Express backend, inspect the in-memory transactional database, trigger atomic inventory mutations, and monitor sub-18ms edge telemetry across Pune, Boston, Paris, Uttarakhand, and Kanpur.
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3 shrink-0">
            <div className="p-3.5 rounded-2xl bg-[#25221E] border border-[#3E3A34] text-left">
              <p className="text-[10px] font-mono uppercase text-[#A89F91]">Server Uptime</p>
              <p className="text-base font-serif font-bold text-[#FAF8F5] mt-0.5">
                {overviewData?.uptimeSeconds ? `${Math.floor(overviewData.uptimeSeconds / 60)}m ${overviewData.uptimeSeconds % 60}s` : 'Active (Live)'}
              </p>
              <p className="text-[9px] font-mono text-emerald-400 flex items-center gap-1 mt-1">
                <span>99.99% Availability</span>
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#25221E] border border-[#3E3A34] text-left">
              <p className="text-[10px] font-mono uppercase text-[#A89F91]">AI Model (Server)</p>
              <p className="text-base font-serif font-bold text-[#C5A880] mt-0.5">
                Gemini 3.7 Flash
              </p>
              <p className="text-[9px] font-mono text-[#D5CEBF] mt-1">
                Zero Client Key Leak
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#25221E] border border-[#3E3A34] text-left">
              <p className="text-[10px] font-mono uppercase text-[#A89F91]">Catalog SKUs</p>
              <p className="text-base font-serif font-bold text-[#FAF8F5] mt-0.5">
                {products.length} Active SKUs
              </p>
              <p className="text-[9px] font-mono text-[#D5CEBF] mt-1">
                {overviewData?.database?.totalInventoryUnits || 540} units in stock
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#25221E] border border-[#3E3A34] text-left">
              <p className="text-[10px] font-mono uppercase text-[#A89F91]">Pune HQ Latency</p>
              <p className="text-base font-serif font-bold text-emerald-400 mt-0.5">
                18 ms
              </p>
              <p className="text-[9px] font-mono text-[#D5CEBF] mt-1">
                Edge Multi-Region
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 mt-8 pt-6 border-t border-[#332F2B] overflow-x-auto scrollbar-none">
          <button
            onClick={() => setActiveTab('explorer')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'explorer'
                ? 'bg-[#FAF8F5] text-[#1C1A17] font-bold shadow-md'
                : 'bg-[#25221E] text-[#D5CEBF] hover:text-[#FAF8F5] hover:bg-[#332F2B]'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Interactive API Terminal</span>
          </button>

          <button
            onClick={() => setActiveTab('database')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'database'
                ? 'bg-[#FAF8F5] text-[#1C1A17] font-bold shadow-md'
                : 'bg-[#25221E] text-[#D5CEBF] hover:text-[#FAF8F5] hover:bg-[#332F2B]'
            }`}
          >
            <Database className="w-3.5 h-3.5" />
            <span>Live Database & Inventory Mutator</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'orders'
                ? 'bg-[#FAF8F5] text-[#1C1A17] font-bold shadow-md'
                : 'bg-[#25221E] text-[#D5CEBF] hover:text-[#FAF8F5] hover:bg-[#332F2B]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Orders & Transaction Ledger ({ordersList.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('telemetry')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'telemetry'
                ? 'bg-[#FAF8F5] text-[#1C1A17] font-bold shadow-md'
                : 'bg-[#25221E] text-[#D5CEBF] hover:text-[#FAF8F5] hover:bg-[#332F2B]'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Server Telemetry & Edge Nodes</span>
          </button>

          <button
            onClick={() => setActiveTab('sdks')}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${
              activeTab === 'sdks'
                ? 'bg-[#FAF8F5] text-[#1C1A17] font-bold shadow-md'
                : 'bg-[#25221E] text-[#D5CEBF] hover:text-[#FAF8F5] hover:bg-[#332F2B]'
            }`}
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>Developer SDKs & Snippets</span>
          </button>
        </div>
      </div>

      {/* TAB 1: INTERACTIVE API TERMINAL */}
      {activeTab === 'explorer' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Endpoint Selector Sidebar */}
          <div className="lg:col-span-4 bg-[#FFFFFF] rounded-2xl p-5 border border-[#E2DDD3] shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-mono uppercase tracking-wider text-[#7A7265] font-semibold flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Select API Route</span>
              </h2>
              <span className="text-[10px] font-mono bg-[#FAF8F5] px-2 py-0.5 rounded border border-[#E2DDD3] text-[#5A5348]">
                {AVAILABLE_ENDPOINTS.length} Endpoints
              </span>
            </div>

            <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
              {AVAILABLE_ENDPOINTS.map(ep => {
                const isSelected = selectedEndpoint.id === ep.id;
                return (
                  <button
                    key={ep.id}
                    onClick={() => handleSelectEndpoint(ep)}
                    className={`w-full text-left p-3 rounded-xl transition-all cursor-pointer flex flex-col gap-1 border ${
                      isSelected
                        ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm'
                        : 'bg-[#FAF8F5] hover:bg-[#F2ECE1] text-[#1C1A17] border-[#EAE5DB]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                          ep.method === 'GET'
                            ? isSelected ? 'bg-blue-500/20 text-blue-300 border border-blue-400/30' : 'bg-blue-100 text-blue-800'
                            : ep.method === 'POST'
                            ? isSelected ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30' : 'bg-emerald-100 text-emerald-800'
                            : isSelected ? 'bg-amber-500/20 text-amber-300 border border-amber-400/30' : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {ep.method}
                      </span>
                      <span className={`text-[10px] font-mono truncate ${isSelected ? 'text-[#C5A880]' : 'text-[#7A7265]'}`}>
                        {ep.category}
                      </span>
                    </div>

                    <p className="text-xs font-semibold leading-tight mt-0.5">
                      {ep.title}
                    </p>

                    <p className={`text-[10px] font-mono truncate ${isSelected ? 'text-[#D5CEBF]' : 'text-[#7A7265]'}`}>
                      {ep.path}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Request & Live Response Workbench */}
          <div className="lg:col-span-8 space-y-6">
            {/* Request Builder */}
            <div className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#E2DDD3] shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-serif font-bold text-[#1C1A17]">
                    {selectedEndpoint.title}
                  </h3>
                  <p className="text-xs text-[#7A7265] mt-0.5">
                    {selectedEndpoint.description}
                  </p>
                </div>

                {/* Send Button */}
                <button
                  onClick={() => handleExecuteRequest()}
                  disabled={isLoading}
                  className="px-5 py-2.5 rounded-xl bg-[#1C1A17] hover:bg-[#332F2B] disabled:opacity-50 text-[#FAF8F5] font-mono text-xs font-semibold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer shrink-0"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#C5A880]" />
                      <span>Executing...</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-[#C5A880] fill-[#C5A880]" />
                      <span>Send Request</span>
                    </>
                  )}
                </button>
              </div>

              {/* URL Bar */}
              <div className="flex items-center gap-2 p-1.5 rounded-xl bg-[#FAF8F5] border border-[#D5CEBF]">
                <select
                  value={requestMethod}
                  onChange={e => setRequestMethod(e.target.value as any)}
                  className="px-2.5 py-1.5 rounded-lg bg-[#1C1A17] text-[#FAF8F5] text-xs font-mono font-bold uppercase outline-hidden cursor-pointer"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                </select>

                <input
                  type="text"
                  value={requestPath}
                  onChange={e => setRequestPath(e.target.value)}
                  className="flex-1 bg-transparent px-2 py-1 text-xs font-mono text-[#1C1A17] outline-hidden"
                  placeholder="/api/v1/..."
                />
              </div>

              {/* Request Payload Editor (if POST or PUT) */}
              {(requestMethod === 'POST' || requestMethod === 'PUT') && (
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#7A7265]">
                    <span>JSON Request Body (Editable)</span>
                    <button
                      onClick={() => setRequestBodyText(JSON.stringify(selectedEndpoint.defaultBody || {}, null, 2))}
                      className="hover:text-[#1C1A17] underline cursor-pointer"
                    >
                      Reset Body
                    </button>
                  </div>
                  <textarea
                    rows={6}
                    value={requestBodyText}
                    onChange={e => setRequestBodyText(e.target.value)}
                    className="w-full p-3 bg-[#1C1A17] text-[#FAF8F5] font-mono text-xs rounded-xl border border-[#3E3A34] focus:ring-1 focus:ring-[#C5A880] outline-hidden leading-relaxed resize-y"
                    placeholder="{ ... JSON payload ... }"
                  />
                </div>
              )}
            </div>

            {/* Live Response Panel */}
            <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-2xl p-5 border border-[#3E3A34] shadow-xl space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#332F2B] pb-3">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono uppercase tracking-wider text-[#A89F91] font-semibold flex items-center gap-1.5">
                    <FileJson className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>Response Payload</span>
                  </span>

                  {responseStatus !== null && (
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                        responseStatus >= 200 && responseStatus < 300
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-red-500/20 text-red-400 border border-red-500/30'
                      }`}
                    >
                      {responseStatus} {responseStatusText}
                    </span>
                  )}

                  {responseDurationMs !== null && (
                    <span className="text-[10px] font-mono text-[#A89F91]">
                      Latency: <strong className="text-emerald-400">{responseDurationMs} ms</strong>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {responseData && (
                    <button
                      onClick={() => copyToClipboard(JSON.stringify(responseData, null, 2), 'response')}
                      className="px-2.5 py-1 rounded-lg bg-[#25221E] hover:bg-[#332F2B] text-[#D5CEBF] hover:text-[#FAF8F5] text-[10px] font-mono flex items-center gap-1 transition-colors cursor-pointer border border-[#4A4338]"
                    >
                      {copiedResponse ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedResponse ? 'Copied' : 'Copy JSON'}</span>
                    </button>
                  )}
                </div>
              </div>

              {/* JSON Output Container */}
              <div className="max-h-[380px] overflow-y-auto rounded-xl bg-[#141311] p-4 border border-[#2A2723]">
                {isLoading ? (
                  <div className="py-12 flex flex-col items-center justify-center gap-3 text-[#A89F91]">
                    <RefreshCw className="w-6 h-6 animate-spin text-[#C5A880]" />
                    <p className="text-xs font-mono">Executing server route against port 3000...</p>
                  </div>
                ) : responseData ? (
                  <pre className="font-mono text-xs text-[#FAF8F5] leading-relaxed whitespace-pre-wrap">
                    {JSON.stringify(responseData, null, 2)}
                  </pre>
                ) : (
                  <p className="text-xs font-mono text-[#7A7265] py-8 text-center">
                    Click "Send Request" to execute the endpoint against the running server.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: LIVE DATABASE & INVENTORY MUTATION */}
      {activeTab === 'database' && (
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#E2DDD3] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#1C1A17]">
                Transactional Inventory & State Manager
              </h2>
              <p className="text-xs text-[#7A7265] mt-1">
                Directly adjust stock units or trigger atomic inventory updates in the server memory store. Changes reflect live across the storefront and AI Concierge.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleResetCatalog}
                className="px-4 py-2 rounded-xl bg-[#FAF8F5] hover:bg-[#EAE5DB] text-[#1C1A17] border border-[#D5CEBF] text-xs font-mono font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset to Baseline</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {products.map(prod => {
              const mainVariant = prod.variants[0];
              const stock = mainVariant ? mainVariant.inventoryCount : 0;
              return (
                <div
                  key={prod.id}
                  className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#E2DDD3] shadow-xs flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-14 h-14 object-cover rounded-xl border border-[#D5CEBF] shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div className="min-w-0">
                      <span className="text-[9px] font-mono uppercase bg-[#FAF8F5] px-1.5 py-0.5 rounded text-[#7A7265] border border-[#EAE5DB]">
                        {prod.id}
                      </span>
                      <h3 className="text-sm font-serif font-semibold truncate text-[#1C1A17] mt-0.5">
                        {prod.name}
                      </h3>
                      <p className="text-xs font-mono text-[#8C6D46] font-medium">
                        ${prod.basePrice.toFixed(2)} USD • {prod.variants.length} Variant(s)
                      </p>
                    </div>
                  </div>

                  {/* Stock Level Slider & Controls */}
                  <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#EAE5DB] space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-[#7A7265]">Active Inventory:</span>
                      <span
                        className={`font-bold px-2 py-0.5 rounded ${
                          stock > 20
                            ? 'bg-emerald-100 text-emerald-800'
                            : stock > 5
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {stock} units
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuickStockUpdate(prod.id, mainVariant.id, -5)}
                        disabled={stock <= 0}
                        className="flex-1 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#EAE5DB] disabled:opacity-30 text-[#1C1A17] text-xs font-mono font-bold border border-[#D5CEBF] transition-colors cursor-pointer"
                      >
                        -5 Units
                      </button>
                      <button
                        onClick={() => handleQuickStockUpdate(prod.id, mainVariant.id, 10)}
                        className="flex-1 py-1.5 rounded-lg bg-[#1C1A17] hover:bg-[#332F2B] text-[#FAF8F5] text-xs font-mono font-bold transition-colors cursor-pointer shadow-xs"
                      >
                        +10 Units
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS & TRANSACTION LEDGER */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#E2DDD3] shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-serif font-bold text-[#1C1A17]">
                Server Transaction & Orders Ledger
              </h2>
              <p className="text-xs text-[#7A7265] mt-1">
                Live audit trail of all orders processed with server-side idempotency verification, taxes, and shipping calculation.
              </p>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono">
              <div className="px-3 py-1.5 rounded-xl bg-[#FAF8F5] border border-[#EAE5DB]">
                <span className="text-[#7A7265]">Total Orders: </span>
                <strong className="text-[#1C1A17]">{ordersList.length}</strong>
              </div>
              <div className="px-3 py-1.5 rounded-xl bg-[#1C1A17] text-[#FAF8F5]">
                <span className="text-[#A89F91]">Total Revenue: </span>
                <strong className="text-[#C5A880]">
                  ${ordersList.reduce((sum, o) => sum + (o.total || 0), 0).toFixed(2)}
                </strong>
              </div>
            </div>
          </div>

          {ordersList.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-2xl p-12 text-center border border-[#E2DDD3] space-y-3">
              <Layers className="w-8 h-8 text-[#C5A880] mx-auto opacity-70" />
              <h3 className="text-sm font-serif font-bold text-[#1C1A17]">No Orders Recorded Yet</h3>
              <p className="text-xs text-[#7A7265] max-w-md mx-auto">
                Place an order through the store checkout or trigger the "POST /api/v1/checkout/orders" endpoint in the API Terminal to inspect transactional records here.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {ordersList.map(order => (
                <div
                  key={order.id}
                  className="bg-[#FFFFFF] rounded-2xl p-5 border border-[#E2DDD3] shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#1C1A17]">
                        {order.orderNumber}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-100 text-emerald-800 font-semibold">
                        {order.status}
                      </span>
                      <span className="text-[10px] font-mono text-[#7A7265]">
                        {new Date(order.createdAt).toLocaleString()}
                      </span>
                    </div>

                    <p className="text-xs text-[#5A5348]">
                      Customer: <strong>{order.customerName}</strong> ({order.customerEmail}) • Ship to: {order.shippingAddress?.city}, {order.shippingAddress?.country}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {order.items?.map((it, itIdx) => (
                        <span
                          key={itIdx}
                          className="px-2 py-0.5 rounded-lg bg-[#FAF8F5] border border-[#EAE5DB] text-[10px] font-mono text-[#5A5348]"
                        >
                          {it.productName} ({it.variantTitle}) × {it.quantity}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <p className="text-sm font-serif font-bold text-[#1C1A17]">
                      ${order.total.toFixed(2)} USD
                    </p>
                    <p className="text-[10px] font-mono text-[#7A7265]">
                      Payment: {order.paymentMethod?.brand} • ID: {order.id.slice(0, 12)}...
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SERVER TELEMETRY & EDGE NODES */}
      {activeTab === 'telemetry' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-2xl p-6 border border-[#3E3A34] shadow-md space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#A89F91]">
                <span>Node.js Memory Heap</span>
                <Cpu className="w-4 h-4 text-[#C5A880]" />
              </div>
              <p className="text-2xl font-serif font-bold text-[#FAF8F5]">
                {overviewData?.telemetry?.memoryHeapUsedMB || '42.50'} MB
              </p>
              <p className="text-[10px] font-mono text-[#D5CEBF]">
                Total Allocated: {overviewData?.telemetry?.memoryHeapTotalMB || '68.00'} MB
              </p>
            </div>

            <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-2xl p-6 border border-[#3E3A34] shadow-md space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#A89F91]">
                <span>RSS Memory Footprint</span>
                <Activity className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-serif font-bold text-emerald-400">
                {overviewData?.telemetry?.rssMB || '118.20'} MB
              </p>
              <p className="text-[10px] font-mono text-[#D5CEBF]">
                V8 Engine Resident Set Size
              </p>
            </div>

            <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-2xl p-6 border border-[#3E3A34] shadow-md space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-[#A89F91]">
                <span>AI Gateway Model</span>
                <Sparkles className="w-4 h-4 text-[#C5A880]" />
              </div>
              <p className="text-2xl font-serif font-bold text-[#C5A880]">
                Gemini 3.7 Flash
              </p>
              <p className="text-[10px] font-mono text-emerald-400 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                <span>Proxied Server-Side (`/api/v1/ai/chat`)</span>
              </p>
            </div>
          </div>

          {/* Edge Gateways Telemetry Table */}
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#E2DDD3] shadow-xs space-y-4">
            <h3 className="text-sm font-serif font-bold text-[#1C1A17] flex items-center gap-2">
              <Globe className="w-4 h-4 text-[#C5A880]" />
              <span>Multi-Region Edge Gateway Cluster Telemetry</span>
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-[#EAE5DB] text-[#7A7265] uppercase text-[10px]">
                    <th className="py-2.5 px-3">Gateway Facility</th>
                    <th className="py-2.5 px-3">Status</th>
                    <th className="py-2.5 px-3">Latency SLA</th>
                    <th className="py-2.5 px-3">Edge Protocols</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EAE5DB]">
                  {overviewData?.telemetry?.edgeGateways ? (
                    overviewData.telemetry.edgeGateways.map((gw: any, idx: number) => (
                      <tr key={idx} className="hover:bg-[#FAF8F5]">
                        <td className="py-3 px-3 font-semibold text-[#1C1A17]">{gw.location}</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded text-[9px] bg-emerald-100 text-emerald-800 font-bold">
                            {gw.status}
                          </span>
                        </td>
                        <td className="py-3 px-3 text-emerald-700 font-bold">{gw.latencyMs} ms</td>
                        <td className="py-3 px-3 text-[#5A5348]">{gw.protocols.join(', ')}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="py-4 text-center text-[#7A7265]">Loading gateway telemetry...</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: DEVELOPER SDKS & CODE SNIPPETS */}
      {activeTab === 'sdks' && (
        <div className="space-y-6">
          <div className="bg-[#FFFFFF] rounded-2xl p-6 border border-[#E2DDD3] shadow-xs">
            <h2 className="text-lg font-serif font-bold text-[#1C1A17]">
              Client SDK Integration Snippets
            </h2>
            <p className="text-xs text-[#7A7265] mt-1">
              Copy ready-to-use production code snippets to query Maison Hygia's server-side endpoints from any client environment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Snippet 1: TypeScript / Node.js Chatbot Client */}
            <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-2xl p-5 border border-[#3E3A34] shadow-md space-y-3">
              <div className="flex items-center justify-between border-b border-[#332F2B] pb-2.5">
                <span className="text-xs font-mono text-[#C5A880] font-semibold">
                  TypeScript • AI Concierge Client
                </span>
                <button
                  onClick={() => copyToClipboard(tsSnippet, 'ts')}
                  className="px-2 py-1 rounded bg-[#25221E] hover:bg-[#332F2B] text-[#D5CEBF] text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedCodeSnippet === 'ts' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCodeSnippet === 'ts' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="font-mono text-[11px] text-[#FAF8F5] leading-relaxed overflow-x-auto p-2 bg-[#141311] rounded-xl">
                {tsSnippet}
              </pre>
            </div>

            {/* Snippet 2: cURL Command */}
            <div className="bg-[#1C1A17] text-[#FAF8F5] rounded-2xl p-5 border border-[#3E3A34] shadow-md space-y-3">
              <div className="flex items-center justify-between border-b border-[#332F2B] pb-2.5">
                <span className="text-xs font-mono text-[#C5A880] font-semibold">
                  cURL • Atomic Checkout Query
                </span>
                <button
                  onClick={() => copyToClipboard(curlSnippet, 'curl')}
                  className="px-2 py-1 rounded bg-[#25221E] hover:bg-[#332F2B] text-[#D5CEBF] text-[10px] font-mono flex items-center gap-1 cursor-pointer"
                >
                  {copiedCodeSnippet === 'curl' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedCodeSnippet === 'curl' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <pre className="font-mono text-[11px] text-[#FAF8F5] leading-relaxed overflow-x-auto p-2 bg-[#141311] rounded-xl">
                {curlSnippet}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const tsSnippet = `// Client integration for Maison Hygia AI Concierge
export async function askMaisonAi(userQuestion: string) {
  const res = await fetch('/api/v1/ai/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: userQuestion,
      history: []
    })
  });
  
  const data = await res.json();
  if (data.success) {
    console.log('AI Response:', data.reply);
    console.log('Recommended Products:', data.suggestedProducts);
    return data;
  }
  throw new Error('AI consultation failed');
}`;

const curlSnippet = `curl -X POST http://localhost:3000/api/v1/checkout/orders \\
  -H "Content-Type: application/json" \\
  -d '{
    "cart": {
      "id": "cart_live_01",
      "items": [{ "productId": "prod_celestial_serum", "quantity": 1, "price": 88 }],
      "total": 88
    },
    "customer": { "email": "client@maisonhygia.com", "firstName": "Claire" },
    "shippingAddress": { "city": "Paris", "country": "France" },
    "idempotencyKey": "order_key_99812"
  }'`;
