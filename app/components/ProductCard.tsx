import React from "react";
import Link from "next/link";
import { Product } from "../lib/data";

const ProductCard: React.FC<Product> = ({ name, slug, category, price, imageUrl, description }) => {
    const phoneNumber = "6281234567890";
    const waMessage = encodeURIComponent(`Halo Aneka Tani, saya ingin memesan produk: ${name}. Apakah stok tersedia?`);
    const waLink = `https://wa.me/${phoneNumber}?text=${waMessage}`;

    const categoryLabels = {
        pupuk: { label: "Pupuk", color: "bg-forest-100 text-forest-700", icon: "🌱" },
        obat: { label: "Obat", color: "bg-red-50 text-red-600", icon: "💊" },
        bibit: { label: "Bibit", color: "bg-amber-50 text-amber-600", icon: "🌾" },
        alat: { label: "Alat", color: "bg-blue-50 text-blue-600", icon: "🚜" },
    };

    const label = categoryLabels[category] || { label: category, color: "bg-gray-100", icon: "📦" };

    return (
        <div className="group relative bg-white rounded-[32px] overflow-hidden shadow-premium hover:shadow-2xl hover:shadow-forest-900/10 transition-all duration-500 hover:-translate-y-2 border border-forest-100/50">
            {/* Image Section */}
            <div className="relative h-72 overflow-hidden">
                <img
                    src={imageUrl}
                    alt={name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="absolute top-5 left-5 flex items-center gap-2">
                    <div className={`px-4 py-2 rounded-2xl glass shadow-premium flex items-center gap-2`}>
                        <span className="text-sm">{label.icon}</span>
                        <span className="text-[10px] font-black uppercase tracking-widest text-forest-800">
                            {label.label}
                        </span>
                    </div>
                </div>
                
                {/* Quick View Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Link 
                        href={`/produk/${slug}`}
                        className="px-8 py-3 glass rounded-xl font-black text-sm text-forest-800 shadow-2xl backdrop-blur-md transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                    >
                        Lihat Detail
                    </Link>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-8 space-y-6">
                <div className="space-y-2">
                    <h3 className="font-heading text-2xl font-black text-forest-800 group-hover:text-forest-600 transition-colors line-clamp-1 tracking-tight">
                        {name}
                    </h3>
                    <p className="text-sm font-medium text-forest-900/50 line-clamp-2 leading-relaxed">
                        {description}
                    </p>
                </div>

                <div className="flex items-end justify-between pt-6 border-t border-forest-50">
                    <div className="space-y-1">
                        <span className="text-[10px] uppercase font-black text-forest-900/30 tracking-[0.2em]">Harga Terbaik</span>
                        <p className="text-2xl font-black text-forest-700 leading-none">{price || "Tanya WA"}</p>
                    </div>
                    
                    <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center w-12 h-12 bg-forest-700 text-white rounded-2xl shadow-xl shadow-forest-700/20 hover:bg-forest-800 hover:rotate-12 transition-all group/wa"
                    >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
