import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Brain, ArrowRight, Zap, Shield, Globe, Users, TrendingUp,
  CheckCircle, ChevronRight, Star, Sparkles, Target, Award
} from 'lucide-react';
import SEO from '../components/shared/SEO';
import api from '../config/api';

const fadeUp = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5 } } };
const stagger = { visible: { transition: { staggerChildren: 0.1 } } };

function AnimatedCounter({ end, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setStarted(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let start = 0;
    let rafId;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [started, end]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function Home() {
  const [solutions, setSolutions] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    api.get('/solutions?category=service&limit=3').then(r => setSolutions(r.data.data)).catch(() => {});
    api.get('/testimonials?limit=3').then(r => setTestimonials(r.data.data)).catch(() => {});
  }, []);

  const stats = [
    { label: 'Projects Completed', value: 500, suffix: '+' },
    { label: 'Happy Clients', value: 200, suffix: '+' },
    { label: 'Years Experience', value: 10, suffix: '+' },
    { label: 'Team Experts', value: 50, suffix: '+' },
  ];

  const features = [
    { icon: Brain, title: 'AI-Powered Solutions', desc: 'Leverage cutting-edge artificial intelligence to transform your business operations and decision-making.' },
    { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade security protocols protecting your data with end-to-end encryption and compliance.' },
    { icon: Globe, title: 'Global Scale', desc: 'Deploy AI solutions that scale seamlessly across regions with 99.9% uptime guarantee.' },
    { icon: Zap, title: 'Lightning Fast', desc: 'Real-time processing and analytics delivering insights in milliseconds, not minutes.' },
  ];

  const whyChoose = [
    { icon: Target, title: 'Precision Engineering', desc: 'Every solution is meticulously crafted to meet your exact specifications and business goals.' },
    { icon: Users, title: 'Expert Team', desc: 'Our team of 50+ AI specialists brings deep expertise across machine learning, NLP, and computer vision.' },
    { icon: TrendingUp, title: 'Proven Results', desc: 'Track record of delivering 3x ROI improvements for enterprises across 15+ industries.' },
    { icon: Award, title: 'Industry Recognized', desc: 'Award-winning solutions trusted by Fortune 500 companies and innovative startups alike.' },
  ];

  return (
    <>
      <SEO title="AI Solutions - Transform Your Business with Artificial Intelligence" description="Leading AI company providing machine learning, NLP, computer vision, and data analytics solutions for businesses worldwide." />

      {/* Hero */}
      <section className="relative overflow-hidden bg-white dark:bg-gray-950">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-blue-50/30" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-100/40 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-100/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-36">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 bg-orange-50 dark:bg-orange-900/20 rounded-full text-orange-700 dark:text-orange-300 text-sm font-medium mb-6 border border-orange-100 dark:border-orange-800/30">
              <Sparkles size={16} />
              Next-Generation AI Platform
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 dark:text-white leading-tight mb-6">
              Transform Your Business with{' '}
              <span className="gradient-text">Artificial Intelligence</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl leading-relaxed">
              We build intelligent solutions that automate processes, uncover insights, and drive growth. From machine learning to computer vision, we turn AI into your competitive advantage.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary text-lg px-8 py-4">
                Get Started <ArrowRight size={20} />
              </Link>
              <Link to="/solutions" className="btn-outline text-lg px-8 py-4">
                Explore Solutions
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gray-50 dark:bg-gray-900 border-y border-gray-100 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-orange-500 mb-1">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400 font-medium">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="section-heading mb-4">Our Mission</motion.h2>
            <motion.p variants={fadeUp} className="section-subheading mx-auto">Empowering businesses through intelligent automation and data-driven insights.</motion.p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sparkles, title: 'Innovation', desc: 'Pushing boundaries with cutting-edge AI research and practical applications that solve real-world challenges.' },
              { icon: Target, title: 'Excellence', desc: 'Delivering pixel-perfect solutions with rigorous testing, optimization, and continuous improvement.' },
              { icon: TrendingUp, title: 'Impact', desc: 'Measurable results that drive revenue growth, cost reduction, and operational efficiency.' },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-8 text-center card-hover">
                <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center mx-auto mb-5">
                  <item.icon className="w-7 h-7 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-16">
            <motion.h2 variants={fadeUp} className="section-heading mb-4">Why Choose AI Solutions</motion.h2>
            <motion.p variants={fadeUp} className="section-subheading mx-auto">We combine technical excellence with business understanding to deliver AI that works.</motion.p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChoose.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-6 card-hover">
                <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      {solutions.length > 0 && (
        <section className="py-20 md:py-28 bg-white dark:bg-gray-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
              <div>
                <motion.h2 variants={fadeUp} className="section-heading mb-3">Our Solutions</motion.h2>
                <motion.p variants={fadeUp} className="section-subheading">AI-powered services designed to accelerate your business growth.</motion.p>
              </div>
              <motion.div variants={fadeUp}>
                <Link to="/solutions" className="inline-flex items-center gap-2 text-orange-500 font-semibold mt-4 sm:mt-0 hover:text-orange-600 transition-colors cursor-pointer">
                  View All <ChevronRight size={18} />
                </Link>
              </motion.div>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {solutions.map((s, i) => (
                <motion.div key={s._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <Link to={`/solutions/${s.slug}`} className="glass-card overflow-hidden block card-hover group cursor-pointer">
                    {s.image && <div className="h-48 bg-gradient-to-br from-orange-50 to-orange-100 overflow-hidden"><img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>}
                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">{s.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">{s.shortDescription || s.description}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-orange-500 group-hover:gap-2 transition-all">
                        Learn More <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-20 md:py-28 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-12">
              <motion.h2 variants={fadeUp} className="section-heading mb-4">What Our Clients Say</motion.h2>
              <motion.p variants={fadeUp} className="section-subheading mx-auto">Trusted by businesses worldwide to deliver exceptional AI solutions.</motion.p>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <motion.div key={t._id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass-card p-6">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} size={16} className={j < t.rating ? 'fill-orange-400 text-orange-400' : 'text-gray-300'} />
                    ))}
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">"{t.content}"</p>
                  <div className="flex items-center gap-3">
                    {t.image ? (
                      <img src={t.image} alt={t.clientName} className="w-10 h-10 rounded-full object-cover" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-500 font-bold text-sm">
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
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 md:py-28 gradient-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl font-extrabold text-white mb-6">Ready to Transform Your Business?</motion.h2>
            <motion.p variants={fadeUp} className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">Join 200+ companies already using our AI solutions to gain a competitive edge.</motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap justify-center gap-4">
              <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-200 cursor-pointer">
                Start Your Journey <ArrowRight size={20} />
              </Link>
              <Link to="/solutions" className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200 cursor-pointer">
                Explore Solutions
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
