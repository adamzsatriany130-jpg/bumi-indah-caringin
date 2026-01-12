import React from 'react';
// Pastikan kamu sudah menaruh foto-foto ini di folder src/assets/
import imgMiana from '../assets/tipe-miana.jpg';
import imgTakaful from '../assets/tipe-takaful.jpg';
// import imgKavling from '../assets/kavling.jpg';
import { HiOutlineScale, HiOutlineHome, HiOutlineKey } from 'react-icons/hi';

const unitList = [
  {
    name: "Tipe Miana",
    tagline: "Kenyamanan dalam Kesederhanaan",
    lb: 36,
    lt: 60,
    rooms: "2 Kamar Tidur",
    bath: "1 Kamar Mandi",
    image: imgMiana,
    desc: "Cocok untuk keluarga muda yang menginginkan hunian pertama dengan desain minimalis namun tetap fungsional di lingkungan asri."
  },
  {
    name: "Tipe Takaful",
    tagline: "Ruang Lebih untuk Kebahagiaan",
    lb: 45,
    lt: 84,
    rooms: "2 Kamar Tidur",
    bath: "1 Kamar Mandi",
    image: imgTakaful,
    desc: "Memiliki area halaman yang lebih luas, memberikan keleluasaan bagi Anda untuk menyalurkan hobi berkebun atau area bermain anak."
  }
];

export default function Project() {
  return (
    <div className="pt-32 pb-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Halaman */}
        <header className="mb-20 text-center" data-aos="fade-up">
          <h2 className="text-amber-600 font-bold tracking-[0.3em] text-xs uppercase mb-3">Unit Hunian</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-emerald-950 italic">Pilih Ruang untuk <br/> Masa Depan Anda</h3>
        </header>

        {/* Daftar Unit */}
        <div className="space-y-32">
          {unitList.map((unit, index) => (
            <div 
              key={index} 
              className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-12 lg:gap-20 items-center`}
            >
              {/* Bagian Gambar */}
              <div className="w-full md:w-1/2" data-aos={index % 2 !== 0 ? "fade-left" : "fade-right"}>
                <div className="relative group overflow-hidden rounded-lg shadow-2xl">
                  <img 
                    src={unit.image} 
                    alt={unit.name} 
                    className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-emerald-900/10 group-hover:bg-transparent transition-colors"></div>
                </div>
              </div>

              {/* Bagian Detail Teks */}
              <div className="w-full md:w-1/2" data-aos="fade-up">
                <h4 className="text-emerald-900 text-3xl font-bold mb-2">{unit.name}</h4>
                <p className="text-amber-600 italic mb-6">{unit.tagline}</p>
                <p className="text-gray-500 leading-relaxed mb-8">{unit.desc}</p>
                
                {/* Spesifikasi Grid */}
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div className="flex items-center gap-4">
                    <HiOutlineScale className="text-2xl text-emerald-700" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400">Luas Bangunan</p>
                      <p className="font-bold text-emerald-950">{unit.lb} m²</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <HiOutlineHome className="text-2xl text-emerald-700" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400">Luas Tanah</p>
                      <p className="font-bold text-emerald-950">{unit.lt} m²</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <HiOutlineKey className="text-2xl text-emerald-700" />
                    <div>
                      <p className="text-[10px] uppercase tracking-widest text-gray-400">Fasilitas</p>
                      <p className="font-bold text-emerald-950 text-sm">{unit.rooms}</p>
                    </div>
                  </div>
                </div>

                <button className="bg-emerald-900 text-white px-10 py-4 rounded-sm hover:bg-amber-600 transition-all font-bold text-xs tracking-[0.2em] shadow-lg shadow-emerald-900/20">
                  DOWNLOAD BROSUR
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}