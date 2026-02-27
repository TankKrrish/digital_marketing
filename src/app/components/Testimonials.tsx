import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO, TechVista Solutions',
    company: 'TechVista',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    rating: 5,
    text: 'NexaFlow transformed our digital presence completely. Our organic traffic increased by 320% in just 6 months. The team is professional, responsive, and truly understands ROI.',
    results: '+320% Organic Traffic',
  },
  {
    name: 'Priya Malhotra',
    role: 'Marketing Director, FitLife Wellness',
    company: 'FitLife',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop',
    rating: 5,
    text: 'The social media campaign they ran was phenomenal. We went from 5K to 150K followers in 4 months, and our engagement rates are through the roof. Best investment we\'ve made.',
    results: '150K Followers Gained',
  },
  {
    name: 'Amit Shah',
    role: 'Founder, LuxeStyle Fashion',
    company: 'LuxeStyle',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
    rating: 5,
    text: 'We were burning money on ads with no results. NexaFlow restructured our entire paid strategy and achieved 5.2X ROAS. They literally saved our business.',
    results: '5.2X ROAS Achieved',
  },
  {
    name: 'Sneha Reddy',
    role: 'Director, GreenEarth NGO',
    company: 'GreenEarth',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    rating: 5,
    text: 'The new website they designed is stunning and functional. Our donation conversion rate increased by 180%. The UX is seamless and the analytics integration is perfect.',
    results: '+180% Donations',
  },
  {
    name: 'Vikram Patel',
    role: 'COO, UrbanEats Delivery',
    company: 'UrbanEats',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
    rating: 5,
    text: 'Their local SEO expertise is unmatched. We now rank #1 in Mumbai, Delhi, and Bangalore for all our target keywords. Orders have tripled.',
    results: '#1 Rankings in 3 Cities',
  },
  {
    name: 'Ananya Singh',
    role: 'Head of Sales, PropTech Realty',
    company: 'PropTech',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop',
    rating: 5,
    text: 'The Google Ads campaign generated ₹12Cr in sales pipeline with incredibly qualified leads. Their understanding of the real estate market is impressive.',
    results: '₹12Cr Sales Pipeline',
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,45,120,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,45,120,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-block px-4 py-2 glass-effect rounded-full mb-4">
            <span className="text-sm text-[#00D4FF]">Client Success Stories</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </motion.div>

        {/* Main Testimonial */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className="glass-effect rounded-3xl p-8 md:p-12 border border-white/10 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-8 left-8 opacity-10">
                <Quote className="w-24 h-24 text-[#00D4FF]" />
              </div>

              {/* Content */}
              <div className="relative">
                <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
                  {/* Image */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="relative"
                  >
                    <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-[#00D4FF] neon-glow">
                      <img
                        src={currentTestimonial.image}
                        alt={currentTestimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    {/* Results Badge */}
                    <div className="absolute -bottom-2 -right-2 px-3 py-1 bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] rounded-full text-xs font-bold text-white neon-glow">
                      {currentTestimonial.results}
                    </div>
                  </motion.div>

                  {/* Info */}
                  <div className="text-center md:text-left flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      {currentTestimonial.name}
                    </h3>
                    <p className="text-[#00D4FF] mb-3">
                      {currentTestimonial.role}
                    </p>
                    <p className="text-white/60 mb-4">{currentTestimonial.company}</p>
                    
                    {/* Star Rating */}
                    <div className="flex gap-1 justify-center md:justify-start">
                      {[...Array(currentTestimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-[#FFB800] text-[#FFB800]" />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Testimonial Text */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-xl md:text-2xl text-white/90 leading-relaxed italic"
                >
                  "{currentTestimonial.text}"
                </motion.p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6 mt-8">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prevTestimonial}
              className="p-4 glass-effect rounded-full hover:bg-white/10 transition-colors border border-white/10"
            >
              <ChevronLeft className="w-6 h-6 text-white" />
            </motion.button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentIndex
                      ? 'bg-[#00D4FF] w-12'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={nextTestimonial}
              className="p-4 glass-effect rounded-full hover:bg-white/10 transition-colors border border-white/10"
            >
              <ChevronRight className="w-6 h-6 text-white" />
            </motion.button>
          </div>
        </div>

        {/* Thumbnail Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-16 max-w-4xl mx-auto"
        >
          {testimonials.map((testimonial, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.1 }}
              onClick={() => setCurrentIndex(index)}
              className={`relative rounded-full overflow-hidden transition-all ${
                index === currentIndex
                  ? 'ring-4 ring-[#00D4FF] ring-offset-4 ring-offset-[#0A0A0F]'
                  : 'opacity-50 hover:opacity-100'
              }`}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-full h-full object-cover aspect-square"
              />
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
