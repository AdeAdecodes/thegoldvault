import { assetService } from '../../application/services';
import Link from 'next/link';

export const revalidate = 0; // Disable cache for demo

export default async function WardrobePage() {
  // Simulate logged in user 'u1'
  const assets = await assetService.getJewelWardrobe('u1');
  const totalValuation = assets.reduce((sum, a) => sum + (a.officialValuation || 0), 0);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-zinc-100 p-8 font-sans selection:bg-yellow-900 selection:text-white">
      <header className="max-w-7xl mx-auto mb-16 flex justify-between items-end border-b border-zinc-800 pb-8">
        <div>
          <Link href="/" className="hover:opacity-80 transition-opacity">
            <h1 className="text-4xl md:text-5xl font-serif tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-100 via-yellow-400 to-yellow-700 mb-2">THE VAULT</h1>
          </Link>
          <p className="text-zinc-500 text-xs tracking-[0.2em] uppercase pl-1">Institutional Custody Platform</p>
        </div>
        <div className="text-right hidden sm:block">
           <div className="mb-6 flex justify-end gap-3">
             <Link href="/marketplace" className="text-[10px] uppercase tracking-widest text-zinc-400 hover:text-white border border-zinc-800 hover:border-zinc-600 px-3 py-2 rounded transition-colors">
                Marketplace
             </Link>
             <Link href="/dashboard" className="text-[10px] uppercase tracking-widest text-zinc-600 hover:text-yellow-600 border border-zinc-900 hover:border-yellow-900/30 px-3 py-2 rounded transition-colors">
                Go to Operations
             </Link>
           </div>
           <p className="text-zinc-500 text-xs tracking-widest uppercase mb-1">Portfolio Equity</p>
           <p className="text-4xl font-light text-white font-serif">${totalValuation.toLocaleString()}</p>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-light mb-8 text-zinc-300 flex items-center gap-3">
          <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
          Jewel Wardrobe
        </h2>

        {assets.length === 0 ? (
          <div className="text-center py-24 border border-zinc-900 bg-zinc-900/30 rounded-lg">
            <p className="text-zinc-500 mb-4 select-none">No active assets in your wardrobe.</p>
            <Link href="/dashboard" className="text-white border border-yellow-800 bg-yellow-900/20 px-6 py-3 rounded hover:bg-yellow-900/40 transition-all uppercase text-xs tracking-wider">
              Submit Assets for Custody
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assets.map(asset => (
              <div key={asset.id} className="bg-[#111] border border-zinc-800/50 p-8 rounded-sm hover:border-yellow-700/50 transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-yellow-900/10 to-transparent pointer-events-none" />
                
                <div className="flex justify-between items-start mb-6">
                  <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest border border-zinc-800 px-2 py-1 rounded-full">{asset.type}</span>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-[10px] font-medium text-green-500 tracking-widest uppercase">Active</span>
                  </div>
                </div>
                
                <div className="mb-8">
                  <h3 className="text-2xl font-serif text-white group-hover:text-yellow-400 transition-colors truncate">
                    {asset.serialNumber || 'Unknown Asset'}
                  </h3>
                  <p className="text-zinc-600 text-xs uppercase tracking-wider mt-1">ID: {asset.id.slice(0, 8)}</p>
                </div>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm py-2 border-b border-zinc-800/50">
                    <span className="text-zinc-500">Weight</span>
                    <span className="text-zinc-200">{asset.weightGrams}g</span>
                  </div>
                  <div className="flex justify-between text-sm py-2 border-b border-zinc-800/50">
                    <span className="text-zinc-500">Karat</span>
                    <span className="text-zinc-200">{asset.karat}k</span>
                  </div>
                  <div className="flex justify-between items-end pt-4">
                     <span className="text-zinc-500 text-xs uppercase tracking-wider">Official Value</span>
                     <span className="text-xl text-yellow-500 font-serif">${asset.officialValuation?.toLocaleString()}</span>
                  </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-zinc-800/30 flex gap-2">
                   <button className="flex-1 text-[10px] uppercase tracking-wider py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 transition-colors border border-zinc-800">
                     View Cert
                   </button>
                   <button className="flex-1 text-[10px] uppercase tracking-wider py-2 bg-white/5 hover:bg-white/10 text-white transition-colors border border-zinc-700">
                     Marketplace
                   </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
