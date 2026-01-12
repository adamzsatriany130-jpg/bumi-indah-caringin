import React from 'react';
import imgMiana from '../assets/tipe-miana.jpg';
import imgTakaful from '../assets/tipe-takaful.jpg';
import imgKavling from '../assets/kavling.jpg';

const units = [
  {
    name: "Tipe Miana",
    specs: "LB 36 / LT 60",
    features: ["2 Kamar Tidur", "1 Kamar Mandi", "1 Carport"],
    // Menggunakan source image yang lebih stabil
    image: imgMiana,
  },
  {
    name: "Tipe Takaful",
    specs: "LB 45 / LT 84",
    features: ["2 Kamar Tidur", "1 Kamar Mandi", "1 Carport"],
    image: imgTakaful,
  },
  {
    name: "Kavling",
    specs: "LB 60 / LT 100",
    features: ["3 Kamar Tidur", "2 Kamar Mandi", "2 Carport"],
    image: imgKavling,
  },
];

export default function UnitSection() {
  return (
    <section id="units" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-16">
          <h2 className="text-emerald-950 text-4xl font-serif italic mb-2">Our Signature Units</h2>
          <p className="text-amber-600 tracking-[0.3em] text-xs font-bold uppercase">Pilih hunian impian keluarga Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {units.map((unit, index) => (
            <div key={index} className="group">
              {/* Image Container dengan Background Abu-abu (agar kelihatan kalau gambar gagal load) */}
              <div className="relative overflow-hidden rounded-sm mb-6 bg-gray-200 aspect-[4/5]">
                <img 
                  src={unit.image} 
                  alt={unit.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  // Menambahkan pemberitahuan jika gambar gagal
                  onError={(e) => { e.target.src = "https://via.placeholder.com/400x500?text=Gambar+Properti"; }}
                />
                <div className="absolute top-4 left-4 bg-emerald-950 text-white text-[10px] tracking-widest px-3 py-1 uppercase z-10">
                  Ready Stock
                </div>
              </div>

              <h3 className="text-2xl text-emerald-950 font-medium mb-1">{unit.name}</h3>
              <p className="text-amber-600 font-bold text-sm tracking-widest mb-4">{unit.specs}</p>
              
              <ul className="text-gray-500 text-sm space-y-1 mb-6">
                {unit.features.map((f, i) => (
                  <li key={i}>• {f}</li>
                ))}
              </ul>

              <button className="w-full border border-emerald-950 py-3 text-xs font-bold tracking-widest hover:bg-emerald-950 hover:text-white transition-all">
                VIEW DETAILS
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}