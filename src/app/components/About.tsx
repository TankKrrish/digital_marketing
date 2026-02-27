import { motion } from 'motion/react';
import { Award, CheckCircle2, Rocket, Shield, Sparkles, Target, TrendingUp, Users } from 'lucide-react';

const features = [
  {
    icon: Target,
    title: 'Data-Driven Strategy',
    description: 'Every decision backed by analytics and real-time insights',
  },
  {
    icon: TrendingUp,
    title: 'Proven Results',
    description: '200% average organic traffic growth for our clients',
  },
  {
    icon: Users,
    title: 'Dedicated Team',
    description: 'Expert specialists assigned to your account',
  },
  {
    icon: Shield,
    title: 'Transparent Reporting',
    description: 'Real-time dashboards and monthly performance reviews',
  },
  {
    icon: Rocket,
    title: 'Fast Execution',
    description: 'Campaign launches within 48 hours of approval',
  },
  {
    icon: Sparkles,
    title: 'Creative Excellence',
    description: 'Award-winning creative team for standout campaigns',
  },
];

const team = [
  {
    name: 'Arjun Mehta',
    role: 'Founder & CEO',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
  },
  {
    name: 'Priya Sharma',
    role: 'Head of Strategy',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
  },
  {
    name: 'Rahul Desai',
    role: 'Creative Director',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
  },
  {
    name: 'Sneha Patel',
    role: 'SEO Lead',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
  },
];

const certifications = [
  { name: 'Google Partner', icon: Award },
  { name: 'Meta Partner', icon: CheckCircle2 },
  { name: 'HubSpot Certified', icon: Award },
  { name: 'AWS Certified', icon: CheckCircle2 },
];

export function About() {
  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0F] via-[#0F0F1A] to-[#0A0A0F]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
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
            <span className="text-sm text-[#00D4FF]">About NexaFlow Digital</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            We're Not Your <span className="gradient-text">Average Agency</span>
          </h2>
          <p className="text-xl text-white/70 max-w-3xl mx-auto">
            Founded in 2019, we've helped 500+ brands dominate their markets through cutting-edge digital strategies.
            We don't follow trends—we create them.
          </p>
        </motion.div>

        {/* Why Choose Us */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass-effect p-6 rounded-xl hover:border-[#00D4FF]/50 border border-white/10 transition-all group"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#00D4FF] to-[#7B2FFF] rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-white/60">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">Meet The <span className="gradient-text">Dream Team</span></h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <div className="text-center">
                      <div className="text-white font-semibold text-lg">{member.name}</div>
                      <div className="text-[#00D4FF] text-sm">{member.role}</div>
                    </div>
                  </div>
                </div>
                <div className="text-center lg:opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-white font-semibold">{member.name}</div>
                  <div className="text-[#00D4FF] text-sm">{member.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-2xl font-semibold mb-8 text-white/80">Certified & Trusted By</h3>
          <div className="flex flex-wrap justify-center gap-8">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1 }}
                  className="flex items-center gap-3 px-6 py-3 glass-effect rounded-full"
                >
                  <Icon className="w-5 h-5 text-[#00D4FF]" />
                  <span className="text-white font-medium">{cert.name}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
