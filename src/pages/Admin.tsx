import { TrendingUp, Map, DollarSign, Users } from "lucide-react";

export default function Admin() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-[48px] py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">Admin Operations Terminal</h1>
        <p className="text-lg text-on-surface-variant">Revenue Analytics & Financial Compliance Tracker</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#fdf4e7] p-8 rounded-xl border border-outline-variant/30">
            <h2 className="text-sm font-bold tracking-widest uppercase mb-4 flex items-center gap-2">
              <TrendingUp className="w-4 h-4" /> Daily Sales
            </h2>
            <div className="text-5xl font-serif font-bold text-primary mb-2">₹145,200</div>
            <p className="text-sm text-on-surface-variant flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-primary" /> +12.4% vs yesterday
            </p>
          </div>

          <div className="bg-[#e9d6b9] p-8 rounded-xl border border-outline-variant/30 relative overflow-hidden h-[300px] flex flex-col justify-between">
             <h2 className="text-sm font-bold tracking-widest uppercase mb-4 flex items-center gap-2 relative z-10">
              <Map className="w-4 h-4" /> Regional Demand
            </h2>
            
            <div className="absolute bottom-0 left-0 w-full h-[60%] flex items-end gap-2 px-8 opacity-70">
                {[40, 60, 20, 80, 40, 65].map((h, i) => (
                    <div key={i} className="flex-1 bg-[#b98d78]" style={{ height: `${h}%` }}></div>
                ))}
            </div>

            <p className="text-sm font-semibold relative z-10 mt-auto pt-8">
              Top Region: <span className="font-bold">Maharashtra (42%)</span>
            </p>
          </div>
        </div>

        <div className="space-y-8">
           <div className="bg-surface-container-lowest p-8 rounded-xl border border-outline-variant/30 shadow-sm h-full flex flex-col">
              <h2 className="text-sm font-bold tracking-widest uppercase mb-6 flex items-center gap-2 border-b border-outline-variant/30 pb-4">
                 <DollarSign className="w-4 h-4" /> Financial Compliance Tracker
              </h2>

              <div className="space-y-4 mb-6 flex-1">
                 <div className="bg-[#fdf4e7] p-6 rounded">
                    <p className="text-sm font-semibold mb-1">Avg Mfg Cost</p>
                    <p className="text-3xl font-serif font-bold mb-1">₹245.00</p>
                    <p className="text-xs text-primary">Target: ₹200-₹300</p>
                 </div>
                 
                 <div className="bg-[#fdf4e7] p-6 rounded">
                    <p className="text-sm font-semibold mb-1">Avg Sales Price</p>
                    <p className="text-3xl font-serif font-bold mb-1">₹650.00</p>
                    <p className="text-xs text-primary">Target: ₹500-₹800</p>
                 </div>

                 <div className="bg-primary-container text-surface p-6 rounded mt-4">
                    <p className="text-sm font-semibold mb-1 text-on-primary-container">Current Margin</p>
                    <p className="text-4xl font-serif font-bold mb-1 text-surface">62.3%</p>
                    <p className="text-xs text-on-primary-container flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> Above 60% Target
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="mt-8 bg-[#fdf4e7] p-8 rounded-xl border border-outline-variant/30">
          <h2 className="text-sm font-bold tracking-widest uppercase mb-8 flex items-center justify-center gap-2">
             <Users className="w-4 h-4" /> Acquisition
          </h2>
          <div className="text-center mb-10">
             <div className="text-5xl font-serif font-bold mb-2">3,492</div>
             <p className="text-on-surface-variant text-sm">Total New Customers</p>
          </div>
          
          <div className="max-w-2xl mx-auto space-y-6">
             {[
                 { label: 'Organic Search', val: '45%', w: '45%' },
                 { label: 'Social Media (Paid)', val: '35%', w: '35%' },
                 { label: 'Referrals', val: '20%', w: '20%' }
             ].map((item, i) => (
                 <div key={i}>
                     <div className="flex justify-between text-sm font-bold mb-2">
                         <span>{item.label}</span>
                         <span>{item.val}</span>
                     </div>
                     <div className="h-3 bg-surface-dim rounded-full overflow-hidden">
                         <div className="h-full bg-primary-container rounded-full" style={{ width: item.w }}></div>
                     </div>
                 </div>
             ))}
          </div>
      </div>
    </div>
  );
}
