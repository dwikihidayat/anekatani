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
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
                scrolled ? "bg-white/80 backdrop-blur-md shadow-lg py-2" : "bg-transparent py-4"
            }`}
        >
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="relative w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform">
                            <span className="text-white text-xl font-bold">A</span>
                            <div className="absolute -top-1 -right-1 w-4 h-4 bg-earth-400 rounded-full" />
                        </div>
                        <div className="flex flex-col">
                            <span className={`font-heading text-xl font-bold leading-none ${scrolled ? "text-green-900" : "text-green-800"}`}>
                                Aneka Tani
                            </span>
                            <span className="text-[10px] tracking-widest uppercase text-green-600 font-medium">Mitra Petani</span>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`text-sm font-semibold transition-colors hover:text-green-600 ${
                                    pathname === link.href ? "text-green-600" : "text-green-900/70"
                                }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            href="/kontak"
                            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-md hover:shadow-xl transition-all"
                        >
                            Hubungi Kami
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-green-900 p-2"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                className={`fixed inset-0 bg-green-900/50 backdrop-blur-sm z-[-1] transition-opacity duration-300 md:hidden ${
                    isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Menu Drawer */}
            <div
                className={`fixed top-0 right-0 h-screen w-[280px] bg-white z-[200] shadow-2xl transition-transform duration-500 md:hidden ${
                    isMenuOpen ? "translate-x-0" : "translate-x-full"
                }`}
            >
                <div className="p-8 flex flex-col h-full">
                    <div className="flex justify-between items-center mb-10">
                        <span className="font-heading text-xl font-bold text-green-900">Menu</span>
                        <button onClick={() => setIsMenuOpen(false)} className="text-green-900 p-1">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <div className="flex flex-col gap-6">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className={`text-xl font-bold transition-colors ${
                                    pathname === link.href ? "text-green-600" : "text-green-900/70"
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
                            className="block w-full bg-green-600 text-white text-center py-4 rounded-2xl font-bold shadow-lg"
                        >
                            Hubungi Kami
                        </Link>
                        <div className="mt-8 text-center">
                            <p className="text-sm text-green-900/50">Aneka Tani © 2026</p>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
