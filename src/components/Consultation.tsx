import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Calendar, Send } from 'lucide-react';

export default function Consultation() {
  const [roomType, setRoomType] = useState('');
  const [budget, setBudget] = useState('500000');

  return (
    <section className="py-24 bg-brand-bg relative overflow-hidden" id="contact">
      {/* Decorative Blur */}
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-accent/10 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Cost Estimator */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-gray-100"
          >
            <div className="flex items-center mb-8">
              <div className="w-14 h-14 bg-brand-bg rounded-2xl flex items-center justify-center mr-5 shadow-inner">
                <Calculator className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-brand-dark">Instant Estimate</h3>
                <p className="text-brand-dark/60 text-sm">Calculate your project cost instantly</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <div>
                <label className="block text-sm font-semibold tracking-wide uppercase text-brand-dark/70 mb-3">Project Type</label>
                <div className="relative">
                  <select 
                    className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-brand-bg focus:ring-2 focus:ring-accent outline-none transition-all appearance-none font-medium"
                    value={roomType}
                    onChange={(e) => setRoomType(e.target.value)}
                  >
                    <option value="">Select Project Scope</option>
                    <option value="Full Home">Full Home Interiors (3BHK+)</option>
                    <option value="Living Room">Luxury Living Room</option>
                    <option value="Kitchen">Modular Kitchen</option>
                    <option value="Bedroom">Premium Bedroom</option>
                  </select>
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-5 h-5 text-brand-dark/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="flex justify-between items-end mb-3">
                  <span className="text-sm font-semibold tracking-wide uppercase text-brand-dark/70">Approximate Budget</span>
                  <span className="text-3xl font-display font-bold text-gradient">₹{(parseInt(budget)).toLocaleString()}</span>
                </label>
                <input 
                  type="range" 
                  min="100000" max="5000000" step="50000"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-accent mb-2"
                />
                <div className="flex justify-between text-xs text-brand-dark/40 font-medium">
                  <span>₹1L</span>
                  <span>₹50L+</span>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-100">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-brand-dark/60 font-medium">Estimated Timeline:</span>
                  <span className="font-bold text-brand-dark bg-brand-bg px-4 py-2 rounded-lg">{roomType === 'Full Home' ? '45 - 60 Days' : '15 - 30 Days'}</span>
                </div>
                <button className="w-full py-4 bg-brand-dark hover:bg-gradient-primary text-white rounded-full font-medium transition-all shadow-xl hover:-translate-y-1 flex items-center justify-center">
                  Get Detailed Quote <Send className="w-4 h-4 ml-2" />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Consultation Booking */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col justify-center"
          >
            <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">Let's Connect</span>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">Book Your Free Design Consultation</h2>
            <p className="text-brand-dark/70 text-lg mb-10 leading-relaxed">Our expert designers will visit your site, understand your vision, and provide a comprehensive design strategy tailored specifically for you.</p>
            
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="w-full px-6 py-4 rounded-2xl border border-gray-200 bg-white focus:ring-2 focus:ring-accent outline-none transition-all shadow-sm" />
                <input type="tel" placeholder="Phone Number" className="w-full px-6 py-4 rounded-2xl border border-gray-200 bg-white focus:ring-2 focus:ring-accent outline-none transition-all shadow-sm" />
              </div>
              <input type="email" placeholder="Email Address" className="w-full px-6 py-4 rounded-2xl border border-gray-200 bg-white focus:ring-2 focus:ring-accent outline-none transition-all shadow-sm" />
              <button type="button" className="w-full py-4 bg-gradient-accent hover:brightness-110 text-white rounded-full font-medium transition-all shadow-[0_10px_20px_rgba(212,165,116,0.3)] hover:-translate-y-1 flex items-center justify-center mt-4">
                <Calendar className="w-5 h-5 mr-2" /> Book Appointment
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
