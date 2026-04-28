import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import * as Icons from 'lucide-react';

const DEFAULT_ANIMATION_CONFIG = {
  pulseSpeed: 2,
  nodeCount: 12,
  lineOpacity: 0.6,
};

const CAN_NODES = [
  { id: 'ecu1', x: 80, y: 60, label: 'ECU', color: '#0AC5FF' },
  { id: 'ecu2', x: 200, y: 30, label: 'ABS', color: '#00E5FF' },
  { id: 'ecu3', x: 320, y: 80, label: 'ENG', color: '#6366F1' },
  { id: 'ecu4', x: 80, y: 180, label: 'BCM', color: '#0AC5FF' },
  { id: 'ecu5', x: 200, y: 150, label: 'TCU', color: '#00E5FF' },
  { id: 'ecu6', x: 320, y: 200, label: 'OBD', color: '#6366F1' },
  { id: 'ecu7', x: 140, y: 280, label: 'IVI', color: '#0AC5FF' },
  { id: 'ecu8', x: 260, y: 300, label: 'LIN', color: '#00E5FF' },
  { id: 'ecu9', x: 60, y: 340, label: 'GWY', color: '#6366F1' },
  { id: 'ecu10', x: 360, y: 130, label: 'ADAS', color: '#0AC5FF' },
  { id: 'ecu11', x: 370, y: 310, label: 'V2X', color: '#00E5FF' },
  { id: 'ecu12', x: 180, y: 380, label: 'ETH', color: '#6366F1' },
];

const CAN_EDGES = [
  { from: 'ecu1', to: 'ecu2' },
  { from: 'ecu2', to: 'ecu3' },
  { from: 'ecu1', to: 'ecu4' },
  { from: 'ecu2', to: 'ecu5' },
  { from: 'ecu3', to: 'ecu6' },
  { from: 'ecu4', to: 'ecu5' },
  { from: 'ecu5', to: 'ecu6' },
  { from: 'ecu4', to: 'ecu7' },
  { from: 'ecu5', to: 'ecu8' },
  { from: 'ecu7', to: 'ecu9' },
  { from: 'ecu3', to: 'ecu10' },
  { from: 'ecu6', to: 'ecu11' },
  { from: 'ecu7', to: 'ecu12' },
  { from: 'ecu8', to: 'ecu11' },
  { from: 'ecu9', to: 'ecu12' },
  { from: 'ecu10', to: 'ecu11' },
  { from: 'ecu12', to: 'ecu8' },
  { from: 'ecu2', to: 'ecu10' },
];

function getNodeById(id) {
  return CAN_NODES.find((n) => n.id === id);
}

