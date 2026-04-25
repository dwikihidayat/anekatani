"use client";

import React, { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import { products, categories } from "../lib/data";

const KatalogPage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
            const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
    }, [searchQuery, selectedCategory]);

    return (
        <div className="pt-32 pb-24 bg-green-50/30 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
                    <h1 className="font-heading text-4xl md:text-5xl font-black text-green-950">Katalog Produk</h1>
                    <p className="text-green-900/60 leading-relaxed">
                        Temukan berbagai kebutuhan pertanian berkualitas tinggi untuk meningkatkan produktivitas Anda.
                    </p>
                </div>

                {/* Filter & Search Section */}
                <div className="bg-white p-6 rounded-3xl border border-green-50 shadow-sm mb-12 space-y-6 md:space-y-0 md:flex md:items-center md:justify-between md:gap-8">
                    <div className="relative flex-1">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-900/40">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </span>
                        <input
                            type="text"
                            placeholder="Cari nama produk..."
                            className="w-full pl-12 pr-4 py-4 bg-green-50 border border-green-100 rounded-2xl focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition-all"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <button
                            onClick={() => setSelectedCategory("all")}
                            className={`px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                                selectedCategory === "all"
                                    ? "bg-green-600 text-white shadow-lg shadow-green-600/20"
                                    : "bg-green-50 text-green-900/60 hover:bg-green-100"
                            }`}
                        >
                            Semua
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                                    selectedCategory === cat.id
                                        ? "bg-green-600 text-white shadow-lg shadow-green-600/20"
                                        : "bg-green-50 text-green-900/60 hover:bg-green-100"
                                }`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Grid Section */}
                {filteredProducts.length > 0 ? (
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {filteredProducts.map((product) => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 space-y-4">
                        <div className="text-6xl">🔍</div>
                        <h3 className="text-xl font-bold text-green-950">Produk Tidak Ditemukan</h3>
                        <p className="text-green-900/60">Coba gunakan kata kunci pencarian yang lain.</p>
                        <button 
                            onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }}
                            className="text-green-600 font-bold underline"
                        >
                            Reset Filter
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default KatalogPage;
