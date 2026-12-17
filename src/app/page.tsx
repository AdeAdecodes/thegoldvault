'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Box, ShieldCheck, Landmark } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-yellow-900 selection:text-white overflow-x-hidden relative font-sans">
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-6 border-b border-white/5 backdrop-blur-md bg-black/50">
        <div className="text-xl font-serif tracking-widest text-yellow-500">THE VAULT</div>
        <div className="flex gap-8 text-xs font-mono tracking-widest uppercase text-zinc-400 items-center">
          <Link href="/dashboard" className="hidden md:block hover:text-white transition-colors">Staff Login</Link>
          <button className="border border-white/20 px-4 py-2 hover:bg-white hover:text-black transition-colors">
            Contact
          </button>
        </div>
      </nav>

      <main className="flex flex-col items-center">
        
        {/* HERO SECTION */}
        <section className="relative w-full min-h-screen flex flex-col items-center justify-center pt-20 px-4">
            {/* Ambient Background Effects */}
            <div className="absolute inset-0 pointer-events-none z-0">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-900/10 rounded-full blur-[120px]" />
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="z-10 text-center max-w-4xl mx-auto flex flex-col items-center"
            >
              <span className="inline-block py-1 px-3 rounded-full bg-yellow-900/20 border border-yellow-800/30 text-yellow-500 text-[10px] md:text-xs tracking-[0.2em] uppercase mb-8">
                Physical Asset Custody
              </span>
              
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-zinc-200 to-zinc-500 mb-6 drop-shadow-2xl">
                From Physical to <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-600">Digital Power.</span>
              </h1>

              <p className="max-w-xl mx-auto text-zinc-400 text-sm md:text-lg leading-relaxed mb-10 font-light">
                Securely vault your luxury assets at our physical locations. 
                Unlock instant liquidity and digital management through The Vault Protocol.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                <Link href="/wardrobe">
                    <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-8 py-4 bg-yellow-600 text-black font-bold uppercase tracking-widest text-xs hover:bg-yellow-500 transition-colors"
                    >
                    Client Portal
                    </motion.button>
                </Link>
                <Link href="/dashboard">
                    <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full sm:w-auto px-8 py-4 border border-zinc-800 bg-zinc-900/50 text-zinc-300 font-bold uppercase tracking-widest text-xs hover:bg-zinc-800 transition-colors"
                    >
                    Admin Portal
                    </motion.button>
                </Link>
              </div>
            </motion.div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="w-full max-w-7xl mx-auto px-6 py-24 border-t border-zinc-900">
            <div className="text-center mb-16">
                <h2 className="text-2xl font-serif text-white mb-4">The Custody Process</h2>
                <p className="text-zinc-500 text-sm uppercase tracking-widest">Bridging the physical and digital worlds</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden md:block absolute top-12 left-0 w-full h-px bg-gradient-to-r from-transparent via-yellow-900/50 to-transparent z-0"></div>

                {/* Step 1 */}
                <div className="relative z-10 flex flex-col items-center text-center group">
                    <div className="w-24 h-24 bg-[#0A0A0A] border border-zinc-800 rounded-full flex items-center justify-center mb-6 group-hover:border-yellow-700/50 transition-colors duration-500 shadow-2xl">
                        <Landmark className="w-8 h-8 text-zinc-500 group-hover:text-yellow-500 transition-colors" />
                    </div>
                    <h3 className="text-lg font-serif text-white mb-3">1. Visit a Vault Location</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                        Bring your luxury watches, gold, or diamonds to one of our secure physical vault intake centers for inspection.
                    </p>
                </div>

                {/* Step 2 */}
                <div className="relative z-10 flex flex-col items-center text-center group">
                    <div className="w-24 h-24 bg-[#0A0A0A] border border-zinc-800 rounded-full flex items-center justify-center mb-6 group-hover:border-yellow-700/50 transition-colors duration-500 shadow-2xl">
                        <ShieldCheck className="w-8 h-8 text-zinc-500 group-hover:text-yellow-500 transition-colors" />
                    </div>
                    <h3 className="text-lg font-serif text-white mb-3">2. Authentication & Assay</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                        Our experts verify, weigh, and value your assets. Compliance checks ensure full AML/KYC adherence.
                    </p>
                </div>

                {/* Step 3 */}
                <div className="relative z-10 flex flex-col items-center text-center group">
                    <div className="w-24 h-24 bg-[#0A0A0A] border border-zinc-800 rounded-full flex items-center justify-center mb-6 group-hover:border-yellow-700/50 transition-colors duration-500 shadow-2xl">
                        <Box className="w-8 h-8 text-zinc-500 group-hover:text-yellow-500 transition-colors" />
                    </div>
                    <h3 className="text-lg font-serif text-white mb-3">3. Digital Twin Issued</h3>
                    <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                        Your asset appears in your Jewel Wardrobe. Use it as collateral for loans or trade it instantly.
                    </p>
                </div>
            </div>
        </section>

        {/* FEATURED LOCATIONS */}
        <section className="w-full bg-[#080808] py-24 px-6 border-y border-zinc-900">
             <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="text-yellow-600 font-mono text-xs uppercase tracking-widest mb-2 block">Global Network</span>
                    <h2 className="text-4xl font-serif text-white mb-6">Secure Locations</h2>
                    <p className="text-zinc-400 text-lg font-light mb-8">
                        Our ultra-secure facilities in London, Zurich, and Dubai offer white-glove intake services for your high-value assets.
                    </p>
                    <ul className="space-y-4 mb-8">
                        {['London, Mayfair', 'Zurich, Bahnhofstrasse', 'Dubai, DIFC', 'New York, 5th Avenue'].map((loc) => (
                            <li key={loc} className="flex items-center gap-3 text-zinc-300">
                                <span className="w-1.5 h-1.5 bg-yellow-500 rounded-full"></span>
                                {loc}
                            </li>
                        ))}
                    </ul>
                    <button className="flex items-center gap-2 text-yellow-500 text-sm uppercase tracking-wider hover:text-yellow-400 transition-colors">
                        Find nearest location <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
                <div className="relative h-[400px] w-full bg-zinc-900 rounded-lg overflow-hidden border border-zinc-800 group">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582139329536-e7284fece509?q=80&w=2680&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:opacity-50 transition-opacity duration-700 transform group-hover:scale-105"></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8">
                        <p className="text-xs font-mono text-yellow-500 mb-1">THE VAULT — LDN</p>
                        <h3 className="text-2xl font-serif text-white">Mayfair Intake Center</h3>
                    </div>
                </div>
             </div>
        </section>

        {/* Footer Statistics/Trust Signals */}
        <div className="w-full max-w-5xl px-8 py-12 flex flex-col md:flex-row justify-between items-center text-zinc-600 text-[10px] uppercase tracking-widest gap-4 md:gap-0">
          <div className="text-center md:text-left">
            <span className="block text-zinc-400 mb-1">Assets Under Custody</span>
            <span className="text-lg text-white font-serif">$240M+</span>
          </div>
          <div className="hidden md:block h-8 w-px bg-white/10" />
          <div className="text-center md:text-left">
            <span className="block text-zinc-400 mb-1">Live Gold Price</span>
            <span className="text-lg text-white font-serif flex items-center justify-center md:justify-start gap-2">
              $75.50 <span className="text-[10px] text-green-500">▲ +1.2%</span>
            </span>
          </div>
          <div className="hidden md:block h-8 w-px bg-white/10" />
          <div className="text-center md:text-left">
            <span className="block text-zinc-400 mb-1">Security Standard</span>
            <span className="text-lg text-white font-serif">ISO 27001</span>
          </div>
        </div>
      </main>
    </div>
  );
}
