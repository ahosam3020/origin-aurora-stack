import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const ICON_MAP = {
  'CAN Injection': 'Zap',
  'Replay Attack': 'RotateCcw',
  'Fuzzing': 'Shuffle',
  'DoS Flood': 'AlertTriangle',
  'OBD Exploit': 'Cpu',
  'ECU Spoof': 'Radio',
  'Bus-Off Attack': 'XOctagon',
  'Timing Attack': 'Timer',
  'Checksum Bypass': 'ShieldOff',
  'Arbitration Hijack': 'GitBranch',
};

function AttackPillCard({ attack, index }) {
  const iconName = ICON_MAP[attack.label] || 'HelpCircle';
  const IconComponent = Icons[iconName] || Icons.HelpCircle;

  const containerVariants = {
    hidden: { opacity: 0, y: 24, scale: 0.94 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
      whileHover={{ scale: 1.06, brightness: 1.2 }}
      className="group relative flex-shrink-0 w-56 cursor-pointer select-none"
    >
      <div
        className="relative flex flex-col gap-4 p-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-indigo-950/80 via-slate-900/90 to-cyan-950/60 backdrop-blur-md overflow-hidden transition-all duration-300 ease-out group-hover:border-cyan-400/60 group-hover:shadow-[0_0_32px_4px_rgba(10,197,255,0.18)] group-hover:bg-gradient-to-br group-hover:from-indigo-900/90 group-hover:via-slate-800/95 group-hover:to-cyan-900/70"
      >
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(ellipse_at_top_left,rgba(10,197,255,0.08),transparent_70%)]"></div>

        <div className="relative z-10 flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-600/40 to-cyan-500/30 border border-cyan-400/20 group-hover:border-cyan-400/50 group-hover:from-indigo-500/50 group-hover:to-cyan-400/40 transition-all duration-300">
          <IconComponent
            size={20}
            className="text-cyan-300 group-hover:text-cyan-200 transition-colors duration-300"
            strokeWidth={1.5}
          />
        </div>

        <div className="relative z-10 flex flex-col gap-1.5">
          <span className="font-mono text-sm font-semibold tracking-wide text-slate-100 group-hover:text-white transition-colors duration-300 leading-tight">
            {attack.label}
          </span>
          {attack.protocol && (
            <span className="font-mono text-xs text-cyan-400/70 group-hover:text-cyan-300/90 tracking-widest uppercase transition-colors duration-300">
              {attack.protocol}
            </span>
          )}
        </div>

        {attack.severity && (
          <div className="relative z-10 flex items-center gap-2">
            <div
              className={`h-1.5 flex-1 rounded-full bg-slate-700/60 overflow-hidden`}
            >
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${attack.severity}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-indigo-400 to-cyan-400"
              />
            </div>
            <span className="font-mono text-[10px] text-slate-500 group-hover:text-slate-400 tracking-wider shrink-0">
              {attack.severity}%
            </span>
          </div>
        )}

        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></div>
        </div>

        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={undefined}>
          <div className="w-full h-full" aria-hidden="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="absolute left-0 right-0 border-t border-cyan-400/30"
                style={{ top: `${(i + 1) * 12.5}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function AttackTypes({ attackTypes }) {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  function checkScrollEdges() {
    if (!scrollRef.current) return;
    const el = scrollRef.current;
    setCanScrollLeft(el.scrollLeft > 8);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 8);
  }

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScrollEdges();
    el.addEventListener('scroll', checkScrollEdges, { passive: true });
    return () => el.removeEventListener('scroll', checkScrollEdges);
  }, []);

  function handleMouseDown(e) {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  }

  function handleMouseMove(e) {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.2;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  }

  function handleMouseUp() {
    setIsDragging(false);
  }

  function scrollByAmount(direction) {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -240 : 240,
      behavior: 'smooth',
    });
  }

  const items = Array.isArray(attackTypes) ? attackTypes : [];

  return (
    <section
      id="attack-types"
      className="relative w-full py-20 md:py-28 overflow-hidden bg-gradient-to-b from-[#070C1F] via-[#0b1230] to-[#070C1F]"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-indigo-600/5 blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-cyan-500/5 blur-3xl"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(99,102,241,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(99,102,241,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"></div>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10">
        <div className="flex flex-col gap-3 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="flex items-center gap-3"
          >
            <div className="w-8 h-px bg-gradient-to-r from-cyan-400 to-transparent"></div>
            <span className="font-mono text-xs tracking-[0.2em] uppercase text-cyan-400/80">
              Attack Vectors
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
            className="font-inter text-3xl md:text-4xl font-bold tracking-tight text-white"
          >
            Supported{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Attack Types
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.14, ease: 'easeOut' }}
            className="font-mono text-sm text-slate-400 max-w-lg leading-relaxed"
          >
            Simulate production-grade CAN bus intrusions. Drag or scroll to explore all vectors.
          </motion.p>
        </div>

        <div className="relative">
          <div
            className={`absolute left-0 top-0 bottom-0 w-16 z-20 bg-gradient-to-r from-[#070C1F] to-transparent pointer-events-none transition-opacity duration-300 ${canScrollLeft ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden="true"
          />
          <div
            className={`absolute right-0 top-0 bottom-0 w-16 z-20 bg-gradient-to-l from-[#070C1F] to-transparent pointer-events-none transition-opacity duration-300 ${canScrollRight ? 'opacity-100' : 'opacity-0'}`}
            aria-hidden="true"
          />

          <div
            ref={scrollRef}
            role="list"
            aria-label="Attack type cards"
            className={`flex gap-4 overflow-x-auto pb-4 scroll-smooth snap-x snap-mandatory scrollbar-hide ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
          >
            {items.map((attack, index) => (
              <div key={attack.id || index} role="listitem" className="snap-start">
                <AttackPillCard attack={attack} index={index} />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="flex items-center justify-between mt-6"
        >
          <span className="font-mono text-[11px] text-slate-600 tracking-wider">
            {items.length} vectors loaded
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => scrollByAmount('left')}
              aria-label="Scroll left"
              disabled={!canScrollLeft}
              className="flex items-center justify-center w-9 h-9 rounded-xl border border-slate-700/60 bg-slate-900/60 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-slate-800/80 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Icons.ChevronLeft size={16} strokeWidth={2} />
            </button>
            <button
              onClick={() => scrollByAmount('right')}
              aria-label="Scroll right"
              disabled={!canScrollRight}
              className="flex items-center justify-center w-9 h-9 rounded-xl border border-slate-700/60 bg-slate-900/60 text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 hover:bg-slate-800/80 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Icons.ChevronRight size={16} strokeWidth={2} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default AttackTypes;
