import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Share2, 
  Target, 
  FileText, 
  Code, 
  Mail, 
  Palette, 
  Users, 
  BarChart3, 
  Shield,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';

const services = [
  {
    icon: Search,
    title: 'SEO',
    description: 'Dominate search rankings and drive organic traffic',
    color: 'from-[#00D4FF] to-[#0099CC]',
    subServices: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Local SEO', 'E-commerce SEO'],
  },
  {
    icon: Share2,
    title: 'Social Media Marketing',
    description: 'Build communities that convert',
    color: 'from-[#7B2FFF] to-[#A855F7]',
    subServices: ['Instagram Marketing', 'Facebook Ads', 'LinkedIn Growth', 'YouTube Strategy', 'Twitter/X Management'],
  },
  {
    icon: Target,
    title: 'Paid Advertising (PPC)',
    description: 'Maximum ROI on every rupee spent',
    color: 'from-[#FF2D78] to-[#FF6B9D]',
    subServices: ['Google Ads', 'Meta Ads', 'YouTube Ads', 'LinkedIn Ads', 'Display Campaigns'],
  },
  {
    icon: FileText,
    title: 'Content Marketing',
    description: 'Engaging content that drives results',
    color: 'from-[#00FFB3] to-[#00D4FF]',
    subServices: ['Blog Writing', 'Video Scripts', 'Infographics', 'Case Studies', 'Whitepapers'],
  },
  {
    icon: Code,
    title: 'Web Design & Development',
    description: 'Beautiful websites that convert',
    color: 'from-[#FFB800] to-[#FF9500]',
    subServices: ['Landing Pages', 'E-commerce Sites', 'WordPress Development', 'Custom Websites', 'Mobile Apps'],
  },
  {
    icon: Mail,
    title: 'Email Marketing',
    description: 'Nurture leads and boost retention',
    color: 'from-[#00D4FF] to-[#7B2FFF]',
    subServices: ['Drip Campaigns', 'Newsletters', 'Automation', 'Segmentation', 'A/B Testing'],
  },
  {
    icon: Palette,
    title: 'Branding & Identity',
    description: 'Create memorable brand experiences',
    color: 'from-[#FF2D78] to-[#7B2FFF]',
    subServices: ['Logo Design', 'Brand Guidelines', 'Color Palettes', 'Typography', 'Brand Strategy'],
  },
  {
    icon: Users,
    title: 'Influencer Marketing',
    description: 'Leverage authentic partnerships',
    color: 'from-[#A855F7] to-[#FF2D78]',
    subServices: ['Nano Influencers', 'Micro Influencers', 'Macro Influencers', 'Campaign Management', 'ROI Tracking'],
  },
  {
    icon: BarChart3,
    title: 'Analytics & Reporting',
    description: 'Data-driven insights for growth',
    color: 'from-[#00FFB3] to-[#00D4FF]',
    subServices: ['GA4 Setup', 'Data Studio', 'Monthly Reports', 'Heatmaps', 'Conversion Tracking'],
  },
  {
    icon: Shield,
    title: 'Reputation Management',
    description: 'Protect and enhance your brand',
    color: 'from-[#FFB800] to-[#FF2D78]',
    subServices: ['Review Generation', 'ORM Strategy', 'Crisis Management', 'Brand Monitoring', 'Response Management'],
  },
];

export function Services() {
  const [expandedService, setExpandedService] = useState<number | null>(null);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="services" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0F]">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00D4FF] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#7B2FFF] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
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
            <span className="text-sm text-[#00D4FF]">Our Services</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Full-Stack <span className="gradient-text">Digital Solutions</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            From strategy to execution, we provide end-to-end digital marketing services that drive real business growth.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isExpanded = expandedService === index;
            const isHovered = hoveredCard === index;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                className="relative group"
              >
                <div
                  className={`glass-effect rounded-2xl p-6 border border-white/10 transition-all duration-300 cursor-pointer ${
                    isHovered ? 'border-[#00D4FF]/50 scale-105' : ''
                  }`}
                  onClick={() => setExpandedService(isExpanded ? null : index)}
                >
                  {/* Icon and Title */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center transform transition-transform ${
                      isHovered ? 'scale-110 rotate-3' : ''
                    }`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <motion.button
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      <ChevronDown className="w-5 h-5 text-white/60" />
                    </motion.button>
                  </div>

                  <h3 className="text-2xl font-bold mb-2 text-white">{service.title}</h3>
                  <p className="text-white/60 mb-4">{service.description}</p>

                  {/* Sub-services */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-2 pt-4 border-t border-white/10"
                      >
                        {service.subServices.map((subService, idx) => (
                          <motion.div
                            key={subService}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="flex items-center gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#00D4FF] flex-shrink-0" />
                            <span className="text-sm text-white/80">{subService}</span>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Hover Effect Gradient */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-5 rounded-2xl pointer-events-none`}
                    />
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white font-semibold rounded-lg neon-glow hover:opacity-90 transition-opacity"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Let's Discuss Your Project
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
