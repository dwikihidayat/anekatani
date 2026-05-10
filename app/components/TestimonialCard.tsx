import React from "react";

interface TestimonialProps {
    name: string;
    role: string;
    content: string;
    rating: number;
}

const TestimonialCard: React.FC<TestimonialProps> = ({ name, role, content, rating }) => {
    return (
        <div className="bg-white p-10 rounded-[40px] border border-forest-50 shadow-premium relative group hover:bg-forest-700 transition-all duration-700 hover:-translate-y-2">
            {/* Quote Icon */}
            <div className="absolute top-10 right-10 text-forest-100 group-hover:text-forest-400/20 transition-colors">
                <svg className="w-16 h-16 fill-current" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
            </div>

            <div className="flex gap-1.5 mb-8">
                {[...Array(5)].map((_, i) => (
                    <svg
                        key={i}
                        className={`w-5 h-5 ${i < rating ? "text-amber-400" : "text-forest-100"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                    >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 1.07a1 1 0 00.95.69h1.127l1.127 1.127a1 1 0 00.1.9c-.29.45.083.93.58 1.05l1.157.26a1 1 0 01.76 1.14l-.19 1.18a1 1 0 01-.89.84l-1.18.14a1 1 0 00-.86.95l-.11 1.19a1 1 0 01-1.09.91l-1.19-.07a1 1 0 00-.96.65l-.47 1.1a1 1 0 01-1.84 0l-.47-1.1a1 1 0 00-.96-.65l-1.19.07a1 1 0 01-1.09-.91l-.11-1.19a1 1 0 00-.86-.95l-1.18-.14a1 1 0 01-.89-.84l-.19-1.18a1 1 0 01.76-1.14l1.157-.26a1 1 0 00.58-1.05c-.09-.45.03-.9.31-1.2l-.72-1.2a1 1 0 01.1-1.28L9.05 2.93z" />
                    </svg>
                ))}
            </div>

            <p className="text-xl text-forest-800 font-bold italic mb-10 group-hover:text-white transition-colors leading-relaxed tracking-tight">
                "{content}"
            </p>

            <div className="flex items-center gap-5 pt-8 border-t border-forest-50/50 group-hover:border-white/10 transition-colors">
                <div className="w-14 h-14 bg-forest-100 rounded-2xl flex items-center justify-center font-black text-xl text-forest-700 group-hover:bg-white group-hover:text-forest-700 transition-all group-hover:rotate-6 shadow-sm">
                    {name.charAt(0)}
                </div>
                <div>
                    <h4 className="font-black text-lg text-forest-800 group-hover:text-white transition-colors tracking-tight">{name}</h4>
                    <p className="text-sm font-bold text-forest-900/40 group-hover:text-forest-100/50 transition-colors uppercase tracking-widest">{role}</p>
                </div>
            </div>
        </div>
    );
};

export default TestimonialCard;
