"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Beranda", href: "/" },
        { name: "Katalog", href: "/katalog" },
        { name: "Blog", href: "/blog" },
        { name: "Kontak", href: "/kontak" },
    ];

    return (
        <nav
            className={`fixed top-4 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 w-[95%] max-w-7xl rounded-2xl ${
                scrolled 
                ? "glass shadow-premium py-2" 
                : "bg-transparent py-4"
            }`}
        >
            <div className="container mx-auto px-6 md:px-8">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative w-11 h-11 bg-forest-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-forest-600/20">
                            <span className="text-white text-xl font-black">A</span>
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-amber-400 rounded-full border-2 border-white" />
                        </div>
                        <div className="flex flex-col">
                            <span className="font-heading text-xl font-black leading-none text-forest-800">
                                Aneka Tani
                            </span>
                            <span className="text-[10px] tracking-[0.2em] uppercase text-forest-500 font-bold">Premium Agro</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-sm font-bold transition-all hover:text-forest-600 relative group ${
                                    pathname === link.href ? "text-forest-600" : "text-forest-800/70"
                                }`}
                            >
                                {link.name}
                                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-forest-600 transition-all duration-300 group-hover:w-full ${pathname === link.href ? "w-full" : ""}`} />
                            </Link>
                        ))}
                        <Link
                            href="/kontak"
                            className="bg-forest-700 hover:bg-forest-800 text-white px-8 py-3 rounded-xl text-sm font-bold shadow-xl shadow-forest-700/20 hover:shadow-forest-700/40 hover:-translate-y-0.5 transition-all"
                        >
                            Hubungi Kami
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-forest-800 p-2 hover:bg-forest-100 rounded-xl transition-colors"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-forest-900/60 backdrop-blur-md z-[-1] transition-all duration-500 md:hidden ${
                    isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Menu Drawer */}
            <div
                className={`fixed top-0 right-0 h-screen w-[320px] bg-white z-[200] shadow-2xl transition-transform duration-700 cubic-bezier(0.87, 0, 0.13, 1) md:hidden ${
                    isMenuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="p-10 flex flex-col h-full bg-grain">
                    <div className="flex justify-between items-center mb-12">
                        <span className="font-heading text-2xl font-black text-forest-800">Menu</span>
                        <button onClick={() => setIsMenuOpen(false)} className="bg-forest-50 text-forest-800 p-2 rounded-xl">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex flex-col gap-8">
                        {navLinks.map((link, i) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                style={{ transitionDelay: `${i * 100}ms` }}
                                className={`text-3xl font-black transition-all ${
                                    isMenuOpen ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
                                } ${
                                    pathname === link.href ? "text-forest-600" : "text-forest-800/40 hover:text-forest-800"
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    <div className="mt-auto pt-10">
                        <Link
                            href="/kontak"
                            onClick={() => setIsMenuOpen(false)}
                            className="block w-full bg-forest-700 text-white text-center py-5 rounded-2xl font-bold shadow-2xl shadow-forest-700/30 text-lg"
                        >
                            Hubungi Kami
                        </Link>
                        <div className="mt-12 text-center">
                            <p className="text-sm font-bold text-forest-900/30 tracking-widest uppercase">Aneka Tani • 2026</p>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

