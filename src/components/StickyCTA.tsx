import { Phone, MessageCircle } from 'lucide-react';

export default function StickyCTA() {
  return (
    <>
      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/917818905281?text=Hi%20Afnaan%20Interiors!%20I%20would%20like%20to%20discuss%20my%20interior%20design%20project." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-24 md:bottom-8 right-6 z-50 w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-8 h-8" />
      </a>

      {/* Mobile Bottom Sticky Nav */}
      <div className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-white/90 backdrop-blur-md border-t border-gray-200 p-4 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] flex justify-between gap-4 pb-safe">
        <a href="tel:+917818905281" className="flex-1 flex items-center justify-center py-3.5 border-2 border-brand-dark text-brand-dark rounded-xl font-bold transition-active active:scale-95">
          <Phone className="w-5 h-5 mr-2" />
          Call Now
        </a>
        <a href="#contact" className="flex-1 flex items-center justify-center py-3.5 bg-gradient-primary text-white rounded-xl font-bold shadow-lg transition-active active:scale-95">
          Get Quote
        </a>
      </div>
    </>
  );
}
