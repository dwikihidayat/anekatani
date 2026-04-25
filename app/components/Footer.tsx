import React from "react";
import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-green-950 text-white pt-24 pb-12 overflow-hidden relative">
            {/* Decorative Background */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-green-900/40 blob-shape translate-y-1/2 translate-x-1/2" />
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
                    {/* Brand */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
                                <span className="text-white text-xl font-bold">A</span>
                            </div>
                            <span className="font-heading text-2xl font-bold">Aneka Tani</span>
                        </Link>
                        <p className="text-green-100/60 leading-relaxed max-w-xs">
                            Solusi lengkap kebutuhan pertanian Anda. Dari bibit hingga teknologi penyemprotan modern.
                        </p>
                        <div className="flex gap-4">
                            {["fb", "ig", "wa"].map((social) => (
                                <a key={social} href="#" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-green-600 transition-colors">
                                    <span className="text-xs font-bold uppercase">{social}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-heading text-lg font-bold mb-8 text-earth-400">Tautan</h4>
                        <ul className="space-y-4">
                            {["Beranda", "Katalog Produk", "Artikel Blog", "Tentang Kami", "Hubungi Kami"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-green-100/60 hover:text-white transition-colors flex items-center gap-2 group">
                                        <span className="w-1.5 h-1.5 bg-green-600 rounded-full scale-0 group-hover:scale-100 transition-transform" />
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="font-heading text-lg font-bold mb-8 text-earth-400">Kategori</h4>
                        <ul className="space-y-4">
                            {["Pupuk Organik", "Benih & Bibit", "Pestisida & Obat", "Alat Pertanian"].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-green-100/60 hover:text-white transition-colors">
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading text-lg font-bold mb-8 text-earth-400">Kontak Kami</h4>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <span className="w-10 h-10 bg-green-900 rounded-xl flex items-center justify-center flex-shrink-0">📍</span>
                                <p className="text-sm text-green-100/60">Jl. Pertanian No. 123, Bandung, Jawa Barat 40123</p>
                            </li>
                            <li className="flex gap-4">
                                <span className="w-10 h-10 bg-green-900 rounded-xl flex items-center justify-center flex-shrink-0">📞</span>
                                <p className="text-sm text-green-100/60">0812-3456-7890<br />(022) 1234-5678</p>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-green-100/40 font-medium">
                    <p>© 2026 Aneka Tani. All rights reserved.</p>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
                        <a href="#" className="hover:text-white transition-colors">Privasi</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
