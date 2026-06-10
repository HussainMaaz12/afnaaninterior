import { motion } from 'framer-motion';
import { Lightbulb, PencilRuler, ClipboardCheck, Key } from 'lucide-react';

const steps = [
  {
    icon: Lightbulb,
    title: 'Discovery & Ideation',
    desc: 'We start by understanding your lifestyle, preferences, and vision to establish a strong conceptual foundation.',
    delay: 0.1
  },
  {
    icon: PencilRuler,
    title: 'Design & 3D Visualization',
    desc: 'Our architects draft detailed layouts and photorealistic 3D renders so you can see your home before it is built.',
    delay: 0.2
  },
  {
    icon: ClipboardCheck,
    title: 'Material Selection & Build',
    desc: 'We source premium materials and begin execution with our in-house team of expert craftsmen and engineers.',
    delay: 0.3
  },
  {
    icon: Key,
    title: 'Handover & Warranty',
    desc: 'After rigorous quality checks, we hand over your dream home, backed by our comprehensive 5-year warranty.',
    delay: 0.4
  }
];

export default function ProcessTimeline() {
  return (
    <section className="py-24 bg-white" id="process">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">How We Work</span>
          <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">Our Seamless Process</h2>
          <p className="text-brand-dark/70 text-lg max-w-2xl mx-auto">From the first sketch to the final styling, our turnkey process ensures zero stress and 100% satisfaction.</p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-100 -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: step.delay }}
                className="relative"
              >
                <div className="w-20 h-20 mx-auto bg-white rounded-full flex items-center justify-center border-4 border-brand-bg shadow-xl mb-8 relative group cursor-pointer transition-transform hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-accent rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <step.icon className="w-8 h-8 text-brand-dark group-hover:text-white relative z-10 transition-colors" />
                  
                  {/* Step Number Badge */}
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-dark text-white rounded-full flex items-center justify-center text-sm font-bold shadow-lg border-2 border-white">
                    {index + 1}
                  </div>
                </div>
                
                <div className="text-center">
                  <h3 className="text-xl font-bold text-brand-dark mb-3">{step.title}</h3>
                  <p className="text-brand-dark/60 leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
