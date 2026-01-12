import React from 'react';
import { Link, useLocation } from 'react-router-dom';
// 1. Import file logo kamu
import logoBrand from '../assets/logo-bic.png'; 

export default function Navbar() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path ? "text-emerald-600" : "text-gray-500";

  return (
    <nav className="fixed top-0 w-full z-[100] bg-white/90 backdrop-blur-md border-b border-gray-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        
        {/* LOGO POSITION */}
        <Link to="/" className="flex items-center gap-3 group">
          {/* 2. Tambahkan Tag IMG untuk Logo */}
          <img 
            src={logoBrand} 
            alt="Bumi Indah Caringin Logo" 
            className="h-10 w-auto object-contain transition-transform group-hover:scale-105" 
          />
          {/* Teks Branding (Opsional, bisa dihapus jika logo sudah ada teksnya) */}
          <div className="flex flex-col border-l border-gray-200 pl-3">
            <h1 className="text-sm font-bold tracking-[0.2em] text-emerald-900 leading-none">
              BUMI INDAH
            </h1>
            <span className="text-[9px] tracking-[0.4em] text-amber-600 font-medium">CARINGIN</span>
          </div>
        </Link>

        {/* MENU NAVIGASI */}
        <div className="hidden md:flex items-center space-x-10 text-xs font-bold tracking-widest">
          <Link to="/" className={`${isActive('/home')} hover:text-emerald-600 transition`}>BERANDA</Link>
          <Link to="/about" className={`${isActive('/about')} hover:text-emerald-600 transition`}>TENTANG KAMI</Link>
          <Link to="/project" className={`${isActive('/project')} hover:text-emerald-600 transition`}>UNIT HUNIAN</Link>
          <Link to="/news" className={`${isActive('/news')} hover:text-emerald-600 transition`}>BERITA</Link>
          <Link to="/contact" className="bg-emerald-900 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition shadow-md">
            CONTACT
          </Link>
        </div>

        <div className="md:hidden text-emerald-900 text-2xl">☰</div>
      </div>
    </nav>
  );
}