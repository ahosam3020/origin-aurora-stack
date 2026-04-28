import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'Home', route: '/' },
  { label: 'Features', route: '/#features' },
  { label: 'Attack Types', route: '/#attack-types' },
  { label: 'Dashboard Preview', route: '/#dashboard' },
  { label: 'How it Works', route: '/#how-it-works' },
];

const MATRIX_CHARS = '01ABCDEF><[]{}|\\/';

function useMatrixCanvas(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    const cols = Math.floor(canvas.width / 10);
    const drops = Array.from({ length: cols }, () => Math.random() * -50);
    let animId;
    const draw = () => {
      ctx.fillStyle = 'rgba(7, 12, 31, 0.18)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '9px monospace';
      drops.forEach((y, i) => {
        const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        const alpha = Math.random() > 0.5 ? 0.7 : 0.3;
        ctx.fillStyle = `rgba(10, 197, 255, ${alpha})`;
        ctx.fillText(char, i * 10, y * 10);
        if (y * 10 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.4;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(animId);
  }, [canvasRef]);
}

function Header({ ctaText = 'Launch Simulation' }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');
  const [cursorVisible, setCursorVisible] = useState(true);
  const canvasRef = useRef(null);
  useMatrixCanvas(canvasRef);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setCursorVisible(v => !v), 530);
    return () => clearInterval(interval);
  }, []);

  const MenuIcon = Icons?.Menu || Icons.HelpCircle;
  const XIcon = Icons?.X || Icons.HelpCircle;
  const ShieldIcon = Icons?.ShieldAlert || Icons.Shield;
  const ZapIcon = Icons?.Zap || Icons.HelpCircle;

  const handleNavClick = (e, link) => {
    e.preventDefault();
    setActiveLink(link.label);
    setMobileOpen(false);
    const id = link.route.replace('/#', '');
    if (id && id !== '/') {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#070C1F]/90 backdrop-blur-xl border-b border-cyan-500/10 shadow-2xl'
            : 'bg-[#070C1F]/70 backdrop-blur-md border-b border-cyan-500/5'
        }`}
        style={{}}
        aria-label="Site header"
      >
        <div className="relative overflow-hidden">
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
            aria-hidden="true"
          />
          <div className="relative max-w-7xl mx-auto px-6 h-24 flex items-center justify-between gap-8">

            <motion.a
              href="/"
              onClick={e => handleNavClick(e, { label: 'Home', route: '/' })}
              className="flex items-center gap-3 group flex-shrink-0 no-underline"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              aria-label="Vehicle Cyber Range — home"
            >
              <div className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600/80 to-cyan-500/80 shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-400/50 transition-all duration-300">
                <ShieldIcon className="w-5 h-5 text-white" strokeWidth={1.8} />
                <span className="absolute inset-0 rounded-xl bg-cyan-400/10 group-hover:bg-cyan-400/25 transition-all duration-300" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-inter text-base font-bold tracking-tight text-white group-hover:text-cyan-300 transition-colors duration-300">
                  Vehicle
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400"> Cyber</span>
                </span>
                <span className="font-inter text-[10px] font-semibold tracking-[0.18em] text-cyan-500/70 uppercase">
                  Range
                  <span
                    className={`inline-block w-1.5 h-3 ml-0.5 bg-cyan-400 align-middle transition-opacity duration-100 ${
                      cursorVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </span>
              </div>
            </motion.a>

            <motion.nav
              className="hidden lg:flex items-center gap-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: 'easeOut', delay: 0.15 }}
              aria-label="Primary navigation"
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.route}
                  onClick={e => handleNavClick(e, link)}
                  className={`relative px-4 py-2 font-inter text-[13px] font-medium tracking-wide rounded-xl transition-all duration-200 cursor-pointer no-underline group ${
                    activeLink === link.label
                      ? 'text-cyan-300 bg-cyan-500/10'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5'
                  }`}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: 0.18 + i * 0.07 }}
                  aria-current={activeLink === link.label ? 'page' : undefined}
                >
                  <span className="relative z-10 font-mono text-[11px] text-cyan-600/50 mr-1 select-none">
                    {'>'}
                  </span>
                  {link.label}
                  {activeLink === link.label && (
                    <motion.span
                      className="absolute bottom-1 left-4 right-4 h-px bg-gradient-to-r from-indigo-500 to-cyan-400"
                      layoutId="nav-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.a>
              ))}
            </motion.nav>

            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
            >
              <a
                href="/#cta"
                onClick={e => handleNavClick(e, { label: 'CTA', route: '/#cta' })}
                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-inter text-[13px] font-semibold text-white relative overflow-hidden group transition-all duration-300 shadow-lg shadow-indigo-500/20 hover:shadow-cyan-500/40 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                aria-label={ctaText}
              >
                <ZapIcon className="w-3.5 h-3.5 flex-shrink-0" strokeWidth={2.2} />
                <span>{ctaText}</span>
                <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/8" />
              </a>

              <button
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
                onClick={() => setMobileOpen(v => !v)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileOpen ? (
                    <motion.span
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <XIcon className="w-5 h-5" strokeWidth={1.8} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <MenuIcon className="w-5 h-5" strokeWidth={1.8} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </motion.div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-menu"
            className="fixed top-24 left-0 right-0 z-39 bg-[#070C1F]/96 backdrop-blur-2xl border-b border-cyan-500/10 shadow-2xl lg:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            aria-label="Mobile navigation"
          >
            <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col gap-1">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.route}
                  onClick={e => handleNavClick(e, link)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-inter text-[14px] font-medium tracking-wide transition-all duration-200 no-underline ${
                    activeLink === link.label
                      ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/20'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-white/5 border border-transparent'
                  }`}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, ease: 'easeOut', delay: i * 0.05 }}
                  aria-current={activeLink === link.label ? 'page' : undefined}
                >
                  <span className="font-mono text-[10px] text-cyan-600/60 select-none">{'>'}</span>
                  {link.label}
                  {activeLink === link.label && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400" aria-hidden="true" />
                  )}
                </motion.a>
              ))}
              <div className="pt-3 mt-2 border-t border-cyan-500/10">
                <a
                  href="/#cta"
                  onClick={e => handleNavClick(e, { label: 'CTA', route: '/#cta' })}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3.5 rounded-full font-inter text-[14px] font-semibold text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-400 shadow-lg shadow-indigo-500/20 hover:shadow-cyan-500/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                  aria-label={ctaText}
                >
                  <ZapIcon className="w-4 h-4" strokeWidth={2.2} />
                  {ctaText}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Header;
