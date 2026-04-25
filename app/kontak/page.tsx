import React from "react";

const KontakPage = () => {
    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                    <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Hubungi Kami</span>
                    <h1 className="font-heading text-4xl md:text-6xl font-black text-green-950">Kami Siap Melayani Anda</h1>
                    <p className="text-green-900/60 text-lg leading-relaxed">
                        Punya pertanyaan seputar produk atau konsultasi masalah pertanian? Tim ahli kami siap membantu setiap hari.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Contact Info Cards */}
                    <div className="space-y-8">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="bg-green-50 p-8 rounded-3xl border border-green-100 shadow-sm space-y-4">
                                <div className="w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-green-600/20">
                                    📞
                                </div>
                                <h3 className="font-heading text-xl font-bold text-green-950">WhatsApp</h3>
                                <p className="text-sm text-green-900/60 leading-relaxed">
                                    Respon cepat untuk pemesanan & tanya stok.
                                </p>
                                <a href="https://wa.me/6281234567890" target="_blank" className="block font-black text-green-600 hover:underline">
                                    0812-3456-7890
                                </a>
                            </div>

                            <div className="bg-green-50 p-8 rounded-3xl border border-green-100 shadow-sm space-y-4">
                                <div className="w-12 h-12 bg-green-600 text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-green-600/20">
                                    🏢
                                </div>
                                <h3 className="font-heading text-xl font-bold text-green-950">Alamat Toko</h3>
                                <p className="text-sm text-green-900/60 leading-relaxed">
                                    Kunjungi kami langsung untuk melihat fisik produk.
                                </p>
                                <p className="font-bold text-green-950">
                                    Jl. Pertanian No. 123, Bandung
                                </p>
                            </div>
                        </div>

                        <div className="bg-green-950 p-12 rounded-[40px] text-white relative overflow-hidden">
                            <div className="absolute inset-0 bg-grain opacity-20" />
                            <div className="relative z-10 space-y-8">
                                <h3 className="font-heading text-3xl font-bold text-earth-400">Jam Operasional</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center pb-4 border-b border-white/10">
                                        <span className="font-medium">Senin - Jumat</span>
                                        <span className="font-black">08:00 - 17:00</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-4 border-b border-white/10">
                                        <span className="font-medium">Sabtu</span>
                                        <span className="font-black">08:00 - 15:00</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="font-medium">Minggu</span>
                                        <span className="px-3 py-1 bg-red-500 rounded-lg text-[10px] font-black uppercase">Tutup</span>
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <p className="text-sm text-green-100/40">
                                        *Layanan WhatsApp tetap dibuka 24 jam (respon menyesuaikan jam operasional).
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Google Maps / Map Placeholder */}
                    <div className="h-full min-h-[400px] bg-green-50 rounded-[40px] border border-green-100 overflow-hidden relative shadow-2xl">
                        {/* Placeholder for real iframe */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center space-y-6">
                            <div className="w-20 h-20 bg-green-200 rounded-full flex items-center justify-center text-4xl animate-bounce">
                                📍
                            </div>
                            <h3 className="text-2xl font-black text-green-950">Lokasi Toko</h3>
                            <p className="text-green-900/60 leading-relaxed">
                                Klik tombol di bawah untuk melihat rute di Google Maps.
                            </p>
                            <a 
                                href="https://maps.google.com" 
                                target="_blank"
                                className="px-8 py-4 bg-green-950 text-white font-bold rounded-2xl hover:bg-green-800 transition-colors shadow-xl"
                            >
                                Buka di Google Maps
                            </a>
                        </div>
                        {/* In a real project, user would replace the above with an <iframe> */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default KontakPage;
