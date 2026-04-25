import React from "react";
import BlogCard from "../components/BlogCard";
import { blogPosts } from "../lib/data";

const BlogPage = () => {
    return (
        <div className="pt-32 pb-24 bg-green-50/20 min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
                    <span className="text-green-600 font-bold uppercase tracking-widest text-sm">Pusat Edukasi</span>
                    <h1 className="font-heading text-4xl md:text-6xl font-black text-green-950">Tips & Artikel Pertanian</h1>
                    <p className="text-green-900/60 text-lg leading-relaxed">
                        Dapatkan wawasan terbaru seputar teknik bertani, manajemen hama, dan rekomendasi produk untuk hasil panen terbaik.
                    </p>
                </div>

                {/* Featured Blog (Optional, just using grid for now) */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {blogPosts.map((post) => (
                        <BlogCard key={post.id} {...post} />
                    ))}
                    {/* Placeholder for more if data grow */}
                </div>
                
                {/* Information Banner */}
                <div className="mt-24 p-12 bg-green-950 rounded-[40px] text-center space-y-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-grain opacity-20" />
                    <h2 className="font-heading text-3xl font-bold text-white relative z-10">Ingin artikel tertentu dibahas?</h2>
                    <p className="text-green-100/60 relative z-10">Kirimkan saran topik artikel melalui WhatsApp kami.</p>
                    <a 
                        href="https://wa.me/6281234567890" 
                        className="inline-block px-8 py-4 bg-green-600 text-white font-bold rounded-2xl relative z-10 hover:bg-green-700 transition-colors"
                    >
                        Kirim Saran
                    </a>
                </div>
            </div>
        </div>
    );
};

export default BlogPage;
