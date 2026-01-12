import React from 'react';

const newsItems = [
  {
    id: 1,
    title: "Progres Pembangunan Tahap 1 Mencapai 80%",
    date: "12 Januari 2026",
    category: "Update Progres",
    excerpt: "Pembangunan infrastruktur jalan utama dan drainase di area klaster Jasmine hampir selesai tepat waktu.",
    image: "https://placehold.co/800x500/1a2e26/white?text=Update+Pembangunan"
  },
  {
    id: 2,
    title: "Promo Spesial Awal Tahun: Bebas Biaya KPR",
    date: "05 Januari 2026",
    category: "Promo",
    excerpt: "Dapatkan penawaran khusus bebas biaya KPR dan subsidi bunga untuk 5 unit pertama di bulan ini.",
    image: "https://placehold.co/800x500/c5a358/white?text=Promo+Januari"
  },
  {
    id: 3,
    title: "Akses Tol Bocimi Seksi 2 Memperlancar Perjalanan",
    date: "28 Desember 2025",
    category: "Info Lokasi",
    excerpt: "Kehadiran Tol Bocimi Seksi 2 membuat perjalanan dari Bumi Indah Caringin menuju Jakarta kini lebih singkat.",
    image: "https://placehold.co/800x500/1a2e26/white?text=Akses+Tol"
  },
  {
    id: 4,
    title: "Progres Pembangunan Tahap 1 Mencapai 80%",
    date: "12 Januari 2026",
    category: "Update Progres",
    excerpt: "Pembangunan infrastruktur jalan utama dan drainase di area klaster Jasmine hampir selesai tepat waktu.",
    image: "https://placehold.co/800x500/1a2e26/white?text=Update+Pembangunan"
  },
  {
    id: 5,
    title: "Promo Spesial Awal Tahun: Bebas Biaya KPR",
    date: "05 Januari 2026",
    category: "Promo",
    excerpt: "Dapatkan penawaran khusus bebas biaya KPR dan subsidi bunga untuk 5 unit pertama di bulan ini.",
    image: "https://placehold.co/800x500/c5a358/white?text=Promo+Januari"
  },
  {
    id: 6,
    title: "Akses Tol Bocimi Seksi 2 Memperlancar Perjalanan",
    date: "28 Desember 2025",
    category: "Info Lokasi",
    excerpt: "Kehadiran Tol Bocimi Seksi 2 membuat perjalanan dari Bumi Indah Caringin menuju Jakarta kini lebih singkat.",
    image: "https://placehold.co/800x500/1a2e26/white?text=Akses+Tol"
  }
];

export default function News() {
  return (
    <div className="pt-32 pb-24 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Halaman */}
        <header className="mb-16 text-center" data-aos="fade-up">
          <h2 className="text-amber-600 font-bold tracking-[0.3em] text-xs uppercase mb-3">Update Terbaru</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-emerald-950 italic">Kabar Dari Bumi Indah</h3>
        </header>

        {/* Grid Berita */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {newsItems.map((item, index) => (
            <article 
              key={item.id} 
              data-aos="fade-up" 
              data-aos-delay={index * 150}
              className="bg-white group cursor-pointer overflow-hidden rounded-sm shadow-sm hover:shadow-xl transition-all duration-500"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-emerald-900 text-white text-[10px] px-3 py-1 font-bold tracking-widest uppercase">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8">
                <p className="text-gray-400 text-[11px] font-bold tracking-widest mb-3">{item.date}</p>
                <h4 className="text-xl font-bold text-emerald-950 mb-4 group-hover:text-amber-600 transition-colors">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {item.excerpt}
                </p>
                <button className="text-[11px] font-bold tracking-widest text-emerald-900 border-b-2 border-emerald-900/10 hover:border-emerald-900 transition-all pb-1">
                  BACA SELENGKAPNYA
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}