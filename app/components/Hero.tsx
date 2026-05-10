import React from "react";
import Link from "next/link";
import Image from "next/image";
import gras from "../assets/gras.jpg";

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden">
            {/* Full Background Image */}
            <div className="absolute inset-0 z-0">
                <Image 
                    src={gras} 
                    alt="Pemandangan Sawah" 
                    fill 
                    priority
                    className="object-cover"
                />
                {/* Dark Overlay for Readability */}
                <div className="absolute inset-0 bg-forest-950/40 backdrop-blur-[2px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-forest-950/60 via-transparent to-forest-950/80" />
                
                {/* Mist Layer for Continuity */}
                <div className="absolute bottom-0 left-0 right-0 h-64 mist-overlay z-10" />
            </div>

            <div className="absolute inset-0 bg-grain opacity-5 z-[1]" />
            
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="max-w-4xl space-y-10">
                    <div className="inline-flex items-center gap-3 px-6 py-2.5 glass border border-white/30 rounded-2xl shadow-premium">
                        <span className="w-2.5 h-2.5 bg-amber-400 rounded-full" />
                        <span className="text-xs font-black text-white uppercase tracking-[0.3em]">Premium Agriculture Solutions</span>
                    </div>
                    
                    <div className="space-y-6">
                        <h1 className="font-heading text-6xl md:text-8xl font-black text-white leading-[1.05] tracking-tight">
                            Bertumbuh <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-br from-amber-200 to-amber-500">
                                Bersama Alam
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-white/80 max-w-2xl leading-relaxed font-medium">
                            Transformasi pertanian Anda dengan teknologi modern dan ekosistem terpadu. Dari bibit unggul hingga konsultasi ahli.
                        </p>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row gap-6 pt-4">
                        <Link 
                            href="/katalog" 
                            className="px-12 py-6 bg-amber-500 text-forest-950 rounded-2xl font-black text-lg shadow-2xl shadow-amber-500/20 hover:bg-amber-400 hover:-translate-y-1 transition-all text-center group"
                        >
                            <span className="flex items-center justify-center gap-3">
                                Jelajahi Katalog
                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                        </Link>
                        <Link 
                            href="/kontak" 
                            className="px-12 py-6 glass text-white border-white/20 rounded-2xl font-black text-lg shadow-premium hover:bg-white/10 transition-all text-center"
                        >
                            Konsultasi Gratis
                        </Link>
                    </div>
                    
                    {/* Featured Stats */}
                    <div className="flex flex-wrap gap-12 pt-12 border-t border-white/10">
                        <div>
                            <p className="text-4xl font-black text-white">15<span className="text-amber-400">+</span></p>
                            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mt-1">Tahun Pengalaman</p>
                        </div>
                        <div>
                            <p className="text-4xl font-black text-white">50<span className="text-amber-400">K</span></p>
                            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mt-1">Petani Terbantu</p>
                        </div>
                        <div>
                            <p className="text-4xl font-black text-white">98<span className="text-amber-400">%</span></p>
                            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mt-1">Kepuasan Panen</p>
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
                <div className="w-1 h-12 rounded-full bg-gradient-to-b from-amber-400 to-transparent opacity-40" />
            </div>
        </section>
    );
};

export default Hero;
