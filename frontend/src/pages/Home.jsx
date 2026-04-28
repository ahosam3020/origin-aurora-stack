import { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import Header from '../components/Header.jsx';
import HeroSection from '../components/HeroSection.jsx';
import FeaturesGrid from '../components/FeaturesGrid.jsx';
import DashboardPreview from '../components/DashboardPreview.jsx';
import AttackTypes from '../components/AttackTypes.jsx';
import StatsMetrics from '../components/StatsMetrics.jsx';
import HowItWorks from '../components/HowItWorks.jsx';
import TechStack from '../components/TechStack.jsx';
import Footer from '../components/Footer.jsx';

const MATRIX_CHARS = '01ABCDEF><[]{}|\\/アイウエオ';

function MatrixBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cols = Math.floor(canvas.width / 16);
    const drops = Array.from({ length: cols }, () => Math.random() * -80);

    const draw = () => {
      ctx.fillStyle = 'rgba(7, 12, 31, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '11px monospace';
      for (let i = 0; i < drops.length; i++) {
        const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        const bright = Math.random() > 0.96;
        ctx.fillStyle = bright
          ? 'rgba(0, 229, 255, 0.9)'
          : Math.random() > 0.5
          ? 'rgba(10, 197, 255, 0.18)'
          : 'rgba(99, 102, 241, 0.12)';
        ctx.fillText(char, i * 16, drops[i] * 16);
        if (drops[i] * 16 > canvas.height && Math.random() > 0.978) drops[i] = 0;
        drops[i] += 0.35;
      }
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-[1] opacity-40"
      aria-hidden="true"
    />
  );
}

const generateFeatures = () => [
  {
    id: 'f1',
    icon: 'Zap',
    title: 'Real-Time CAN Injection',
    description: 'Sub-millisecond frame injection across all CAN bus nodes with precise arbitration ID spoofing and DLC manipulation.',
    tag: 'CAN FD / ISO 11898',
  },
  {
    id: 'f2',
    icon: 'ShieldAlert',
    title: 'Intrusion Detection Engine',
    description: 'Behavioral anomaly detection powered by a 100K+ rule corpus. Identifies zero-day CAN exploits in under 3ms.',
    tag: '< 3ms Detection',
  },
  {
    id: 'f3',
    icon: 'Activity',
    title: 'Live Telemetry Dashboard',
    description: 'Full-spectrum ECU telemetry visualization with packet-level forensics, replay audit trails, and export pipelines.',
    tag: 'Real-Time Stream',
  },
  {
    id: 'f4',
    icon: 'Cpu',
    title: 'ECU Emulation Layer',
    description: 'Containerized virtual ECU clusters for safe adversarial testing without risking production vehicle networks.',
    tag: 'UNECE WP.29',
  },
  {
    id: 'f5',
    icon: 'Radio',
    title: 'V2X Threat Simulation',
    description: 'Simulate IEEE 802.11p V2X protocol exploits, roadside unit spoofing, and certificate chain attacks.',
    tag: 'V2X / IEEE 802.11p',
  },
  {
    id: 'f6',
    icon: 'Lock',
    title: 'Cryptographic Hardening',
    description: 'Automated security baseline validation per ISO/SAE 21434 with AES-256 session encryption and key rotation audits.',
    tag: 'ISO/SAE 21434',
  },
];

const generateAttackTypes = () => [
  { id: 'a1', label: 'CAN Injection', protocol: 'CAN 2.0B', severity: 92 },
  { id: 'a2', label: 'Replay Attack', protocol: 'CAN FD', severity: 78 },
  { id: 'a3', label: 'Fuzzing', protocol: 'ISO 11898', severity: 85 },
  { id: 'a4', label: 'DoS Flood', protocol: 'CAN / LIN', severity: 96 },
  { id: 'a5', label: 'OBD Exploit', protocol: 'OBD-II', severity: 70 },
  { id: 'a6', label: 'ECU Spoof', protocol: 'CAN FD', severity: 88 },
  { id: 'a7', label: 'Bus-Off Attack', protocol: 'CAN 2.0A', severity: 74 },
  { id: 'a8', label: 'Timing Attack', protocol: 'LIN / CAN', severity: 65 },
  { id: 'a9', label: 'Checksum Bypass', protocol: 'CAN FD', severity: 81 },
  { id: 'a10', label: 'Arbitration Hijack', protocol: 'CAN 2.0B', severity: 90 },
];

const generateMetrics = () => [
  { value: 99.7, suffix: '%', label: 'Threat Detection Rate', prefix: '' },
  { value: 3.2, suffix: 'ms', label: 'Mean Response Latency', prefix: '<' },
  { value: 14800, suffix: '+', label: 'CAN Nodes Monitored', prefix: '' },
  { value: 100, suffix: 'K', label: 'Attack Signatures', prefix: '' },
  { value: 256, suffix: '-bit', label: 'AES Encryption', prefix: '' },
];

