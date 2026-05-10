import React from "react";
import Link from "next/link";
import { BlogPost } from "../lib/data";

const BlogCard: React.FC<BlogPost> = ({ title, excerpt, slug, date, category, imageUrl }) => {
    return (
        <article className="group relative flex flex-col md:flex-row gap-8 p-6 bg-white rounded-[40px] border border-forest-50 shadow-premium hover:shadow-2xl hover:shadow-forest-900/10 transition-all duration-500 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-forest-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-amber-100/50 transition-colors" />
            
            <div className="w-full md:w-56 h-56 rounded-[32px] overflow-hidden flex-shrink-0 shadow-lg relative">
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            <div className="flex flex-col justify-center py-2 relative z-10">
                <div className="flex items-center gap-4 mb-4">
                    <span className="px-4 py-1.5 bg-forest-100 text-forest-700 rounded-xl text-[10px] font-black uppercase tracking-[0.2em]">
                        {category}
                    </span>
                    <div className="w-1 h-1 bg-forest-900/20 rounded-full" />
                    <span className="text-xs text-forest-900/40 font-bold uppercase tracking-widest">{date}</span>
                </div>
                
                <Link href={`/blog/${slug}`}>
                    <h3 className="font-heading text-2xl md:text-3xl font-black text-forest-800 mb-4 group-hover:text-forest-600 transition-colors leading-tight tracking-tight">
                        {title}
                    </h3>
                </Link>
                
                <p className="text-base text-forest-900/50 line-clamp-2 leading-relaxed mb-8 font-medium">
                    {excerpt}
                </p>
                
                <Link 
                    href={`/blog/${slug}`}
                    className="mt-auto inline-flex items-center gap-3 text-forest-700 font-black text-sm uppercase tracking-widest hover:text-forest-500 transition-colors group/btn"
                >
                    Baca Selengkapnya
                    <div className="w-8 h-8 rounded-full bg-forest-50 flex items-center justify-center group-hover/btn:bg-forest-600 group-hover/btn:text-white transition-all">
                        <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </div>
                </Link>
            </div>
        </article>
    );
};

export default BlogCard;
