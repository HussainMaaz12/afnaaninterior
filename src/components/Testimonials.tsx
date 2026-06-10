import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Vikram Sharma',
    location: 'DLF Phase 4, Gurugram',
    text: 'Afnaan Interiors completely transformed our outdated 4BHK. The level of luxury and attention to detail is truly world-class. Worth every penny!',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=11'
  },
  {
    name: 'Priya Ahuja',
    location: 'Vasant Vihar, Delhi',
    text: 'Their design team understood our vision instantly. The 3D designs were identical to the final outcome. The modular kitchen is a masterpiece.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=5'
  },
  {
    name: 'Rahul Khanna',
    location: 'Noida Sector 150',
    text: 'What impressed me the most was the turnkey execution. They managed everything end-to-end without us having to lift a finger.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?img=12'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-brand-dark relative overflow-hidden" id="testimonials">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-accent font-semibold tracking-wider uppercase text-sm mb-4 block">Client Diaries</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">What Our Clients Say</h2>
          <div className="flex items-center justify-center space-x-2 text-white/80">
            <span className="font-bold text-xl">4.9/5</span>
            <div className="flex">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-accent fill-accent" />)}
            </div>
            <span>on Google Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 hover:bg-white/10 transition-all duration-300 relative group"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5 group-hover:text-accent/20 transition-colors" />
              
              <div className="flex items-center space-x-1 mb-8">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-accent fill-accent" />
                ))}
              </div>
              
              <p className="text-white/80 text-lg mb-10 leading-relaxed font-light italic">"{review.text}"</p>
              
              <div className="flex items-center mt-auto border-t border-white/10 pt-6">
                <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full object-cover mr-4 border-2 border-accent" />
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <p className="text-white/50 text-sm">{review.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
