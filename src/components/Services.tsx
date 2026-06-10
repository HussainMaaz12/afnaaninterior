import { motion } from 'framer-motion';
import { Home, LayoutGrid, Maximize, Building, Building2, PaintBucket, Briefcase, Ruler } from 'lucide-react';

const services = [
  { title: 'Residential Interiors', icon: Home, desc: 'Complete home design tailored to your lifestyle and taste.' },
  { title: 'Luxury Living Rooms', icon: Maximize, desc: 'Statement spaces that wow your guests and elevate everyday living.' },
  { title: 'Modular Kitchens', icon: LayoutGrid, desc: 'Sleek, functional, and ultra-modern culinary spaces.' },
  { title: 'Wardrobes & Storage', icon: Ruler, desc: 'Custom built-in solutions with premium finishes and smart organizers.' },
  { title: 'Bedroom Design', icon: Home, desc: 'Your personal luxury sanctuary for rest and rejuvenation.' },
  { title: 'Office Interiors', icon: Briefcase, desc: 'Productive, impressive, and ergonomic corporate environments.' },
  { title: 'Commercial Spaces', icon: Building2, desc: 'Retail and hospitality design that drives growth and engagement.' },
  { title: 'Renovation Services', icon: PaintBucket, desc: 'Transforming outdated properties into modern architectural gems.' },
  { title: 'Turnkey Execution', icon: Building, desc: 'End-to-end project management from concept to flawless handover.' },
];

export default function Services() {
  return (
    <section className="py-24 bg-brand-bg relative" id="services">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-4xl md:text-5xl font-bold text-brand-dark mb-6">Comprehensive Design <br/>& Build Solutions</h2>
            <p className="text-brand-dark/70 text-lg">We offer end-to-end interior design and execution services across Delhi NCR, ensuring a seamless experience and a flawless finish.</p>
          </div>
          <a href="#contact" className="hidden md:inline-flex mt-8 md:mt-0 px-8 py-4 bg-brand-dark text-white rounded-full font-medium hover:bg-gradient-primary transition-all shadow-xl hover:-translate-y-1">
            Discuss Your Project
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-16 h-16 bg-brand-bg rounded-2xl flex items-center justify-center mb-8 group-hover:bg-gradient-accent transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-3 shadow-sm group-hover:shadow-accent/40">
                <service.icon className="w-8 h-8 text-brand-dark group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-2xl font-bold text-brand-dark mb-4">{service.title}</h3>
              <p className="text-brand-dark/60 leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
