import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  ArrowRight, 
  Globe, 
  ShieldCheck, 
  Layers
} from 'lucide-react';

const TwitterIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const GitHubIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A4.8 4.8 0 0 0 8 18v4"></path>
  </svg>
);

const LinkedinIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const InstagramIcon = ({ size = 18 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);


const Footer = () => {
  const currentYear = new Date().getFullYear();

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <footer className="relative mt-20 border-t border-border-primary bg-bg-primary pt-16 pb-8 overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/4 -z-10 h-64 w-64 rounded-full bg-blue-500/5 blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-64 w-64 rounded-full bg-purple-500/5 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-4 xl:gap-24"
        >
          {/* Brand Column */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            <Link to="/" className="flex items-center gap-2 group w-fit">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                <Layers size={22} strokeWidth={2.5} />
              </div>
              <span className="text-2xl font-black tracking-tight text-text-primary">
                Minimal<span className="text-blue-600 italic">Blog</span>
              </span>
            </Link>
            <p className="text-[15px] leading-relaxed text-text-secondary max-w-xs">
              Crafting a digital sanctuary for minimalists. Sharing insights on modern tech, design patterns, and the art of simple living.
            </p>
            <div className="flex gap-4">
              {[
                { icon: TwitterIcon, href: "#", color: "hover:text-blue-400" },
                { icon: GitHubIcon, href: "#", color: "hover:text-text-primary" },
                { icon: LinkedinIcon, href: "#", color: "hover:text-blue-700" },
                { icon: InstagramIcon, href: "#", color: "hover:text-pink-600" }
              ].map((social, idx) => (
                <motion.a
                  key={idx}
                  href={social.href}
                  whileHover={{ y: -4, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg bg-bg-secondary text-text-secondary border border-border-primary ${social.color} transition-colors duration-300 shadow-sm`}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>

          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants} className="grid grid-cols-2 gap-8 sm:grid-cols-2 lg:col-span-2">
            <div className="flex flex-col gap-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-text-primary">Navigation</h3>
              <ul className="flex flex-col gap-3">
                {['Home', 'Posts', 'Albums', 'Categories', 'Authors'].map((link) => (
                  <li key={link}>
                    <Link 
                      to={link === 'Home' ? '/' : `/${link.toLowerCase()}`} 
                      className="text-[15px] text-text-secondary hover:text-blue-600 transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-blue-600">•</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-text-primary">Support</h3>
              <ul className="flex flex-col gap-3">
                {['About Us', 'Contact', 'Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
                  <li key={link}>
                    <Link 
                      to="#" 
                      className="text-[15px] text-text-secondary hover:text-blue-600 transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-0 overflow-hidden group-hover:w-3 transition-all duration-300 text-blue-600">•</span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">{link}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Newsletter Column */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-text-primary">Stay Updated</h3>
            <p className="text-[15px] text-text-secondary">
              Join 5,000+ subscribers for weekly insights.
            </p>
            <div className="relative group">
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 opacity-20 blur-sm group-focus-within:opacity-40 transition-opacity" />
              <div className="relative flex items-center gap-2 rounded-xl bg-bg-secondary p-1.5 border border-border-primary transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500/20">
                <Mail className="ml-2 text-text-secondary" size={18} />
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="w-full bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-text-secondary/60"
                />
                <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md hover:bg-blue-700 transition-colors duration-300">
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 text-[13px] text-emerald-600 dark:text-emerald-500 font-medium">
              <div className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </div>
              <span>Platform fully operational</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-border-primary flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-6">
            <p className="text-sm text-text-secondary">
              &copy; {currentYear} MinimalBlog. Built with precision and care.
            </p>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary">
              <Globe size={14} className="text-blue-500" />
              <span>ENG / USD</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary">
              <ShieldCheck size={14} className="text-emerald-500" />
              <span>Secure Session</span>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Visual Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
    </footer>
  );
};

export default Footer;

