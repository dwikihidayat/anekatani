import React from "react";
import Link from "next/link";
import { BlogPost } from "../lib/data";

const BlogCard: React.FC<BlogPost> = ({ title, excerpt, slug, date, category, imageUrl }) => {
    return (
        <article className="group flex flex-col md:flex-row gap-6 p-4 bg-white rounded-3xl border border-green-50 shadow-sm hover:shadow-xl hover:shadow-green-900/5 transition-all duration-300">
            <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0">
                <img 
                    src={imageUrl} 
                    alt={title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
            </div>
            
            <div className="flex flex-col py-2">
                <div className="flex items-center gap-3 mb-3">
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                        {category}
                    </span>
                    <span className="text-xs text-green-900/40 font-medium">{date}</span>
                </div>
                
                <Link href={`/blog/${slug}`}>
                    <h3 className="font-heading text-xl font-bold text-green-950 mb-3 group-hover:text-green-600 transition-colors">
                        {title}
                    </h3>
                </Link>
                
                <p className="text-sm text-green-900/60 line-clamp-2 leading-relaxed mb-6">
                    {excerpt}
                </p>
                
                <Link 
                    href={`/blog/${slug}`}
                    className="mt-auto inline-flex items-center gap-2 text-green-600 font-bold text-sm"
                >
                    Baca Selengkapnya
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </Link>
            </div>
        </article>
    );
};

export default BlogCard;
