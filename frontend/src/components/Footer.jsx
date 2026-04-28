import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Contact', href: '/#cta' },
  { label: 'Features', href: '/#features' },
  { label: 'Dashboard', href: '/#dashboard' },
];

const DEFAULT_SOCIAL_LINKS = [
  { name: 'Github', icon: 'Github', href: '#' },
  { name: 'Twitter', icon: 'Twitter', href: '#' },
  { name: 'Linkedin', icon: 'Linkedin', href: '#' },
];

function Footer({ year = new Date().getFullYear(), socialLinks = DEFAULT_SOCIAL_LINKS }) {
  return (
    <footer className="relative w-full bg-[#070C1F] border-t border-cyan-500/10 z-30 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-0 w-72 h-24 bg-cyan-500/5 blur-3xl rounded-full" />
        <div className="absolute bottom-0 right-0 w-72 h-24 bg-indigo-500/5 blur-3xl rounded-full" />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col gap-2"
        >
          <span className="text-base font-bold tracking-widest text-cyan-400 font-mono uppercase select-none">
            vehicle-cyber-storm
          </span>
          <p className="font-mono text-[11px] tracking-widest text-cyan-500/50 uppercase">
            <span className="text-cyan-400/60">©</span>{' '}
            {year}{' '}
            <span className="text-cyan-500/30">|</span>{' '}
            CAN Bus Threat Simulation Platform
          </p>
          <p className="font-mono text-[10px] text-slate-600 tracking-wider">
            All rights reserved. Unauthorized access prohibited.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.1 }}
          className="flex flex-col gap-4 md:items-end items-start"
        >
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative font-mono text-[11px] tracking-widest uppercase text-slate-500 hover:text-cyan-400 transition-colors duration-200 group"
              >
                {link.label}
                <span className="absolute left-0 -bottom-px w-0 h-px bg-cyan-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {socialLinks.map((social, i) => {
              const IconComponent = Icons[social.icon] || Icons.HelpCircle;
              return (
                <motion.a
                  key={social.name}
                  href={social.href}
                  aria-label={`${social.name} social link`}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, ease: 'easeOut', delay: 0.15 + i * 0.05 }}
                  whileHover={{ scale: 1.15 }}
                  className="flex items-center justify-center w-8 h-8 rounded-lg border border-cyan-500/20 bg-cyan-500/5 text-slate-500 hover:text-cyan-400 hover:border-cyan-400/50 hover:bg-cyan-400/10 hover:shadow-[0_0_12px_rgba(0,229,255,0.25)] transition-all duration-200"
                >
                  <IconComponent size={14} strokeWidth={1.5} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="relative max-w-screen-xl mx-auto px-6">
        <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        <p className="font-mono text-[9px] tracking-[0.3em] text-slate-700 uppercase text-center py-3">
          SYSTEM STATUS: NOMINAL &nbsp;|&nbsp; THREAT LEVEL: ACTIVE &nbsp;|&nbsp; ENCRYPTION: AES-256
        </p>
      </div>
    </footer>
  );
}

export default Footer;
