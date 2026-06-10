import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-dark pt-24 pb-32 md:pb-12 border-t border-white/10 relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#" className="flex flex-col mb-6">
              <span className="text-3xl font-display font-bold tracking-widest uppercase text-white">Afnaan</span>
              <span className="text-xs tracking-[0.3em] uppercase text-white/60">Interiors</span>
            </a>
            <p className="text-white/60 mb-8 leading-relaxed font-light">
              Premium interior design and turnkey execution services in Delhi NCR. We create spaces that reflect your luxury lifestyle.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-accent flex items-center justify-center text-white transition-all hover:scale-110 font-bold text-sm">
                IG
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-accent flex items-center justify-center text-white transition-all hover:scale-110 font-bold text-sm">
                FB
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-white/5 hover:bg-accent flex items-center justify-center text-white transition-all hover:scale-110 font-bold text-sm">
                IN
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-8 text-xl">Quick Links</h4>
            <ul className="space-y-4">
              {['Home', 'About Us', 'Portfolio', 'Services', 'Process', 'Contact'].map(link => (
                <li key={link} className="group">
                  <a href={`#${link.toLowerCase()}`} className="text-white/60 hover:text-accent transition-colors flex items-center">
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 -ml-6 transition-all group-hover:opacity-100 group-hover:ml-0 text-accent" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold mb-8 text-xl">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start">
                <MapPin className="w-6 h-6 text-accent mr-4 mt-1 flex-shrink-0" />
                <span className="text-white/60 leading-relaxed">Delhi NCR, India<br/>Serving Delhi, Gurugram, Noida</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-6 h-6 text-accent mr-4 flex-shrink-0" />
                <a href="tel:+917818905281" className="text-white/60 hover:text-accent transition-colors text-lg">+91 78189 05281</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-6 h-6 text-accent mr-4 flex-shrink-0" />
                <a href="mailto:hello@afnaaninteriors.com" className="text-white/60 hover:text-accent transition-colors">hello@afnaaninteriors.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold mb-8 text-xl">Newsletter</h4>
            <p className="text-white/60 mb-6 font-light">Subscribe for luxury interior trends and exclusive offers.</p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-white/5 border border-white/10 rounded-full py-4 px-6 text-white focus:outline-none focus:border-accent transition-colors placeholder:text-white/30"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 px-6 bg-accent hover:bg-accent-dark text-white rounded-full transition-colors flex items-center justify-center font-medium">
                Subscribe
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-white/40 text-sm">
          <p>&copy; {new Date().getFullYear()} Afnaan Interiors. All rights reserved.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
