
import React from 'react';

const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Байршил & Холбоо барих</h2>
            <p className="text-slate-600 mb-8 leading-relaxed">
              Бид Улаанбаатар хотоос холгүй, цэвэр агаарт, байгалийн үзэсгэлэнт газарт байрлаж байна. Та гэр бүл, найз нөхдийн хамт ирж амрахад хамгийн тохиромжтой.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="bg-blue-50 p-3 rounded-2xl">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Хаяг</p>
                  <p className="text-slate-500">Монгол улс, Төв аймаг, Эрдэнэ сум, Горхи-Тэрэлж үндэсний парк</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-green-50 p-3 rounded-2xl">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Утас</p>
                  <p className="text-slate-500">+976 8800 1234, +976 7700 4567</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-purple-50 p-3 rounded-2xl">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-slate-900">Имэйл</p>
                  <p className="text-slate-500">info@nomadresort.mn</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl overflow-hidden shadow-2xl h-96 lg:h-[500px]">
             {/* Mock Map using iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d171206.8436442654!2d106.85044465!3d47.89166665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d96f9a0d8f0f0f9%3A0x6e6e6e6e6e6e6e6e!2sTerelj%20National%20Park!5e0!3m2!1sen!2smn!4v1620000000000!5m2!1sen!2smn" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Resort Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
