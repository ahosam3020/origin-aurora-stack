import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const MATRIX_CHARS = '01CANBUS0x1A2B3C4D5E6F';

function generateMatrixDrop() {
  return {
    id: Math.random().toString(36).slice(2),
    x: Math.random() * 100,
    duration: 0.6 + Math.random() * 0.8,
    char: MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)],
    opacity: 0.15 + Math.random() * 0.45,
  };
}

export default function CTAsection({ ctaText = 'Request Early Access', ctaAction }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [ripples, setRipples] = useState([]);
  const [matrixDrops, setMatrixDrops] = useState(() =>
    Array.from({ length: 8 }, generateMatrixDrop)
  );
  const [isHovered, setIsHovered] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const sectionRef = useRef(null);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const nearBottom = currentY > docHeight * 0.7;
      setIsSticky(currentY < lastScrollY.current && nearBottom);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isHovered) return;
    const interval = setInterval(() => {
      setMatrixDrops(prev => [
        ...prev.slice(-10),
        generateMatrixDrop(),
      ]);
    }, 120);
    return () => clearInterval(interval);
  }, [isHovered]);

  const handleRipple = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const id = Date.now();
    setRipples(prev => [...prev, { id, x, y }]);
    setTimeout(() => setRipples(prev => prev.filter(r => r.id !== id)), 800);
  }, []);

  const handleClick = useCallback(
    async (e) => {
      handleRipple(e);
      if (ctaAction) {
        ctaAction();
        return;
      }
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1400));
      setLoading(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    },
    [ctaAction, handleRipple]
  );

  const ArrowIcon = Icons?.ArrowRight || Icons.HelpCircle;
  const CheckIcon = Icons?.CheckCircle || Icons.Check;
  const ShieldIcon = Icons?.ShieldCheck || Icons.Shield;
  const LoaderIcon = Icons?.Loader2 || Icons.Activity;

  const containerVariants = {
    hidden: { opacity: 0, y: 48, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: 'easeOut', staggerChildren: 0.12 },
    },
  };

  const childVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  };

  return (
    <>
      <section
        ref={sectionRef}
        id="cta"
        className="relative w-full flex flex-col items-center justify-center px-4 py-24 md:py-32 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[#070C1F] pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full bg-indigo-600/10 blur-[90px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[220px] rounded-full bg-cyan-400/8 blur-[70px]" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(10,197,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(10,197,255,0.15) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isVisible ? 'visible' : 'hidden'}
          className="relative z-10 w-full max-w-xl mx-auto"
        >
          <div className="relative rounded-[1.5rem] border border-white/10 bg-white/5 backdrop-blur-xl shadow-2xl overflow-hidden p-10 md:p-14 flex flex-col items-center gap-8">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute inset-0 rounded-[1.5rem] bg-gradient-to-b from-indigo-500/10 via-transparent to-cyan-400/5" />
              <AnimatePresence>
                {isHovered &&
                  matrixDrops.slice(-12).map(drop => (
                    <motion.span
                      key={drop.id}
                      initial={{ y: -16, opacity: 0 }}
                      animate={{ y: 200, opacity: [0, drop.opacity, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: drop.duration, ease: 'linear' }}
                      className="absolute top-0 font-mono text-xs text-cyan-300 select-none pointer-events-none"
                      style={{ left: `${drop.x}%` }}
                    >
                      {drop.char}
                    </motion.span>
                  ))}
              </AnimatePresence>
            </div>

            <motion.div variants={childVariants} className="flex flex-col items-center gap-3 text-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 border border-indigo-400/25 px-4 py-1.5 mb-1">
                <ShieldIcon className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-mono text-[11px] uppercase tracking-widest text-cyan-300/90">
                  Closed Beta Access
                </span>
              </div>
              <h2 className="font-inter text-3xl md:text-4xl font-bold tracking-tight leading-tight">
                <span className="text-white">Defend Every </span>
                <span
                  className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-cyan-400 bg-clip-text text-transparent"
                >
                  Node.
                </span>
              </h2>
              <p className="font-mono text-[13px] text-slate-400 leading-relaxed max-w-sm tracking-tight mt-1">
                Simulate CAN bus intrusion patterns, stress-test ECU resilience, and validate
                vehicle cyber defenses — before adversaries do.
              </p>
            </motion.div>

            <motion.div variants={childVariants} className="w-full">
              <motion.button
                onClick={handleClick}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.025 }}
                whileTap={{ scale: 0.975 }}
                disabled={loading || submitted}
                aria-label={submitted ? 'Access requested successfully' : ctaText}
                className="relative w-full overflow-hidden rounded-full py-5 px-8 font-inter font-semibold text-base tracking-wide transition-all duration-300 disabled:cursor-not-allowed"
                style={{
                  background: submitted
                    ? 'linear-gradient(135deg, #10b981 0%, #06b6d4 100%)'
                    : 'linear-gradient(135deg, #4f46e5 0%, #0AC5FF 100%)',
                  boxShadow: isHovered && !loading && !submitted
                    ? '0 0 32px 6px rgba(10,197,255,0.25), 0 8px 32px rgba(79,70,229,0.35)'
                    : '0 4px 20px rgba(79,70,229,0.3)',
                }}
              >
                {ripples.map(r => (
                  <span
                    key={r.id}
                    className="absolute rounded-full bg-white/20 pointer-events-none animate-ping"
                    style={{
                      left: `${r.x}%`,
                      top: `${r.y}%`,
                      width: 160,
                      height: 160,
                      transform: 'translate(-50%, -50%)',
                      animationDuration: '0.8s',
                    }}
                  />
                ))}
                <span className="relative z-10 flex items-center justify-center gap-2.5 text-white">
                  <AnimatePresence mode="wait">
                    {loading ? (
                      <motion.span
                        key="loading"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="flex items-center gap-2"
                      >
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
                          className="inline-flex"
                        >
                          <LoaderIcon className="w-4 h-4" />
                        </motion.span>
                        <span className="font-mono text-sm tracking-widest">INITIALIZING...</span>
                      </motion.span>
                    ) : submitted ? (
                      <motion.span
                        key="success"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="flex items-center gap-2"
                      >
                        <CheckIcon className="w-4.5 h-4.5" />
                        <span>Access Requested</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="default"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2, ease: 'easeOut' }}
                        className="flex items-center gap-2"
                      >
                        <span>{ctaText}</span>
                        <ArrowIcon className="w-4 h-4" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </motion.button>
            </motion.div>

            <motion.div
              variants={childVariants}
              className="flex items-center gap-6 flex-wrap justify-center"
            >
              {[
                { icon: 'Lock', label: 'Zero data stored' },
                { icon: 'Activity', label: 'Real-time simulation' },
                { icon: 'Shield', label: 'ISO/SAE 21434' },
              ].map(({ icon, label }) => {
                const IconComp = Icons?.[icon] || Icons.HelpCircle;
                return (
                  <div key={label} className="flex items-center gap-1.5">
                    <IconComp className="w-3.5 h-3.5 text-cyan-400/80" />
                    <span className="font-mono text-[11px] text-slate-500 tracking-wide">{label}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </section>

      <AnimatePresence>
        {isSticky && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm px-4"
          >
            <button
              onClick={handleClick}
              disabled={loading || submitted}
              aria-label="Sticky CTA: Request early access"
              className="w-full rounded-full py-4 px-8 font-inter font-semibold text-sm text-white tracking-wide backdrop-blur-xl border border-white/15 transition-all duration-300 disabled:cursor-not-allowed"
              style={{
                background: 'linear-gradient(135deg, rgba(79,70,229,0.85) 0%, rgba(10,197,255,0.75) 100%)',
                boxShadow: '0 8px 32px rgba(10,197,255,0.2), 0 2px 12px rgba(0,0,0,0.5)',
              }}
            >
              <span className="flex items-center justify-center gap-2">
                <ShieldIcon className="w-4 h-4" />
                {submitted ? 'Access Requested' : ctaText}
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
