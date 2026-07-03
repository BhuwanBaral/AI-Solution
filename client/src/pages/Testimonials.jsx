import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import SEO from '../components/shared/SEO';
import api from '../config/api';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/testimonials').then(r => setTestimonials(r.data.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SEO title="Testimonials - AI Solutions" description="See what our clients say about our AI solutions and services." />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">Testimonials</motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-gray-600 dark:text-gray-400">Hear from the businesses we've helped transform.</motion.p>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="space-y-6">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="glass-card p-8 animate-pulse">
                  <div className="h-4 bg-gray-100 dark:bg-gray-800 rounded w-1/3 mb-4" />
                  <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-full mb-2" />
                  <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : testimonials.length === 0 ? (
            <div className="text-center py-20"><p className="text-gray-500 dark:text-gray-400 text-lg">No testimonials yet.</p></div>
          ) : (
            <>
              <Swiper modules={[Autoplay, Pagination]} spaceBetween={24} slidesPerView={1} pagination={{ clickable: true }} autoplay={{ delay: 5000, disableOnInteraction: false }} breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }} className="pb-14">
                {testimonials.map((t) => (
                  <SwiperSlide key={t._id}>
                    <div className="glass-card p-6 h-full flex flex-col">
                      <Quote className="w-8 h-8 text-orange-200 dark:text-orange-800 mb-4" />
                      <div className="flex gap-1 mb-3">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} size={16} className={j < t.rating ? 'fill-orange-400 text-orange-400' : 'text-gray-300 dark:text-gray-600'} />
                        ))}
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed flex-1 mb-5 italic">"{t.content}"</p>
                      <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                        {t.image ? (
                          <img src={t.image} alt={t.clientName} className="w-11 h-11 rounded-full object-cover" />
                        ) : (
                          <div className="w-11 h-11 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 font-bold">
                            {t.clientName?.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.clientName}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{t.position}{t.company ? `, ${t.company}` : ''}</div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                {testimonials.map((t, i) => (
                  <motion.div key={t._id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="glass-card p-6 card-hover">
                    <div className="flex gap-1 mb-3">
                      {[...Array(5)].map((_, j) => (
                        <Star key={j} size={14} className={j < t.rating ? 'fill-orange-400 text-orange-400' : 'text-gray-300 dark:text-gray-600'} />
                      ))}
                    </div>
                    <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4 italic">"{t.content}"</p>
                    <div className="flex items-center gap-3">
                      {t.image ? (
                        <img src={t.image} alt={t.clientName} className="w-9 h-9 rounded-full object-cover" />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 font-bold text-xs">
                          {t.clientName?.charAt(0)}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.clientName}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{t.position}{t.company ? `, ${t.company}` : ''}</div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
