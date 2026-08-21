import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Storefront } from './components/Storefront';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { StoryContactModal } from './components/StoryContactModal';
import { AiWellnessAdvisor } from './components/AiWellnessAdvisor';
import { ArchitectureDeck } from './components/ArchitectureDeck';
import { ScaleSimulator } from './components/ScaleSimulator';
import { BestSellersDashboard } from './components/BestSellersDashboard';
import { PharmaceuticalsSection } from './components/PharmaceuticalsSection';
import { IndiaGlobalOperations } from './components/IndiaGlobalOperations';
import { BrandEcosystemView } from './components/BrandEcosystemView';
import { BackendIntegrationSection } from './components/BackendIntegrationSection';
import { AiChatbot } from './components/AiChatbot';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { Login } from './pages/Login';
import { Logout } from './pages/Logout';
import { INITIAL_PRODUCTS } from './data/catalog';
import { Product, ProductVariant, Cart, CartItem, Order } from './types';
import { Sparkles, Check, ShoppingBag } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'storefront' | 'bestsellers' | 'pharmaceuticals' | 'operations' | 'ecosystem' | 'architecture' | 'scale' | 'backend' | 'login' | 'logout'>('storefront');
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Modals & Drawers
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState<boolean>(false);
  const [isChatbotOpen, setIsChatbotOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [storyModalTab, setStoryModalTab] = useState<'story' | 'contact'>('story');
  const [isStoryModalOpen, setIsStoryModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // User State
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Cart State
  const [cart, setCart] = useState<Cart>({
    id: 'cart_session_default',
    items: [],
    subtotal: 0,
    discountTotal: 0,
    appliedPromoDiscount: 0,
    shipping: 0,
    estimatedTax: 0,
    total: 0
  });

  // Fetch catalog from API on mount
  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/v1/products');
      const data = await res.json();
      if (data.success && Array.isArray(data.data)) {
        setProducts(data.data);
      }
    } catch (err) {
      console.warn('Using local fallback catalog:', err);
    }
  };

  useEffect(() => {
    fetchProducts();
    if (window.location.pathname === '/login') {
      setActiveTab('login');
    } else if (window.location.pathname === '/logout') {
      setActiveTab('logout');
    }

    const handlePopState = () => {
      if (window.location.pathname === '/login') {
        setActiveTab('login');
      } else if (window.location.pathname === '/logout') {
        setActiveTab('logout');
      } else if (window.location.pathname === '/') {
        setActiveTab('storefront');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global Keyboard Shortcut Listener for Overall Search (⌘K / Ctrl+K / '/')
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
      }
      // '/' when not actively focused in an input/textarea
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Recalculate cart math
  const recalculateCart = (items: CartItem[], promoCode?: string): Cart => {
    const subtotal = items.reduce((acc, it) => acc + (it.price * it.quantity), 0);
    
    // Subscription savings (15%)
    const subscriptionDiscount = items.reduce((acc, it) => {
      if (it.isSubscription) {
        return acc + (it.price * it.quantity * 0.15);
      }
      return acc;
    }, 0);

    // Promo code discount
    let promoDiscount = 0;
    if (promoCode === 'WELCOME50' || promoCode === 'MAISON50') {
      promoDiscount = (subtotal - subscriptionDiscount) * 0.50; // 50% Welcome Discount
    } else if (promoCode === 'HYGIA15') {
      promoDiscount = (subtotal - subscriptionDiscount) * 0.15;
    } else if (promoCode === 'LUXURYVIP') {
      promoDiscount = (subtotal - subscriptionDiscount) * 0.20;
    }

    const totalDiscount = subscriptionDiscount + promoDiscount;
    const shipping = subtotal >= 150 || subtotal === 0 ? 0.00 : 15.00;
    const taxableAmount = Math.max(0, subtotal - totalDiscount);
    const estimatedTax = taxableAmount * 0.08875; // NYC sales tax benchmark
    const total = Math.max(0, taxableAmount + shipping + estimatedTax);

    return {
      id: cart.id,
      items,
      subtotal: Number(subtotal.toFixed(2)),
      discountTotal: Number(subscriptionDiscount.toFixed(2)),
      promoCode,
      appliedPromoDiscount: Number(promoDiscount.toFixed(2)),
      shipping: Number(shipping.toFixed(2)),
      estimatedTax: Number(estimatedTax.toFixed(2)),
      total: Number(total.toFixed(2))
    };
  };

  const handleAddToCart = (product: Product, variant: ProductVariant, isSubscription: boolean) => {
    const existingIndex = cart.items.findIndex(
      i => i.productId === product.id && i.variantId === variant.id && i.isSubscription === isSubscription
    );

    let updatedItems = [...cart.items];

    if (existingIndex > -1) {
      const existing = updatedItems[existingIndex];
      if (existing.quantity < variant.inventoryCount) {
        updatedItems[existingIndex] = {
          ...existing,
          quantity: existing.quantity + 1
        };
      } else {
        showToast(`Maximum available inventory reached for ${variant.title}`);
        return;
      }
    } else {
      updatedItems.push({
        id: `ci_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
        productId: product.id,
        variantId: variant.id,
        productName: product.name,
        variantTitle: variant.title,
        image: product.images[0],
        price: variant.price,
        quantity: 1,
        isSubscription,
        availableStock: variant.inventoryCount
      });
    }

    const newCart = recalculateCart(updatedItems, cart.promoCode);
    setCart(newCart);
    showToast(`Added ${product.name} to your bag`);
  };

  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(itemId);
      return;
    }

    const updated = cart.items.map(it => {
      if (it.id === itemId) {
        return { ...it, quantity: Math.min(newQty, it.availableStock) };
      }
      return it;
    });

    setCart(recalculateCart(updated, cart.promoCode));
  };

  const handleRemoveItem = (itemId: string) => {
    const updated = cart.items.filter(it => it.id !== itemId);
    setCart(recalculateCart(updated, cart.promoCode));
    showToast('Item removed from bag');
  };

  const handleApplyPromo = (code: string): boolean => {
    const upper = code.toUpperCase();
    if (upper === 'WELCOME50' || upper === 'MAISON50' || upper === 'HYGIA15' || upper === 'LUXURYVIP') {
      setCart(recalculateCart(cart.items, upper));
      return true;
    }
    return false;
  };

  const handleAuthSuccess = (userData: { name: string; email: string; discountCode: string }) => {
    setUser({ name: userData.name, email: userData.email });
    setCart(recalculateCart(cart.items, userData.discountCode));
    showToast(`Welcome, ${userData.name}! 50% discount automatically applied at checkout.`);
  };

  const handleAddRegimenToCart = (itemsToAdd: { product: Product; variant: ProductVariant; isSubscription: boolean }[]) => {
    let currentItems = [...cart.items];

    itemsToAdd.forEach(({ product, variant, isSubscription }) => {
      const existingIndex = currentItems.findIndex(
        i => i.productId === product.id && i.variantId === variant.id && i.isSubscription === isSubscription
      );

      if (existingIndex > -1) {
        currentItems[existingIndex].quantity += 1;
      } else {
        currentItems.push({
          id: `ci_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
          productId: product.id,
          variantId: variant.id,
          productName: product.name,
          variantTitle: variant.title,
          image: product.images[0],
          price: variant.price,
          quantity: 1,
          isSubscription,
          availableStock: variant.inventoryCount
        });
      }
    });

    setCart(recalculateCart(currentItems, cart.promoCode));
    setIsAdvisorOpen(false);
    setIsCartOpen(true);
    showToast('Added your curated diagnostic routine to shopping bag');
  };

  const handleResetCatalog = async () => {
    try {
      await fetch('/api/v1/reset-demo', { method: 'POST' });
      await fetchProducts();
      showToast('Catalog stock & orders reset to baseline state');
    } catch {
      setProducts(INITIAL_PRODUCTS);
      showToast('Reset catalog locally');
    }
  };

  if (activeTab === 'login') {
    return (
      <Login
        onSuccess={(userData) => {
          setUser({ name: userData.name, email: userData.email });
          setActiveTab('storefront');
          window.history.pushState(null, '', '/');
          showToast(`Welcome back, ${userData.name}!`);
        }}
        onNavigateHome={() => {
          setActiveTab('storefront');
          window.history.pushState(null, '', '/');
        }}
      />
    );
  }

  if (activeTab === 'logout') {
    return (
      <Logout
        user={user}
        onConfirmLogout={() => {
          setUser(null);
          showToast('Session terminated. You have been securely logged out.');
        }}
        onNavigateHome={() => {
          setActiveTab('storefront');
          window.history.pushState(null, '', '/');
        }}
        onNavigateLogin={() => {
          setActiveTab('login');
          window.history.pushState(null, '', '/login');
        }}
        onNavigateBestSellers={() => {
          setActiveTab('bestsellers');
          window.history.pushState(null, '', '/');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1A17] flex flex-col font-sans selection:bg-[#C5A880] selection:text-[#1C1A17]">
      {/* Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'login') {
            window.history.pushState(null, '', '/login');
          } else if (tab === 'logout') {
            window.history.pushState(null, '', '/logout');
          } else {
            window.history.pushState(null, '', '/');
          }
        }}
        cart={cart}
        user={user}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenChatbot={() => setIsChatbotOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onResetCatalog={handleResetCatalog}
        onOpenAuth={() => {
          setActiveTab('login');
          window.history.pushState(null, '', '/login');
        }}
        onNavigateLogout={() => {
          setActiveTab('logout');
          window.history.pushState(null, '', '/logout');
        }}
        onOpenStory={() => {
          setStoryModalTab('story');
          setIsStoryModalOpen(true);
        }}
        onOpenContact={() => {
          setStoryModalTab('contact');
          setIsStoryModalOpen(true);
        }}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-[#1C1A17] text-[#FAF8F5] px-5 py-3.5 rounded-2xl shadow-2xl border border-[#3E3A34] text-xs font-medium tracking-wide flex items-center gap-3 animate-fadeIn">
          <div className="w-5 h-5 rounded-full bg-[#C5A880] text-[#1C1A17] flex items-center justify-center font-bold">
            ✓
          </div>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Viewport Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {activeTab === 'storefront' && (
          <Storefront
            products={products}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            onSelectProduct={prod => setSelectedProduct(prod)}
            onAddToCart={handleAddToCart}
            onOpenAdvisor={() => setIsAdvisorOpen(true)}
            onOpenAuth={() => setIsAuthOpen(true)}
            onOpenStory={() => {
              setStoryModalTab('story');
              setIsStoryModalOpen(true);
            }}
            onOpenContact={() => {
              setStoryModalTab('contact');
              setIsStoryModalOpen(true);
            }}
            onNavigateToBestSellers={() => {
              setActiveTab('bestsellers');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToPharmaceuticals={() => {
              setActiveTab('pharmaceuticals');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToOperations={() => {
              setActiveTab('operations');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'bestsellers' && (
          <BestSellersDashboard
            products={products}
            onSelectProduct={prod => setSelectedProduct(prod)}
            onAddToCart={handleAddToCart}
            onNavigateToPharmaceuticals={() => {
              setActiveTab('pharmaceuticals');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'pharmaceuticals' && (
          <PharmaceuticalsSection
            products={products}
            onSelectProduct={prod => setSelectedProduct(prod)}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'operations' && (
          <IndiaGlobalOperations
            onNavigateToStorefront={() => {
              setActiveTab('storefront');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToPharmaceuticals={() => {
              setActiveTab('pharmaceuticals');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToScaleTest={() => {
              setActiveTab('scale');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectProduct={prod => setSelectedProduct(prod)}
            onAddToCart={handleAddToCart}
          />
        )}

        {activeTab === 'ecosystem' && (
          <BrandEcosystemView
            onSelectProduct={prod => setSelectedProduct(prod)}
            onAddToCart={handleAddToCart}
            onOpenAdvisor={() => setIsAdvisorOpen(true)}
            onNavigateToStorefront={() => {
              setActiveTab('storefront');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToScaleTest={() => {
              setActiveTab('scale');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateToOperations={() => {
              setActiveTab('operations');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'architecture' && (
          <ArchitectureDeck onExploreLiveStore={() => setActiveTab('storefront')} />
        )}

        {activeTab === 'scale' && <ScaleSimulator />}

        {activeTab === 'backend' && (
          <BackendIntegrationSection
            products={products}
            onRefreshCatalog={fetchProducts}
          />
        )}
      </main>

      {/* AI Chatbot Floating Concierge & Assistant */}
      <AiChatbot
        products={products}
        onSelectProduct={prod => setSelectedProduct(prod)}
        onAddToCart={handleAddToCart}
        isOpenExternal={isChatbotOpen}
        onCloseExternal={() => setIsChatbotOpen(false)}
      />

      {/* Drawers & Modals */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyPromo={handleApplyPromo}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        onOrderPlaced={order => {
          setCart({
            id: `cart_${Date.now()}`,
            items: [],
            subtotal: 0,
            discountTotal: 0,
            appliedPromoDiscount: 0,
            shipping: 0,
            estimatedTax: 0,
            total: 0
          });
          fetchProducts();
        }}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
      />

      <StoryContactModal
        isOpen={isStoryModalOpen}
        initialTab={storyModalTab}
        onClose={() => setIsStoryModalOpen(false)}
      />

      <AiWellnessAdvisor
        isOpen={isAdvisorOpen}
        onClose={() => setIsAdvisorOpen(false)}
        products={products}
        onAddRegimenToCart={handleAddRegimenToCart}
      />

      {/* Global Overall Search Engine Modal */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={prod => setSelectedProduct(prod)}
        onAddToCart={handleAddToCart}
        onNavigateToTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'login') {
            window.history.pushState(null, '', '/login');
          } else if (tab === 'logout') {
            window.history.pushState(null, '', '/logout');
          } else {
            window.history.pushState(null, '', '/');
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenAuth={() => {
          setActiveTab('login');
          window.history.pushState(null, '', '/login');
        }}
      />
    </div>
  );
}
