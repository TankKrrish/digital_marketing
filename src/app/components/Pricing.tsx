import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Rocket, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    icon: Zap,
    price: { monthly: '₹25,000', annual: '₹2,50,000' },
    description: 'Perfect for startups and small businesses',
    color: 'from-[#00D4FF] to-[#0099CC]',
    features: [
      'Social Media Management (2 Platforms)',
      'Content Creation (8 posts/month)',
      'Basic SEO Audit',
      'Monthly Performance Report',
      'Email Support',
      'Google My Business Setup',
    ],
    popular: false,
  },
  {
    name: 'Growth',
    icon: Rocket,
    price: { monthly: '₹75,000', annual: '₹7,50,000' },
    description: 'For growing businesses ready to scale',
    color: 'from-[#7B2FFF] to-[#A855F7]',
    features: [
      'Everything in Starter',
      'Social Media (4 Platforms)',
      'Content Creation (20 posts/month)',
      'Complete SEO Package',
      'Google Ads Management (₹50K budget)',
      'Meta Ads Management (₹50K budget)',
      'Weekly Performance Reports',
      'Dedicated Account Manager',
      'Priority Support',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Sparkles,
    price: { monthly: 'Custom', annual: 'Custom' },
    description: 'Full-service solution for established brands',
    color: 'from-[#FF2D78] to-[#FF6B9D]',
    features: [
      'Everything in Growth',
      'Unlimited Platforms',
      'Custom Content Strategy',
      'Advanced SEO + Technical SEO',
      'Unlimited Ad Spend Management',
      'Influencer Marketing Campaigns',
      'Video Production',
      'Custom Web Development',
      'Real-time Analytics Dashboard',
      '24/7 Premium Support',
      'Quarterly Strategy Reviews',
    ],
    popular: false,
  },
];

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  return (
    <section id="pricing" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0A0A0F]">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#00D4FF] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#FF2D78] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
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
            <span className="text-sm text-[#00D4FF]">Transparent Pricing</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Choose Your <span className="gradient-text">Growth Plan</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto mb-8">
            No hidden fees. No surprises. Just honest pricing for exceptional results.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 glass-effect px-2 py-2 rounded-full">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                billingCycle === 'annual'
                  ? 'bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              Annual
              <span className="ml-2 text-xs px-2 py-1 bg-[#00FFB3] text-black rounded-full">
                Save 17%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`relative ${plan.popular ? 'md:scale-105' : ''}`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-6 py-2 bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] rounded-full neon-glow z-10">
                    <span className="text-white font-bold text-sm">Most Popular</span>
                  </div>
                )}

                <div className={`glass-effect rounded-3xl p-8 border ${
                  plan.popular ? 'border-[#00D4FF]/50' : 'border-white/10'
                } hover:border-[#00D4FF]/50 transition-all duration-300 h-full flex flex-col`}>
                  {/* Icon */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${plan.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-3xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-white/60 mb-6">{plan.description}</p>

                  {/* Price */}
                  <div className="mb-8">
                    <div className="text-5xl font-bold gradient-text mb-2">
                      {plan.price[billingCycle]}
                    </div>
                    {plan.price[billingCycle] !== 'Custom' && (
                      <div className="text-white/60">
                        per {billingCycle === 'monthly' ? 'month' : 'year'}
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, idx) => (
                      <motion.li
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                        className="flex items-start gap-3"
                      >
                        <Check className="w-5 h-5 text-[#00D4FF] flex-shrink-0 mt-0.5" />
                        <span className="text-white/80">{feature}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`w-full py-4 rounded-lg font-semibold transition-all ${
                      plan.popular
                        ? 'bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white neon-glow'
                        : 'glass-effect text-white border border-white/20 hover:border-[#00D4FF]'
                    }`}
                  >
                    {plan.price[billingCycle] === 'Custom' ? 'Contact Us' : 'Get Started'}
                  </motion.button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-white/60 mb-4">
            All plans include onboarding support and training. Need a custom solution?
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 glass-effect text-white font-semibold rounded-lg border border-[#00D4FF] hover:bg-[#00D4FF]/10 transition-all"
          >
            Schedule a Free Consultation
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
