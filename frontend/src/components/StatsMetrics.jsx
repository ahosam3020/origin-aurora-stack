import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const defaultMetrics = [
  { value: 99.7, suffix: '%', label: 'Threat Detection Rate', prefix: '' },
  { value: 3.2, suffix: 'ms', label: 'Mean Response Latency', prefix: '<' },
  { value: 14800, suffix: '+', label: 'CAN Bus Nodes Monitored', prefix: '' },
  { value: 100, suffix: 'K', label: 'Attack Signatures Loaded', prefix: '' },
  { value: 256, suffix: '-bit', label: 'AES Encryption Depth', prefix: '' },
];

function useCountUp(target, duration, start) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const startTime = performance.now();
    const isFloat = String(target).includes('.');
    const decimals = isFloat ? String(target).split('.')[1].length : 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = eased * target;
      setCount(parseFloat(current.toFixed(decimals)));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [start, target, duration]);

  return count;
}

function StatCard({ metric, index, inView }) {
  const count = useCountUp(metric.value, 1800, inView);

  const displayValue = () => {
    const isFloat = String(metric.value).includes('.');
    const decimals = isFloat ? String(metric.value).split('.')[1].length : 0;
    return isFloat ? count.toFixed(decimals) : Math.floor(count).toLocaleString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className="relative group rounded-2xl border border-cyan-500/20 bg-white/[0.03] backdrop-blur-md overflow-hidden p-8 flex flex-col items-center justify-center text-center gap-3 shadow-xl hover:border-cyan-400/50 hover:bg-white/[0.06] transition-all duration-500"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.04] bg-[repeating-linear-gradient(0deg,transparent,transparent_24px,rgba(10,197,255,0.4)_24px,rgba(10,197,255,0.4)_25px),repeating-linear-gradient(90deg,transparent,transparent_24px,rgba(10,197,255,0.4)_24px,rgba(10,197,255,0.4)_25px)]" />
      </div>

      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{}}
      >
        <div className="absolute inset-0 rounded-2xl ring-1 ring-cyan-400/30" />
        <div className="absolute -inset-px rounded-2xl blur-sm bg-cyan-500/5" />
      </div>

      <div className="relative z-10 font-inter font-black text-4xl md:text-5xl tracking-tight leading-none bg-gradient-to-br from-cyan-300 via-sky-300 to-indigo-400 bg-clip-text text-transparent tabular-nums">
        {metric.prefix}{displayValue()}{metric.suffix}
      </div>

      <div className="relative z-10 text-xs font-inter font-semibold uppercase tracking-[0.18em] text-slate-400 group-hover:text-slate-300 transition-colors duration-300">
        {metric.label}
      </div>

      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
        initial={{ width: 0 }}
        animate={inView ? { width: '70%' } : { width: 0 }}
        transition={{ duration: 0.8, delay: index * 0.12 + 0.4, ease: 'easeOut' }}
      />
    </motion.div>
  );
}

function StatsMetrics({ metrics }) {
  const resolvedMetrics = metrics && metrics.length > 0 ? metrics : defaultMetrics;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative w-full py-24 md:py-32 overflow-hidden bg-[#070C1F]"
      aria-label="Platform Statistics"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-14 text-center"
        >
          <p className="inline-block text-xs font-inter font-semibold uppercase tracking-[0.22em] text-cyan-400 mb-4 px-4 py-1.5 rounded-full border border-cyan-500/25 bg-cyan-500/5">
            Platform Proof Points
          </p>
          <h2 className="font-inter font-extrabold text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Engineered for{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-indigo-400 bg-clip-text text-transparent">
              Mission-Critical
            </span>{' '}
            Performance
          </h2>
          <p className="mt-4 text-slate-400 font-inter text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Real-time telemetry, zero-latency threat isolation, and enterprise-grade resilience—measured across live CAN bus deployments.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {resolvedMetrics.map((metric, index) => (
            <StatCard
              key={metric.label}
              metric={metric}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsMetrics;
