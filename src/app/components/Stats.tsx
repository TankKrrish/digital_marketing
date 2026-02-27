import { useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const stats = [
  {
    value: 12000000,
    suffix: '+',
    label: 'Impressions Generated',
    prefix: '',
  },
  {
    value: 3,
    suffix: 'X',
    label: 'Average ROAS',
    prefix: '',
  },
  {
    value: 200,
    suffix: '%',
    label: 'Organic Traffic Growth',
    prefix: '+',
  },
  {
    value: 500,
    suffix: '+',
    label: 'Active Clients',
    prefix: '',
  },
  {
    value: 10,
    suffix: 'Cr+',
    label: 'Ad Spend Managed',
    prefix: '₹',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Client Retention',
    prefix: '',
  },
];

function AnimatedCounter({ value, prefix, suffix }: { value: number; prefix: string; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;

      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  const formatNumber = (num: number) => {
    if (num >= 10000000) return (num / 10000000).toFixed(0) + 'M';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num.toString();
  };

  return (
    <span ref={ref}>
      {prefix}{formatNumber(count)}{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0F]">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#00D4FF] via-[#7B2FFF] to-[#FF2D78] rounded-full blur-3xl opacity-10 animate-pulse"></div>
        </div>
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
            <span className="text-sm text-[#00D4FF]">Performance Metrics</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Numbers That <span className="gradient-text">Speak Volumes</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Data-driven results that prove our commitment to your success
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="glass-effect rounded-2xl p-8 border border-white/10 hover:border-[#00D4FF]/50 transition-all duration-300">
                {/* Glow Effect on Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00D4FF]/0 via-[#7B2FFF]/0 to-[#FF2D78]/0 group-hover:from-[#00D4FF]/10 group-hover:via-[#7B2FFF]/10 group-hover:to-[#FF2D78]/10 rounded-2xl transition-all duration-300"></div>
                
                <div className="relative">
                  {/* Number */}
                  <div className="text-5xl md:text-6xl font-bold mb-4 gradient-text">
                    <AnimatedCounter 
                      value={stat.value} 
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  
                  {/* Label */}
                  <div className="text-lg text-white/70 font-medium">
                    {stat.label}
                  </div>

                  {/* Decorative Line */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                    className="h-1 bg-gradient-to-r from-[#00D4FF] via-[#7B2FFF] to-[#FF2D78] rounded-full mt-4"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievement Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 glass-effect rounded-2xl p-8 md:p-12 border border-white/10"
        >
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">🏆</div>
              <h3 className="text-xl font-bold text-white mb-2">Award Winning</h3>
              <p className="text-white/60">Best Digital Agency 2025</p>
            </div>
            <div>
              <div className="text-4xl mb-2">⚡</div>
              <h3 className="text-xl font-bold text-white mb-2">Fast Delivery</h3>
              <p className="text-white/60">48hr Campaign Launch</p>
            </div>
            <div>
              <div className="text-4xl mb-2">🎯</div>
              <h3 className="text-xl font-bold text-white mb-2">ROI Focused</h3>
              <p className="text-white/60">Performance Guaranteed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
