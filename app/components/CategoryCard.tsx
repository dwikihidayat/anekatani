import React from "react";
import Link from "next/link";

interface CategoryCardProps {
    id: string;
    name: string;
    icon: string;
    count: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ id, name, icon, count }) => {
    return (
        <Link 
            href={`/katalog?category=${id}`}
            className="group relative flex flex-col items-center p-10 bg-white rounded-[40px] border border-forest-50 shadow-premium transition-all duration-500 hover:shadow-2xl hover:shadow-forest-900/10 hover:-translate-y-2 overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-32 h-32 bg-forest-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-amber-100/50 transition-colors" />
            
            <div className="relative w-24 h-24 flex items-center justify-center bg-forest-50 text-5xl rounded-[32px] mb-8 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 shadow-inner">
                <span className="filter drop-shadow-lg">{icon}</span>
            </div>
            
            <div className="relative text-center space-y-1">
                <h3 className="font-heading text-2xl font-black text-forest-800 tracking-tight group-hover:text-forest-600 transition-colors">
                    {name}
                </h3>
                <p className="text-xs font-black text-forest-900/30 uppercase tracking-[0.2em]">
                    {count} Koleksi
                </p>
            </div>

            {/* Hover Arrow */}
            <div className="absolute bottom-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="w-6 h-6 text-forest-600 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </div>
        </Link>
    );
};

export default CategoryCard;
