import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function HowItWorks({ steps }) {
  const defaultSteps = [
    {
      number: 1,
      icon: 'Plug',
      headline: 'Connect to CAN Bus',
      bullets: [
        'Attach OBD-II or direct CAN interface',
        'Auto-detect baud rate & protocol',
        'Establish encrypted session tunnel',
      ],
    },
    {
      number: 2,
      icon: 'Cpu',
      headline: 'Run Attack Simulation',
      bullets: [
        'Select from 40+ adversarial payloads',
        'Real-time frame injection & fuzzing',
        'Monitor ECU response patterns live',
      ],
    },
    {
      number: 3,
      icon: 'ShieldCheck',
      headline: 'Analyze & Harden',
      bullets: [
        'Auto-generate vulnerability report',
        'Export findings in STIX/JSON format',
        'Apply recommended mitigation patches',
      ],
    },
  ];

  const resolvedSteps = steps && steps.length > 0 ? steps : defaultSteps;

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  };

  return (
    <section
      id="how-it-works"
      className="relative w-full bg-[#070C1F] overflow-hidden py-24 px-6"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] rounded-full bg-cyan-500/10 blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={undefined}
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0AC5FF" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 text-xs font-inter font-semibold tracking-widest uppercase mb-5">
            <Icons.Zap className="w-3.5 h-3.5" />
            Protocol
          </span>
          <h2 className="font-inter text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight">
            How It{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-cyan-400 to-[#00E5FF] bg-clip-text text-transparent">
              Works
            </span>
          </h2>
          <p className="mt-4 text-slate-400 font-inter text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Three precise phases — from physical interface to actionable hardening intelligence.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          <div className="hidden md:block absolute top-[52px] left-[calc(16.67%+32px)] right-[calc(16.67%+32px)] h-px z-0">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/40 via-cyan-400/60 to-indigo-500/40" />
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300/80 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2.8, ease: 'linear', repeat: Infinity, repeatDelay: 0.6 }}
              />
            </div>
          </div>

          {resolvedSteps.map((step, index) => {
            const IconComponent = Icons[step.icon] || Icons.HelpCircle;
            return (
              <motion.div
                key={step.number ?? index}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="group relative flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.03] backdrop-blur-sm p-8 cursor-default"
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/10 via-cyan-500/5 to-transparent" />
                  <div className="absolute inset-0 rounded-2xl border border-cyan-500/30" />
                  <div className="absolute -inset-px rounded-2xl blur-sm bg-gradient-to-br from-indigo-500/20 to-cyan-400/20 opacity-40" />
                </div>

                <div className="relative z-10 flex items-start gap-5 mb-6">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-600 to-indigo-800 border border-indigo-500/50 flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/40 transition-shadow duration-500">
                      <span className="font-inter text-sm font-bold text-white">
                        {String(step.number ?? index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="absolute inset-0 rounded-full bg-indigo-500/30 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </div>

                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-2.5 mb-1">
                      <IconComponent className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                      <h3 className="font-inter text-base font-semibold text-white tracking-tight leading-snug">
                        {step.headline}
                      </h3>
                    </div>
                  </div>
                </div>

                <ul className="relative z-10 space-y-3 pl-1">
                  {(step.bullets ?? []).map((bullet, bIndex) => (
                    <li
                      key={bIndex}
                      className="flex items-start gap-3"
                    >
                      <span className="flex-shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400/70 group-hover:bg-cyan-300 transition-colors duration-300" />
                      <span className="font-inter text-sm text-slate-400 group-hover:text-slate-300 transition-colors duration-300 leading-relaxed">
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="relative z-10 mt-auto pt-6">
                  <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:via-cyan-500/40 transition-all duration-500" />
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400/60 group-hover:bg-emerald-400 transition-colors duration-300" />
                    <span className="font-inter text-xs text-slate-600 group-hover:text-slate-500 transition-colors duration-300 tracking-wide font-mono">
                      PHASE_{String(step.number ?? index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: 'easeOut', delay: 0.5 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-inter font-semibold text-sm tracking-wide transition-all duration-300 shadow-lg shadow-indigo-900/50 hover:shadow-indigo-500/30">
            <Icons.Play className="w-4 h-4" />
            Start Simulation
          </button>
          <button className="inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl border border-white/10 hover:border-cyan-500/40 bg-white/[0.03] hover:bg-cyan-500/5 text-slate-300 hover:text-cyan-300 font-inter font-semibold text-sm tracking-wide transition-all duration-300">
            <Icons.FileText className="w-4 h-4" />
            View Documentation
          </button>
        </motion.div>
      </div>
    </section>
  );
}

export default HowItWorks;
