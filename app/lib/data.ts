export interface Product {
    id: string;
    slug: string;
    name: string;
    category: "pupuk" | "obat" | "bibit" | "alat";
    description: string;
    usage: string;
    price?: string;
    imageUrl: string;
    featured?: boolean;
}

export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    category: string;
    imageUrl: string;
}

export const products: Product[] = [
    // BIBIT
    {
        id: "b1",
        slug: "bibit-padi-unggul-ciherang",
        name: "Bibit Padi Unggul Ciherang",
        category: "bibit",
        description: "Bibit padi varietas Ciherang yang dikenal dengan tekstur nasi yang pulen dan hasil panen melimpah.",
        usage: "Gunakan 25kg bibit per hektar lahan sawah.",
        price: "Rp 15.000/kg",
        imageUrl: "https://images.unsplash.com/photo-1536636314819-38b47910901e?auto=format&fit=crop&q=80&w=800",
        featured: true,
    },
    {
        id: "b2",
        slug: "bibit-jagung-manis-bonanza",
        name: "Bibit Jagung Manis Bonanza",
        category: "bibit",
        description: "Jagung manis kualitas ekspor dengan bulir yang rapat dan rasa yang sangat manis.",
        usage: "Tanam pada kedalaman 3-5 cm dengan jarak antar tanaman 25cm.",
        price: "Rp 45.000/pack",
        imageUrl: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&q=80&w=800",
    },
    // PUPUK
    {
        id: "p1",
        slug: "pupuk-urea-non-subsidi",
        name: "Pupuk Urea Non-Subsidi",
        category: "pupuk",
        description: "Kandungan Nitrogen 46% untuk merangsang pertumbuhan vegetatif tanaman.",
        usage: "Taburkan secara merata di sekitar perakaran atau larutkan dalam air untuk penyiraman.",
        price: "Rp 12.000/kg",
        imageUrl: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?auto=format&fit=crop&q=80&w=800",
        featured: true,
    },
    {
        id: "p2",
        slug: "pupuk-organik-petroganik",
        name: "Pupuk Organik Petroganik",
        category: "pupuk",
        description: "Memperbaiki struktur tanah dan meningkatkan daya serap air tanah.",
        usage: "Gunakan sebagai pupuk dasar sebelum proses penanaman.",
        price: "Rp 35.000/sak",
        imageUrl: "https://images.unsplash.com/photo-1592321675774-3de57f3ee0dc?auto=format&fit=crop&q=80&w=800",
    },
    // OBAT
    {
        id: "o1",
        slug: "pestisida-prevathon",
        name: "Pestisida Prevathon 50SC",
        category: "obat",
        description: "Pengendali ulat grayak dan penggerek batang padi yang sangat efektif.",
        usage: "Campurkan 1-2 ml per 1 liter air, semprotkan pada daun secara merata.",
        price: "Rp 85.000/100ml",
        imageUrl: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800",
        featured: true,
    },
    {
        id: "o2",
        slug: "herbisida-roundup",
        name: "Herbisida Roundup 480SL",
        category: "obat",
        description: "Pembasmi rumput liar/gulma hingga ke akar-akarnya.",
        usage: "Semprotkan pada rumput liar saat kondisi cuaca cerah.",
        price: "Rp 95.000/liter",
        imageUrl: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&q=80&w=800",
    },
    // ALAT
    {
        id: "a1",
        slug: "sprayer-elektrik-cba",
        name: "Sprayer Elektrik CBA 16L",
        category: "alat",
        description: "Alat semprot elektrik dengan kapasitas 16 liter, memudahkan penyemprotan tanpa capek memompa.",
        usage: "Cas baterai penuh sebelum digunakan, gunakan nozzle yang sesuai kebutuhan.",
        price: "Rp 450.000",
        imageUrl: "https://images.unsplash.com/photo-1584483766114-2cea6facdf57?auto=format&fit=crop&q=80&w=800",
        featured: true,
    },
    {
        id: "a2",
        slug: "cangkul-baja-asli",
        name: "Cangkul Baja Asli",
        category: "alat",
        description: "Cangkul dari bahan baja kuat dan tajam, sangat awet untuk mengolah tanah keras.",
        usage: "Gunakan untuk menggali atau meratakan tanah.",
        price: "Rp 120.000",
        imageUrl: "https://images.unsplash.com/photo-1598901861713-a4ad16a7d72e?auto=format&fit=crop&q=80&w=800",
    }
];

export const blogPosts: BlogPost[] = [
    {
        id: "1",
        slug: "tips-menanam-padi",
        title: "5 Tips Agar Hasil Panen Padi Melimpah",
        excerpt: "Rahasia petani sukses dalam mengolah lahan dan memilih bibit padi yang tepat.",
        content: "<p>Menanam padi bukan sekadar menaruh benih di tanah. Perlu pemilihan bibit unggul, pemupukan yang tepat, dan manajemen air yang baik...</p>",
        date: "12 Apr 2026",
        category: "Tips Pertanian",
        imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: "2",
        slug: "cara-basmi-ulat-grayak",
        title: "Cara Efektif Membasmi Ulat Grayak",
        excerpt: "Panduan lengkap cara mengidentifikasi dan membasmi hama ulat grayak pada tanaman jagung.",
        content: "<p>Ulat grayak seringkali menjadi musuh utama petani jagung. Penggunaan pestisida yang tepat waktu sangat krusial...</p>",
        date: "20 Apr 2026",
        category: "Penanganan Hama",
        imageUrl: "https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800",
    }
];

export const categories = [
    { id: "pupuk", name: "Pupuk", icon: "🌱", count: 42 },
    { id: "obat", name: "Obat Tanaman", icon: "💊", count: 28 },
    { id: "bibit", name: "Bibit Tanaman", icon: "🌾", count: 35 },
    { id: "alat", name: "Alat Pertanian", icon: "🚜", count: 15 },
];
