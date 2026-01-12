import React from 'react';
// Kita panggil semua "Lego" yang sudah kita buat sebelumnya
import Hero from '../components/Hero';
import Features from '../components/Features';
import UnitSection from '../components/UnitSection';
import Gallery from '../components/Gallery';
import Location from '../components/Location';

export default function Home() {
  return (
    <>
      {/* Home hanya berisi susunan komponen untuk halaman depan */}
      <Hero />
      <div data-aos="fade-up" data-aos-duration="1200">
        <Features />
      </div>
      <div data-aos="fade-up" data-aos-delay="200">
        <UnitSection />
      </div>
      <div data-aos="zoom-in" data-aos-duration="1000">
        <Gallery />
      </div>
      <div data-aos="fade-right">
        <Location />
      </div>
    </>
  );
}