const generateHowItWorksSteps = () => [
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

const generateTechStack = () => [
  { id: 'rust', label: 'RUST', description: 'Memory-safe systems programming for CAN bus packet parsing and low-level vehicle protocol analysis.', icon: 'Shield', color: '#0AC5FF' },
  { id: 'python', label: 'PYTHON', description: 'Core simulation engine, fuzzing pipelines, and attack vector orchestration across ECU nodes.', icon: 'Terminal', color: '#00E5FF' },
  { id: 'wasm', label: 'WASM', description: 'WebAssembly runtime for browser-native packet injection and real-time CAN frame replay.', icon: 'Cpu', color: '#0AC5FF' },
  { id: 'react', label: 'REACT', description: 'Reactive dashboard rendering live telemetry streams and attack simulation state trees.', icon: 'Layout', color: '#00E5FF' },
  { id: 'socketio', label: 'SOCKET.IO', description: 'Bidirectional real-time event transport for sub-10ms attack signal propagation.', icon: 'Radio', color: '#0AC5FF' },
  { id: 'docker', label: 'DOCKER', description: 'Containerized ECU emulation environments with isolated CAN network namespacing.', icon: 'Package', color: '#00E5FF' },
  { id: 'redis', label: 'REDIS', description: 'High-frequency frame buffer and pub/sub backbone for distributed attack coordination.', icon: 'Database', color: '#0AC5FF' },
  { id: 'graphql', label: 'GRAPHQL', description: 'Typed schema layer exposing vehicle topology graphs and vulnerability relationship maps.', icon: 'GitBranch', color: '#00E5FF' },
];

const _fake = {
  platform: {
    name: faker?.company?.name?.() ?? 'Vehicle Cyber Range',
    tagline: faker?.company?.catchPhrase?.() ?? 'Simulate. Detect. Defend.',
  },
};

function CTASection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');
  const [validationError, setValidationError] = useState('');
  const ZapIcon = Icons?.Zap || Icons.HelpCircle;
  const CheckIcon = Icons?.Check || Icons.HelpCircle;
  const ArrowRightIcon = Icons?.ArrowRight || Icons.HelpCircle;
  const ShieldIcon = Icons?.Shield || Icons.HelpCircle;

  const validateEmail = (val) => {
    if (!val) return 'Email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Enter a valid email address.';
    return '';
  };

  const handleChange = (e) => {
    setEmail(e.currentTarget.value);
    if (validationError) setValidationError(validateEmail(e.currentTarget.value));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setValidationError(err);
      return;
    }
    setValidationError('');
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
    }, 1400);
  };

  return (
    <section
      id="cta"
      className="relative w-full py-28 md:py-36 px-6 overflow-hidden bg-[#070C1F]"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(99,102,241,0.18)_0%,transparent_70%)]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-cyan-500/8 blur-3xl rounded-full" />
        <div
          className="absolute inset-0 opacity-[0.025]"
        >
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0AC5FF" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cta-grid)" />
          </svg>
        </div>
      </div>

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center text-center gap-8">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/8 text-cyan-400 text-xs font-inter font-semibold tracking-widest uppercase"
        >
          <ZapIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
          <span>Early Access</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, delay: 0.08, ease: 'easeOut' }}
          className="flex flex-col gap-4"
        >
          <h2 className="font-inter font-extrabold text-4xl md:text-5xl lg:text-6xl text-white tracking-tight leading-none">
            Start Securing
            <span className="block bg-gradient-to-r from-indigo-400 via-cyan-300 to-[#00E5FF] bg-clip-text text-transparent">
              Your Vehicle Fleet
            </span>
          </h2>
          <p className="font-inter text-base md:text-lg text-slate-400 leading-relaxed max-w-xl mx-auto">
            Join security researchers and OEM engineers using the most comprehensive automotive cyber range available. Get early access today.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.18, ease: 'easeOut' }}
          className="w-full max-w-md"
        >
          {status === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="flex flex-col items-center gap-4 py-8 px-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/8 backdrop-blur-sm"
            >
              <div className="w-12 h-12 rounded-full bg-emerald-400/15 border border-emerald-400/30 flex items-center justify-center">
                <CheckIcon className="w-6 h-6 text-emerald-400" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col items-center gap-1">
                <span className="font-inter font-bold text-white text-lg">You&apos;re on the list!</span>
                <span className="font-mono text-xs text-slate-400 tracking-wide">
                  Early access request received for{' '}
                  <span className="text-cyan-400">{email}</span>
                </span>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex flex-col gap-1">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      aria-label="Email address for early access"
                      aria-invalid={!!validationError}
                      aria-describedby={validationError ? 'cta-email-error' : undefined}
                      className="w-full px-5 py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-inter text-sm placeholder-slate-600 focus:outline-none focus:border-cyan-400/60 focus:bg-white/8 transition-all duration-200 backdrop-blur-sm"
                    />
                  </div>
                  {validationError && (
                    <p id="cta-email-error" className="font-inter text-xs text-red-400 pl-1" role="alert">
                      {validationError}
                    </p>
                  )}
                </div>
                <motion.button
                  type="submit"
                  disabled={status === 'loading'}
                  whileHover={{ scale: status === 'loading' ? 1 : 1.03 }}
                  whileTap={{ scale: status === 'loading' ? 1 : 0.97 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl font-inter font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-400 shadow-lg shadow-indigo-500/25 hover:shadow-cyan-500/30 transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
                  aria-label="Request early access"
                >
                  {status === 'loading' ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      />
                      Joining...
                    </>
                  ) : (
                    <>
                      Get Access
                      <ArrowRightIcon className="w-4 h-4" strokeWidth={2.2} />
                    </>
                  )}
                </motion.button>
              </div>
              <p className="font-inter text-xs text-slate-600 text-center">
                No spam. No credit card required. Cancel anytime.
              </p>
            </form>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.28, ease: 'easeOut' }}
          className="flex flex-wrap justify-center gap-6"
        >
          {[
            { icon: 'ShieldCheck', text: 'ISO 21434 Compliant' },
            { icon: 'Lock', text: 'Air-Gap Deployable' },
            { icon: 'Globe', text: 'Global OEM Trusted' },
          ].map((badge) => {
            const BadgeIcon = Icons?.[badge.icon] || Icons.HelpCircle;
            return (
              <div key={badge.text} className="flex items-center gap-2">
                <BadgeIcon className="w-3.5 h-3.5 text-cyan-400" strokeWidth={2} />
                <span className="font-mono text-[10px] tracking-widest uppercase text-slate-500">
                  {badge.text}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

const StickyCtaBar = ({ visible }) => {
  const ZapIcon = Icons?.Zap || Icons.HelpCircle;
  return (
    <motion.div
      initial={{ y: 80, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 pointer-events-none"
      aria-hidden={!visible}
    >
      <div className="pointer-events-auto flex items-center gap-4 px-6 py-3.5 rounded-full bg-[#070C1F]/90 backdrop-blur-xl border border-cyan-500/20 shadow-2xl shadow-cyan-500/10">
        <span className="font-inter text-sm text-slate-300 hidden sm:inline">
          Ready to simulate your first attack?
        </span>
        <a
          href="#cta"
          onClick={(e) => {
            e.preventDefault();
            const el = document.getElementById('cta');
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-inter text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-lg shadow-indigo-500/30 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/60"
        >
          <ZapIcon className="w-3.5 h-3.5" strokeWidth={2.5} />
          Launch Simulation
        </a>
      </div>
    </motion.div>
  );
};

function Home() {
  const [features] = useState(() => generateFeatures());
  const [attackTypes] = useState(() => generateAttackTypes());
  const [metrics] = useState(() => generateMetrics());
  const [howItWorksSteps] = useState(() => generateHowItWorksSteps());
  const [techStack] = useState(() => generateTechStack());
  const [stickyVisible, setStickyVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight * 0.7;
      setStickyVisible(window.scrollY > heroHeight);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#070C1F] font-inter">
      <MatrixBackground />

      <div className="relative z-[2]">
        <Header
          ctaText="Launch Simulation"
        />

        <main className="flex flex-col">
          <HeroSection
            title="Vehicle Cyber Range"
            tagline="Simulate. Detect. Defend. A full-stack automotive cybersecurity range for CAN bus, OBD-II, and V2X threat simulation."
            animationConfig={{ pulseSpeed: 2, nodeCount: 12, lineOpacity: 0.6 }}
          />

          <div className="relative z-[20]">
            <FeaturesGrid features={features} />
          </div>

          <div className="relative z-[20]">
            <Suspense
              fallback={
                <div className="w-full py-32 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin" />
                </div>
              }
            >
              <DashboardPreview previewImages={[]} />
            </Suspense>
          </div>

          <div className="relative z-[20]">
            <AttackTypes attackTypes={attackTypes} />
          </div>

          <div className="relative z-[20]">
            <StatsMetrics metrics={metrics} />
          </div>

          <div className="relative z-[20]">
            <HowItWorks steps={howItWorksSteps} />
          </div>

          <div className="relative z-[20]">
            <TechStack stackItems={techStack} />
          </div>

          <div className="relative z-[20]">
            <CTASection />
          </div>
        </main>

        <Footer
          year={new Date().getFullYear()}
          socialLinks={[
            { name: 'Github', icon: 'Github', href: '#' },
            { name: 'Twitter', icon: 'Twitter', href: '#' },
            { name: 'Linkedin', icon: 'Linkedin', href: '#' },
          ]}
        />
      </div>

      <StickyCtaBar visible={stickyVisible} />
    </div>
  );
}

export default Home;
