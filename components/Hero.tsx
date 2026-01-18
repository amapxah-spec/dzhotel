
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-16 h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Resort"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Байгалийн сайханд <span className="text-blue-400">Төгс</span> амралт
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 leading-relaxed">
            Тав тух, тансаг орчин, найрсаг үйлчилгээг цогцлоосон Nomad Luxury Resort-д таныг урьж байна. Бид таны амралтыг мартагдашгүй дурсамж болгоно.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#rooms"
              className="inline-flex justify-center items-center bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-all transform hover:scale-105"
            >
              Өрөө харах
            </a>
            <a
              href="#contact"
              className="inline-flex justify-center items-center bg-white/10 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all"
            >
              Бидэнтэй холбогдох
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
