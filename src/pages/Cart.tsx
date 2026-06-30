import { Link } from 'react-router-dom';
import { X, Lock, Leaf } from 'lucide-react';
import { products } from '../data';
import { useState } from 'react';

export default function Cart() {
  const [items, setItems] = useState([
    {
      id: 'c1',
      product: products[0],
      quantity: 2,
      color: 'Deep Crimson',
      capacity: '32oz'
    },
    {
      id: 'c2',
      product: {
        id: 'acc1',
        name: 'Sustainable Care Kit',
        price: 24.00,
        image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=800',
        colors: [], capacity: [], features: [], description: ''
      },
      quantity: 1,
      color: 'Wood / Natural Bristle',
      capacity: ''
    }
  ]);

  const subtotal = items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = 8.00;
  const tax = subtotal * 0.065;
  const total = subtotal + shipping + tax;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] py-16">
      <h1 className="text-4xl lg:text-5xl font-bold mb-8">Your Cart</h1>
      
      <div className="bg-surface-dim/40 p-4 rounded-lg mb-12 border border-surface-dim flex items-center gap-4">
        <div className="flex-1">
          <p className="text-sm font-semibold mb-2">You're <span className="text-primary">$15.00</span> away from free shipping.</p>
          <div className="h-2 bg-surface-dim rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[80%] rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          {items.map(item => (
            <div key={item.id} className="group">
              <div className="aspect-[4/5] sm:aspect-[2/1] bg-surface-dim rounded-lg overflow-hidden mb-6">
                 <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-serif font-semibold mb-1">{item.product.name}</h3>
                  <p className="text-xs font-semibold tracking-widest uppercase text-on-surface-variant border border-outline-variant px-2 py-1 rounded inline-block mb-4">
                    {item.color} {item.capacity && `· ${item.capacity}`}
                  </p>
                  <div className="flex items-center border border-outline-variant/50 rounded inline-flex">
                    <button 
                      onClick={() => {
                        const newItems = [...items];
                        const idx = newItems.findIndex(i => i.id === item.id);
                        if (newItems[idx].quantity > 1) {
                          newItems[idx].quantity--;
                          setItems(newItems);
                        }
                      }}
                      className="px-4 py-2 hover:bg-surface-dim transition-colors"
                    >-</button>
                    <span className="w-8 text-center font-semibold text-sm">{item.quantity}</span>
                    <button 
                      onClick={() => {
                        const newItems = [...items];
                        const idx = newItems.findIndex(i => i.id === item.id);
                        newItems[idx].quantity++;
                        setItems(newItems);
                      }}
                      className="px-4 py-2 hover:bg-surface-dim transition-colors"
                    >+</button>
                  </div>
                </div>
                <div className="text-right flex flex-col items-end gap-2">
                  <button onClick={() => setItems(items.filter(i => i.id !== item.id))} className="p-2 -mr-2 text-on-surface-variant hover:text-primary transition-colors">
                    <X className="w-5 h-5" />
                  </button>
                  <div className="mt-auto">
                    {item.product.originalPrice && (
                       <span className="text-sm text-on-surface-variant line-through block">${item.product.originalPrice.toFixed(2)}</span>
                    )}
                    <span className="text-lg font-semibold text-primary">${item.product.price.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="bg-surface p-8 rounded-xl border border-outline-variant/30 sticky top-32 shadow-sm">
            <h2 className="text-2xl font-serif font-semibold mb-6 border-b border-outline-variant/30 pb-4">Order Summary</h2>
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Subtotal ({items.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Estimated Shipping</span>
                <span>${shipping.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-on-surface-variant">Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>
            <div className="border-t border-outline-variant/30 pt-6 mb-8 flex justify-between items-end">
              <span className="text-lg font-semibold">Total</span>
              <span className="text-3xl font-serif font-bold text-primary">${total.toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" className="w-full flex items-center justify-center gap-2 py-4 bg-primary-container text-surface font-semibold rounded hover:bg-primary transition-colors text-center shadow-lg shadow-primary/20 mb-4">
              <Lock className="w-4 h-4" /> Secure Checkout
            </Link>
            <p className="text-xs text-center text-on-surface-variant flex items-center justify-center gap-1">
              <Leaf className="w-3 h-3" /> Carbon neutral shipping included.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
