import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  Solutions: [
    { name: 'AI Analytics', path: '/solutions' },
    { name: 'NLP Solutions', path: '/solutions' },
    { name: 'Computer Vision', path: '/solutions' },
    { name: 'Training Programs', path: '/solutions' },
  ],
  Company: [
    { name: 'About Us', path: '/#mission' },
    { name: 'Careers', path: '/contact' },
    { name: 'Blog', path: '/insights' },
    { name: 'Contact', path: '/contact' },
  ],
  Account: [
    { name: 'Admin Login', path: '/login' },
    { name: 'Register', path: '/register' },
  ],
  Resources: [
    { name: 'Case Studies', path: '/insights' },
    { name: 'Articles', path: '/insights' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4 cursor-pointer">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                <span className="text-white font-bold text-sm tracking-tight">AI</span>
              </div>
              <span className="text-lg font-bold text-white">AI Solutions</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Transforming businesses through cutting-edge artificial intelligence and machine learning solutions.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-400"><Mail size={16} /> info@aisolutions.com</div>
              <div className="flex items-center gap-2 text-sm text-gray-400"><Phone size={16} /> +1 (555) 123-4567</div>
              <div className="flex items-center gap-2 text-sm text-gray-400"><MapPin size={16} /> 123 4 Harbour Exchange Square, London, E14 9GE, United Kingdom</div>
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-semibold mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-sm text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1 group">
                      {link.name}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">© {new Date().getFullYear()} AI Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
