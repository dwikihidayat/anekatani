import type { Metadata } from "next";
import { inter, plusJakartaSans } from "./fonts/fonts";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

export const metadata: Metadata = {
    title: "Aneka Tani - Solusi Pertanian Terpercaya & Modern",
    description: "Toko pertanian Aneka Tani menyediakan bibit unggul, pupuk berkualitas, pestisida, dan alat pertanian terbaik. Pesan mudah via WhatsApp.",
    keywords: "toko pertanian, aneka tani, bibit unggul, pupuk organik, alat pertanian, pestisida, pertanian modern",
    authors: [{ name: "Aneka Tani" }],
    openGraph: {
        title: "Aneka Tani - Mitra Petani Indonesia",
        description: "Solusi lengkap untuk kebutuhan pertanian Anda dengan pelayanan ramah dan cepat.",
        type: "website",
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="id" className={`${inter.variable} ${plusJakartaSans.variable}`}>
            <body className="font-sans antialiased">
                <Navbar />
                <main className="min-h-screen">{children}</main>
                <Footer />
                <WhatsAppButton />
            </body>
        </html>
    );
}

