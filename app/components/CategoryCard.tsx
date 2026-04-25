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
            className="group flex flex-col items-center p-8 bg-white rounded-3xl border border-green-50 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-green-900/5 hover:-translate-y-1 hover:border-green-600"
        >
            <div className="w-20 h-20 flex items-center justify-center bg-green-50 text-4xl rounded-2xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                {icon}
            </div>
            <h3 className="font-heading text-xl font-bold text-green-950 mb-2">{name}</h3>
            <p className="text-sm font-medium text-green-600">{count} Produk</p>
        </Link>
    );
};

export default CategoryCard;
