import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, TrendingUp, Users, Target, Award, Sparkles } from 'lucide-react';

const slides = [
  {
    title: 'SEO Domination',
    subtitle: 'Rank #1 or Don\'t Rank At All',
    description: 'We don\'t do average. Our SEO strategies are built to dominate search results and crush your competition.',
    icon: TrendingUp,
    gradient: 'from-[#00D4FF] via-[#0099CC] to-[#7B2FFF]',
  },
  {
    title: 'Social Media Power',
    subtitle: 'Turn Followers Into Fanatics',
    description: 'Build a community that obsesses over your brand. We create viral content that converts.',
    icon: Users,
    gradient: 'from-[#7B2FFF] via-[#A855F7] to-[#FF2D78]',
  },
  {
    title: 'Paid Ads ROI',
    subtitle: 'Every Rupee Counts',
    description: 'Data-driven campaigns that deliver 3X average ROAS. No wasted ad spend, only growth.',
    icon: Target,
    gradient: 'from-[#FF2D78] via-[#FF6B9D] to-[#00D4FF]',
  },
  {
    title: 'Brand Identity',
    subtitle: 'Be Unforgettable',
    description: 'Stand out in a crowded market. We craft brand identities that leave lasting impressions.',
    icon: Award,
    gradient: 'from-[#00FFB3] via-[#00D4FF] to-[#7B2FFF]',
  },
  {
    title: 'Web Design',
    subtitle: 'Beauty Meets Performance',
    description: 'Stunning websites that convert visitors into customers. Fast, responsive, and optimized.',
    icon: Sparkles,
    gradient: 'from-[#FFB800] via-[#FF2D78] to-[#7B2FFF]',
  },
];

const stats = [
  { value: '500+', label: 'Clients' },
  { value: '₹10Cr+', label: 'Ad Spend Managed' },
  { value: '98%', label: 'Retention Rate' },
  { value: '3X', label: 'Average ROAS' },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((curr) => (curr + 1) % slides.length);
          return 0;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const slide = slides[currentSlide];
  const Icon = slide.icon;

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[#0A0A0F]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-96 h-96 bg-[#00D4FF] rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-[#7B2FFF] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-20 left-1/2 w-96 h-96 bg-[#FF2D78] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 glass-effect rounded-full"
                >
                  <Icon className="w-5 h-5 text-[#00D4FF]" />
                  <span className="text-sm text-white/80">{slide.subtitle}</span>
                </motion.div>

                <h1 className={`text-5xl md:text-7xl font-bold bg-gradient-to-r ${slide.gradient} bg-clip-text text-transparent`}>
                  {slide.title}
                </h1>

                <p className="text-xl text-white/70 leading-relaxed">
                  {slide.description}
                </p>

                <div className="flex flex-wrap gap-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white font-semibold rounded-lg neon-glow hover:opacity-90 transition-opacity"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get Started Now
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-8 py-4 glass-effect text-white font-semibold rounded-lg border border-white/20 hover:border-[#00D4FF] transition-colors"
                    onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    View Our Work
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="glass-effect p-4 rounded-lg text-center"
                >
                  <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-white/60 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Visual Element */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full h-[600px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, rotateY: 90 }}
                  animate={{ opacity: 1, rotateY: 0 }}
                  exit={{ opacity: 0, rotateY: -90 }}
                  transition={{ duration: 0.5 }}
                  className={`absolute inset-0 glass-effect rounded-3xl p-12 flex items-center justify-center neon-border bg-gradient-to-br ${slide.gradient} opacity-20`}
                >
                  <Icon className="w-64 h-64 text-white opacity-50" />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Slider Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={prevSlide}
            className="p-3 glass-effect rounded-full hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </button>

          {/* Progress Dots */}
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index);
                  setProgress(0);
                }}
                className="relative group"
              >
                <div className={`w-12 h-1 rounded-full transition-colors ${
                  index === currentSlide ? 'bg-[#00D4FF]' : 'bg-white/20'
                }`}>
                  {index === currentSlide && (
                    <div
                      className="h-full bg-[#00D4FF] rounded-full transition-all duration-50"
                      style={{ width: `${progress}%` }}
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="p-3 glass-effect rounded-full hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-[#00D4FF] rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
}
