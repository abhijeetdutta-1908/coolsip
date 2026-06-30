import { useParams, Link } from 'react-router-dom';
import { products } from '../data';
import { useState } from 'react';
import { Star, Truck, ChevronDown, Check } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedCapacity, setSelectedCapacity] = useState(product.capacity[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'features' | 'shipping'>('features');

  // Hardcoded color map for demo
  const colorMap: Record<string, string> = {
    'Deep Crimson': 'bg-[#911f27]',
    'Desert Sand': 'bg-[#d8c3a5]',
    'Charcoal Night': 'bg-[#333333]',
    'Olive Green': 'bg-[#556b2f]',
    'Obsidian Black': 'bg-[#111111]',
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] py-12 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="aspect-[4/5] bg-surface-dim rounded-2xl overflow-hidden relative">
            {product.badge && (
              <div className="absolute top-6 left-6 z-10 flex flex-col items-start gap-2">
                <span className="px-3 py-1 text-xs font-bold tracking-widest bg-surface/90 backdrop-blur text-primary border border-primary/10 rounded-full uppercase">
                  {product.badge}
                </span>
              </div>
            )}
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="aspect-square bg-surface-dim rounded-lg overflow-hidden border-2 border-transparent hover:border-primary/30 cursor-pointer transition-colors">
                <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100" />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{product.name}</h1>
          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl text-primary font-semibold">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-lg text-on-surface-variant line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <div className="flex items-center gap-2 mb-8">
            <div className="flex text-primary">
              {[1, 2, 3, 4, 5].map(i => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-semibold underline underline-offset-4">{product.reviews || 0} Reviews</span>
          </div>

          <p className="text-lg text-on-surface-variant mb-10">{product.description}</p>

          {/* Color Selection */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-sm tracking-widest uppercase">Color: {selectedColor}</span>
            </div>
            <div className="flex gap-4">
              {product.colors.map(color => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={cn(
                    "w-12 h-12 rounded-full border-2 transition-all",
                    selectedColor === color ? "border-primary scale-110" : "border-transparent scale-100 hover:scale-105",
                    colorMap[color] || "bg-gray-500"
                  )}
                  aria-label={`Select color ${color}`}
                />
              ))}
            </div>
          </div>

          {/* Capacity Selection */}
          <div className="mb-10">
            <div className="flex items-center justify-between mb-4">
              <span className="font-semibold text-sm tracking-widest uppercase">Capacity</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.capacity.map(cap => (
                <button
                  key={cap}
                  onClick={() => setSelectedCapacity(cap)}
                  className={cn(
                    "py-4 rounded border transition-all text-center",
                    selectedCapacity === cap 
                      ? "bg-surface-dim border-primary text-primary font-semibold shadow-inner" 
                      : "border-outline-variant/50 hover:border-outline text-on-surface-variant"
                  )}
                >
                  {cap}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <div className="mb-12">
            <div className="flex items-center gap-2 text-primary font-semibold text-sm mb-6 bg-surface-dim/50 p-4 rounded-lg">
              <Truck className="w-5 h-5" /> Ships within 24 hours to Mumbai area.
            </div>
            <div className="flex gap-4">
              <div className="flex items-center border border-outline-variant/50 rounded">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 hover:bg-surface-dim transition-colors"
                >-</button>
                <span className="w-12 text-center font-semibold">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 hover:bg-surface-dim transition-colors"
                >+</button>
              </div>
              <button className="flex-1 bg-primary-container text-surface font-bold text-lg rounded hover:bg-primary transition-colors">
                Add to Cart - ${(product.price * quantity).toFixed(2)}
              </button>
            </div>
          </div>

          {/* Accordions */}
          <div className="border-t border-outline-variant/30 pt-6">
            <div className="mb-4">
              <button 
                onClick={() => setActiveTab(activeTab === 'features' ? '' as any : 'features')}
                className="flex items-center justify-between w-full py-2 text-left font-semibold tracking-widest uppercase"
              >
                Features & Specs
                <ChevronDown className={cn("w-5 h-5 transition-transform", activeTab === 'features' && "rotate-180")} />
              </button>
              {activeTab === 'features' && (
                <ul className="pt-4 pb-6 space-y-3 text-on-surface-variant">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex gap-3">
                      <Check className="w-5 h-5 text-primary shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="border-t border-outline-variant/30 mb-4 pt-4">
              <button 
                onClick={() => setActiveTab(activeTab === 'shipping' ? '' as any : 'shipping')}
                className="flex items-center justify-between w-full py-2 text-left font-semibold tracking-widest uppercase"
              >
                Shipping & Returns
                <ChevronDown className={cn("w-5 h-5 transition-transform", activeTab === 'shipping' && "rotate-180")} />
              </button>
              {activeTab === 'shipping' && (
                <div className="pt-4 pb-6 text-on-surface-variant text-sm space-y-4">
                  <p>Free standard shipping on all orders over $75.</p>
                  <p>Returns accepted within 30 days of delivery for unused products in original packaging.</p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
