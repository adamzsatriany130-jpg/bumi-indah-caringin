import React from 'react';
import { HiOutlineShieldCheck, HiOutlineMap, HiOutlineHome, HiOutlineSparkles } from 'react-icons/hi';

const features = [
  {
    title: "One Gate System",
    desc: "Keamanan 24 jam dengan sistem satu pintu dan pantauan CCTV.",
    icon: <HiOutlineShieldCheck className="text-4xl text-amber-600" />
  },
  {
    title: "Lokasi Strategis",
    desc: "Hanya 10 menit dari akses Tol Bocimi dan Stasiun Caringin.",
    icon: <HiOutlineMap className="text-4xl text-amber-600" />
  },
  {
    title: "Desain Modern",
    desc: "Arsitektur tropis kontemporer yang memaksimalkan sirkulasi udara.",
    icon: <HiOutlineHome className="text-4xl text-amber-600" />
  },
  {
    title: "Udara Pegunungan",
    desc: "Berada di kaki Gunung Salak dengan udara yang selalu segar.",
    icon: <HiOutlineSparkles className="text-4xl text-amber-600" />
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-emerald-950 text-4xl font-serif italic mb-4">Kenapa Memilih Kami?</h2>
          <div className="w-20 h-1 bg-amber-600 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {features.map((item, index) => (
            <div 
              key={index} 
              data-aos="fade-up" 
              data-aos-delay={index * 200} // Setiap kotak beda 0,2 detik
              className="flex flex-col items-center text-center p-8 bg-white shadow-xl rounded-2xl"
            >
              <div className="mb-6 p-4 bg-emerald-50 rounded-full text-4xl text-amber-600"> 
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-3">{item.title}</h3>
              <p className="text-gray-500 leading-relaxed text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}