function CANBusNetwork({ config }) {
  const [activeEdge, setActiveEdge] = useState(0);
  const [pulsingNodes, setPulsingNodes] = useState([]);

  useEffect(() => {
    const edgeInterval = setInterval(() => {
      setActiveEdge((prev) => (prev + 1) % CAN_EDGES.length);
    }, 600);
    return () => clearInterval(edgeInterval);
  }, []);

  useEffect(() => {
    const nodeInterval = setInterval(() => {
      const randomNode = CAN_NODES[Math.floor(Math.random() * CAN_NODES.length)];
      setPulsingNodes((prev) => {
        const next = [...prev, randomNode.id];
        if (next.length > 3) next.shift();
        return next;
      });
    }, 800);
    return () => clearInterval(nodeInterval);
  }, []);

  const speed = config?.pulseSpeed ?? DEFAULT_ANIMATION_CONFIG.pulseSpeed;

  return (
    <svg
      viewBox="0 0 440 440"
      className="w-full h-full"
      aria-label="CAN Bus Network Visualization"
    >
      <defs>
        <filter id="glow-cyan">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="glow-indigo">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <radialGradient id="nodeGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#0AC5FF" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#0AC5FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#0AC5FF" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00E5FF" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {CAN_EDGES.map((edge, i) => {
        const from = getNodeById(edge.from);
        const to = getNodeById(edge.to);
        if (!from || !to) return null;
        const isActive = i === activeEdge;
        return (
          <g key={`edge-${i}`}>
            <line
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={isActive ? '#0AC5FF' : '#1E3A5F'}
              strokeWidth={isActive ? 1.5 : 0.8}
              strokeOpacity={isActive ? 0.9 : 0.35}
              filter={isActive ? 'url(#glow-cyan)' : undefined}
            />
            {isActive && (
              <circle r="3" fill="#00E5FF" filter="url(#glow-cyan)">
                <animateMotion
                  dur={`${speed * 0.4}s`}
                  repeatCount="1"
                  path={`M${from.x},${from.y} L${to.x},${to.y}`}
                />
              </circle>
            )}
          </g>
        );
      })}

      {CAN_NODES.map((node) => {
        const isPulsing = pulsingNodes.includes(node.id);
        return (
          <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
            {isPulsing && (
              <circle r="18" fill={node.color} fillOpacity="0.08">
                <animate
                  attributeName="r"
                  values="10;22;10"
                  dur="1s"
                  repeatCount="2"
                />
                <animate
                  attributeName="fill-opacity"
                  values="0.15;0;0.15"
                  dur="1s"
                  repeatCount="2"
                />
              </circle>
            )}
            <circle
              r="14"
              fill="#0A0F2E"
              stroke={node.color}
              strokeWidth={isPulsing ? 1.5 : 0.8}
              strokeOpacity={isPulsing ? 1 : 0.5}
              filter={isPulsing ? 'url(#glow-cyan)' : undefined}
            />
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fill={node.color}
              fontSize="7"
              fontFamily="Inter, monospace"
              fontWeight="700"
              letterSpacing="0.5"
            >
              {node.label}
            </text>
          </g>
        );
      })}

      <rect x="0" y="0" width="440" height="440" fill="url(#nodeGrad)" opacity="0.15" />
    </svg>
  );
}

