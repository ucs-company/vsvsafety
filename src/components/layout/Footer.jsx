import { Link } from 'react-router-dom';
import { company, contact } from '../../data/company';

const quickLinks = [
  { label: 'PPE', to: '/products' },
  { label: 'Emergency Kits', to: '/products' },
  { label: 'Aluminized Fire Suits', to: '/products' },
  { label: 'Safety Shower & Eye Wash', to: '/products' },
  { label: 'Contact', to: '/contact' },
];

export default function Footer() {
  return (
    <footer className="bg-safety-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-safety-orange rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">VSV</span>
              </div>
              <span className="font-bold text-white text-sm">{company.name}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              {company.tagline} — Protecting workers across India with quality safety equipment since 1990.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-sm text-gray-400 hover:text-safety-orange transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="text-sm text-gray-400 space-y-2">
              <p>{contact.phones.join(' | ')}</p>
              <p>{contact.email}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm">
            <span className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-[8px]">IN</span>
            <span className="text-gray-400 font-medium">Proudly Made in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
