import { Thermometer, Shield, Droplet } from "lucide-react";

export default function Features() {
  return (
    <div className="flex flex-col">
      <section className="py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-3 py-1 mb-6 text-xs font-bold tracking-widest border border-outline-variant rounded-sm uppercase">Engineering</span>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">The Architecture of <br/><span className="text-primary italic">Thermal Serenity.</span></h1>
            <p className="text-lg text-on-surface-variant mb-10">
              We stripped away the bulk and reimagined hydration. Our proprietary tri-layer insulation framework stabilizes temperatures organically, requiring zero power—just purposeful design rooted in nature's principles.
            </p>
            <button className="px-8 py-4 bg-primary-container text-surface font-semibold rounded hover:bg-primary transition-colors">
              EXPLORE SPECS
            </button>
          </div>
          <div className="aspect-[4/3] bg-surface-dim rounded-2xl overflow-hidden shadow-xl">
             <img src="https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=800" alt="" className="w-full h-full object-cover mix-blend-multiply opacity-90" />
          </div>
        </div>
      </section>

      <section className="bg-surface-dim py-24">
        <div className="max-w-[800px] mx-auto px-4 sm:px-[48px]">
          <h2 className="text-3xl lg:text-4xl font-bold mb-16 text-center">Performance without compromise. Built for the modern rhythm.</h2>
          
          <div className="space-y-6">
            <div className="bg-surface p-8 lg:p-12 rounded-xl flex flex-col gap-6">
               <div className="flex justify-between items-start">
                   <Thermometer className="w-8 h-8 text-primary" />
                   <span className="text-xs font-bold tracking-widest uppercase">Metric 01</span>
               </div>
               <div>
                   <h3 className="text-4xl font-bold font-serif mb-2">4-5 Hrs</h3>
                   <h4 className="text-2xl italic font-serif text-primary-container mb-4">Thermal Retention</h4>
                   <p className="text-on-surface-variant">
                       The vacuum-sealed organic barrier maintains your beverage's core temperature through an entire morning commute and deep work session, without the metallic taste of over-engineered steel thermoses.
                   </p>
               </div>
            </div>

            <div className="bg-surface p-8 lg:p-12 rounded-xl flex flex-col gap-6">
               <Shield className="w-8 h-8 text-primary" />
               <div>
                   <h3 className="text-2xl font-bold font-serif mb-2">Drop-Resistant Frame</h3>
                   <p className="text-on-surface-variant text-sm">
                       A proprietary polymerized base absorbs shock up to 1.5 meters, protecting the delicate internal layers while maintaining a sleek, tactile exterior.
                   </p>
               </div>
            </div>

            <div className="bg-surface p-8 lg:p-12 rounded-xl flex flex-col gap-6">
               <Droplet className="w-8 h-8 text-primary" />
               <div>
                   <h3 className="text-2xl font-bold font-serif mb-2">Hermetic Seal</h3>
                   <p className="text-on-surface-variant text-sm">
                       A precision-engineered silicone gasket guarantees a leak-proof experience. Throw it in your canvas tote with absolute confidence.
                   </p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
