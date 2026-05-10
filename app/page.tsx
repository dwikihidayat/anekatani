import React from "react";
import Link from "next/link";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import TestimonialCard from "./components/TestimonialCard";
import CategoryCard from "./components/CategoryCard";
import BlogCard from "./components/BlogCard";
import { products, blogPosts, categories } from "./lib/data";

export default function Home() {
    const featuredProducts = products.filter((p) => p.featured);

    const advantages = [
        { title: "Produk Premium", desc: "100% original & tersertifikasi global.", icon: "💎" },
        { title: "Harga Kompetitif", desc: "Harga terbaik langsung dari produsen.", icon: "💰" },
        { title: "Konsultasi Ahli", desc: "Gratis tanya masalah tanaman 24/7.", icon: "👨‍🌾" },
        { title: "Logistik Cepat", desc: "Pengiriman aman ke seluruh Indonesia.", icon: "🚚" },
    ];

    return (
        <div className="space-y-0 overflow-hidden bg-forest-50/30">
            <Hero />

            {/* Floating Decorative Assets */}
            <div className="fixed inset-0 pointer-events-none z-50">
                <div className="absolute top-[20%] left-[5%] text-4xl animate-float opacity-20 filter blur-sm">🌿</div>
                <div className="absolute top-[45%] right-[8%] text-5xl animate-float opacity-10 filter blur-md" style={{ animationDelay: '2s' }}>🌾</div>
                <div className="absolute top-[75%] left-[10%] text-3xl animate-float opacity-20 filter blur-[2px]" style={{ animationDelay: '4s' }}>🍃</div>
            </div>

            {/* Category Section - Lush Background */}
            <section className="relative py-32 -mt-32 z-20">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-forest-50/80 to-forest-50/50" />
                <div className="container mx-auto px-6 md:px-12 relative">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                        <div className="space-y-4">
                            <span className="text-forest-600 font-black uppercase tracking-[0.3em] text-xs">Eksplorasi</span>
                            <h2 className="font-heading text-5xl md:text-6xl font-black text-forest-800 tracking-tight leading-none">
                                Kategori <br />
                                <span className="text-forest-500">Unggulan</span>
                            </h2>
                        </div>
                        <Link href="/katalog" className="group flex items-center gap-4 text-forest-700 font-black uppercase tracking-widest text-sm hover:gap-6 transition-all">
                            Lihat Semua
                            <div className="w-12 h-12 rounded-full border-2 border-forest-100 flex items-center justify-center group-hover:bg-forest-700 group-hover:text-white group-hover:border-forest-700 transition-all shadow-xl shadow-forest-700/10">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {categories.map((cat) => (
                            <CategoryCard key={cat.id} {...cat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products - Earthy Continuity */}
            <section className="py-32 relative">
                <div className="absolute inset-0 bg-gradient-to-b from-forest-50/50 via-forest-100/30 to-forest-50/50" />
                <div className="absolute inset-0 bg-grain opacity-5" />
                
                <div className="container mx-auto px-6 md:px-12 relative z-10">
                    <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
                        <span className="text-forest-600 font-black uppercase tracking-[0.3em] text-xs">Rekomendasi Ahli</span>
                        <h2 className="font-heading text-5xl md:text-6xl font-black text-forest-800 tracking-tight leading-none">Produk Pilihan Petani</h2>
                        <p className="text-xl text-forest-900/50 leading-relaxed font-medium">
                            Kurasikan hasil panen Anda dengan produk yang telah teruji efektivitasnya di berbagai kondisi lahan Indonesia.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                    
                    <div className="mt-20 text-center">
                        <Link 
                            href="/katalog"
                            className="inline-flex items-center gap-4 px-16 py-6 bg-forest-800 text-white font-black rounded-[24px] hover:bg-forest-700 transition-all shadow-2xl shadow-forest-800/20 text-lg uppercase tracking-widest hover:-translate-y-1"
                        >
                            Katalog Lengkap
                        </Link>
                    </div>
                </div>
            </section>

            {/* Promo Banner - High Impact */}
            <section className="py-20 relative">
                <div className="container mx-auto px-6 md:px-12">
                    <div className="relative rounded-[60px] overflow-hidden bg-forest-700 p-12 md:p-24 flex flex-col lg:flex-row items-center justify-between gap-16 shadow-2xl">
                        <div className="absolute inset-0 bg-grain opacity-10" />
                        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-400/20 rounded-full blur-[120px]" />
                        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-emerald-400/20 rounded-full blur-[120px]" />
                        
                        <div className="relative z-10 space-y-10 max-w-2xl text-center lg:text-left">
                            <div className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20">
                                <span className="text-amber-400 font-black text-xs uppercase tracking-widest">Penawaran Terbatas</span>
                            </div>
                            <h2 className="font-heading text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight">
                                Mulai Musim <br />
                                <span className="text-amber-400 font-serif italic font-medium">Lebih Awal.</span>
                            </h2>
                            <p className="text-forest-50/60 text-xl leading-relaxed font-medium">
                                Dapatkan diskon 20% untuk semua jenis bibit unggul hari ini. Konsultasi cara tanam gratis dengan tim ahli kami.
                            </p>
                            <Link 
                                href="/kontak"
                                className="inline-block px-14 py-6 bg-amber-400 text-forest-900 font-black rounded-3xl shadow-2xl shadow-amber-400/20 hover:scale-105 transition-all text-lg uppercase tracking-widest"
                            >
                                Ambil Promo Sekarang
                            </Link>
                        </div>
                        
                        <div className="relative z-10 grid grid-cols-2 gap-6 w-full lg:w-auto">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-32 h-32 md:w-44 md:h-44 glass-dark rounded-[40px] flex items-center justify-center transform rotate-6 even:-rotate-6 border border-white/10 hover:rotate-0 transition-transform duration-500 shadow-2xl group">
                                    <span className="text-5xl md:text-6xl group-hover:scale-125 transition-transform duration-500">🌾</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Advantages & Testimonials - Deep Forest Vibe */}
            <section className="py-32 relative bg-gradient-to-b from-transparent to-forest-800">
                <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-t from-transparent via-forest-50/50 to-forest-50/80" />
                
                <div className="container mx-auto px-6 md:px-12 mb-32 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
                        {advantages.map((adv, i) => (
                            <div key={i} className="space-y-8 group">
                                <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-4xl group-hover:bg-amber-400 group-hover:text-forest-900 group-hover:-translate-y-3 transition-all duration-500 border border-white/10 shadow-xl">
                                    <span className="filter drop-shadow-md group-hover:hidden">{adv.icon}</span>
                                    <span className="hidden group-hover:block animate-bounce">✨</span>
                                </div>
                                <div className="space-y-3">
                                    <h3 className="font-heading text-2xl font-black text-forest-100 tracking-tight">{adv.title}</h3>
                                    <p className="text-forest-100/40 leading-relaxed font-medium">{adv.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="container mx-auto px-6 md:px-12 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20 space-y-6">
                        <span className="text-amber-400 font-black uppercase tracking-[0.3em] text-xs">Testimoni</span>
                        <h2 className="font-heading text-5xl md:text-6xl font-black text-white tracking-tight">Kisah Sukses Petani</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {/* Testimonials use local card components which have their own bg styles */}
                        <TestimonialCard 
                            name="Pak Budi" 
                            role="Petani Padi, Karawang" 
                            content="Bibit Ciherang dari Aneka Tani hasilnya luar biasa. Bulirnya rapat dan sangat tahan hama." 
                            rating={5} 
                        />
                        <TestimonialCard 
                            name="Ibu Siti" 
                            role="Pengelola Kebun, Bandung" 
                            content="Pupuk organiknya benar-benar memperbaiki kualitas tanah saya. Pelayanan konsultasinya sangat membantu." 
                            rating={5} 
                        />
                        <TestimonialCard 
                            name="Mas Agus" 
                            role="Penyedia Jasa Semprot" 
                            content="Sprayer elektriknya awet dan baterainya tahan lama. Sangat membantu pekerjaan harian." 
                            rating={4} 
                        />
                    </div>
                </div>
            </section>

            {/* Blog Section - Mossy Exit */}
            <section className="py-32 relative bg-forest-50/50">
                <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-forest-800 to-transparent opacity-20" />
                <div className="container mx-auto px-6 md:px-12 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                        <div className="space-y-4">
                            <span className="text-forest-600 font-black uppercase tracking-[0.3em] text-xs">Wawasan</span>
                            <h2 className="font-heading text-5xl md:text-6xl font-black text-forest-800 tracking-tight leading-none">Artikel Terbaru</h2>
                        </div>
                        <Link href="/blog" className="group flex items-center gap-4 text-forest-700 font-black uppercase tracking-widest text-sm hover:gap-6 transition-all">
                            Semua Artikel
                            <div className="w-12 h-12 rounded-full border-2 border-forest-100 flex items-center justify-center group-hover:bg-forest-700 group-hover:text-white group-hover:border-forest-700 transition-all shadow-xl shadow-forest-700/10">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                        </Link>
                    </div>

                    <div className="grid lg:grid-cols-1 gap-12">
                        {blogPosts.map((post) => (
                            <BlogCard key={post.id} {...post} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
