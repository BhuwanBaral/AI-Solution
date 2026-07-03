import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Send, CheckCircle, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import SEO from '../components/shared/SEO';
import api from '../config/api';

export default function Feedback() {
  const [step, setStep] = useState(1);
  const [quotationRef, setQuotationRef] = useState('');
  const [validating, setValidating] = useState(false);
  const [quotationData, setQuotationData] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleValidateRef = async (e) => {
    e.preventDefault();
    if (!quotationRef.trim()) return;
    setValidating(true);
    try {
      const { data } = await api.get(`/quotations?search=${encodeURIComponent(quotationRef.trim())}&status=replied`);
      const match = data.data?.find(q => q.referenceNumber === quotationRef.trim());
      if (match) {
        setQuotationData(match);
        setStep(2);
      } else {
        toast.error('Invalid quotation ID or not yet replied. Please check and try again.');
      }
    } catch {
      toast.error('Failed to validate quotation ID');
    } finally {
      setValidating(false);
    }
  };

  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    if (!rating || !comment.trim()) {
      toast.error('Please provide a rating and comment');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/feedbacks', { quotationRef: quotationRef.trim(), rating, comment });
      setSubmitted(true);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SEO title="Leave Feedback - AI Solutions" description="Share your experience with our AI solutions using your quotation ID." />

      <section className="bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <Link to="/solutions" className="inline-flex items-center gap-2 text-sm text-orange-500 hover:text-orange-600 mb-6 cursor-pointer font-medium"><ArrowLeft size={16} /> Back to Solutions</Link>
          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">Leave Feedback</motion.h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-lg text-gray-600 dark:text-gray-400">Use your quotation ID to share your experience with our solution.</motion.p>
        </div>
      </section>

      <section className="py-12 bg-gray-50 dark:bg-gray-950 min-h-[50vh]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          {submitted ? (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-card p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={32} className="text-green-500" />
              </div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Your feedback has been submitted successfully. It will be visible on the solution page after review.</p>
              <Link to="/solutions" className="btn-primary inline-flex cursor-pointer">Back to Solutions</Link>
            </motion.div>
          ) : step === 1 ? (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8">
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">Enter Your Quotation ID</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Enter the quotation reference number you received when your request was replied to.</p>
              <form onSubmit={handleValidateRef} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Quotation ID *</label>
                  <input
                    value={quotationRef}
                    onChange={e => setQuotationRef(e.target.value)}
                    className="input-field"
                    placeholder="e.g. QUO-2606-0001"
                    required
                  />
                </div>
                <button type="submit" disabled={validating} className="btn-primary text-sm cursor-pointer w-full sm:w-auto">
                  {validating ? 'Validating...' : 'Verify & Continue'}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <CheckCircle size={20} className="text-green-500" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Quotation Verified</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{quotationData.referenceNumber} — {quotationData.solutionTitle}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><span className="text-gray-500 dark:text-gray-400">Name:</span> <span className="font-medium text-gray-900 dark:text-white">{quotationData.name}</span></div>
                  <div><span className="text-gray-500 dark:text-gray-400">Email:</span> <span className="text-gray-700 dark:text-gray-300">{quotationData.email}</span></div>
                  {quotationData.company && <div><span className="text-gray-500 dark:text-gray-400">Company:</span> <span className="text-gray-700 dark:text-gray-300">{quotationData.company}</span></div>}
                  <div><span className="text-gray-500 dark:text-gray-400">Solution:</span> <span className="font-medium text-orange-500">{quotationData.solutionTitle}</span></div>
                </div>
              </div>

              <div className="glass-card p-8">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Share Your Experience</h2>
                <form onSubmit={handleSubmitFeedback} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Rating *</label>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="cursor-pointer p-0.5 transition-transform hover:scale-110"
                        >
                          <Star
                            size={32}
                            className={`transition-colors ${
                              star <= (hoverRating || rating)
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300 dark:text-gray-600'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                    {rating > 0 && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{rating === 1 ? 'Poor' : rating === 2 ? 'Fair' : rating === 3 ? 'Good' : rating === 4 ? 'Very Good' : 'Excellent'}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">Your Feedback *</label>
                    <textarea
                      value={comment}
                      onChange={e => setComment(e.target.value)}
                      rows={5}
                      className="input-field resize-none"
                      placeholder="Tell us about your experience with this solution..."
                      required
                    />
                  </div>

                  <div className="flex gap-3">
                    <button type="submit" disabled={submitting || !rating || !comment.trim()} className="btn-primary text-sm cursor-pointer">
                      {submitting ? 'Submitting...' : <><Send size={16} /> Submit Feedback</>}
                    </button>
                    <button type="button" onClick={() => { setStep(1); setQuotationData(null); setQuotationRef(''); setRating(0); setComment(''); }} className="btn-secondary text-sm cursor-pointer">
                      Change ID
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </div>
      </section>
    </>
  );
}
