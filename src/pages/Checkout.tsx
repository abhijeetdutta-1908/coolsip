import { Lock, Truck, CreditCard, Banknote, QrCode } from 'lucide-react';
import { products } from '../data';
import { Link } from 'react-router-dom';

export default function Checkout() {
  const cartItems = [
    { product: products[0], qty: 1, color: 'Desert Sand' },
    { product: products[1], qty: 1, color: 'Charcoal' }
  ];

  return (
    <div className="bg-surface min-h-screen">
      <header className="py-6 border-b border-outline-variant/30 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] flex items-center justify-between">
          <Link to="/" className="font-serif text-2xl font-bold text-primary-container">
            CoolSip Bottle
          </Link>
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <Lock className="w-4 h-4" /> Secure Checkout
          </div>
        </div>
      </header>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] py-12">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-2">Complete your order</h1>
          <p className="text-on-surface-variant">Almost there. Please enter your details below.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-24">
          <div className="lg:col-span-3 space-y-12">
            {/* Shipping Details */}
            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm border border-outline-variant/30">
              <h2 className="text-2xl font-serif font-semibold mb-6 flex items-center gap-3 border-b border-outline-variant/30 pb-4">
                <Truck className="w-6 h-6 text-primary" /> Shipping Details
              </h2>
              
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold tracking-wide text-on-surface-variant">First Name</label>
                    <input type="text" defaultValue="Jane" className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold tracking-wide text-on-surface-variant">Last Name</label>
                    <input type="text" defaultValue="Doe" className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold tracking-wide text-on-surface-variant">Email Address</label>
                  <input type="email" defaultValue="jane.doe@example.com" className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold tracking-wide text-on-surface-variant">Street Address</label>
                  <input type="text" defaultValue="123 Wellness Ave, Apt 4B" className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold tracking-wide text-on-surface-variant">City</label>
                    <input type="text" defaultValue="Metropolis" className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold tracking-wide text-on-surface-variant">Pin Code</label>
                    <input type="text" defaultValue="10001" className="w-full bg-transparent border-b border-outline-variant py-2 focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
                <div className="pt-4 flex items-center gap-3">
                  <input type="checkbox" id="saveInfo" className="w-4 h-4 accent-primary" />
                  <label htmlFor="saveInfo" className="text-sm text-on-surface-variant cursor-pointer">Save this information for next time</label>
                </div>
              </form>
            </section>

            {/* Payment Method */}
            <section className="bg-surface-container-lowest p-6 sm:p-8 rounded-xl shadow-sm border border-outline-variant/30">
              <h2 className="text-2xl font-serif font-semibold mb-6 flex items-center gap-3 border-b border-outline-variant/30 pb-4">
                <CreditCard className="w-6 h-6 text-primary" /> Payment Method
              </h2>
              
              <div className="space-y-4">
                <label className="flex items-center justify-between p-4 border-2 border-primary bg-surface-dim/30 rounded-lg cursor-pointer">
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" defaultChecked className="w-4 h-4 accent-primary" />
                    <div>
                      <span className="block font-semibold">UPI</span>
                      <span className="text-xs text-on-surface-variant">Google Pay, PhonePe, Paytm</span>
                    </div>
                  </div>
                  <QrCode className="w-6 h-6 text-on-surface-variant" />
                </label>
                
                <label className="flex items-center justify-between p-4 border border-outline-variant/50 hover:border-primary/50 transition-colors rounded-lg cursor-pointer">
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" className="w-4 h-4 accent-primary" />
                    <div>
                      <span className="block font-semibold">Credit / Debit Card</span>
                      <span className="text-xs text-on-surface-variant">Visa, Mastercard, RuPay</span>
                    </div>
                  </div>
                  <CreditCard className="w-6 h-6 text-on-surface-variant" />
                </label>

                <label className="flex items-center justify-between p-4 border border-outline-variant/50 hover:border-primary/50 transition-colors rounded-lg cursor-pointer">
                  <div className="flex items-center gap-4">
                    <input type="radio" name="payment" className="w-4 h-4 accent-primary" />
                    <div>
                      <span className="block font-semibold">Cash on Delivery</span>
                      <span className="text-xs text-on-surface-variant">Pay at your doorstep</span>
                    </div>
                  </div>
                  <Banknote className="w-6 h-6 text-on-surface-variant" />
                </label>
              </div>
            </section>
            
            <div className="flex justify-end pt-4">
                <button className="px-12 py-4 bg-primary-container text-surface font-semibold rounded hover:bg-primary transition-colors shadow-lg shadow-primary/20 text-lg">
                    Place Order
                </button>
            </div>

          </div>

          <div className="lg:col-span-2">
            <div className="bg-surface-dim/50 p-6 sm:p-8 rounded-xl border border-outline-variant/30 sticky top-32">
              <h2 className="text-2xl font-serif font-semibold mb-6 border-b border-outline-variant/30 pb-4">Order Summary</h2>
              
              <div className="space-y-6 mb-8">
                {cartItems.map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="w-20 h-20 bg-background rounded-lg overflow-hidden border border-outline-variant/30 shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm mb-1">{item.product.name}</h4>
                      <p className="text-xs text-on-surface-variant">Color: {item.color}</p>
                      <p className="text-xs text-on-surface-variant">Qty: {item.qty}</p>
                    </div>
                    <span className="font-semibold text-sm">${(item.product.price * item.qty).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-4 text-sm mb-6 border-t border-outline-variant/30 pt-6">
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span>$83.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="text-xs text-on-surface-variant">Calculated at next step</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-on-surface-variant">Taxes</span>
                  <span>$6.64</span>
                </div>
              </div>
              
              <div className="border-t border-outline-variant/30 pt-6 flex justify-between items-end">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-serif font-bold text-primary">$89.64</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
