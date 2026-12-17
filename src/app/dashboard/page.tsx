import { assetService } from '../../application/services';
import { AssetStatus } from '../../domain/entities/Asset';
import { 
    submitAssetAction, 
    receiveAssetAction, 
    startTestingAction, 
    enterValuationAction, 
    approveComplianceAction 
} from '../actions';
import { revalidatePath } from 'next/cache';
import Link from 'next/link';

export const revalidate = 0;

export default async function DashboardPage() {
  const assets = await assetService.getAllAssetsForAdmin();

  return (
    <div className="min-h-screen bg-[#050505] text-white p-8 font-mono">
      <header className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-4">
          <h1 className="text-3xl font-bold text-yellow-500 uppercase tracking-widest">Vault Operations Center</h1>
          <Link href="/wardrobe" className="text-xs uppercase tracking-widest text-zinc-400 hover:text-white border border-zinc-700 px-4 py-2 rounded hover:bg-zinc-800 transition-colors">
              View Wardrobe
          </Link>
      </header>
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
        
        {/* LEFT COLUMN: ONBOARDING & SUBMISSION */}
        <div className="space-y-12">
            {/* LOCATION ONBOARDING PANEL (ADMIN ONLY) */}
            <section className="bg-zinc-900/30 p-6 border border-zinc-800 rounded">
                <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-zinc-300">
                    <span className="w-3 h-3 bg-purple-500 rounded-full"></span>
                    Admin: Location & Tester Onboarding
                </h2>
                <div className="space-y-4">
                    <div className="bg-black/40 p-4 rounded border border-zinc-800/50">
                        <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wide">Add Physical Vault Location</h3>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                             <input placeholder="Location Name (e.g. London Mayfair)" className="bg-zinc-900 border border-zinc-800 p-2 text-xs text-white rounded" />
                             <input placeholder="Secure ID / Code" className="bg-zinc-900 border border-zinc-800 p-2 text-xs text-white rounded" />
                        </div>
                        <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs uppercase tracking-wider rounded border border-zinc-700">
                            Register Location
                        </button>
                    </div>

                    <div className="bg-black/40 p-4 rounded border border-zinc-800/50">
                        <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-wide">Onboard Accredited Tester</h3>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                             <input placeholder="Tester Name" className="bg-zinc-900 border border-zinc-800 p-2 text-xs text-white rounded" />
                             <input placeholder="Certification ID" className="bg-zinc-900 border border-zinc-800 p-2 text-xs text-white rounded" />
                        </div>
                        <select className="w-full bg-zinc-900 border border-zinc-800 p-2 text-xs text-white rounded mb-2">
                            <option>Assign to London Mayfair</option>
                            <option>Assign to Zurich</option>
                            <option>Assign to Dubai</option>
                        </select>
                         <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs uppercase tracking-wider rounded border border-zinc-700">
                            Create Tester Account
                        </button>
                    </div>
                </div>
            </section>

            {/* SUBMISSION PANEL */}
            <section className="bg-zinc-900/50 p-6 border border-zinc-800 rounded">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="w-3 h-3 bg-blue-500 rounded-full"></span>
                New Asset Intake
            </h2>
            <form action={submitAssetAction} className="space-y-4 max-w-md">
                <div>
                <label className="block text-xs uppercase text-zinc-500 mb-1">Asset Type</label>
                <select name="type" className="w-full bg-black border border-zinc-700 p-2 text-sm rounded">
                    <option value="gold">Gold</option>
                    <option value="diamond">Diamond</option>
                    <option value="watch">Watch</option>
                </select>
                </div>
                <div>
                <label className="block text-xs uppercase text-zinc-500 mb-1">Serial Number</label>
                <input name="serial" placeholder="SN-12345" className="w-full bg-black border border-zinc-700 p-2 text-sm rounded" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs uppercase text-zinc-500 mb-1">Est. Weight (g)</label>
                    <input name="weight" type="number" step="0.01" className="w-full bg-black border border-zinc-700 p-2 text-sm rounded" />
                </div>
                <div>
                    <label className="block text-xs uppercase text-zinc-500 mb-1">Declared Value ($)</label>
                    <input name="declaredValue" type="number" className="w-full bg-black border border-zinc-700 p-2 text-sm rounded" />
                </div>
                </div>
                <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors uppercase text-xs tracking-wider">
                Submit Asset
                </button>
            </form>
            </section>
        </div>

        {/* RIGHT COLUMN: ASSET PIPELINE (Existing) */}
        <section className="space-y-6">
          <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
            Processing Pipeline
          </h2>

          {assets.map((asset) => (
            <div key={asset.id} className="bg-zinc-900 border border-zinc-800 p-4 rounded hover:border-zinc-700 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                   <span className={`inline-block px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider mb-2 ${
                       asset.status === 'ACTIVE' ? 'bg-green-900 text-green-400' : 
                       asset.status === 'REJECTED' ? 'bg-red-900 text-red-400' : 
                       'bg-zinc-800 text-zinc-400'
                   }`}>
                     {asset.status}
                   </span>
                   <h3 className="text-lg font-bold">{asset.serialNumber || 'Unnamed Asset'}</h3>
                   <p className="text-zinc-500 text-xs">ID: {asset.id}</p>
                </div>
                <div className="text-right">
                   <p className="text-zinc-400 text-xs uppercase">Declared</p>
                   <p className="font-mono">${asset.declaredValue}</p>
                </div>
              </div>

              {/* ACTIONS AREA */}
              <div className="mt-4 pt-4 border-t border-zinc-800/50">
                
                {/* 1. SUBMITTED -> RECEIVED */}
                {asset.status === AssetStatus.SUBMITTED && (
                   <form action={receiveAssetAction.bind(null, asset.id)}>
                      <button className="w-full py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs uppercase tracking-wider rounded">
                        Confirm Receipt at Vault
                      </button>
                   </form>
                )}

                {/* 2. RECEIVED -> TESTING */}
                {asset.status === AssetStatus.RECEIVED && (
                   <form action={startTestingAction.bind(null, asset.id)}>
                      <button className="w-full py-2 bg-purple-900/50 hover:bg-purple-900 text-purple-200 text-xs uppercase tracking-wider rounded border border-purple-900">
                        Begin Testing Protocol
                      </button>
                   </form>
                )}

                {/* 3. TESTING -> VALUED */}
                {asset.status === AssetStatus.TESTING && (
                    <form action={enterValuationAction.bind(null, asset.id)} className="space-y-3 bg-black/30 p-3 rounded border border-zinc-800">
                        <p className="text-xs text-purple-400 uppercase font-bold">Testing Results</p>
                        <div className="grid grid-cols-2 gap-2">
                            <input name="weight" type="number" step="0.01" placeholder="Confirmed Weight" defaultValue={asset.weightGrams} className="bg-zinc-900 border border-zinc-700 p-1 text-xs rounded text-white" required />
                            <input name="purity" type="number" step="0.01" max="1" placeholder="Purity (0-1)" className="bg-zinc-900 border border-zinc-700 p-1 text-xs rounded text-white" required />
                        </div>
                        <button className="w-full py-1 bg-purple-600 hover:bg-purple-500 text-white text-xs uppercase font-bold rounded">
                            Submit Valuation
                        </button>
                    </form>
                )}
                
                {/* 4. VALUED -> APPROVED (COMPLIANCE) */}
                {asset.status === AssetStatus.VALUED && (
                    <div className="bg-yellow-900/10 p-3 rounded border border-yellow-900/30">
                        <div className="flex justify-between text-xs mb-3">
                            <span className="text-zinc-400">Official Valuation</span>
                            <span className="text-yellow-500 font-bold">${asset.officialValuation?.toLocaleString()}</span>
                        </div>
                        <form action={approveComplianceAction.bind(null, asset.id)}>
                            <button className="w-full py-2 bg-yellow-700 hover:bg-yellow-600 text-white text-xs uppercase tracking-wider rounded">
                                Compliance Approve
                            </button>
                        </form>
                    </div>
                )}
                
                {asset.status === AssetStatus.ACTIVE && (
                    <div className="text-center text-xs text-green-500 uppercase tracking-widest py-2 border border-green-900/30 bg-green-900/10 rounded">
                        Ready for Market
                    </div>
                )}
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
