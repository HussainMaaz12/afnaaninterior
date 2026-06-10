import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero.png" 
          alt="Luxury Living Room Interior" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 via-brand-dark/70 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 text-white flex flex-col md:flex-row items-center">
        
        {/* Text Content */}
        <div className="w-full md:w-3/5 lg:w-1/2 pt-12 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center px-4 py-2 rounded-full glass border-white/20 mb-6">
              <Star className="w-4 h-4 text-accent mr-2 fill-accent" />
              <span className="text-xs font-medium uppercase tracking-wider">Award Winning Design Studio</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6">
              Designing Spaces That <br/>
              <span className="text-gradient">Feel Like Home.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/80 mb-10 max-w-lg font-light leading-relaxed">
              Premium Interior Design & Turnkey Solutions Across Delhi NCR. We transform visions into luxurious realities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="px-8 py-4 bg-accent hover:bg-accent-dark text-white rounded-full font-medium transition-all shadow-[0_0_20px_rgba(212,165,116,0.4)] hover:shadow-[0_0_30px_rgba(212,165,116,0.6)] hover:-translate-y-1 flex items-center justify-center">
                Get Free Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </a>
              <a href="#projects" className="px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-sm text-white rounded-full font-medium transition-all hover:-translate-y-1 flex items-center justify-center">
                Explore Projects
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Metrics */}
        <div className="w-full md:w-2/5 lg:w-1/2 mt-16 md:mt-0 flex justify-center md:justify-end">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="relative"
          >
            <div className="glass p-6 rounded-2xl max-w-xs transform md:translate-x-12 translate-y-8 z-20 relative">
              <p className="text-4xl font-display font-bold text-accent mb-1">500+</p>
              <p className="text-sm text-white/80 font-medium">Projects Completed</p>
            </div>
            
            <div className="glass p-6 rounded-2xl max-w-xs transform md:-translate-x-8 -translate-y-12 z-10 relative">
              <p className="text-4xl font-display font-bold text-accent mb-1">10+</p>
              <p className="text-sm text-white/80 font-medium">Years of Excellence</p>
            </div>
            
            <div className="glass p-6 rounded-2xl max-w-xs transform md:translate-x-4 translate-y-4 z-20 relative border-accent/30">
              <div className="flex -space-x-4 mb-3">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-dark bg-brand-bg flex items-center justify-center overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="Client" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p className="text-sm text-white font-medium">Trusted by 100+ families</p>
              <div className="flex items-center mt-1">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 text-accent fill-accent" />)}
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
