import React from "react";
import Link from "next/link";
import { products } from "../../lib/data";
import ProductCard from "../../components/ProductCard";
import { notFound } from "next/navigation";

// Next.js 15+ requires params to be a Promise
interface PageProps {
    params: Promise<{ slug: string }>;
}

const ProductDetailPage = async ({ params }: PageProps) => {
    const { slug } = await params;
    const product = products.find((p) => p.slug === slug);

    if (!product) {
        notFound();
    }

    const relatedProducts = products
        .filter((p) => p.category === product.category && p.slug !== product.slug)
        .slice(0, 4);

    const waMessage = encodeURIComponent(`Halo Aneka Tani, saya ingin membeli produk ini: ${product.name}. Mohon info harga dan ketersediaan stok.`);
    const waLink = `https://wa.me/6281234567890?text=${waMessage}`;

    return (
        <div className="pt-32 pb-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                {/* Breadcrumbs */}
                <nav className="flex gap-2 text-sm font-medium text-green-900/40 mb-12">
                    <Link href="/" className="hover:text-green-600">Beranda</Link>
                    <span>/</span>
                    <Link href="/katalog" className="hover:text-green-600">Katalog</Link>
                    <span>/</span>
                    <span className="text-green-950 font-bold">{product.name}</span>
                </nav>

                <div className="grid lg:grid-cols-2 gap-16 mb-24">
                    {/* Image Section */}
                    <div className="space-y-6">
                        <div className="aspect-square rounded-[40px] overflow-hidden bg-green-50 border border-green-100">
                            <img 
                                src={product.imageUrl} 
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Info Section */}
                    <div className="flex flex-col">
                        <div className="space-y-6 mb-10 pb-10 border-b border-green-50">
                            <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-widest">
                                {product.category}
                            </span>
                            <h1 className="font-heading text-4xl md:text-5xl font-black text-green-950 leading-tight">
                                {product.name}
                            </h1>
                            <div className="flex items-center gap-4">
                                <span className="text-3xl font-black text-green-600">{product.price || "Hubungi Kami"}</span>
                                <span className="px-3 py-1 bg-earth-400 text-green-950 text-[10px] font-bold rounded-lg uppercase">Stok Tersedia</span>
                            </div>
                            <p className="text-lg text-green-900/60 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Usage Info */}
                        <div className="space-y-6 mb-12">
                            <h3 className="font-heading text-xl font-bold text-green-950 flex items-center gap-2">
                                <span className="w-8 h-8 bg-green-950 text-white rounded-lg flex items-center justify-center text-sm">✓</span>
                                Cara Penggunaan
                            </h3>
                            <div className="bg-green-50 p-6 rounded-3xl border-l-4 border-green-600">
                                <p className="text-green-900/80 leading-relaxed italic">
                                    {product.usage}
                                </p>
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="grid sm:grid-cols-2 gap-4 mt-auto">
                            <a 
                                href={waLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-center gap-3 py-5 bg-[#25D366] text-white font-bold rounded-2xl shadow-xl shadow-green-900/10 hover:bg-[#128C7E] transition-all"
                            >
                                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                                Beli via WhatsApp
                            </a>
                            <button className="py-5 border-2 border-green-100 text-green-950 font-bold rounded-2xl hover:border-green-600 transition-all">
                                Katalog Lainnya
                            </button>
                        </div>
                    </div>
                </div>

                {/* Related Products */}
                {relatedProducts.length > 0 && (
                    <div className="space-y-12">
                        <div className="flex justify-between items-end">
                            <h2 className="font-heading text-3xl font-black text-green-950">Produk Terkait</h2>
                            <Link href="/katalog" className="text-green-600 font-bold hover:underline">Lihat Semua</Link>
                        </div>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p.id} {...p} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductDetailPage;
