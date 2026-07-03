import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const predefinedQA = [
  { q: ['who are you', 'what is this', 'about you', 'about'], a: 'We are AI Solutions, a leading artificial intelligence company specializing in machine learning, NLP, computer vision, and data analytics solutions for businesses worldwide.' },
  { q: ['services', 'what do you do', 'offerings', 'solutions'], a: 'We offer AI-Powered Analytics, Natural Language Processing, Computer Vision Solutions, and custom AI development for various industries including healthcare, finance, education, and more.' },
  { q: ['contact', 'reach', 'phone', 'email', 'address'], a: 'You can reach us at:\n\nPhone: +1 (555) 123-4567\nEmail: info@aisolutions.com\nAddress: 123 AI Street, Tech City, TC 12345\n\nOr visit our Contact page to fill out an inquiry form!' },
  { q: ['training', 'learn', 'course', 'bootcamp', 'enroll'], a: 'Yes! We offer comprehensive AI training programs including:\n\n- Machine Learning Fundamentals (8 weeks, beginner)\n- Deep Learning Bootcamp (12 weeks, advanced)\n\nVisit our Solutions page to learn more and enroll!' },
  { q: ['events', 'conference', 'summit'], a: 'We host regular AI events including our flagship AI Summit 2026. Check our Solutions page under Events for upcoming conferences, workshops, and networking opportunities.' },
  { q: ['industries', 'sectors', 'who do you serve'], a: 'We serve multiple industries including Healthcare, Finance, Education, Manufacturing, Retail, Government, Logistics, and Agriculture with tailored AI solutions.' },
  { q: ['pricing', 'cost', 'how much', 'quote'], a: 'Our pricing varies based on project scope and requirements. Please contact us through the Contact page or email info@aisolutions.com for a customized quote.' },
  { q: ['case study', 'portfolio', 'examples', 'clients'], a: 'We have worked with various clients across industries. Visit our Insights page to explore detailed case studies showcasing our problem-solving approach and results.' },
  { q: ['location', 'where', 'office'], a: 'Our headquarters is located at 123 AI Street, Tech City, TC 12345. We also serve clients globally with remote collaboration capabilities.' },
  { q: ['team', 'employees', 'staff'], a: 'Our team consists of 50+ AI experts, data scientists, engineers, and consultants dedicated to delivering cutting-edge AI solutions. Visit our About section for more details.' },
  { q: ['technology', 'tech stack', 'tools'], a: 'We use state-of-the-art technologies including Python, TensorFlow, PyTorch, OpenCV, React, Node.js, and cloud platforms like AWS, GCP, and Azure for our AI solutions.' },
  { q: ['hello', 'hi', 'hey', 'greetings'], a: 'Hello! Welcome to AI Solutions. How can I help you today? Feel free to ask about our services, training programs, events, or anything else!' },
  { q: ['thanks', 'thank you', 'appreciate'], a: 'You\'re welcome! Is there anything else I can help you with?' },
  { q: ['help', 'support', 'assist'], a: 'I\'m here to help! You can ask me about:\n\n- Our AI services and solutions\n- Training programs\n- Upcoming events\n- Industries we serve\n- Contact information\n- Case studies and articles\n\nWhat would you like to know?' }
];

const getAnswer = (input) => {
  const lower = input.toLowerCase().trim();
  for (const pair of predefinedQA) {
    if (pair.q.some(keyword => lower.includes(keyword))) {
      return pair.a;
    }
  }
  return 'Thank you for your question! For specific inquiries, please visit our Contact page or email info@aisolutions.com. Our team will be happy to assist you.';
};

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hello! I\'m AI Solutions assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const timeoutRef = useRef(null);
  const msgIdRef = useRef(2);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { id: msgIdRef.current++, type: 'user', text: input.trim() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    timeoutRef.current = setTimeout(() => {
      const answer = getAnswer(userMessage.text);
      setMessages(prev => [...prev, { id: msgIdRef.current++, type: 'bot', text: answer }]);
      setIsTyping(false);
    }, 800 + Math.random() * 700);
  };

  const quickQuestions = ['What services do you offer?', 'How can I contact you?', 'Tell me about trainings'];

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-orange-500 text-white shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-blue-500 to-orange-500 text-white p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot size={22} />
                </div>
                <div>
                  <h3 className="font-semibold">AI Solutions Assistant</h3>
                  <p className="text-xs text-white/80">Online now</p>
                </div>
              </div>
            </div>

            <div className="h-80 overflow-y-auto p-4 space-y-3">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`flex items-end gap-2 max-w-[85%] ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}>
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                      msg.type === 'user' ? 'bg-blue-100 text-blue-600' : 'bg-orange-100 text-orange-600'
                    }`}>
                      {msg.type === 'user' ? <User size={14} /> : <Bot size={14} />}
                    </div>
                    <div className={`px-3 py-2 rounded-2xl text-sm whitespace-pre-line ${
                      msg.type === 'user'
                        ? 'bg-blue-600 text-white rounded-br-md'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-bl-md'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              {isTyping && (
                <div className="flex items-center gap-1 px-3 py-2 bg-gray-100 dark:bg-gray-800 rounded-2xl w-fit">
                  <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {messages.length <= 1 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-1">
                  {quickQuestions.map((q) => (
                    <button
                      key={q}
                      onClick={() => { setInput(q); }}
                      className="text-xs px-2 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="p-3 border-t border-gray-200 dark:border-gray-700">
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 px-3 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 text-sm outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;
