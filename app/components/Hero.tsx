import React from "react";
import Link from "next/link";

const Hero = () => {
    return (
        <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden bg-green-50">
            {/* Background Accents */}
            <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-green-200/50 blob-shape animate-pulse" />
            <div className="absolute bottom-[-5%] left-[-5%] w-[300px] h-[300px] bg-earth-400/20 blob-shape" />
            <div className="absolute inset-0 bg-grain" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8 animate-in fade-in slide-in-from-left duration-1000">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 border border-green-200 rounded-full">
                            <span className="w-2 h-2 bg-green-600 rounded-full animate-ping" />
                            <span className="text-xs font-bold text-green-700 uppercase tracking-widest">Kualitas Terjamin</span>
                        </div>
                        
                        <h1 className="font-heading text-5xl md:text-7xl font-extrabold text-green-950 leading-tight">
                            Solusi Cerdas untuk <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-800">
                                Pertanian Modern
                            </span>
                        </h1>
                        
                        <p className="text-lg md:text-xl text-green-900/70 max-w-xl leading-relaxed">
                            Kami menyediakan bibit unggul, pupuk berkualitas, dan alat pertanian modern untuk membantu petani mencapai hasil panen maksimal.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link 
                                href="/katalog" 
                                className="px-10 py-5 bg-green-600 text-white rounded-2xl font-bold text-lg shadow-xl shadow-green-600/20 hover:bg-green-700 hover:-translate-y-1 transition-all text-center"
                            >
                                Lihat Katalog
                            </Link>
                            <Link 
                                href="/kontak" 
                                className="px-10 py-5 bg-white text-green-900 border-2 border-green-100 rounded-2xl font-bold text-lg hover:border-green-600 transition-all text-center"
                            >
                                Konsultasi Ahli
                            </Link>
                        </div>
                        
                        {/* Stats Bar */}
                        <div className="grid grid-cols-3 gap-8 pt-8 border-t border-green-200">
                            <div>
                                <p className="text-3xl font-bold text-green-950">15+</p>
                                <p className="text-sm text-green-900/50">Tahun Berdiri</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-green-950">50K+</p>
                                <p className="text-sm text-green-900/50">Petani Dilayani</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold text-green-950">500+</p>
                                <p className="text-sm text-green-900/50">Produk Unggulan</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="relative lg:h-[600px] flex items-center justify-center">
                        {/* Image Placeholder Frame */}
                        <div className="relative w-[85%] h-[80%] bg-white p-4 rounded-[40px] shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-700 group overflow-hidden">
                            <div className="w-full h-full bg-green-100 rounded-[30px] overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-transparent" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <svg className="w-24 h-24 text-green-600/30" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" />
                                    </svg>
                                </div>
                            </div>
                            
                            {/* Accent Badge */}
                            <div className="absolute bottom-10 -left-10 bg-earth-400 p-6 rounded-3xl shadow-xl transform animate-bounce duration-3000">
                                <p className="text-2xl font-black text-green-950">100%</p>
                                <p className="text-xs font-bold text-green-900 uppercase">Original</p>
                            </div>
                        </div>
                        
                        {/* More decorative blobs */}
                        <div className="absolute top-10 right-0 w-24 h-24 bg-earth-400/30 rounded-full blur-2xl" />
                    </div>
                </div>
            </div>
            
            {/* Bottom Curve/Diagonal */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-white" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0)" }} />
        </section>
    );
};

export default Hero;
