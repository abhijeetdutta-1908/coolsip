import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="flex flex-col">
      <section className="py-24 text-center max-w-[800px] mx-auto px-4">
        <h1 className="text-4xl lg:text-5xl font-bold mb-6">Redefining how we carry our essential element.</h1>
        <p className="text-lg text-on-surface-variant">
          Born from the frustration of tepid commutes and the staggering toll of single-use plastics, CoolSip is more than a vessel—it's a commitment to thoughtful, sustainable living without compromising on sophisticated design.
        </p>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 mb-24 w-full">
         <div className="aspect-[2/1] bg-surface-dim rounded-2xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=1200" alt="" className="w-full h-full object-cover" />
         </div>
      </div>

      <section className="bg-surface-dim py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px]">
          <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest border border-outline-variant rounded-sm uppercase">The Catalyst</span>
          <h2 className="text-4xl font-bold mb-12">Why We Began</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-surface p-8 rounded shadow-sm border-t-4 border-t-primary/20">
              <h3 className="text-2xl font-serif font-bold mb-4">The Daily Commute</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                We realized a simple truth during sweltering urban transits: tepid water shouldn't be the norm. The market was flooded with poorly insulated options that failed when needed most. CoolSip was engineered to hold the chill, transforming a mundane necessity into a reliable comfort, no matter how long the journey.
              </p>
            </div>
            <div className="bg-[#e4cdad] p-8 rounded shadow-sm">
              <h3 className="text-2xl font-serif font-bold mb-4">The Financial Drain</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Relying on single-use bottled water isn't just an ecological burden; it's a quiet, persistent drain on personal finances. We wanted to create an alternative that pays for itself.
              </p>
            </div>
            <div className="bg-primary-container text-on-primary-container p-8 rounded shadow-sm">
              <h3 className="text-2xl font-serif font-bold mb-4">The Environmental Toll</h3>
              <p className="text-sm leading-relaxed text-[#ffa4a1]">
                Millions of plastic bottles enter landfills daily. Our core frustration wasn't just the waste, but the lack of beautifully designed, accessible alternatives that people actually *want* to carry. Sustainability shouldn't mean sacrificing aesthetics.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] grid lg:grid-cols-2 gap-16 items-center">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" />
            </div>
            <div>
                <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-primary uppercase">Our Core Purpose</span>
                <h2 className="text-4xl font-bold mb-6">Affordable. Eco-Friendly. Uncompromising.</h2>
                <p className="text-lg text-on-surface-variant mb-6">
                    CoolSip is built on a singular vision: to democratize premium hydration. We believe that reducing plastic waste shouldn't come with a luxury price tag.
                </p>
                <p className="text-lg text-on-surface-variant mb-8">
                    By streamlining our supply chain and focusing on robust, timeless materials, we provide an eco-friendly alternative that stands up to daily rigor while looking effortlessly refined in any setting.
                </p>
                <div className="flex flex-wrap gap-4">
                    <span className="px-4 py-2 border border-outline-variant text-sm font-semibold tracking-widest uppercase rounded">Reduction Focus</span>
                    <span className="px-4 py-2 border border-outline-variant text-sm font-semibold tracking-widest uppercase rounded">Accessible Design</span>
                </div>
            </div>
        </div>
      </section>
    </div>
  );
}
