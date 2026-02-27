import { motion } from 'motion/react';
import { Mail, Phone, MapPin, ArrowUp } from 'lucide-react';

const footerLinks = {
  company: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Team', href: '#about' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#contact' },
  ],
  services: [
    { name: 'SEO', href: '#services' },
    { name: 'Social Media', href: '#services' },
    { name: 'Paid Ads', href: '#services' },
    { name: 'Web Design', href: '#services' },
    { name: 'Branding', href: '#services' },
  ],
  resources: [
    { name: 'Blog', href: '#blog' },
    { name: 'Case Studies', href: '#portfolio' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Free Audit', href: '#contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'Sitemap', href: '#' },
  ],
};

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0A0A0F] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#7B2FFF] flex items-center justify-center neon-glow">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">NexaFlow Digital</h3>
                  <p className="text-xs text-[#00D4FF]">We Don't Just Market. We Dominate.</p>
                </div>
              </div>
              <p className="text-white/60 mb-6 max-w-sm">
                Award-winning digital marketing agency helping 500+ brands achieve exceptional growth through data-driven strategies.
              </p>

              {/* Newsletter */}
              <div className="glass-effect rounded-lg p-4 border border-white/10">
                <h4 className="text-white font-semibold mb-3">Subscribe to Newsletter</h4>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 px-3 py-2 bg-white/5 border border-white/10 rounded text-white text-sm placeholder-white/40 focus:border-[#00D4FF] focus:outline-none"
                  />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gradient-to-r from-[#00D4FF] to-[#7B2FFF] text-white font-semibold rounded text-sm"
                  >
                    Subscribe
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#00D4FF] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#00D4FF] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#00D4FF] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-[#00D4FF] transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="grid md:grid-cols-3 gap-6 mb-12 pb-12 border-b border-white/10">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="w-5 h-5 text-[#00D4FF]" />
            </div>
            <div>
              <p className="text-white/40 text-sm mb-1">Email</p>
              <a href="mailto:hello@nexaflow.digital" className="text-white hover:text-[#00D4FF] transition-colors">
                hello@nexaflow.digital
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-[#00D4FF]" />
            </div>
            <div>
              <p className="text-white/40 text-sm mb-1">Phone</p>
              <a href="tel:+919876543210" className="text-white hover:text-[#00D4FF] transition-colors">
                +91 98765 43210
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center flex-shrink-0">
              <MapPin className="w-5 h-5 text-[#00D4FF]" />
            </div>
            <div>
              <p className="text-white/40 text-sm mb-1">Office</p>
              <p className="text-white">Bangalore, India</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white/60 text-sm text-center md:text-left">
            © 2026 NexaFlow Digital. All rights reserved. | Crafted with passion in India 🇮🇳
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {[
              { name: 'Instagram', url: '#' },
              { name: 'LinkedIn', url: '#' },
              { name: 'Twitter', url: '#' },
              { name: 'Facebook', url: '#' },
              { name: 'YouTube', url: '#' },
            ].map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                whileHover={{ scale: 1.1, y: -3 }}
                className="w-10 h-10 glass-effect rounded-lg flex items-center justify-center border border-white/10 hover:border-[#00D4FF] transition-colors"
                aria-label={social.name}
              >
                <span className="text-white/60 hover:text-white text-xs font-semibold">
                  {social.name.slice(0, 2)}
                </span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 left-8 w-12 h-12 bg-gradient-to-br from-[#00D4FF] to-[#7B2FFF] rounded-full flex items-center justify-center shadow-lg z-50 neon-glow hidden md:flex"
      >
        <ArrowUp className="w-6 h-6 text-white" />
      </motion.button>
    </footer>
  );
}
