import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const TERMINAL_LINES = [
  { id: 1, type: 'info', text: '[SYS] CAN Bus Monitor initialized — 2 interfaces detected' },
  { id: 2, type: 'warn', text: '[WARN] Anomaly detected on channel 0x3A1 — spoofing attempt' },
  { id: 3, type: 'ok', text: '[OK] Intrusion detection engine active — ruleset v4.2.1' },
  { id: 4, type: 'data', text: '[DATA] Frame 0x200: 8B — DE AD BE EF 00 FF 12 34' },
  { id: 5, type: 'alert', text: '[ALERT] Replay attack signature matched — node isolated' },
  { id: 6, type: 'info', text: '[SYS] Deep packet inspection running on ECU cluster' },
  { id: 7, type: 'data', text: '[DATA] Frame 0x7DF: 8B — 02 10 03 00 00 00 00 00' },
  { id: 8, type: 'ok', text: '[OK] Firewall policy enforced — 14 rules applied' },
  { id: 9, type: 'warn', text: '[WARN] Fuzzing pattern on OBD-II port — rate: 847 msg/s' },
  { id: 10, type: 'alert', text: '[ALERT] CAN injection detected — source: external dongle' },
];

const STATS = [
  { label: 'Frames/sec', value: '12,847', icon: 'Activity' },
  { label: 'Threats', value: '3', icon: 'ShieldAlert' },
  { label: 'Nodes', value: '24', icon: 'Network' },
  { label: 'Uptime', value: '99.98%', icon: 'Clock' },
];

const MATRIX_CHARS = '01アイウエオカキクケコサシスセソタチツテト';

function MatrixRain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const cols = Math.floor(canvas.width / 14);
    const drops = Array.from({ length: cols }, () => Math.random() * -50);

    const draw = () => {
      ctx.fillStyle = 'rgba(7, 12, 31, 0.18)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = '12px monospace';

      for (let i = 0; i < drops.length; i++) {
        const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];
        const opacity = Math.random() > 0.92 ? 1 : 0.35;
        ctx.fillStyle = `rgba(10, 197, 255, ${opacity})`;
        ctx.fillText(char, i * 14, drops[i] * 14);
        if (drops[i] * 14 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += 0.4;
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener('resize', resize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full rounded-[1.5rem] opacity-30 pointer-events-none"
    />
  );
}

function TerminalCursor() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const interval = setInterval(() => setVisible((v) => !v), 530);
    return () => clearInterval(interval);
  }, []);
  return (
    <span
      className={`inline-block w-2 h-3.5 bg-cyan-400 ml-0.5 align-middle transition-opacity duration-75 ${visible ? 'opacity-100' : 'opacity-0'}`}
    />
  );
}

function TerminalLine({ line, index }) {
  const colorMap = {
    info: 'text-slate-400',
    warn: 'text-amber-400',
    ok: 'text-emerald-400',
    data: 'text-cyan-300',
    alert: 'text-red-400',
  };
  return (
    <motion.div
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.12, duration: 0.35, ease: 'easeOut' }}
      className={`font-mono text-xs leading-relaxed whitespace-nowrap ${colorMap[line.type] ?? 'text-slate-300'}`}
    >
      {line.text}
    </motion.div>
  );
}

function StatCard({ stat, index }) {
  const IconComp = Icons?.[stat.icon] ?? Icons.HelpCircle;
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.1, duration: 0.4, ease: 'easeOut' }}
      className="flex flex-col gap-1 rounded-2xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-sm"
    >
      <div className="flex items-center gap-1.5 text-cyan-400/70">
        <IconComp size={13} strokeWidth={2} />
        <span className="font-inter text-[10px] uppercase tracking-widest text-slate-400 font-medium">
          {stat.label}
        </span>
      </div>
      <span className="font-inter text-lg font-bold text-white tracking-tight leading-none">
        {stat.value}
      </span>
    </motion.div>
  );
}

