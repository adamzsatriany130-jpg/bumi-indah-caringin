import React from 'react';
import { HiOutlineLocationMarker, HiOutlineTruck, HiOutlineOfficeBuilding } from 'react-icons/hi';

export default function Location() {
  return (
    <section id="location" className="py-24 bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Teks Informasi */}
          <div>
            <h2 className="text-amber-500 tracking-[0.3em] text-xs font-bold uppercase mb-4">Strategic Access</h2>
            <h3 className="text-4xl md:text-5xl font-serif italic mb-8">
              Hunian Strategis di <br/> 
              <span className="text-white">Kabupaten Sukabumi</span>
            </h3>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="text-amber-500 text-3xl"><HiOutlineLocationMarker /></div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Caringin Wetan</h4>
                  <p className="text-white/60 text-sm">
                    Berlokasi di Desa Caringin Wetan, Kec. Caringin, Kabupaten Sukabumi. Kawasan asri dengan nilai investasi tinggi.
                  </p>
                </div>
              </div>
              
              <div className="flex gap-6">
                <div className="text-amber-500 text-3xl"><HiOutlineTruck /></div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Akses Tol Bocimi</h4>
                  <p className="text-white/60 text-sm">Kemudahan akses menuju Jakarta atau Sukabumi Kota melalui Gerbang Tol Bocimi terdekat.</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="text-amber-500 text-3xl"><HiOutlineOfficeBuilding /></div>
                <div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">Dekat Fasilitas Publik</h4>
                    <p className="text-white/60 text-sm">Dekat dengan Stasiun Caringin, pusat pendidikan, dan pasar tradisional Cikukulu.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed yang Benar */}
          {/* Google Maps Embed dengan Warna Asli */}
          <div className="h-[450px] w-full rounded-sm overflow-hidden border border-emerald-900/20 shadow-2xl">
            <iframe 
              src="https://maps.google.com/maps?q=Perumahan%20Bumi%20Indah%20Caringin%20Sukabumi&t=&z=15&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy"
              title="Lokasi Bumi Indah Caringin Sukabumi"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}