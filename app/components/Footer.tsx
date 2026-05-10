import React from "react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-forest-800 text-white pt-32 pb-16 overflow-hidden relative">
            <div className="absolute inset-0 bg-grain opacity-5" />
            
            <div className="container mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
                    {/* Brand */}
                    <div className="space-y-10">
                        <Link href="/" className="flex items-center gap-4 group">
                            <div className="w-14 h-14 bg-forest-600 rounded-[20px] flex items-center justify-center shadow-2xl shadow-forest-600/20 group-hover:rotate-12 transition-transform">
                                <span className="text-white text-2xl font-black">A</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading text-2xl font-black tracking-tight">Aneka Tani</span>
                                <span className="text-[10px] tracking-[0.3em] uppercase text-forest-400 font-bold">Premium Agriculture</span>
                            </div>
                        </Link>
                        <p className="text-forest-100/40 leading-relaxed font-medium">
                            Menghubungkan tradisi bertani dengan teknologi modern untuk masa depan pangan Indonesia yang lebih baik.
                        </p>
                        <div className="flex gap-4">
                            {["Instagram", "WhatsApp", "YouTube"].map((social) => (
                                <a 
                                    key={social} 
                                    href="#" 
                                    className="px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-forest-600 transition-all border border-white/5"
                                >
                                    {social}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-heading text-lg font-black mb-10 text-amber-400 uppercase tracking-widest">Perusahaan</h4>
                        <ul className="space-y-5">
                            {[
                                { name: "Tentang Kami", href: "/tentang" },
                                { name: "Katalog Produk", href: "/katalog" },
                                { name: "Artikel Blog", href: "/blog" },
                                { name: "Hubungi Kami", href: "/kontak" }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-forest-100/60 hover:text-white transition-all flex items-center gap-4 group font-bold">
                                        <div className="w-1.5 h-1.5 bg-amber-400 rounded-full scale-0 group-hover:scale-100 transition-transform" />
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="font-heading text-lg font-black mb-10 text-amber-400 uppercase tracking-widest">Kategori</h4>
                        <ul className="space-y-5">
                            {["Pupuk Organik", "Benih & Bibit", "Pestisida Modern", "Alat Pertanian"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-forest-100/60 hover:text-white transition-all font-bold">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading text-lg font-black mb-10 text-amber-400 uppercase tracking-widest">Kontak</h4>
                        <ul className="space-y-8">
                            <li className="flex gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl border border-white/5">📍</div>
                                <p className="text-sm text-forest-100/50 font-medium leading-relaxed">
                                    Jl. Pertanian Modern No. 45<br />Bandung, Jawa Barat 40123
                                </p>
                            </li>
                            <li className="flex gap-6">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl border border-white/5">📞</div>
                                <p className="text-sm text-forest-100/50 font-medium leading-relaxed">
                                    +62 812 3456 7890<br />support@anekatani.com
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
                    <p className="text-sm font-bold text-forest-100/20 uppercase tracking-[0.2em]">
                        © 2026 Aneka Tani • Sustainable Growth
                    </p>
                    <div className="flex gap-12 text-xs font-black uppercase tracking-widest text-forest-100/30">
                        <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
                        <a href="#" className="hover:text-white transition-colors">Privasi</a>
                    </div>
                </div>
            </div>
            
            {/* Decorative Corner */}
            <div className="absolute bottom-[-100px] right-[-100px] w-64 h-64 bg-forest-600/10 rounded-full blur-[80px]" />
        </footer>
    );
};

export default Footer;
