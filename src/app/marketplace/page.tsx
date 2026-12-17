import { assetService } from '../../application/services';
import Link from 'next/link';

export const revalidate = 0;

export default async function MarketplacePage() {
    const assets = await assetService.getMarketplaceAssets();

    return (
        <div className="min-h-screen bg-[#050505] text-zinc-100 p-8 font-sans">
             <header className="max-w-7xl mx-auto mb-12 flex justify-between items-center border-b border-zinc-800 pb-8">
                <div>
                   <h1 className="text-3xl font-serif text-yellow-500 uppercase tracking-widest">Marketplace</h1>
                   <p className="text-zinc-500 text-xs">Verified Vault Assets</p>
                </div>
                <Link href="/wardrobe" className="text-xs uppercase tracking-widest border border-zinc-700 px-4 py-2 hover:bg-zinc-800 transition-colors">
                    Back to Wardrobe
                </Link>
            </header>

            <main className="max-w-7xl mx-auto">
                {assets.length === 0 ? (
                    <div className="text-center py-24 bg-zinc-900/10 border border-zinc-800 rounded">
                        <p className="text-zinc-500 uppercase tracking-widest text-sm">No items currently available.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                         {assets.map(asset => (
                             <div key={asset.id} className="bg-black/40 border border-zinc-800 p-6 group hover:border-yellow-700/50 transition-colors">
                                 <div className="flex justify-between mb-4">
                                     <span className="text-[10px] uppercase font-bold bg-zinc-800 px-2 py-1 rounded text-zinc-400">{asset.type}</span>
                                     <span className="text-[10px] uppercase font-bold text-green-500">Verified</span>
                                 </div>
                                 <div className="aspect-square bg-zinc-900/50 mb-6 flex items-center justify-center">
                                      {/* Placeholder for asset image */}
                                      <div className="text-zinc-700 text-4xl font-serif italic">Photo</div>
                                 </div>
                                 <h3 className="text-xl font-serif text-white mb-2">{asset.serialNumber}</h3>
                                 <div className="flex justify-between items-end border-t border-zinc-800/50 pt-4 mt-4">
                                     <div>
                                         <p className="text-[10px] uppercase text-zinc-500">Weight</p>
                                         <p className="text-sm text-zinc-300">{asset.weightGrams}g</p>
                                     </div>
                                     <div className="text-right">
                                         <p className="text-[10px] uppercase text-zinc-500">Valuation</p>
                                         <p className="text-lg font-serif text-yellow-500">${asset.officialValuation?.toLocaleString()}</p>
                                     </div>
                                 </div>
                                 <button className="w-full mt-6 bg-yellow-700 hover:bg-yellow-600 text-white text-xs uppercase tracking-wider py-3 font-bold transition-colors">
                                     Purchase Asset
                                 </button>
                             </div>
                         ))}
                    </div>
                )}
            </main>
        </div>
    );
}