export default function DashboardPreview({ previewImages = [] }) {
  const [activeTab, setActiveTab] = useState('terminal');
  const terminalRef = useRef(null);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [activeTab]);

  const tabs = [
    { id: 'terminal', label: 'Terminal', icon: 'Terminal' },
    { id: 'canbus', label: 'CAN Bus', icon: 'Activity' },
    { id: 'preview', label: 'Preview', icon: 'Monitor' },
  ];

  const ShieldAlertIcon = Icons?.['ShieldAlert'] ?? Icons.Shield;

  return (
    <section
      id="dashboard"
      className="relative w-full py-24 px-4 overflow-hidden bg-[#070C1F]"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/60 via-[#070C1F] to-cyan-950/30 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[200px] bg-cyan-500/8 blur-[80px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-10">

        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3 text-center"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 text-xs font-inter font-semibold uppercase tracking-widest">
            <ShieldAlertIcon size={12} strokeWidth={2.5} />
            <span>Live Cyber Range Preview</span>
          </div>
          <h2 className="font-inter text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight">
            Simulated Dashboard Interface
          </h2>
          <p className="font-inter text-sm text-slate-400 max-w-lg leading-relaxed">
            Real-time CAN bus monitoring, threat detection, and packet inspection &mdash; exactly as you&apos;d see it in the cyber range.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: 'easeOut' }}
          className="relative w-full aspect-video rounded-[1.5rem] overflow-hidden
            border border-white/10
            bg-[#0A0F24]
            shadow-2xl
            shadow-cyan-500/10"
          style={{}}
        >
          <div className="absolute inset-0 rounded-[1.5rem] pointer-events-none z-10"
            style={{}}
          >
            <motion.div
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-[1.5rem] border border-cyan-500/30"
            />
            <motion.div
              animate={{ opacity: [0.2, 0.6, 0.2] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="absolute inset-0 rounded-[1.5rem] border border-indigo-400/20 scale-[1.008]"
            />
          </div>

          <MatrixRain />

          <div className="relative z-20 flex flex-col h-full">

            <div className="flex items-center justify-between px-5 py-3 border-b border-white/8 bg-white/4 backdrop-blur-sm">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-amber-400/80" />
                  <span className="w-3 h-3 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-500 tracking-wide pl-2">
                  vehicle-cyber-storm — cyber-range-v2
                </span>
              </div>
              <div className="flex items-center gap-1">
                {tabs.map((tab) => {
                  const TabIcon = Icons?.[tab.icon] ?? Icons.HelpCircle;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      aria-label={`Switch to ${tab.label} tab`}
                      aria-pressed={activeTab === tab.id}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-inter font-medium transition-all duration-200
                        ${
                          activeTab === tab.id
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                            : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                        }`}
                    >
                      <TabIcon size={11} strokeWidth={2} />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-1 overflow-hidden gap-0">

              <div className="hidden md:flex flex-col gap-2 p-3 border-r border-white/8 w-44 shrink-0">
                <div className="font-mono text-[9px] uppercase tracking-widest text-slate-600 pb-1 px-1">Modules</div>
                {['CAN Monitor', 'ECU Map', 'Packet Log', 'Threat Intel', 'Rules Engine', 'Reports'].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.07, duration: 0.3, ease: 'easeOut' }}
                    className={`flex items-center gap-2 px-2 py-1.5 rounded-xl cursor-pointer transition-all duration-150
                      ${
                        i === 0
                          ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/25'
                          : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                      }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-indigo-400' : 'bg-slate-600'}`} />
                    <span className="font-inter text-[11px]">{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="flex-1 flex flex-col overflow-hidden">

                {activeTab === 'terminal' && (
                  <motion.div
                    key="terminal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex flex-col flex-1 overflow-hidden"
                  >
                    <div className="px-4 pt-3 pb-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {STATS.map((stat, i) => (
                        <StatCard key={stat.label} stat={stat} index={i} />
                      ))}
                    </div>
                    <div
                      ref={terminalRef}
                      className="flex-1 overflow-y-auto px-4 py-2 space-y-1 scrollbar-none"
                    >
                      {TERMINAL_LINES.map((line, i) => (
                        <TerminalLine key={line.id} line={line} index={i} />
                      ))}
                      <div className="font-mono text-xs text-cyan-400 mt-1">
                        root@cyber-range:~$ <TerminalCursor />
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'canbus' && (
                  <motion.div
                    key="canbus"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex-1 p-4 overflow-auto"
                  >
                    <div className="font-mono text-[10px] text-slate-500 mb-3 uppercase tracking-widest">
                      CAN Bus Frame Matrix — Live Feed
                    </div>
                    <div className="grid gap-1.5">
                      {Array.from({ length: 9 }).map((_, row) => (
                        <motion.div
                          key={row}
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: row * 0.06, duration: 0.3, ease: 'easeOut' }}
                          className="flex items-center gap-2"
                        >
                          <span className="font-mono text-[10px] text-indigo-400 w-12 shrink-0">
                            {`0x${(0x100 + row * 0x31).toString(16).toUpperCase()}`}
                          </span>
                          <div className="flex gap-1 flex-wrap">
                            {Array.from({ length: 8 }).map((_, col) => {
                              const isAlert = row === 1 && col === 3;
                              const isWarn = row === 4 && col === 6;
                              return (
                                <motion.span
                                  key={col}
                                  animate={isAlert ? { opacity: [1, 0.3, 1] } : isWarn ? { opacity: [1, 0.5, 1] } : {}}
                                  transition={isAlert || isWarn ? { duration: 1.2, repeat: Infinity, ease: 'easeInOut' } : {}}
                                  className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md font-semibold
                                    ${
                                      isAlert
                                        ? 'bg-red-500/25 text-red-400 border border-red-500/40'
                                        : isWarn
                                        ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                                        : 'bg-white/5 text-cyan-300/80 border border-white/8'
                                    }`}
                                >
                                  {Math.floor(Math.random() * 256).toString(16).padStart(2, '0').toUpperCase()}
                                </motion.span>
                              );
                            })}
                          </div>
                          <span className={`font-mono text-[9px] ml-auto shrink-0 ${
                            row === 1 ? 'text-red-400' : row === 4 ? 'text-amber-400' : 'text-slate-600'
                          }`}>
                            {row === 1 ? 'SPOOFED' : row === 4 ? 'ANOMALY' : 'OK'}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {activeTab === 'preview' && (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, ease: 'easeOut' }}
                    className="flex-1 p-4 flex flex-col gap-3 overflow-auto"
                  >
                    <div className="font-mono text-[10px] text-slate-500 uppercase tracking-widest mb-1">
                      Dashboard Screenshots
                    </div>
                    {previewImages && previewImages.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {previewImages.map((src, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.96 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.12, duration: 0.4, ease: 'easeOut' }}
                            className="rounded-xl overflow-hidden border border-white/10 bg-white/5"
                          >
                            <img
                              src={src}
                              alt={`Dashboard preview ${i + 1}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.src = 'https://placehold.co/640x360/0A0F24/0AC5FF?text=Dashboard+Preview';
                              }}
                            />
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center flex-1 gap-3 text-center py-8">
                        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-600">
                          <Icons.Monitor size={22} strokeWidth={1.5} />
                        </div>
                        <p className="font-inter text-sm text-slate-500 max-w-xs">
                          Pass <code className="text-cyan-400/80 text-xs">previewImages</code> prop to display dashboard screenshots here.
                        </p>
                      </div>
                    )}
                  </motion.div>
                )}

              </div>
            </div>

            <div className="flex items-center justify-between px-5 py-2 border-t border-white/8 bg-white/3">
              <div className="flex items-center gap-2">
                <motion.span
                  animate={{ opacity: [1, 0.4, 1] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400"
                />
                <span className="font-mono text-[10px] text-slate-500">System nominal</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[10px] text-slate-600">CAN0 · CAN1 · OBD-II</span>
                <span className="font-mono text-[10px] text-cyan-500/70">v4.2.1-beta</span>
              </div>
            </div>

          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.5, ease: 'easeOut' }}
          className="flex flex-wrap justify-center gap-6 text-center"
        >
          {[
            { label: 'Attack Vectors Simulated', value: '40+', icon: 'Zap' },
            { label: 'CAN Protocols Supported', value: '6', icon: 'GitBranch' },
            { label: 'Detection Accuracy', value: '99.4%', icon: 'Target' },
          ].map((item, i) => {
            const ItemIcon = Icons?.[item.icon] ?? Icons.HelpCircle;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75 + i * 0.1, duration: 0.4, ease: 'easeOut' }}
                className="flex flex-col items-center gap-1"
              >
                <div className="flex items-center gap-1.5 text-cyan-400">
                  <ItemIcon size={14} strokeWidth={2} />
                  <span className="font-inter text-2xl font-bold text-white tracking-tight">{item.value}</span>
                </div>
                <span className="font-inter text-xs text-slate-500">{item.label}</span>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}