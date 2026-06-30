import { Link, Outlet } from 'react-router-dom';
import { Menu, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] h-[72px] flex items-center justify-between">
          <button 
            className="p-2 -ml-2 text-on-surface lg:hidden hover:bg-surface-dim rounded-md transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <nav className="hidden lg:flex items-center gap-8">
            <Link to="/shop" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">SHOP</Link>
            <Link to="/about" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">ABOUT</Link>
            <Link to="/features" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">FEATURES</Link>
          </nav>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2 font-serif text-2xl font-bold text-primary-container tracking-tight">
            CoolSip Bottle
          </Link>

          <div className="flex items-center gap-4">
            <Link to="/cart" className="p-2 -mr-2 text-on-surface hover:bg-surface-dim rounded-md transition-colors relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
            </Link>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-[72px] left-0 w-full bg-background border-b border-outline-variant/30 shadow-lg">
            <nav className="flex flex-col p-4">
              <Link onClick={() => setIsMenuOpen(false)} to="/" className="p-4 border-b border-outline-variant/20 font-serif text-lg text-primary-container">Home</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/shop" className="p-4 border-b border-outline-variant/20 font-serif text-lg text-primary-container">Shop</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/about" className="p-4 border-b border-outline-variant/20 font-serif text-lg text-primary-container">About Us</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/features" className="p-4 border-b border-outline-variant/20 font-serif text-lg text-primary-container">Features</Link>
              <Link onClick={() => setIsMenuOpen(false)} to="/support" className="p-4 font-serif text-lg text-primary-container">Support</Link>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-surface-dim pt-16 pb-8 border-t border-outline-variant/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px]">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <h3 className="font-serif text-2xl font-bold text-primary-container mb-4">CoolSip Bottle</h3>
              <p className="text-on-surface-variant mb-6 font-sans">
                Sustainable hydration meets minimalist design.<br />Stay cool naturally.
              </p>
            </div>
            
            <div>
              <h4 className="font-serif text-lg font-semibold text-primary-container mb-6">Explore</h4>
              <ul className="space-y-4">
                <li><Link to="/" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">HOME</Link></li>
                <li><Link to="/shop" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">SHOP</Link></li>
                <li><Link to="/about" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">ABOUT US</Link></li>
                <li><Link to="/features" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">FEATURES</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-semibold text-primary-container mb-6">Support</h4>
              <ul className="space-y-4">
                <li><Link to="/reviews" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">REVIEWS</Link></li>
                <li><Link to="/store-locator" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">STORE LOCATOR</Link></li>
                <li><Link to="/support" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">CUSTOMER SUPPORT</Link></li>
                <li><Link to="/admin" className="text-sm font-semibold tracking-wider hover:text-primary transition-colors">ADMIN DASHBOARD</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-on-surface-variant">
              © {new Date().getFullYear()} CoolSip Bottle. Sustainable Hydration.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
