import React from 'react';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  return (
    <div className="pt-32 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Halaman */}
        <header className="mb-16 text-center" data-aos="fade-up">
          <h2 className="text-amber-600 font-bold tracking-[0.3em] text-xs uppercase mb-3">Hubungi Kami</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-emerald-950 italic">Mari Wujudkan Rumah Impian Anda</h3>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Bagian Kiri: Info Kontak */}
          <div data-aos="fade-right">
            <h4 className="text-2xl font-bold text-emerald-900 mb-6">Kantor Pemasaran</h4>
            <p className="text-gray-500 mb-10 leading-relaxed">
              Tim kami siap membantu Anda memberikan informasi detail mengenai unit, simulasi KPR, hingga survey lokasi langsung di Caringin Wetan.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-emerald-50 p-4 rounded-full text-emerald-700 text-2xl">
                  <HiOutlineLocationMarker />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Alamat</p>
                  <p className="font-bold text-emerald-950 text-sm">
                    Jl. Raya Caringin Wetan, Kec. Caringin, <br />
                    Kabupaten Sukabumi, Jawa Barat 43154
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-emerald-50 p-4 rounded-full text-emerald-700 text-2xl">
                  <HiOutlineMail />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Email</p>
                  <p className="font-bold text-emerald-950 text-sm">info@bumiindahcaringin.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-emerald-50 p-4 rounded-full text-emerald-700 text-2xl">
                  <HiOutlinePhone />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Telepon</p>
                  <p className="font-bold text-emerald-950 text-sm">(0266) 1234 567</p>
                </div>
              </div>
            </div>

            {/* Tombol Cepat WA */}
            <div className="mt-12">
              <a 
                href="https://wa.me/62895365064682" 
                className="inline-flex items-center gap-3 bg-green-600 text-white px-8 py-4 rounded-full font-bold text-xs tracking-widest hover:bg-green-700 transition shadow-lg"
              >
                <FaWhatsapp size={20} /> CHAT VIA WHATSAPP
              </a>
            </div>
          </div>

          {/* Bagian Kanan: Formulir Pesan */}
          <div className="bg-gray-50 p-10 rounded-2xl shadow-sm border border-gray-100" data-aos="fade-left">
            <h4 className="text-xl font-bold text-emerald-900 mb-8">Kirim Pesan</h4>
            <form className="space-y-6">
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">Nama Lengkap</label>
                <input type="text" className="w-full bg-white border border-gray-200 px-4 py-3 rounded-md focus:outline-none focus:border-emerald-700 transition" placeholder="Adam Satriany" />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">Alamat Email</label>
                <input type="email" className="w-full bg-white border border-gray-200 px-4 py-3 rounded-md focus:outline-none focus:border-emerald-700 transition" placeholder="adam@email.com" />
              </div>
              <div>
                <label className="block text-[10px] uppercase tracking-[0.2em] font-bold text-gray-400 mb-2">Pesan Anda</label>
                <textarea rows="4" className="w-full bg-white border border-gray-200 px-4 py-3 rounded-md focus:outline-none focus:border-emerald-700 transition" placeholder="Saya tertarik dengan Tipe Jasmine..."></textarea>
              </div>
              <button className="w-full bg-emerald-900 text-white py-4 rounded-md font-bold text-xs tracking-[0.2em] hover:bg-amber-600 transition shadow-lg">
                KIRIM PESAN SEKARANG
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}