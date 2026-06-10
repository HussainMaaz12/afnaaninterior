import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-24 bg-white overflow-hidden relative" id="about">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-bg -z-10 rounded-bl-[100px]"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Image Grid */}
          <div className="w-full lg:w-1/2 relative">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10 pr-12 pb-12"
            >
              <img src="/images/bedroom.png" alt="Luxury Bedroom Design" className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/5]" />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-black/10"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute bottom-0 right-0 w-2/3 z-20"
            >
              <div className="p-3 bg-white rounded-3xl shadow-2xl">
                <img src="/images/kitchen.png" alt="Luxury Kitchen Design" className="rounded-[1.25rem] w-full object-cover aspect-square" />
              </div>
            </motion.div>
            
            {/* Decorative element */}
            <div className="absolute top-1/4 -left-8 w-32 h-32 bg-accent/20 rounded-full blur-3xl -z-10"></div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">About Afnaan Interiors</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-dark mb-6 leading-[1.1]">
                Redefining Luxury Living in Delhi NCR.
              </h2>
              
              <div className="space-y-6 text-brand-dark/70 text-lg font-light leading-relaxed">
                <p>
                  At Afnaan Interiors, we don't just design spaces; we curate lifestyles. With a passion for architectural brilliance, we have established ourselves as the premier interior design and turnkey execution firm for discerning clients.
                </p>
                <p>
                  Our philosophy is rooted in the perfect balance of aesthetics and functionality. We combine premium materials, bespoke craftsmanship, and meticulous attention to detail to create environments that are both breathtaking and deeply personal.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-8 mt-12 pt-12 border-t border-gray-100">
                <div>
                  <p className="text-4xl font-display font-bold text-gradient mb-2">100%</p>
                  <p className="text-sm font-bold text-brand-dark uppercase tracking-wider">Turnkey Delivery</p>
                  <p className="text-sm text-brand-dark/50 mt-1">Zero hassle for you</p>
                </div>
                <div>
                  <p className="text-4xl font-display font-bold text-gradient mb-2">5 Yrs</p>
                  <p className="text-sm font-bold text-brand-dark uppercase tracking-wider">Service Warranty</p>
                  <p className="text-sm text-brand-dark/50 mt-1">On all structural work</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
