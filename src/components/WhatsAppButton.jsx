import React from 'react';
import { FaWhatsapp } from 'react-icons/fa'; // Import ikon WA

export default function WhatsAppButton() {
  return (
    <a 
      href="https://wa.me/62895365064682?text=Halo%20Bumi%20Indah%20Caringin,%20saya%20tertarik%20dengan%20unitnya" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[100] bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all hover:scale-110 flex items-center justify-center group"
    >
      {/* Tooltip teks yang muncul saat kursor diarahkan */}
      <span className="absolute right-16 bg-white text-emerald-900 text-xs font-bold px-4 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity shadow-lg whitespace-nowrap pointer-events-none">
        Tanya Harga Sekarang
      </span>
      <FaWhatsapp className="text-3xl" />
    </a>
  );
}