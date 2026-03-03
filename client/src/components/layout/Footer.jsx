// import React from 'react';
// import { Link } from 'react-router-dom';
// import { CreditCard, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

// const Footer = () => {
//     return (
//         <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8 text-slate-300">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

//                     {/* Brand Info */}
//                     <div>
//                         <div className="flex items-center gap-2 mb-6">
//                             <CreditCard className="h-8 w-8 text-amber-500" />
//                             <span className="text-2xl font-bold text-white font-poppins tracking-tight">
//                                 Cred<span className="text-amber-500">Spy</span>
//                             </span>
//                         </div>
//                         <p className="text-slate-400 mb-6 font-inter leading-relaxed">
//                             India's #1 Credit Card Comparison Website. Find the perfect card for your lifestyle, maximize your rewards, and get instant approvals.
//                         </p>
//                         <div className="flex space-x-4">
//                             <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full"><Facebook className="h-5 w-5" /></a>
//                             <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full"><Twitter className="h-5 w-5" /></a>
//                             <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full"><Instagram className="h-5 w-5" /></a>
//                             <a href="#" className="text-slate-400 hover:text-white transition-colors bg-slate-800 p-2 rounded-full"><Linkedin className="h-5 w-5" /></a>
//                         </div>
//                     </div>

//                     {/* Quick Links */}
//                     <div>
//                         <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Quick Links</h3>
//                         <ul className="space-y-4 font-inter">
//                             <li><Link to="/about" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> About Us</Link></li>
//                             <li><Link to="/cards" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> All Credit Cards</Link></li>
//                             <li><Link to="/calculator" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Rewards Calculator</Link></li>
//                             <li><Link to="/reviews" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Card Reviews</Link></li>
//                             <li><Link to="/news" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Financial News</Link></li>
//                         </ul>
//                     </div>

//                     {/* Top Categories */}
//                     <div>
//                         <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Top Categories</h3>
//                         <ul className="space-y-4 font-inter">
//                             <li><Link to="/category/rewards" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Best Rewards Cards</Link></li>
//                             <li><Link to="/category/fuel" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Best Fuel Cards</Link></li>
//                             <li><Link to="/category/travel" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Best Travel Cards</Link></li>
//                             <li><Link to="/category/lifetime-free" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Lifetime Free Cards</Link></li>
//                             <li><Link to="/category/premium" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2"><div className="h-1 w-1 bg-amber-500 rounded-full"></div> Premium Cards</Link></li>
//                         </ul>
//                     </div>

//                     {/* Contact */}
//                     <div>
//                         <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Contact Us</h3>
//                         <ul className="space-y-4 font-inter">
//                             <li className="flex items-start gap-3">
//                                 <MapPin className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
//                                 <span className="text-slate-400 hover:text-white transition-colors">Dādri, Uttar Pradesh, India</span>
//                             </li>
//                             <li className="flex items-start gap-3">
//                                 <Phone className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
//                                 <a href="tel:+910000000000" className="text-slate-400 hover:text-amber-500 transition-colors">+91 99999 99999</a>
//                             </li>
//                             <li className="flex items-start gap-3">
//                                 <Mail className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
//                                 <a href="mailto:support@credspy.com" className="text-slate-400 hover:text-amber-500 transition-colors">support@credspy.com</a>
//                             </li>
//                         </ul>
//                     </div>

//                 </div>

//                 {/* Bottom Bar */}
//                 <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
//                     <p className="text-slate-500 text-sm font-inter">
//                         &copy; {new Date().getFullYear()} CredSpy. All rights reserved.
//                     </p>
//                     <div className="flex gap-6 text-sm">
//                         <Link to="/privacy" className="text-slate-500 hover:text-amber-500 transition-colors">Privacy Policy</Link>
//                         <Link to="/terms" className="text-slate-500 hover:text-amber-500 transition-colors">Terms of Service</Link>
//                         <Link to="/admin/login" className="text-slate-500 hover:text-amber-500 transition-colors">Partner Panel</Link>
//                     </div>
//                 </div>
//             </div>
//         </footer>
//     );
// };

// export default Footer;








import React from 'react';
import { Link } from 'react-router-dom';
import { CreditCard, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[var(--credspy-bg)] border-t border-[var(--credspy-border)] pt-16 pb-8 text-slate-300 overflow-hidden">
      
      {/* Floating glow particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-20 left-1/4 w-2 h-2 bg-amber-400/20 rounded-full animate-pulse" />
        <div className="absolute -bottom-20 right-1/3 w-2 h-2 bg-sky-400/20 rounded-full animate-bounce" />
        <div className="absolute top-1/2 left-1/3 w-1.5 h-1.5 bg-white/20 rounded-full animate-ping" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <CreditCard className="h-8 w-8 text-amber-500 drop-shadow-xl" />
              <span className="text-2xl font-bold text-white font-poppins tracking-tight">
                Cred<span className="text-amber-400">Spy</span>
              </span>
            </div>
            <p className="text-slate-400 mb-6 font-inter leading-relaxed">
              India's #1 Credit Card Comparison Website. Find the perfect card, maximize rewards, and get instant approvals.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-slate-400 hover:text-white transition-colors bg-[var(--credspy-card)]/40 p-2 rounded-full hover:scale-110 hover:shadow-lg hover:shadow-amber-500/30">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Quick Links</h3>
            <ul className="space-y-4 font-inter">
              {[
                { to: '/about', label: 'About Us' },
                { to: '/cards', label: 'All Credit Cards' },
                { to: '/calculator', label: 'Rewards Calculator' },
                { to: '/reviews', label: 'Card Reviews' },
                { to: '/news', label: 'Financial News' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors">
                    <div className="h-1 w-1 bg-amber-400 rounded-full"></div> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top Categories */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Top Categories</h3>
            <ul className="space-y-4 font-inter">
              {[
                { to: '/category/rewards', label: 'Best Rewards Cards' },
                { to: '/category/fuel', label: 'Best Fuel Cards' },
                { to: '/category/travel', label: 'Best Travel Cards' },
                { to: '/category/lifetime-free', label: 'Lifetime Free Cards' },
                { to: '/category/premium', label: 'Premium Cards' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="flex items-center gap-2 text-slate-400 hover:text-amber-400 transition-colors">
                    <div className="h-1 w-1 bg-amber-400 rounded-full"></div> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-6 font-poppins">Contact Us</h3>
            <ul className="space-y-4 font-inter">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-400 hover:text-white transition-colors">Dādri, Uttar Pradesh, India</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <a href="tel:+910000000000" className="text-slate-400 hover:text-amber-400 transition-colors">+91 99999 99999</a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <a href="mailto:support@credspy.com" className="text-slate-400 hover:text-amber-400 transition-colors">support@credspy.com</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[var(--credspy-border)] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-inter">
            &copy; {new Date().getFullYear()} CredSpy. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/privacy" className="text-slate-500 hover:text-amber-400 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="text-slate-500 hover:text-amber-400 transition-colors">Terms of Service</Link>
            <Link to="/admin/login" className="text-slate-500 hover:text-amber-400 transition-colors">Partner Panel</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;