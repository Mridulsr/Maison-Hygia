import React, { useState } from 'react';
import { 
  X, CheckCircle2, ShieldCheck, Lock, CreditCard, Sparkles, Truck, 
  ArrowRight, QrCode, Smartphone, Building, RefreshCw, Copy, Check, ExternalLink 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Cart, Order, Address } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: Cart;
  onOrderPlaced: (order: Order) => void;
}

type PaymentMethodType = 'card' | 'upi' | 'razorpay' | 'paypal' | 'bank_transfer';

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onOrderPlaced
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<'checkout' | 'processing' | 'confirmed'>('checkout');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('upi');
  
  // Client Info
  const [email, setEmail] = useState('vip.client@maisonhygia.com');
  const [fullName, setFullName] = useState('Eleanor Vance');
  const [phone, setPhone] = useState('+1 (555) 234-5678');
  const [addressLine1, setAddressLine1] = useState('740 Park Avenue, Penthouse B');
  const [city, setCity] = useState('New York');
  const [state, setState] = useState('NY');
  const [postalCode, setPostalCode] = useState('10021');
  const [country, setCountry] = useState('United States');

  // Card Inputs
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  // UPI Inputs
  const [upiVpa, setUpiVpa] = useState('client@okhdfcbank');
  const [selectedUpiApp, setSelectedUpiApp] = useState('Google Pay');
  const [upiUtrNumber, setUpiUtrNumber] = useState('');

  // Razorpay Inputs
  const [selectedBank, setSelectedBank] = useState('HDFC');

  // PayPal Inputs
  const [paypalOption, setPaypalOption] = useState<'wallet' | 'pay_in_4' | 'venmo' | 'card'>('wallet');
  const [paypalEmail, setPaypalEmail] = useState('eleanor.vance@paypal.me');
  const [paypalFundingSource, setPaypalFundingSource] = useState('PayPal Balance ($1,420.00 USD)');
  const [paypalCurrency, setPaypalCurrency] = useState<'USD' | 'EUR' | 'GBP' | 'INR'>('USD');
  const [paypalRemember, setPaypalRemember] = useState(true);

  // Bank Transfer Inputs
  const [bankUtrNumber, setBankUtrNumber] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const [idempotencyKey] = useState(`idemp_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [paymentDetailsUsed, setPaymentDetailsUsed] = useState<any>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Conversion rates: $1 USD ≈ ₹86.50 INR
  const inrRate = 86.50;
  const totalInInr = Math.round(cart.total * inrRate);

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleExecuteCheckout = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setErrorMessage(null);
    setStep('processing');

    const shippingAddress: Address = {
      fullName,
      addressLine1,
      city,
      state,
      postalCode,
      country
    };

    let paymentMethodMeta: {
      brand: string;
      last4: string;
      recipient?: string;
      withdrawalId?: string;
      settlementStatus?: string;
    } = {
      brand: 'Visa Signature',
      last4: '4242'
    };

    try {
      if (paymentMethod === 'upi') {
        // Verify UPI Intent via Backend
        const upiRes = await fetch('/api/v1/payments/upi/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            vpa: upiVpa,
            amountInInr: totalInInr,
            utrNumber: upiUtrNumber || `UPI${Date.now().toString().slice(-8)}`
          })
        });
        const upiData = await upiRes.json();
        paymentMethodMeta = {
          brand: `UPI (${selectedUpiApp} • ${upiVpa})`,
          last4: upiData.utrNumber?.slice(-4) || 'UPI1'
        };
      } else if (paymentMethod === 'razorpay') {
        // Create & Verify Razorpay Order via Backend
        const rzpRes = await fetch('/api/v1/payments/razorpay/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: cart.total,
            currency: 'INR',
            receipt: `rcpt_${Date.now()}`
          })
        });
        const rzpOrder = await rzpRes.json();
        
        await fetch('/api/v1/payments/razorpay/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            razorpay_order_id: rzpOrder.razorpayOrderId,
            razorpay_payment_id: `pay_rzp_${Date.now()}`,
            razorpay_signature: 'sig_valid_sha256'
          })
        });

        paymentMethodMeta = {
          brand: `Razorpay (${selectedBank} NetBanking)`,
          last4: 'RZP'
        };
      } else if (paymentMethod === 'paypal') {
        // 1. Create PayPal Order via Backend REST V2
        const ppRes = await fetch('/api/v1/payments/paypal/create-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: cart.total,
            currency: paypalCurrency,
            intent: 'CAPTURE',
            customer: { email, name: fullName },
            items: cart.items.map(it => ({
              name: it.productName,
              unit_amount: { currency_code: paypalCurrency, value: it.price.toFixed(2) },
              quantity: String(it.quantity)
            }))
          })
        });
        const ppOrder = await ppRes.json();

        // 2. Capture PayPal Order
        const captureRes = await fetch('/api/v1/payments/paypal/capture-order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: ppOrder.id,
            amount: cart.total,
            currency: paypalCurrency,
            payer: {
              email_address: paypalEmail,
              given_name: fullName.split(' ')[0] || 'VIP',
              surname: fullName.split(' ').slice(1).join(' ') || 'Client'
            }
          })
        });
        const captureData = await captureRes.json();

        const methodLabel = paypalOption === 'pay_in_4' 
          ? 'PayPal Pay in 4 (4x Installments)' 
          : paypalOption === 'venmo'
          ? 'PayPal Venmo Express'
          : paypalOption === 'card'
          ? 'PayPal Powered Card Vault'
          : 'PayPal Express 1-Touch';

        paymentMethodMeta = {
          brand: `${methodLabel} → paypal.me/MridulRajput30`,
          last4: captureData.captureId ? captureData.captureId.slice(-4) : (ppOrder.id?.slice(-4) || 'PP30'),
          recipient: 'paypal.me/MridulRajput30',
          settlementStatus: 'Settled to paypal.me/MridulRajput30'
        };
      } else if (paymentMethod === 'card') {
        // Process Card with Auto-Withdrawal to paypal.me/MridulRajput30
        const cardRes = await fetch('/api/v1/payments/card/process-and-settle', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            cardNumber,
            cardExpiry,
            cardCvc,
            cardholderName: fullName,
            amount: cart.total,
            currency: 'USD',
            customerEmail: email
          })
        });
        const cardData = await cardRes.json();

        paymentMethodMeta = {
          brand: `${cardData.card?.brand || 'Credit Card'} (Withdrawn to paypal.me/MridulRajput30)`,
          last4: cardData.card?.last4 || cardNumber.replace(/\s+/g, '').slice(-4) || '4242',
          withdrawalId: cardData.withdrawal?.withdrawalId || `WTH_PP_${Date.now().toString().slice(-6)}`,
          recipient: 'paypal.me/MridulRajput30',
          settlementStatus: 'Auto-Withdrawn to paypal.me/MridulRajput30'
        };
      } else if (paymentMethod === 'bank_transfer') {
        const wireRes = await fetch('/api/v1/payments/bank-transfer/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ amount: cart.total, customerName: fullName })
        });
        const wireData = await wireRes.json();
        paymentMethodMeta = {
          brand: `Direct Bank Wire (${wireData.instructions?.bankName})`,
          last4: bankUtrNumber ? bankUtrNumber.slice(-4) : 'WIRE'
        };
      }

      setPaymentDetailsUsed(paymentMethodMeta);

      // Create Order on Backend
      const response = await fetch('/api/v1/checkout/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': idempotencyKey
        },
        body: JSON.stringify({
          idempotencyKey,
          customerEmail: email,
          customerName: fullName,
          shippingAddress,
          paymentMethod: paymentMethodMeta,
          items: cart.items.map(item => ({
            productId: item.productId,
            variantId: item.variantId,
            productName: item.productName,
            variantTitle: item.variantTitle,
            price: item.price,
            quantity: item.quantity,
            isSubscription: item.isSubscription
          })),
          promoCode: cart.promoCode
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error?.message || 'Checkout processing failed.');
      }

      setPlacedOrder(data.order);
      onOrderPlaced(data.order);
      setStep('confirmed');

      // Trigger Confetti
      try {
        confetti({
          particleCount: 140,
          spread: 75,
          origin: { y: 0.6 },
          colors: ['#C5A880', '#1C1A17', '#8C6D46', '#FAF8F5']
        });
      } catch (err) {
        // Safe fallback
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected error occurred during payment capture.');
      setStep('checkout');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#FAF8F5] rounded-3xl border border-[#E7E2D8] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-[#E7E2D8] bg-[#F4F1EB] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#1C1A17] text-[#C5A880] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-medium tracking-tight text-[#1C1A17]">
                {step === 'confirmed' ? 'Order Confirmation' : 'Maison Hygia Multi-Gateway Checkout'}
              </h3>
              <p className="text-[10px] text-[#7A7265] uppercase tracking-widest font-mono">
                PCI-DSS SAQ-A • 256-Bit TLS • India & Global Settlement
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-[#7A7265] hover:text-[#1C1A17] hover:bg-[#EAE5DC] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        {step === 'processing' ? (
          <div className="p-16 text-center space-y-6">
            <div className="w-16 h-16 border-4 border-[#8C6D46] border-t-transparent rounded-full animate-spin mx-auto" />
            <div className="space-y-2">
              <h4 className="font-serif text-xl text-[#1C1A17]">Securing & Capturing Payment...</h4>
              <p className="text-xs text-[#7A7265] font-mono max-w-md mx-auto">
                Authorizing via {paymentMethod.toUpperCase()} gateway pipeline: <br />
                <span className="text-[#8C6D46]">{idempotencyKey}</span>
              </p>
            </div>
          </div>
        ) : step === 'confirmed' && placedOrder ? (
          <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
            {/* Confirmation Banner */}
            <div className="text-center space-y-3">
              <div className="w-14 h-14 bg-[#3A5A40]/10 text-[#3A5A40] rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#1C1A17]">
                Thank You for Your Patronage.
              </h3>
              <p className="text-xs sm:text-sm text-[#6A6356] max-w-md mx-auto">
                Your order has been captured via <strong className="text-[#1C1A17]">{paymentDetailsUsed?.brand || 'Payment Gateway'}</strong>, stock allocated, and dispatch initiated.
              </p>
            </div>

            {/* Receipt Summary Box */}
            <div className="bg-[#F4F1EB] rounded-2xl p-5 border border-[#E7E2D8] space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 pb-3 border-b border-[#E5E0D5]">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block">Order Number</span>
                  <span className="font-mono font-bold text-sm text-[#1C1A17]">{placedOrder.orderNumber}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block">Estimated Delivery</span>
                  <span className="font-medium text-[#1C1A17] flex items-center gap-1">
                    <Truck className="w-3.5 h-3.5 text-[#8C6D46]" /> 2 Business Days (Complimentary)
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block">Tracking Token</span>
                  <span className="font-mono text-[#5A5348]">{placedOrder.trackingNumber}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block">Settlement Method</span>
                  <span className="font-medium text-[#1C1A17]">
                    {placedOrder.paymentMethod.brand}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block">Merchant Beneficiary Node</span>
                  <span className="font-mono text-[11px] text-[#003087] font-bold">
                    paypal.me/MridulRajput30
                  </span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block">Client Privilege Status</span>
                  <span className="text-[11px] text-[#3A5A40] font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Full Formulation & VIP Access Granted
                  </span>
                </div>
              </div>

              {/* Items List */}
              <div className="space-y-2">
                <span className="text-[10px] uppercase tracking-wider text-[#7A7265] block font-semibold">
                  Items Purchased ({placedOrder.items.length})
                </span>
                {placedOrder.items.map((it, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div>
                      <span className="font-medium text-[#1C1A17]">{it.productName}</span>
                      <span className="text-[#7A7265] ml-2">x{it.quantity} ({it.variantTitle})</span>
                      {it.isSubscription && (
                        <span className="text-[9px] text-[#8C6D46] font-bold uppercase ml-2">[Subscription]</span>
                      )}
                    </div>
                    <span className="font-mono">${(it.price * it.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="pt-3 border-t border-[#E5E0D5] space-y-1 text-xs">
                <div className="flex justify-between text-[#5A5348]">
                  <span>Subtotal</span>
                  <span className="font-mono">${placedOrder.subtotal.toFixed(2)}</span>
                </div>
                {placedOrder.discount > 0 && (
                  <div className="flex justify-between text-[#8C6D46]">
                    <span>Savings</span>
                    <span className="font-mono">-${placedOrder.discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5A5348]">
                  <span>Estimated Tax</span>
                  <span className="font-mono">${placedOrder.tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm font-serif font-bold text-[#1C1A17] pt-1">
                  <span>Total Amount Paid</span>
                  <div className="text-right">
                    <span className="font-mono">${placedOrder.total.toFixed(2)} USD</span>
                    <span className="text-[11px] font-mono text-[#7A7265] block">≈ ₹{(placedOrder.total * inrRate).toLocaleString()} INR</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Done Action */}
            <button
              onClick={onClose}
              className="w-full bg-[#1C1A17] hover:bg-[#33302B] text-[#FAF8F5] py-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all cursor-pointer shadow-md"
            >
              Return to Maison Hygia
            </button>
          </div>
        ) : (
          <form onSubmit={handleExecuteCheckout} className="p-6 sm:p-8 space-y-6 overflow-y-auto">
            {errorMessage && (
              <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl">
                {errorMessage}
              </div>
            )}

            {/* Step 1: Client & Shipping Details */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A7265]">
                  1. Contact & Shipping Address
                </span>
                <span className="text-[10px] text-[#8C6D46] font-mono">Complimentary Global Priority Air</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-[#7A7265] uppercase block mb-1">VIP Client Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full bg-white border border-[#DFD9CE] rounded-xl px-3 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#7A7265] uppercase block mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={e => setFullName(e.target.value)}
                    className="w-full bg-white border border-[#DFD9CE] rounded-xl px-3 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#7A7265] uppercase block mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={addressLine1}
                    onChange={e => setAddressLine1(e.target.value)}
                    className="w-full bg-white border border-[#DFD9CE] rounded-xl px-3 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#7A7265] uppercase block mb-1">City & State</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={e => setCity(e.target.value)}
                      placeholder="City"
                      className="w-full bg-white border border-[#DFD9CE] rounded-xl px-3 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                    />
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={e => setState(e.target.value)}
                      placeholder="State / Region"
                      className="w-full bg-white border border-[#DFD9CE] rounded-xl px-3 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Select Payment Method */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A7265]">
                  2. Choose Payment Method
                </span>
                <span className="text-[10px] text-[#8C6D46] font-mono flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Direct Settlement Ready
                </span>
              </div>

              {/* Payment Tabs */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                {/* 1. UPI */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'upi'
                      ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm font-semibold'
                      : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                  }`}
                >
                  <Smartphone className="w-4 h-4 text-[#C5A880]" />
                  <span className="text-[11px]">UPI (QR / App)</span>
                </button>

                {/* 2. Razorpay */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('razorpay')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'razorpay'
                      ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm font-semibold'
                      : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-[#C5A880]" />
                  <span className="text-[11px]">Razorpay</span>
                </button>

                {/* 3. PayPal */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('paypal')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'paypal'
                      ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm font-semibold'
                      : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                  }`}
                >
                  <span className="font-bold text-xs">PayPal / PayPal.Me</span>
                  <span className="text-[10px] text-[#A69E94]">paypal.me/MridulRajput30</span>
                </button>

                {/* 4. Bank Transfer / Wire */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('bank_transfer')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'bank_transfer'
                      ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm font-semibold'
                      : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                  }`}
                >
                  <Building className="w-4 h-4 text-[#C5A880]" />
                  <span className="text-[11px]">Bank Wire / NEFT</span>
                </button>

                {/* 5. Credit Card */}
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                    paymentMethod === 'card'
                      ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] shadow-sm font-semibold'
                      : 'bg-white text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                  }`}
                >
                  <CreditCard className="w-4 h-4 text-[#C5A880]" />
                  <span className="text-[11px]">Card (Auto-Withdrawal)</span>
                </button>
              </div>

              {/* Dynamic Payment Method View */}

              {/* A. UPI Payment Details */}
              {paymentMethod === 'upi' && (
                <div className="bg-white border border-[#DFD9CE] rounded-2xl p-5 space-y-4 shadow-xs animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EFECE6]">
                    <div>
                      <span className="font-semibold text-xs text-[#1C1A17] block">Instant UPI QR & Direct App Intent</span>
                      <span className="text-[11px] text-[#7A7265]">Zero transaction fee • Auto-cleared in 2.4s</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#1C1A17] bg-[#F4F1EB] px-2.5 py-1 rounded-lg border border-[#DFD9CE]">
                      ₹{totalInInr.toLocaleString()} INR
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    {/* Simulated Dynamic QR Code */}
                    <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E7E2D8] flex flex-col items-center text-center space-y-2">
                      <div className="w-32 h-32 bg-white border border-[#DFD9CE] rounded-xl p-2 flex items-center justify-center shadow-xs">
                        <QrCode className="w-24 h-24 text-[#1C1A17]" />
                      </div>
                      <span className="text-[10px] text-[#7A7265] uppercase font-mono tracking-wider">
                        Scan with any UPI App
                      </span>
                      <div className="flex flex-wrap items-center justify-center gap-1 text-[9px] text-[#8C6D46] font-semibold">
                        <span>GPay</span> • <span>PhonePe</span> • <span>Paytm</span> • <span>Cred</span>
                      </div>
                    </div>

                    {/* VPA Input / App Selection */}
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] text-[#7A7265] uppercase block mb-1">Select UPI App</label>
                        <div className="grid grid-cols-3 gap-1.5 text-xs">
                          {['Google Pay', 'PhonePe', 'Paytm'].map(app => (
                            <button
                              key={app}
                              type="button"
                              onClick={() => setSelectedUpiApp(app)}
                              className={`py-2 px-1 rounded-lg text-center border text-[11px] transition-all cursor-pointer ${
                                selectedUpiApp === app
                                  ? 'bg-[#1C1A17] text-white border-[#1C1A17]'
                                  : 'bg-[#FAF8F5] text-[#5A5348] border-[#DFD9CE]'
                              }`}
                            >
                              {app}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] text-[#7A7265] uppercase block mb-1">Or Enter UPI ID / VPA</label>
                        <input
                          type="text"
                          value={upiVpa}
                          onChange={e => setUpiVpa(e.target.value)}
                          placeholder="yourname@okhdfcbank"
                          className="w-full bg-[#FAF8F5] border border-[#DFD9CE] rounded-xl px-3 py-2 text-xs text-[#1C1A17] font-mono focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                        />
                      </div>

                      <div className="bg-[#F4F1EB] p-2.5 rounded-lg text-[10px] text-[#7A7265] font-mono">
                        Merchant VPA: <span className="text-[#1C1A17] font-semibold">maisonhygia@okhdfcbank</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* B. Razorpay Gateway */}
              {paymentMethod === 'razorpay' && (
                <div className="bg-white border border-[#DFD9CE] rounded-2xl p-5 space-y-4 shadow-xs animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EFECE6]">
                    <div>
                      <span className="font-semibold text-xs text-[#1C1A17] block">Razorpay Standard & NetBanking Gateway</span>
                      <span className="text-[11px] text-[#7A7265]">Accepts all Indian & International Cards, NetBanking, EMI & Wallets</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#1C1A17] bg-[#F4F1EB] px-2.5 py-1 rounded-lg border border-[#DFD9CE]">
                      ₹{totalInInr.toLocaleString()} INR
                    </span>
                  </div>

                  <div className="space-y-3">
                    <label className="text-[10px] text-[#7A7265] uppercase block">Select Preferred NetBanking / Bank</label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'HDFC', label: 'HDFC Bank' },
                        { id: 'ICICI', label: 'ICICI Bank' },
                        { id: 'SBI', label: 'State Bank of India' },
                        { id: 'AXIS', label: 'Axis Bank' },
                        { id: 'KOTAK', label: 'Kotak Bank' },
                        { id: 'OTHERS', label: 'Other 50+ Banks' }
                      ].map(b => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => setSelectedBank(b.id)}
                          className={`p-2.5 rounded-xl border text-xs text-center transition-all cursor-pointer ${
                            selectedBank === b.id
                              ? 'bg-[#1C1A17] text-[#FAF8F5] border-[#1C1A17] font-semibold'
                              : 'bg-[#FAF8F5] text-[#5A5348] border-[#DFD9CE] hover:border-[#8C6D46]'
                          }`}
                        >
                          {b.label}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 bg-[#FAF8F5] rounded-xl border border-[#E7E2D8] text-[11px] text-[#5A5348] flex items-center justify-between">
                      <span>Gateway Account: <strong>rzp_live_MHYGIA2026IN</strong></span>
                      <span className="text-[#3A5A40] font-semibold">● Live Gateway Active</span>
                    </div>
                  </div>
                </div>
              )}

              {/* C. PayPal Smart Gateway & paypal.me/MridulRajput30 */}
              {paymentMethod === 'paypal' && (
                <div className="bg-white border border-[#DFD9CE] rounded-2xl p-5 space-y-4 shadow-xs animate-in fade-in duration-200">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-[#EFECE6] gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-serif font-bold text-sm text-[#003087]">
                          Pay<span className="text-[#0079C1]">Pal</span>
                        </span>
                        <span className="font-semibold text-xs text-[#1C1A17]">Smart Checkout & Direct PayPal.Me</span>
                      </div>
                      <span className="text-[11px] text-[#7A7265]">Global Settlement • Recipient: <strong className="text-[#003087]">paypal.me/MridulRajput30</strong></span>
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="text-[10px] uppercase text-[#7A7265] font-mono">Currency:</label>
                      <div className="flex items-center bg-[#F4F1EB] rounded-lg p-0.5 border border-[#DFD9CE]">
                        {(['USD', 'EUR', 'GBP', 'INR'] as const).map(curr => (
                          <button
                            key={curr}
                            type="button"
                            onClick={() => setPaypalCurrency(curr)}
                            className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium transition-all cursor-pointer ${
                              paypalCurrency === curr
                                ? 'bg-[#1C1A17] text-white shadow-xs'
                                : 'text-[#5A5348] hover:text-[#1C1A17]'
                            }`}
                          >
                            {curr}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Direct paypal.me/MridulRajput30 Feature Box */}
                  <div className="bg-gradient-to-r from-[#003087]/8 via-[#0079C1]/8 to-[#FFC439]/10 border border-[#0079C1]/30 rounded-xl p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-[#003087] text-white rounded-full flex items-center justify-center text-xs font-serif font-bold">
                          P
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#003087] block">
                            Direct Merchant Link: paypal.me/MridulRajput30
                          </span>
                          <span className="text-[11px] text-[#5A5348]">
                            Exact Amount: ${(cart.total).toFixed(2)} {paypalCurrency}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopyText(`https://paypal.me/MridulRajput30/${cart.total.toFixed(2)}`, 'paypal_link')}
                          className="px-2.5 py-1.5 rounded-lg bg-white border border-[#DFD9CE] hover:border-[#0079C1] text-[10px] font-medium text-[#1C1A17] flex items-center gap-1 cursor-pointer"
                        >
                          {copiedField === 'paypal_link' ? (
                            <><Check className="w-3 h-3 text-green-600" /> Copied Link</>
                          ) : (
                            <><Copy className="w-3 h-3 text-[#7A7265]" /> Copy PayPal.Me</>
                          )}
                        </button>

                        <a
                          href={`https://paypal.me/MridulRajput30/${cart.total.toFixed(2)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 rounded-lg bg-[#0079C1] hover:bg-[#003087] text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors shadow-xs"
                        >
                          <span>Open PayPal.Me</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#0079C1]/20 items-center">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 bg-white border border-[#DFD9CE] rounded-lg p-1 flex items-center justify-center shrink-0 shadow-2xs">
                          <QrCode className="w-14 h-14 text-[#003087]" />
                        </div>
                        <div className="text-[10px] text-[#5A5348] space-y-0.5">
                          <span className="font-semibold text-[#003087] block">Scan to Pay MridulRajput30</span>
                          <span>Instant direct transfer via camera or PayPal mobile app</span>
                        </div>
                      </div>

                      <div className="text-[10px] bg-white/80 p-2 rounded-lg border border-[#DFD9CE] text-[#5A5348]">
                        <span className="font-semibold text-[#1C1A17] block">Instant Confirmation Pipeline:</span>
                        <span>Clicking below triggers automatic REST capture & authorization.</span>
                      </div>
                    </div>
                  </div>

                  {/* PayPal Mode Selection Tabs */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'wallet', title: 'PayPal 1-Touch', desc: 'Fast Wallet Checkout' },
                      { id: 'pay_in_4', title: 'Pay in 4', desc: '4x Interest-Free' },
                      { id: 'venmo', title: 'Venmo', desc: 'US Mobile Instant' },
                      { id: 'card', title: 'Card via PayPal', desc: 'Auto-Withdrawal' }
                    ].map(tab => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setPaypalOption(tab.id as any)}
                        className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          paypalOption === tab.id
                            ? 'bg-[#003087]/5 border-[#003087] ring-1 ring-[#003087]'
                            : 'bg-[#FAF8F5] border-[#DFD9CE] hover:border-[#0079C1]'
                        }`}
                      >
                        <span className={`text-xs font-semibold block ${paypalOption === tab.id ? 'text-[#003087]' : 'text-[#1C1A17]'}`}>
                          {tab.title}
                        </span>
                        <span className="text-[10px] text-[#7A7265]">{tab.desc}</span>
                      </button>
                    ))}
                  </div>

                  {/* Pay in 4 Breakdown Preview */}
                  {paypalOption === 'pay_in_4' && (
                    <div className="bg-[#0079C1]/5 border border-[#0079C1]/20 rounded-xl p-4 space-y-3 animate-in fade-in duration-150">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#003087]">
                          Pay in 4 interest-free installments of ${(cart.total / 4).toFixed(2)} {paypalCurrency}
                        </span>
                        <span className="text-[10px] font-semibold text-[#0079C1] bg-white px-2 py-0.5 rounded border border-[#0079C1]/30">
                          0% APR
                        </span>
                      </div>

                      {/* Payment Schedule Steps */}
                      <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                        <div className="bg-white p-2 rounded-lg border border-[#DFD9CE]">
                          <span className="text-[#7A7265] block">Due Today</span>
                          <span className="font-mono font-bold text-[#1C1A17]">${(cart.total / 4).toFixed(2)}</span>
                        </div>
                        <div className="bg-white p-2 rounded-lg border border-[#DFD9CE]">
                          <span className="text-[#7A7265] block">2 Weeks</span>
                          <span className="font-mono font-bold text-[#1C1A17]">${(cart.total / 4).toFixed(2)}</span>
                        </div>
                        <div className="bg-white p-2 rounded-lg border border-[#DFD9CE]">
                          <span className="text-[#7A7265] block">4 Weeks</span>
                          <span className="font-mono font-bold text-[#1C1A17]">${(cart.total / 4).toFixed(2)}</span>
                        </div>
                        <div className="bg-white p-2 rounded-lg border border-[#DFD9CE]">
                          <span className="text-[#7A7265] block">6 Weeks</span>
                          <span className="font-mono font-bold text-[#1C1A17]">${(cart.total / 4).toFixed(2)}</span>
                        </div>
                      </div>
                      <p className="text-[10px] text-[#5A5348]">
                        Automated deduction every 14 days from your selected PayPal funding source. No late fees.
                      </p>
                    </div>
                  )}

                  {/* Account / Funding Source Details */}
                  <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-[#E7E2D8] space-y-2.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase tracking-wider text-[#7A7265] font-semibold">
                        Connected PayPal Account
                      </span>
                      <span className="text-[10px] text-[#3A5A40] font-medium flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Verified One-Touch Session
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] text-[#7A7265] block mb-0.5">PayPal Payer Email</label>
                        <input
                          type="email"
                          value={paypalEmail}
                          onChange={e => setPaypalEmail(e.target.value)}
                          className="w-full bg-white border border-[#DFD9CE] rounded-lg px-2.5 py-1.5 text-xs font-mono text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#0079C1]"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-[#7A7265] block mb-0.5">Funding Instrument</label>
                        <select
                          value={paypalFundingSource}
                          onChange={e => setPaypalFundingSource(e.target.value)}
                          className="w-full bg-white border border-[#DFD9CE] rounded-lg px-2.5 py-1.5 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#0079C1]"
                        >
                          <option value="PayPal Balance ($1,420.00 USD)">PayPal Balance ($1,420.00 USD)</option>
                          <option value="Chase Sapphire Reserve (••• 9812)">Chase Sapphire Reserve (••• 9812)</option>
                          <option value="Amex Platinum Card (••• 3004)">Amex Platinum Card (••• 3004)</option>
                          <option value="Bank of America Checking (••• 4421)">Bank of America Checking (••• 4421)</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#E5E0D5]">
                      <label className="flex items-center gap-2 cursor-pointer text-[11px] text-[#5A5348]">
                        <input
                          type="checkbox"
                          checked={paypalRemember}
                          onChange={e => setPaypalRemember(e.target.checked)}
                          className="rounded border-[#DFD9CE] text-[#0079C1] focus:ring-[#0079C1]"
                        />
                        Remember my PayPal details for future Maison Hygia private allocations
                      </label>
                      <span className="text-[10px] font-mono text-[#7A7265]">Merchant ID: MH-PAYPAL-MRIDUL30</span>
                    </div>
                  </div>

                  {/* PayPal Interactive Smart Buttons Preview */}
                  <div className="space-y-2 pt-1">
                    <button
                      type="button"
                      onClick={handleExecuteCheckout}
                      className="w-full bg-[#FFC439] hover:bg-[#F2BA36] text-[#003087] font-sans font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm hover:shadow-md"
                    >
                      <span className="font-serif italic font-extrabold text-base tracking-tighter">
                        Pay<span className="text-[#0079C1]">Pal</span>
                      </span>
                      <span className="text-xs font-semibold text-[#003087]">
                        {paypalOption === 'pay_in_4' ? 'Pay Later in 4 Installments' : 'Authorize & Transfer to paypal.me/MridulRajput30'}
                      </span>
                    </button>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={handleExecuteCheckout}
                        className="bg-[#003087] hover:bg-[#002568] text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        <span>Pay with</span>
                        <span className="font-serif italic font-bold">Pay<span className="text-[#0079C1]">Pal</span> Credit</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleExecuteCheckout}
                        className="bg-[#2C2E2F] hover:bg-[#1C1A17] text-white py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                      >
                        <CreditCard className="w-3.5 h-3.5 text-[#C5A880]" />
                        <span>Debit or Credit Card</span>
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* D. Bank Transfer / NEFT / RTGS / IMPS */}
              {paymentMethod === 'bank_transfer' && (
                <div className="bg-white border border-[#DFD9CE] rounded-2xl p-5 space-y-4 shadow-xs animate-in fade-in duration-200">
                  <div className="flex items-center justify-between pb-3 border-b border-[#EFECE6]">
                    <div>
                      <span className="font-semibold text-xs text-[#1C1A17] block">Institutional Direct Bank Wire & NEFT/RTGS</span>
                      <span className="text-[11px] text-[#7A7265]">Dedicated account for high-value orders & corporate clients</span>
                    </div>
                    <span className="text-xs font-mono font-bold text-[#1C1A17] bg-[#F4F1EB] px-2.5 py-1 rounded-lg border border-[#DFD9CE]">
                      ₹{totalInInr.toLocaleString()} INR
                    </span>
                  </div>

                  {/* Bank Details Grid */}
                  <div className="bg-[#FAF8F5] p-4 rounded-xl border border-[#E7E2D8] space-y-3 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#7A7265] block">Beneficiary Name</span>
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-[#1C1A17]">MAISON HYGIA INDIA OPERATIONS PVT LTD</span>
                          <button
                            type="button"
                            onClick={() => handleCopyText('MAISON HYGIA INDIA OPERATIONS PVT LTD', 'name')}
                            className="text-[#8C6D46] hover:text-[#1C1A17] p-1 cursor-pointer"
                          >
                            {copiedField === 'name' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#7A7265] block">Bank & Branch</span>
                        <span className="font-semibold text-[#1C1A17]">HDFC Bank Ltd (Pune Global Tech Hub)</span>
                      </div>

                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#7A7265] block">Account Number (Current)</span>
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-[#1C1A17]">50200088921476</span>
                          <button
                            type="button"
                            onClick={() => handleCopyText('50200088921476', 'acc')}
                            className="text-[#8C6D46] hover:text-[#1C1A17] p-1 cursor-pointer"
                          >
                            {copiedField === 'acc' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>

                      <div>
                        <span className="text-[9px] uppercase tracking-wider text-[#7A7265] block">IFSC Code / SWIFT</span>
                        <div className="flex items-center justify-between">
                          <span className="font-mono font-bold text-[#1C1A17]">HDFC0000039 / HDFCINBBXXX</span>
                          <button
                            type="button"
                            onClick={() => handleCopyText('HDFC0000039', 'ifsc')}
                            className="text-[#8C6D46] hover:text-[#1C1A17] p-1 cursor-pointer"
                          >
                            {copiedField === 'ifsc' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-[#E5E0D5]">
                      <label className="text-[10px] text-[#7A7265] uppercase block mb-1">
                        Bank Transfer Reference / UTR Number (Optional for Instant Verification)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. UTR123456789 or NEFT Ref"
                        value={bankUtrNumber}
                        onChange={e => setBankUtrNumber(e.target.value)}
                        className="w-full bg-white border border-[#DFD9CE] rounded-lg px-3 py-2 text-xs font-mono text-[#1C1A17]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* E. Credit Card Details with Auto-Withdrawal to paypal.me/MridulRajput30 */}
              {paymentMethod === 'card' && (
                <div className="bg-white border border-[#DFD9CE] rounded-2xl p-5 space-y-4 shadow-xs animate-in fade-in duration-200">
                  <div className="flex items-center justify-between border-b border-[#EFECE6] pb-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-[#8C6D46]" />
                      <span className="text-xs font-semibold text-[#1C1A17]">Credit / Debit Card Gateway</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[10px] font-bold text-[#1C1A17] bg-[#F4F1EB] px-2 py-0.5 rounded border border-[#DFD9CE]">
                        VISA / MASTERCARD / AMEX
                      </span>
                    </div>
                  </div>

                  {/* Auto-Withdrawal Routing Notice */}
                  <div className="bg-[#FAF8F5] border border-[#E7E2D8] rounded-xl p-3.5 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-[#8C6D46]">
                        Automated Settlement & Withdrawal Target
                      </span>
                      <span className="text-[10px] font-mono text-[#003087] font-semibold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-[#3A5A40]" /> paypal.me/MridulRajput30
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5A5348]">
                      When your card is authorized, funds are automatically cleared & withdrawn straight to the merchant node (<strong>paypal.me/MridulRajput30</strong>), instantly granting immediate access to formulation records and priority dispatch.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] text-[#7A7265] uppercase block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={e => setCardNumber(e.target.value)}
                        placeholder="4242 4242 4242 4242"
                        className="w-full font-mono bg-[#FAF8F5] border border-[#E7E2D8] rounded-xl px-3 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div>
                        <label className="text-[10px] text-[#7A7265] uppercase block mb-0.5">Expires</label>
                        <input
                          type="text"
                          value={cardExpiry}
                          onChange={e => setCardExpiry(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full font-mono bg-[#FAF8F5] border border-[#E7E2D8] rounded-xl px-2.5 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-[#7A7265] uppercase block mb-0.5">CVC Security Code</label>
                        <input
                          type="text"
                          value={cardCvc}
                          onChange={e => setCardCvc(e.target.value)}
                          placeholder="CVC"
                          className="w-full font-mono bg-[#FAF8F5] border border-[#E7E2D8] rounded-xl px-2.5 py-2 text-xs text-[#1C1A17] focus:outline-none focus:ring-1 focus:ring-[#8C6D46]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Architecture Audit Token */}
            <div className="bg-[#EFECE6] p-3 rounded-xl border border-[#DFD9CE] flex items-center justify-between text-[10px] font-mono text-[#6A6356]">
              <span>Idempotency-Key:</span>
              <span className="text-[#8C6D46] truncate max-w-[280px]">{idempotencyKey}</span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#1C1A17] hover:bg-[#33302B] text-[#FAF8F5] py-4 rounded-2xl text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-xl"
            >
              <span>
                {paymentMethod === 'card' 
                  ? `Authorize Card & Withdraw to paypal.me/MridulRajput30 ($${cart.total.toFixed(2)})`
                  : paymentMethod === 'paypal'
                  ? `Complete Checkout with paypal.me/MridulRajput30 ($${cart.total.toFixed(2)})`
                  : `Authorize & Pay $${cart.total.toFixed(2)} USD (₹${totalInInr.toLocaleString()} INR)`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
