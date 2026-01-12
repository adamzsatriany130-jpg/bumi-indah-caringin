import React from 'react';

export default function About() {
  return (
    <div className="pt-32 pb-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <header className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-amber-600 font-bold tracking-widest text-xs uppercase mb-2">Filosofi Kami</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-emerald-950 italic">Harmoni Hidup di Kaki Gunung Salak</h3>
        </header>

        <div className="prose prose-lg text-gray-600 mx-auto space-y-8 font-light leading-relaxed">
          <p data-aos="fade-up">
            Bumi Indah Caringin bukan sekadar proyek perumahan, melainkan sebuah visi untuk menciptakan hunian yang menghargai ketenangan alam Sukabumi. Kami percaya bahwa rumah terbaik adalah tempat di mana keluarga bisa tumbuh bersama udara segar dan pemandangan hijau setiap pagi.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 py-10" data-aos="fade-up">
            <div className="border-l-4 border-emerald-100 pl-6">
              <h4 className="text-emerald-900 font-bold mb-2">Visi Kami</h4>
              <p className="text-sm">Menjadi pelopor hunian tropis modern yang terintegrasi dengan kearifan lokal Caringin Wetan.</p>
            </div>
            <div className="border-l-4 border-emerald-100 pl-6">
              <h4 className="text-emerald-900 font-bold mb-2">Nilai Kami</h4>
              <p className="text-sm">Keamanan, Kenyamanan, dan Keasrian adalah tiga pilar utama yang kami tanamkan di setiap sudut kawasan.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}