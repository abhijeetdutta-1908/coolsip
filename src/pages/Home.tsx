import { Link } from "react-router-dom";
import { ArrowRight, Leaf, Droplets, Droplet } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-surface-dim/30 to-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative z-10 text-center lg:text-left">
            <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-primary border border-primary/20 rounded-full uppercase">
              Sustainable Innovation
            </span>
            <h1 className="text-5xl lg:text-[4rem] leading-[1.1] font-bold text-primary-container mb-6">
              Natural Cooling.<br />No Ice. No<br />Electricity.
            </h1>
            <p className="text-lg text-on-surface-variant mb-10 max-w-lg mx-auto lg:mx-0">
              Experience hydration redefined. Our artisanal terracotta-inspired technology keeps your water naturally cool for 4-5 hours, blending ancient wisdom with modern, minimalist design.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/shop" className="px-8 py-4 bg-primary-container text-surface font-semibold rounded hover:bg-primary transition-colors text-center shadow-lg shadow-primary/20">
                SHOP NOW <ArrowRight className="inline-block ml-2 w-4 h-4" />
              </Link>
              <Link to="/features" className="px-8 py-4 bg-secondary-container text-on-secondary-container font-semibold rounded hover:bg-[#f2a86d] transition-colors text-center">
                DISCOVER THE SCIENCE
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-surface-dim rounded-2xl overflow-hidden relative shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=1200" 
                alt="CoolSip Bottle" 
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-6 right-6 bg-primary-container text-on-primary-container px-6 py-4 rounded shadow-xl">
                <span className="block text-3xl font-bold font-serif leading-none">4-5</span>
                <span className="text-xs font-bold tracking-widest uppercase">Hours Cool</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Earth's Perfect Thermos */}
      <section className="py-24 bg-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px]">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-center lg:text-left">Earth's Perfect Thermos</h2>
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <p className="text-lg text-on-surface-variant mb-12">
                Through the natural process of evaporative cooling, CoolSip maintains the perfect drinking temperature without the need for refrigeration or ice. The micro-porous walls allow a minute amount of water to evaporate, drawing heat away from the interior.
              </p>
              <ul className="space-y-8">
                <li className="flex gap-4">
                  <Leaf className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">100% ECO-FRIENDLY</h3>
                    <p className="text-on-surface-variant">Zero plastic, zero electricity. Just earth, water, and air.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <Droplet className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">ALKALINE BALANCE</h3>
                    <p className="text-on-surface-variant">Naturally infuses water with earth minerals, balancing pH levels.</p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-square bg-surface-dim">
                <img 
                    src="https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=1200" 
                    alt="Natural cooling" 
                    className="w-full h-full object-cover"
                />
            </div>
          </div>
        </div>
      </section>

      {/* Crafted for Every Lifestyle */}
      <section className="py-24 bg-surface-dim/30">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Crafted for Every Lifestyle</h2>
          <p className="text-lg text-on-surface-variant mb-16 max-w-2xl mx-auto">
            Whether you're conquering the boardroom or the trails, CoolSip ensures your hydration is as relentless as you are.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Students', desc: 'Stay refreshed through long lectures and study sessions. Lightweight and backpack-ready.' },
              { title: 'Office Workers', desc: 'A sophisticated desk accessory that keeps water cool from morning email to evening commute.' },
              { title: 'Travelers', desc: 'Durable enough for the outdoors, sleek enough for the lounge. Your companion anywhere.' },
              { title: 'Athletes', desc: 'Natural cooling post-workout without the shock of ice-cold refrigeration.' }
            ].map((item, i) => (
              <div key={i} className="bg-surface p-8 rounded-lg shadow-sm border border-outline-variant/20 hover:border-outline/50 transition-colors">
                <div className="w-12 h-12 bg-surface-dim rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                  <Droplets className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-xl font-semibold mb-3 text-primary-container">{item.title}</h3>
                <p className="text-on-surface-variant text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
