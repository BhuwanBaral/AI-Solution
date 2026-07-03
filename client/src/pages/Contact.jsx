import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import SEO from '../components/shared/SEO';
import api from '../config/api';

const fadeUp = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful }, reset } = useForm();

  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      const errorMessages = Object.values(errors).map(err => err.message);
      toast.error(errorMessages[0]);
    }
  }, [errors]);

  const onSubmit = async (data) => {
    try {
      const res = await api.post('/inquiries', data);
      setRefNumber(res.data.data.referenceNumber);
      setSubmitted(true);
      toast.success('Inquiry submitted successfully!');
      reset();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit inquiry');
    }
  };

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: Mail, label: 'Email', value: 'info@aisolutions.com', href: 'mailto:info@aisolutions.com' },
    { icon: MapPin, label: 'Address', value: '4 Harbour Exchange Square, London, E14 9GE, United Kingdom', href: '#' },
  ];

  return (
    <>
      <SEO title="Contact Us - AI Solutions" description="Get in touch with our team for AI solutions, partnerships, and inquiries." />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-4">Contact Us</motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">We'd love to hear from you. Send us a message and we'll respond within 24-48 hours.</motion.p>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-10">
            <div className="lg:col-span-3">
              <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.05 } } }} className="glass-card p-8">
                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-5">
                      <CheckCircle className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Inquiry Submitted!</h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">Thank you for contacting us.</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Reference Number: <span className="font-mono font-bold text-orange-500">{refNumber}</span></p>
                    <button onClick={() => setSubmitted(false)} className="btn-primary mt-6">Submit Another</button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    <motion.div variants={fadeUp}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Name *</label>
                      <input {...register('name', { 
                        required: 'Name is required',
                        minLength: { value: 2, message: 'Name must be at least 2 characters' },
                        maxLength: { value: 50, message: 'Name cannot exceed 50 characters' },
                        pattern: { value: /^[A-Za-z\s'-]+$/, message: 'Name can only contain letters, spaces, hyphens and apostrophes' }
                      })} className="input-field" placeholder="Your full name" />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </motion.div>
                    <motion.div variants={fadeUp} className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email *</label>
                        <input {...register('email', { 
                          required: 'Email is required',
                          pattern: { 
                            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 
                            message: 'Please enter a valid email address' 
                          },
                          minLength: { value: 5, message: 'Email must be at least 5 characters' }
                        })} type="email" className="input-field" placeholder="you@example.com" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Phone</label>
                        <input {...register('phone', {
                          pattern: {
                            value: /^[\+]?[(]?[0-9]{1,4}[)]?[-\s\.]?[0-9]{1,4}[-\s\.]?[0-9]{1,9}$/,
                            message: 'Please enter a valid phone number'
                          }
                        })} className="input-field" placeholder="+1 (555) 000-0000" />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                      </div>
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Subject *</label>
                      <input {...register('subject', { 
                        required: 'Subject is required',
                        minLength: { value: 5, message: 'Subject must be at least 5 characters' },
                        maxLength: { value: 100, message: 'Subject cannot exceed 100 characters' }
                      })} className="input-field" placeholder="How can we help?" />
                      {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Message *</label>
                      <textarea {...register('message', { 
                        required: 'Message is required',
                        minLength: { value: 10, message: 'Message must be at least 10 characters' },
                        maxLength: { value: 1000, message: 'Message cannot exceed 1000 characters' }
                      })} rows={5} className="input-field resize-none" placeholder="Tell us about your project..." />
                      {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
                    </motion.div>
                    <motion.div variants={fadeUp}>
                      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                        {isSubmitting ? 'Sending...' : <>Send Message <Send size={18} /></>}
                      </button>
                    </motion.div>
                  </form>
                )}
              </motion.div>
            </div>

            <div className="lg:col-span-2 space-y-6">
              {contactInfo.map((item, i) => (
                <motion.a key={item.label} href={item.href} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="glass-card p-5 flex items-start gap-4 card-hover block cursor-pointer">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-orange-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{item.label}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.value}</p>
                  </div>
                </motion.a>
              ))}

              <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="glass-card overflow-hidden">
                <div className="h-48 bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-500 dark:text-gray-400">4 Harbour Exchange Square, London, E14 9GE, United Kingdom</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
