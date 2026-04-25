import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "../lib/data";

const ProductCard: React.FC<Product> = ({ name, slug, category, price, imageUrl, description }) => {
    const phoneNumber = "6281234567890";
    const waMessage = encodeURIComponent(`Halo Aneka Tani, saya ingin memesan produk: ${name}. Apakah stok tersedia?`);
    const waLink = `https://wa.me/${phoneNumber}?text=${waMessage}`;

    const categoryLabels = {
        pupuk: { label: "Pupuk", color: "bg-green-100 text-green-700" },
        obat: { label: "Obat", color: "bg-red-100 text-red-700" },
        bibit: { label: "Bibit", color: "bg-blue-100 text-blue-700" },
        alat: { label: "Alat", color: "bg-yellow-100 text-yellow-700" },
    };

    const label = categoryLabels[category] || { label: category, color: "bg-gray-100" };

    return (
        <div className="group bg-white rounded-3xl shadow-sm border border-green-50 overflow-hidden hover:shadow-2xl hover:shadow-green-900/10 transition-all duration-500 hover:-translate-y-2">
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                    <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm ${label.color}`}>
                        {label.label}
                    </span>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 space-y-4">
                <Link href={`/produk/${slug}`} className="block">
                    <h3 className="font-heading text-xl font-bold text-green-950 group-hover:text-green-600 transition-colors line-clamp-1">
                        {name}
                    </h3>
                </Link>
                
                <p className="text-sm text-green-900/60 line-clamp-2 leading-relaxed">
                    {description}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-green-50">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold text-green-900/40 tracking-wider">Harga Estimasi</span>
                        <span className="text-lg font-black text-green-700">{price || "Hubungi WA"}</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                    <Link
                        href={`/produk/${slug}`}
                        className="flex items-center justify-center py-3 bg-green-50 text-green-900 font-bold rounded-xl text-sm transition-colors hover:bg-green-100"
                    >
                        Detail
                    </Link>
                    <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 py-3 bg-green-600 text-white font-bold rounded-xl text-sm shadow-lg shadow-green-600/20 hover:bg-green-700 transition-all active:scale-95"
                    >
                        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Pesan
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
