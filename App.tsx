
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import RoomCard from './components/RoomCard';
import LocationSection from './components/LocationSection';
import GeminiAssistant from './components/GeminiAssistant';
import { ROOMS } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      
      <main>
        <Hero />

        {/* Features / Services Preview */}
        <section id="services" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Манай үйлчилгээ</h2>
              <p className="text-slate-500 max-w-2xl mx-auto">
                Бид танд дээд зэргийн тав тухыг мэдрүүлэх дараах үйлчилгээнүүдийг санал болгож байна.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { name: 'Ресторан', icon: '🍽️' },
                { name: 'Усан сан', icon: '🏊' },
                { name: 'Спа & Саун', icon: '🧖' },
                { name: 'Хурлын заал', icon: '🤝' },
                { name: 'Чөлөөт цаг', icon: '🎯' },
                { name: 'Хүүхдийн талбай', icon: '🎠' },
                { name: 'Дугуйн аялал', icon: '🚲' },
                { name: 'Морь унах', icon: '🐎' },
              ].map((service) => (
                <div key={service.name} className="flex flex-col items-center p-6 bg-slate-50 rounded-3xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50 transition-all cursor-default">
                  <span className="text-4xl mb-3">{service.icon}</span>
                  <span className="font-bold text-slate-700">{service.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Rooms Section */}
        <section id="rooms" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Тансаг зэрэглэлийн өрөөнүүд</h2>
                <p className="text-slate-500 max-w-xl">
                  Таны хэрэгцээнд нийцүүлсэн төрөл бүрийн сонголттой өрөөнүүд.
                </p>
              </div>
              <div className="mt-6 md:mt-0 flex gap-2">
                <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Бүгд</button>
                <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Гэр бүл</button>
                <button className="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50">Люкс</button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {ROOMS.map((room) => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          </div>
        </section>

        <LocationSection />

        {/* Contact Form */}
        <section id="contact" className="py-24 bg-slate-900 text-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Асуух зүйл байна уу?</h2>
            <p className="text-slate-400 mb-12">
              Та захиалга өгөх эсвэл нэмэлт мэдээлэл авахыг хүсвэл бидэнд мессеж илгээнэ үү.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input type="text" placeholder="Таны нэр" className="bg-white/10 border-white/20 border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none" />
              <input type="email" placeholder="Имэйл хаяг" className="bg-white/10 border-white/20 border rounded-xl p-4 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <textarea placeholder="Мессеж..." rows={4} className="w-full bg-white/10 border-white/20 border rounded-xl p-4 mb-8 focus:ring-2 focus:ring-blue-500 outline-none"></textarea>
            
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-12 rounded-xl transition-all">
              Илгээх
            </button>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 text-slate-500 py-12 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xl font-bold text-white">NOMAD RESORT</div>
          <div className="flex gap-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">Нууцлалын бодлого</a>
            <a href="#" className="hover:text-white transition-colors">Үйлчилгээний нөхцөл</a>
            <a href="#" className="hover:text-white transition-colors">Түгээмэл асуултууд</a>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} Nomad Luxury Resort. Бүх эрх хуулиар хамгаалагдсан.
          </div>
        </div>
      </footer>

      <GeminiAssistant />
    </div>
  );
};

export default App;
