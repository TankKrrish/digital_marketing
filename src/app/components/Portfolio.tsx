import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, ExternalLink } from 'lucide-react';

const categories = ['All', 'SEO', 'Social', 'Ads', 'Web Design'];

const projects = [
  {
    client: 'TechVista Solutions',
    industry: 'SaaS',
    category: 'SEO',
    results: '+320% Organic Traffic',
    metric: '320%',
    description: 'Complete SEO overhaul leading to first-page rankings for 50+ keywords',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    tags: ['Technical SEO', 'Content Strategy', 'Link Building'],
  },
  {
    client: 'FitLife Wellness',
    industry: 'Health & Fitness',
    category: 'Social',
    results: '2M+ Impressions',
    metric: '2M+',
    description: 'Instagram growth campaign that built a thriving fitness community',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop',
    tags: ['Instagram', 'Influencer Marketing', 'Community Building'],
  },
  {
    client: 'LuxeStyle Fashion',
    industry: 'E-commerce',
    category: 'Ads',
    results: '5.2X ROAS',
    metric: '5.2X',
    description: 'Meta Ads campaign generating ₹52L revenue from ₹10L ad spend',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop',
    tags: ['Meta Ads', 'Retargeting', 'Conversion Optimization'],
  },
  {
    client: 'GreenEarth NGO',
    industry: 'Non-Profit',
    category: 'Web Design',
    results: '+180% Donations',
    metric: '180%',
    description: 'Redesigned donation platform with optimized UX and payment flow',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800&h=600&fit=crop',
    tags: ['UI/UX Design', 'WordPress', 'Payment Integration'],
  },
  {
    client: 'UrbanEats Delivery',
    industry: 'Food Tech',
    category: 'SEO',
    results: 'Rank #1 in 3 Cities',
    metric: '#1',
    description: 'Local SEO domination across Mumbai, Delhi, and Bangalore',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop',
    tags: ['Local SEO', 'Google My Business', 'Review Management'],
  },
  {
    client: 'PropTech Realty',
    industry: 'Real Estate',
    category: 'Ads',
    results: '₹12Cr Sales Pipeline',
    metric: '₹12Cr',
    description: 'Google Ads campaign generating 500+ qualified property leads',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop',
    tags: ['Google Ads', 'Lead Generation', 'CRM Integration'],
  },
];

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(123,47,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(123,47,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 glass-effect rounded-full mb-4">
            <span className="text-sm text-[#00D4FF]">Case Studies</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Real Results, <span className="gradient-text">Real Growth</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Don't take our word for it. See how we've transformed businesses across industries.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white neon-glow'
                  : 'glass-effect text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.client}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                onMouseEnter={() => setHoveredProject(index)}
                onMouseLeave={() => setHoveredProject(null)}
                className="group cursor-pointer"
              >
                <div className="glass-effect rounded-2xl overflow-hidden border border-white/10 hover:border-[#00D4FF]/50 transition-all duration-300">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.client}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-60"></div>
                    
                    {/* Results Badge */}
                    <div className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] rounded-lg neon-glow">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-white" />
                        <span className="text-white font-bold">{project.results}</span>
                      </div>
                    </div>

                    {/* Hover Overlay */}
                    {hoveredProject === index && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="text-center p-6"
                        >
                          <ExternalLink className="w-12 h-12 text-[#00D4FF] mx-auto mb-3" />
                          <p className="text-white font-semibold">View Case Study</p>
                        </motion.div>
                      </motion.div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-bold text-white">{project.client}</h3>
                      <span className="text-sm text-[#00D4FF]">{project.industry}</span>
                    </div>
                    
                    <p className="text-white/70 mb-4">{project.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-xs bg-white/5 border border-white/10 rounded-full text-white/60"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Client Logos Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <p className="text-center text-white/60 mb-8">Trusted by 500+ brands worldwide</p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee gap-12">
              {[...Array(10)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-32 h-16 glass-effect rounded-lg flex items-center justify-center">
                  <span className="text-white/40 font-semibold">Client {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
