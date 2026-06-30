import { Product } from './types';

export const products: Product[] = [
  {
    id: '1',
    name: 'The Signature 24oz',
    price: 45.00,
    description: 'Our iconic design in a versatile size. Perfect for all-day hydration.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800',
    colors: ['Deep Crimson', 'Desert Sand', 'Charcoal Night'],
    capacity: ['24oz'],
    features: ['Triple-wall vacuum insulation', 'Pro-grade stainless steel', 'BPA-Free & Phthalate-Free', 'Dishwasher safe top'],
    badge: 'ECO-FRIENDLY'
  },
  {
    id: '2',
    name: 'The Essential 16oz',
    price: 35.00,
    description: 'Engineered for the modern commuter. Lightweight, completely leak-proof, and aesthetically refined.',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800',
    colors: ['Desert Sand', 'Olive Green', 'Obsidian Black'],
    capacity: ['16oz', '24oz', '32oz'],
    features: ['Triple-wall vacuum insulation', 'Pro-grade stainless steel', 'BPA-Free & Phthalate-Free', 'Dishwasher safe top'],
    badge: 'BEST SELLER',
    rating: 4.8,
    reviews: 128
  },
  {
    id: '3',
    name: 'The Commuter 32oz',
    price: 55.00,
    description: 'Maximum capacity for the long haul. Keeps beverages cold for 24 hours.',
    image: 'https://images.unsplash.com/photo-1610824352934-c10d87b700cc?auto=format&fit=crop&q=80&w=800',
    colors: ['Charcoal Night', 'Deep Crimson', 'Desert Sand'],
    capacity: ['32oz'],
    features: ['Triple-wall vacuum insulation', 'Pro-grade stainless steel', 'BPA-Free & Phthalate-Free', 'Dishwasher safe top']
  }
];
