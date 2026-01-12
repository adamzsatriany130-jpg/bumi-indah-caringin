import React from 'react';
// 1. Import Swiper & Styles
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade';

// Import Gambar Lokal (Gunakan file aslimu di folder assets)
import img1 from '../assets/hero-caringin.jpg';
import img2 from '../assets/tipe-miana.jpg';
import img3 from '../assets/tipe-Takaful.jpg';

export default function Hero() {
  const slides = [
    {
      img: img1,
      title: "Harmoni Alam",
      subtitle: "Kesejukan kaki Gunung Salak di setiap pagi Anda."
    },
    {
      img: img2,
      title: "Desain Modern",
      subtitle: "Arsitektur tropis kontemporer di Caringin Wetan."
    },
    {
      img: img3,
      title: "Kenyamanan",
      subtitle: "Rumah yang dirancang untuk kenyamanan keluarga Anda."
    }


  ];

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <Swiper
        modules={[Autoplay, Pagination, Navigation, EffectFade]}
        effect="fade"
        autoplay={{ delay: 5000 }}
        pagination={{ clickable: true }}
        navigation={true}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              {/* Background Image */}
              <img 
                src={slide.img} 
                className="absolute inset-0 w-full h-full object-cover" 
                alt={slide.title} 
              />
              {/* Overlay Gelap agar Teks Terbaca */}
              <div className="absolute inset-0 bg-black/40"></div>
              
              {/* Teks dengan Animasi Masuk */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-white px-6">
                <h2 
                  data-aos="fade-down" 
                  className="text-amber-500 tracking-[0.4em] text-xs md:text-sm font-bold uppercase mb-4"
                >
                  Bumi Indah Caringin
                </h2>
                <h1 
                  data-aos="zoom-in" 
                  data-aos-delay="300"
                  className="text-5xl md:text-8xl font-serif italic text-center leading-tight mb-8"
                >
                  {slide.title}
                </h1>
                <p 
                  data-aos="fade-up" 
                  data-aos-delay="600"
                  className="text-sm md:text-lg font-light tracking-widest text-center max-w-2xl opacity-80"
                >
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}