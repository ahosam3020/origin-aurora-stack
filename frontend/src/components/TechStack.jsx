import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const DEFAULT_STACK_ITEMS = [
  {
    id: 'rust',
    label: 'RUST',
    description: 'Memory-safe systems programming for CAN bus packet parsing and low-level vehicle protocol analysis.',
    icon: 'Shield',
    color: '#0AC5FF',
  },
  {
    id: 'python',
    label: 'PYTHON',
    description: 'Core simulation engine, fuzzing pipelines, and attack vector orchestration across ECU nodes.',
    icon: 'Terminal',
    color: '#00E5FF',
  },
  {
    id: 'wasm',
    label: 'WASM',
    description: 'WebAssembly runtime for browser-native packet injection and real-time CAN frame replay.',
    icon: 'Cpu',
    color: '#0AC5FF',
  },
  {
    id: 'react',
    label: 'REACT',
    description: 'Reactive dashboard rendering live telemetry streams and attack simulation state trees.',
    icon: 'Layout',
    color: '#00E5FF',
  },
  {
    id: 'socketio',
    label: 'SOCKET.IO',
    description: 'Bidirectional real-time event transport for sub-10ms attack signal propagation.',
    icon: 'Radio',
    color: '#0AC5FF',
  },
  {
    id: 'docker',
    label: 'DOCKER',
    description: 'Containerized ECU emulation environments with isolated CAN network namespacing.',
    icon: 'Package',
    color: '#00E5FF',
  },
  {
    id: 'redis',
    label: 'REDIS',
    description: 'High-frequency frame buffer and pub/sub backbone for distributed attack coordination.',
    icon: 'Database',
    color: '#0AC5FF',
  },
  {
    id: 'graphql',
    label: 'GRAPHQL',
    description: 'Typed schema layer exposing vehicle topology graphs and vulnerability relationship maps.',
    icon: 'GitBranch',
    color: '#00E5FF',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

const tooltipVariants = {
  hidden: { opacity: 0, y: 8, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: 8,
    scale: 0.95,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
};

function TechIcon({ iconName, color }) {
  const IconComponent = Icons[iconName] || Icons.HelpCircle;
  return (
    <IconComponent
      size={28}
      strokeWidth={1.5}
      style={undefined}
      className="transition-all duration-300"
      color={color}
    />
  );
}

function StackItem({ item }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={itemVariants}
      className="relative flex flex-col items-center gap-3"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${item.label} technology`}
    >
      <motion.div
        animate={{
          boxShadow: hovered
            ? `0 0 0 1px rgba(10, 197, 255, 0.5), 0 0 24px rgba(10, 197, 255, 0.25), 0 0 48px rgba(0, 229, 255, 0.1)`
            : `0 0 0 1px rgba(10, 197, 255, 0.12), 0 4px 24px rgba(0, 0, 0, 0.4)`,
        }}
        transition={{ duration: 0.3 }}
        className="relative flex items-center justify-center w-16 h-16 rounded-2xl bg-white/5 backdrop-blur-sm border border-cyan-400/10 cursor-pointer"
      >
        <motion.div
          animate={{ scale: hovered ? 1.15 : 1 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
        >
          <TechIcon iconName={item.icon} color={hovered ? '#00E5FF' : item.color} />
        </motion.div>

        <motion.div
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/10 to-indigo-500/5 pointer-events-none"
        />
      </motion.div>

      <span
        className="font-mono text-[10px] tracking-[0.2em] uppercase font-medium"
        style={{ color: hovered ? '#00E5FF' : 'rgba(148, 163, 184, 0.7)' }}
      >
        {item.label}
      </span>

      <AnimatePresence>
        {hovered && (
          <motion.div
            key={`tooltip-${item.id}`}
            variants={tooltipVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 w-56 z-30 pointer-events-none"
            role="tooltip"
            aria-live="polite"
          >
            <div className="relative rounded-xl bg-slate-900/95 backdrop-blur-md border border-cyan-400/20 p-4 shadow-2xl">
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rotate-45 bg-slate-900 border-r border-b border-cyan-400/20" />
              <p className="font-mono text-[10px] tracking-widest uppercase text-cyan-400 mb-1.5">
                {item.label}
              </p>
              <p className="font-inter text-xs leading-relaxed text-slate-300/80">
                {item.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TechStack({ stackItems }) {
  const items = Array.isArray(stackItems) && stackItems.length > 0
    ? stackItems
    : DEFAULT_STACK_ITEMS;

  return (
    <section className="relative w-full py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#070C1F] via-[#0A0F2E] to-[#070C1F] pointer-events-none" />

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={undefined}
        />
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[100px] bg-cyan-400/8 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 mb-5 px-4 py-1.5 rounded-full border border-cyan-400/20 bg-cyan-400/5 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-cyan-400/80">
              CORE INFRASTRUCTURE
            </span>
          </div>

          <h2 className="font-inter text-2xl md:text-3xl font-semibold tracking-tight text-white mb-3">
            Built on Battle-Tested Technology
          </h2>
          <p className="font-inter text-sm text-slate-400 max-w-md mx-auto leading-relaxed">
            Every layer of the simulation stack is purpose-engineered for automotive cybersecurity research.
          </p>
        </motion.div>

        <motion.div
          className="relative rounded-2xl border border-white/8 bg-white/[0.03] backdrop-blur-md p-8 md:p-10"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          style={undefined}
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/5 via-transparent to-indigo-600/5 pointer-events-none" />
          <div className="absolute inset-x-0 top-0 h-px rounded-t-2xl bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent pointer-events-none" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-40px' }}
            className="flex flex-wrap justify-center md:justify-evenly items-start gap-y-10 gap-x-6 md:gap-x-4"
          >
            {items.map((item, _index) => (
              <StackItem key={item.id || _index} item={item} index={_index} />
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8"
          >
            {[
              { icon: 'ShieldCheck', text: 'ISO 21434 Compliant' },
              { icon: 'Zap', text: 'Sub-10ms Latency' },
              { icon: 'Lock', text: 'Air-Gap Deployable' },
            ].map((badge) => {
              const BadgeIcon = Icons[badge.icon] || Icons.HelpCircle;
              return (
                <div
                  key={badge.text}
                  className="flex items-center gap-2"
                >
                  <BadgeIcon size={12} color="#0AC5FF" strokeWidth={2} />
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-slate-500">
                    {badge.text}
                  </span>
                </div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default TechStack;
