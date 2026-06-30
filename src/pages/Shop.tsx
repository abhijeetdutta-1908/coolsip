import { Link } from 'react-router-dom';
import { products } from '../data';
import { Filter } from 'lucide-react';

export default function Shop() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl lg:text-5xl font-bold mb-6">The Collection</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Discover our range of sustainably crafted, premium hydration vessels designed for the modern lifestyle.
        </p>
      </div>

      <div className="flex justify-between items-center mb-12 py-4 border-y border-outline-variant/30">
        <button className="flex items-center gap-2 text-sm font-semibold tracking-widest uppercase hover:text-primary transition-colors">
          <Filter className="w-4 h-4" /> Filter & Sort
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
        {products.map((product) => (
          <div key={product.id} className="group flex flex-col">
            <Link to={`/shop/${product.id}`} className="relative aspect-[4/5] mb-6 bg-surface-dim rounded-lg overflow-hidden block">
              {product.badge && (
                <span className="absolute top-4 left-4 z-10 px-3 py-1 text-xs font-bold tracking-widest bg-surface/90 backdrop-blur text-primary border border-primary/10 rounded-full uppercase">
                  {product.badge}
                </span>
              )}
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </Link>
            <div className="flex flex-col flex-1">
              <Link to={`/shop/${product.id}`}>
                <h3 className="font-serif text-2xl font-semibold mb-2 group-hover:text-primary transition-colors">{product.name}</h3>
              </Link>
              <p className="text-on-surface-variant text-sm mb-4">{product.colors[0]}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="font-semibold text-lg">${product.price.toFixed(2)}</span>
                <Link 
                  to={`/shop/${product.id}`}
                  className="px-6 py-2 bg-primary-container text-on-primary-container font-semibold rounded text-sm hover:bg-primary transition-colors"
                >
                  Add to Cart
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