function MatrixAccentLights() {
  const [lights, setLights] = useState(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i,
      active: Math.random() > 0.6,
      color: i % 3 === 0 ? '#0AC5FF' : i % 3 === 1 ? '#00E5FF' : '#6366F1',
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setLights((prev) =>
        prev.map((light) => ({
          ...light,
          active: Math.random() > 0.45,
        }))
      );
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 mt-6" aria-hidden="true">
      {lights.map((light) => (
        <motion.div
          key={light.id}
          animate={{
            opacity: light.active ? [0.3, 1, 0.3] : 0.1,
            scale: light.active ? [1, 1.4, 1] : 1,
          }}
          transition={{
            duration: 0.6,
            ease: 'easeInOut',
          }}
          className="w-1.5 h-1.5 rounded-full"
          style={{}}
          role="presentation"
        >
          <div
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: light.active ? light.color : '#1E3A5F' }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function TerminalBadge({ children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm">
      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
      <span className="text-cyan-400 font-inter text-xs font-semibold tracking-widest uppercase">
        {children}
      </span>
    </div>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut' },
  },
};

const svgVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: 'easeOut' },
  },
};

function HeroSection({ title, tagline, animationConfig }) {
  const resolvedTitle = title || 'Vehicle Cyber Range';
  const resolvedTagline =
    tagline ||
    'Simulate. Detect. Defend. A full-stack automotive cybersecurity range for CAN bus, OBD-II, and V2X threat simulation.';
  const resolvedConfig = animationConfig || DEFAULT_ANIMATION_CONFIG;

  const ShieldIcon = Icons?.Shield || Icons?.HelpCircle;
  const ChevronDownIcon = Icons?.ChevronDown || Icons?.HelpCircle;
  const ActivityIcon = Icons?.Activity || Icons?.HelpCircle;

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center"
      aria-label="Hero Section"
    >
      <div className="absolute inset-0 bg-[#070C1F]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F2E] via-[#070C1F] to-[#050916]" />

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(10, 197, 255, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(10, 197, 255, 0.07) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-500/8 blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-900/15 blur-3xl pointer-events-none" />

      <div className="relative z-30 w-full max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16 py-20 md:py-28">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">

          <motion.div
            variants={svgVariants}
            initial="hidden"
            animate="visible"
            className="relative w-full lg:w-[46%] flex-shrink-0 order-2 lg:order-1"
          >
            <div className="relative w-full max-w-[480px] mx-auto aspect-square">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-950/60 to-cyan-950/40 backdrop-blur-sm border border-cyan-500/10" />
              <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-cyan-500/20 via-transparent to-indigo-500/20 opacity-50" />

              <div className="relative z-10 w-full h-full p-6">
                <CANBusNetwork config={resolvedConfig} />
              </div>

              <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#070C1F]/80 border border-cyan-500/20 backdrop-blur-sm">
                <ActivityIcon className="w-3 h-3 text-cyan-400" />
                <span className="text-cyan-400 font-inter text-xs font-mono tracking-wider">CAN BUS LIVE</span>
              </div>

              <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#070C1F]/80 border border-indigo-500/20 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-indigo-300 font-inter text-xs font-mono tracking-wider">12 NODES ACTIVE</span>
              </div>

              <motion.div
                className="absolute -top-3 -right-3 w-6 h-6 rounded-full border border-cyan-400/40 bg-cyan-400/10"
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 0.2, 0.6] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              />
              <motion.div
                className="absolute -bottom-3 -left-3 w-4 h-4 rounded-full border border-indigo-400/40 bg-indigo-400/10"
                animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0.1, 0.5] }}
                transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              />
            </div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="w-full lg:w-[52%] flex flex-col items-start order-1 lg:order-2"
          >
            <motion.div variants={itemVariants}>
              <TerminalBadge>Automotive Security Range v2.1</TerminalBadge>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-8 font-inter font-bold leading-none tracking-tight"
              style={{
                fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              }}
            >
              <span className="block text-white">
                {resolvedTitle.split(' ').slice(0, 2).join(' ')}
              </span>
              <span
                className="block mt-1"
                style={{
                  background: 'linear-gradient(135deg, #6366F1 0%, #0AC5FF 50%, #00E5FF 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 24px rgba(10, 197, 255, 0.4))',
                }}
              >
                {resolvedTitle.split(' ').slice(2).join(' ')}
              </span>
            </motion.h1>

            <motion.div variants={itemVariants}>
              <MatrixAccentLights />
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-8 font-inter text-lg md:text-xl font-medium leading-relaxed text-slate-300 max-w-xl"
            >
              {resolvedTagline}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-950/40 border border-indigo-500/20 backdrop-blur-sm max-w-xl w-full"
            >
              <ShieldIcon className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              <code className="font-mono text-xs text-indigo-300 tracking-wide">
                ISO/SAE 21434 &bull; UNECE WP.29 &bull; CAN FD &bull; Ethernet/DoIP &bull; V2X IEEE 802.11p
              </code>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="group relative inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-inter font-semibold text-sm tracking-wide text-white overflow-hidden cursor-pointer"
                style={{
                  background: 'linear-gradient(135deg, #4F46E5 0%, #0891B2 100%)',
                  boxShadow: '0 0 32px rgba(99, 102, 241, 0.35), 0 4px 24px rgba(0,0,0,0.4)',
                }}
                aria-label="Launch Simulation"
              >
                <span className="relative z-10">Launch Simulation</span>
                <ActivityIcon className="relative z-10 w-4 h-4 group-hover:animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 to-cyan-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-inter font-semibold text-sm tracking-wide text-cyan-300 border border-cyan-500/30 bg-cyan-500/5 backdrop-blur-sm hover:border-cyan-400/60 hover:bg-cyan-500/10 transition-colors duration-300 cursor-pointer"
                aria-label="View Attack Types"
              >
                View Attack Types
                <ChevronDownIcon className="w-4 h-4" />
              </motion.button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-12 flex items-center gap-8"
            >
              {[
                { value: '200+', label: 'Attack Vectors' },
                { value: '99.4%', label: 'Detection Rate' },
                { value: '12ms', label: 'Avg. Latency' },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col items-start">
                  <span
                    className="font-inter font-bold text-2xl md:text-3xl tracking-tight"
                    style={{
                      background: 'linear-gradient(135deg, #0AC5FF, #00E5FF)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.value}
                  </span>
                  <span className="font-inter text-xs font-medium text-slate-500 tracking-wide mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="font-inter text-xs text-slate-600 tracking-widest uppercase">Explore</span>
        <ChevronDownIcon className="w-4 h-4 text-slate-600" />
      </motion.div>
    </section>
  );
}

export default HeroSection;
