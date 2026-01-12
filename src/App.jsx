import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Komponen yang selalu muncul di tiap halaman (Global)
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

// Import Halaman-Halaman
import Home from './pages/Home';
// (Pastikan kamu sudah membuat file kosong di pages/About.jsx, dll agar tidak error)
import About from './pages/About';
import Project from './pages/Project';
import News from './pages/News';
import Contact from './pages/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <Router>
      <ScrollToTop />
      <main className="bg-white antialiased relative overflow-x-hidden">
        {/* Navbar akan selalu ada di atas halaman manapun */}
        <Navbar />
        
        <Routes>
          {/* Ini adalah daftar jalur halaman kamu */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer dan WA juga akan selalu muncul di bawah */}
        <Footer />
        <WhatsAppButton />
      </main>
    </Router>
  );
}

export default App;