import React from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineMail, HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaInstagram, FaFacebookF, FaYoutube, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-emerald-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Grid Utama */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          
          {/* Kolom 1: Branding & Deskripsi */}
          <div className="space-y-6">
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-[0.3em]">BUMI INDAH</span>
              <span className="text-[10px] tracking-[0.5em] text-amber-500 font-medium -mt-1">CARINGIN</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed font-light">
              Menghadirkan harmoni hunian modern di tengah keasrian alam Caringin Wetan, Sukabumi. Tempat di mana kenyamanan dan investasi masa depan bertemu.
            </p>
          </div>

          {/* Kolom 2: Aksesibilitas Navigasi (Quick Links) */}
          <div>
            <h4 className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase mb-8">Navigasi</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><Link to="/" className="hover:text-white transition">Beranda</Link></li>
              <li><Link to="/about" className="hover:text-white transition">Tentang Kami</Link></li>
              <li><Link to="/project" className="hover:text-white transition">Unit Hunian</Link></li>
              <li><Link to="/news" className="hover:text-white transition">Berita & Promo</Link></li>
              <li><Link to="/contact" className="hover:text-white transition">Hubungi Kami</Link></li>
            </ul>
          </div>

          {/* Kolom 3: Info Kontak Terpadu */}
          <div>
            <h4 className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase mb-8">Kontak</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <HiOutlineLocationMarker className="text-amber-500 text-xl flex-shrink-0" />
                <span>Caringin Wetan, Kec. Caringin, Kabupaten Sukabumi, Jawa Barat.</span>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlinePhone className="text-amber-500 text-xl flex-shrink-0" />
                <span>+62 895-3650-64682</span>
              </li>
              <li className="flex items-center gap-3">
                <HiOutlineMail className="text-amber-500 text-xl flex-shrink-0" />
                <span>info@bumiindahcaringin.com</span>
              </li>
            </ul>
          </div>

          {/* Kolom 4: Media Sosial & Interaksi */}
          <div>
            <h4 className="text-amber-500 text-xs font-bold tracking-[0.2em] uppercase mb-8">Ikuti Kami</h4>
            <div className="flex gap-4 mb-8">
              <a href="https://www.instagram.com/bumi_indah.caringin/" aria-label="Instagram" className="bg-white/5 p-3 rounded-full hover:bg-amber-600 transition group">
                <FaInstagram className="group-hover:text-white" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61579086902623" aria-label="Facebook" className="bg-white/5 p-3 rounded-full hover:bg-amber-600 transition group">
                <FaFacebookF className="group-hover:text-white" />
              </a>
              <a href="https://wa.me/62895365064682?text=Halo%20Bumi%20Indah%20Caringin,%20saya%20tertarik%20dengan%20unitnya" aria-label="WhatsApp" className="bg-white/5 p-3 rounded-full hover:bg-green-600 transition group">
                <FaWhatsapp className="group-hover:text-white" />
              </a>
            </div>
            <p className="text-[10px] text-white/40 leading-relaxed uppercase tracking-widest">
              Jam Operasional: <br />
              Senin - Jumat (09.00 - 16.00)
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] text-white/20 tracking-[0.3em] uppercase">
            © 2026 Bumi Indah Caringin. All Rights Reserved.
          </p>
          <div className="flex gap-8 text-[10px] text-white/20 tracking-[0.2em] uppercase">
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}