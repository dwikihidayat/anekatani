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
        { title: "Produk Terjamin", desc: "100% original & tersertifikasi.", icon: "💎" },
        { title: "Harga Kompetitif", desc: "Harga terbaik untuk petani.", icon: "💰" },
        { title: "Konsultasi Ahli", desc: "Gratis tanya masalah tanaman.", icon: "👨‍🌾" },
        { title: "Pengiriman Cepat", desc: "Kirim ke seluruh pelosok.", icon: "🚚" },
    ];

    return (
        <div className="space-y-0">
            <Hero />

            {/* Category Section */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="space-y-4">
                            <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Kebutuhan Anda</span>
                            <h2 className="font-heading text-4xl md:text-5xl font-black text-green-950">Cari Berdasarkan Kategori</h2>
                        </div>
                        <Link href="/katalog" className="group flex items-center gap-2 text-green-600 font-bold hover:gap-4 transition-all">
                            Lihat Semua Produk
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {categories.map((cat) => (
                            <CategoryCard key={cat.id} {...cat} />
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-24 bg-green-50/50">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Rekomendasi</span>
                        <h2 className="font-heading text-4xl md:text-5xl font-black text-green-950">Produk Unggulan Kami</h2>
                        <p className="text-green-900/60 leading-relaxed">
                            Produk terbaik yang telah terbukti membantu ribuan petani meningkatkan hasil panen secara signifikan.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {featuredProducts.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                    
                    <div className="mt-16 text-center">
                        <Link 
                            href="/katalog"
                            className="inline-flex items-center gap-3 px-12 py-5 bg-green-950 text-white font-bold rounded-2xl hover:bg-green-800 transition-colors shadow-xl"
                        >
                            Lihat Katalog Lengkap
                        </Link>
                    </div>
                </div>
            </section>

            {/* Promo Banner */}
            <section className="py-12">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="relative rounded-[40px] overflow-hidden bg-green-600 p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-12">
                        <div className="absolute inset-0 bg-grain" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        
                        <div className="relative z-10 space-y-6 max-w-xl text-center md:text-left">
                            <h2 className="font-heading text-4xl md:text-6xl font-black text-white leading-tight">
                                Promo Bibit <br /> Diskon 20%
                            </h2>
                            <p className="text-green-50/70 text-lg leading-relaxed">
                                Khusus pemesanan via WhatsApp hari ini. Dapatkan konsultasi gratis cara tanam yang benar!
                            </p>
                            <Link 
                                href="/kontak"
                                className="inline-block px-10 py-5 bg-earth-400 text-green-950 font-bold rounded-2xl shadow-xl shadow-earth-400/20 hover:scale-105 transition-transform"
                            >
                                Ambil Promo Sekarang
                            </Link>
                        </div>
                        
                        <div className="relative z-10 grid grid-cols-2 gap-4 w-full md:w-auto">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-24 h-24 md:w-32 md:h-32 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center transform rotate-12 even:-rotate-12 border border-white/20">
                                    <span className="text-4xl">🌾</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Advantages */}
            <section className="py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {advantages.map((adv, i) => (
                            <div key={i} className="space-y-6 group">
                                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-3xl group-hover:bg-green-600 group-hover:-translate-y-2 transition-all">
                                    <span className="group-hover:hidden">{adv.icon}</span>
                                    <span className="hidden group-hover:block">✨</span>
                                </div>
                                <div className="space-y-2">
                                    <h3 className="font-heading text-xl font-bold text-green-950">{adv.title}</h3>
                                    <p className="text-green-900/60 leading-relaxed">{adv.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 bg-green-950/5 relative overflow-hidden">
                {/* Decorative dots using SVG mask or similar can be added here, using CSS for now */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#16a34a_2px,transparent_2px)] [background-size:32px_32px]" />
                
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                        <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Suara Petani</span>
                        <h2 className="font-heading text-4xl md:text-5xl font-black text-green-950">Testimoni Pelanggan</h2>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <TestimonialCard 
                            name="Pak Budi" 
                            role="Petani Padi, Karawang" 
                            content="Bibit Ciherang dari Aneka Tani hasilnya luar biasa. Bulirnya rapat dan tahan hama urat." 
                            rating={5} 
                        />
                        <TestimonialCard 
                            name="Ibu Siti" 
                            role="Pengelola Kebun, Bandung" 
                            content="Pupuk organiknya benar-benar memperbaiki kualitas tanah saya. Pelayanan konsultasinya ramah banget." 
                            rating={5} 
                        />
                        <TestimonialCard 
                            name="Mas Agus" 
                            role="Penyedia Jasa Semprot" 
                            content="Sprayer elektriknya awet. Sudah setahun dipakai harian tidak ada masalah sama sekali." 
                            rating={4} 
                        />
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="py-24">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                        <div className="space-y-4">
                            <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Edukasi</span>
                            <h2 className="font-heading text-4xl md:text-5xl font-black text-green-950">Artikel Pertanian Terbaru</h2>
                        </div>
                        <Link href="/blog" className="group flex items-center gap-2 text-green-600 font-bold hover:gap-4 transition-all">
                            Lihat Semua Artikel
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">
                        {blogPosts.map((post) => (
                            <BlogCard key={post.id} {...post} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
