import React from "react";
import Link from "next/link";
import { blogPosts } from "../../lib/data";
import { notFound } from "next/navigation";

interface PageProps {
    params: Promise<{ slug: string }>;
}

const BlogDetailPage = async ({ params }: PageProps) => {
    const { slug } = await params;
    const post = blogPosts.find((p) => p.slug === slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="pt-32 pb-24 bg-white min-h-screen">
            <div className="container mx-auto px-4 md:px-6">
                {/* Breadcrumbs */}
                <nav className="flex gap-2 text-sm font-medium text-green-900/40 mb-12">
                    <Link href="/" className="hover:text-green-600">Beranda</Link>
                    <span>/</span>
                    <Link href="/blog" className="hover:text-green-600">Blog</Link>
                    <span>/</span>
                    <span className="text-green-950 font-bold line-clamp-1">{post.title}</span>
                </nav>

                <article className="max-w-4xl mx-auto">
                    {/* Header */}
                    <header className="space-y-6 mb-12">
                        <div className="flex items-center gap-4">
                            <span className="px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold uppercase tracking-widest">
                                {post.category}
                            </span>
                            <span className="text-sm text-green-900/40 font-medium">{post.date}</span>
                        </div>
                        <h1 className="font-heading text-4xl md:text-6xl font-black text-green-950 leading-tight">
                            {post.title}
                        </h1>
                    </header>

                    {/* Featured Image */}
                    <div className="aspect-video rounded-[40px] overflow-hidden mb-16 shadow-2xl">
                        <img 
                            src={post.imageUrl} 
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Content */}
                    <div className="prose prose-lg prose-green max-w-none prose-headings:font-heading prose-headings:font-black prose-headings:text-green-950 prose-p:text-green-900/70 prose-p:leading-relaxed">
                        <div dangerouslySetInnerHTML={{ __html: post.content }} />
                        
                        <p className="mt-12">
                            Demikian tips singkat dari kami. Semoga bermanfaat bagi produktivitas lahan Anda. Jika ada pertanyaan lebih lanjut mengenai teknik atau produk yang disebutkan, jangan ragu untuk berkonsultasi dengan kami.
                        </p>
                    </div>

                    {/* Footer / CTA */}
                    <div className="mt-20 pt-12 border-t border-green-50">
                        <div className="bg-green-50 p-8 md:p-12 rounded-[40px] flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="space-y-2">
                                <h3 className="font-heading text-2xl font-bold text-green-950">Konsultasi Gratis</h3>
                                <p className="text-green-900/60 leading-relaxed">
                                    Punya masalah dengan hama atau kebingungan memilih bibit?
                                </p>
                            </div>
                            <Link 
                                href="/kontak"
                                className="px-10 py-5 bg-green-600 text-white font-bold rounded-2xl shadow-xl shadow-green-600/20 hover:bg-green-700 transition-all text-center whitespace-nowrap"
                            >
                                Tanya Tim Ahli WA
                            </Link>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    );
};

export default BlogDetailPage;
