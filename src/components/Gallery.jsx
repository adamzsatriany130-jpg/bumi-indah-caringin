import React from 'react';

export default function Gallery() {
  const photos = [
    "https://placehold.co/800x1200/1a2e26/white?text=Living+Room",
    "https://placehold.co/800x600/c5a358/white?text=Garden",
    "https://placehold.co/800x600/1a2e26/white?text=Bedroom",
    "https://placehold.co/800x1200/c5a358/white?text=Kitchen",
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-emerald-950 text-4xl font-serif italic mb-2">Refined Living</h2>
          <p className="text-gray-400 tracking-[0.2em] text-[10px] font-bold uppercase">Potret kenyamanan di Bumi Indah Caringin</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {photos.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-sm shadow-lg hover:shadow-2xl transition-shadow duration-500">
              <img src={src} alt={`Gallery ${index}`} className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}