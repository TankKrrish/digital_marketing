import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, ArrowRight, TrendingUp } from 'lucide-react';

const categories = ['All', 'SEO', 'Social', 'Ads', 'Branding'];

const blogPosts = [
  {
    title: 'The Ultimate Guide to SEO in 2026',
    excerpt: 'Everything you need to know about ranking #1 on Google in the AI era. From Core Web Vitals to E-E-A-T.',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&h=600&fit=crop',
    date: 'Feb 15, 2026',
    readTime: '8 min read',
    featured: true,
  },
  {
    title: '10 Social Media Trends Dominating 2026',
    excerpt: 'Stay ahead of the curve with these emerging social media trends that are reshaping digital marketing.',
    category: 'Social',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
    date: 'Feb 12, 2026',
    readTime: '6 min read',
    featured: false,
  },
  {
    title: 'How to Achieve 5X ROAS on Google Ads',
    excerpt: 'Proven strategies to maximize your ad spend efficiency and drive real business results.',
    category: 'Ads',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    date: 'Feb 10, 2026',
    readTime: '10 min read',
    featured: false,
  },
  {
    title: 'Brand Identity: More Than Just a Logo',
    excerpt: 'Understanding the psychology behind memorable brands and how to create lasting impressions.',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=600&fit=crop',
    date: 'Feb 8, 2026',
    readTime: '7 min read',
    featured: false,
  },
  {
    title: 'Instagram Reels vs TikTok: Which Platform Wins?',
    excerpt: 'A comprehensive comparison of short-form video platforms and where you should invest your efforts.',
    category: 'Social',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&h=600&fit=crop',
    date: 'Feb 5, 2026',
    readTime: '5 min read',
    featured: false,
  },
  {
    title: 'Local SEO: Dominate Your City',
    excerpt: 'Step-by-step guide to ranking #1 in local search results and dominating Google Maps.',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?w=800&h=600&fit=crop',
    date: 'Feb 2, 2026',
    readTime: '9 min read',
    featured: false,
  },
];

export function Blog() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredPosts = activeCategory === 'All'
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <section id="blog" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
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
            <span className="text-sm text-[#00D4FF]">Insights & Updates</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Latest From <span className="gradient-text">The Blog</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Expert insights, industry trends, and actionable strategies to help your business grow.
          </p>
        </motion.div>

        {/* Category Filter */}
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
              className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white'
                  : 'glass-effect text-white/70 hover:text-white border border-white/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Featured Post */}
        {activeCategory === 'All' && featuredPost && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="glass-effect rounded-3xl overflow-hidden border border-white/10 hover:border-[#00D4FF]/50 transition-all group cursor-pointer">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className="relative h-80 md:h-auto overflow-hidden">
                  <img
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                  <div className="absolute top-4 left-4 px-4 py-2 bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] rounded-lg neon-glow">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-white" />
                      <span className="text-white font-bold text-sm">Featured</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8 md:p-12 flex flex-col justify-center">
                  <div className="inline-block px-3 py-1 glass-effect rounded-full text-xs text-[#00D4FF] mb-4 w-fit">
                    {featuredPost.category}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 group-hover:gradient-text transition-all">
                    {featuredPost.title}
                  </h3>
                  <p className="text-white/70 mb-6 text-lg">
                    {featuredPost.excerpt}
                  </p>
                  <div className="flex items-center gap-6 text-sm text-white/60 mb-6">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{featuredPost.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-[#00D4FF] font-semibold group-hover:gap-4 transition-all"
                  >
                    Read More
                    <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {regularPosts.map((post, index) => (
              <motion.div
                key={post.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-effect rounded-2xl overflow-hidden border border-white/10 hover:border-[#00D4FF]/50 transition-all group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 px-3 py-1 glass-effect rounded-full text-xs text-[#00D4FF]">
                    {post.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00D4FF] transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-white/60 mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-white/50 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-[#00D4FF] text-sm font-semibold"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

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
            className="px-8 py-4 glass-effect text-white font-semibold rounded-lg border border-[#00D4FF] hover:bg-[#00D4FF]/10 transition-all"
          >
            View All Articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
