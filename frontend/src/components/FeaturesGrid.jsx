import { useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import * as Icons from 'lucide-react';

const PARTICLE_COUNT = 24;

function MatrixParticles({ active }) {
  return (
    <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
      {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-[10px] font-mono select-none"
          initial={{ opacity: 0, y: -10 }}
          animate={
            active
              ? {
                  opacity: [0, 0.7, 0],
                  y: ['0%', '110%'],
                  color: i % 3 === 0 ? '#0AC5FF' : i % 3 === 1 ? '#00E5FF' : '#6366f1',
                }
              : { opacity: 0 }
          }
          transition={{
            duration: 1.4 + (i % 5) * 0.3,
            delay: (i % 8) * 0.12,
            repeat: active ? Infinity : 0,
            ease: 'linear',
          }}
          style={{
            left: `${(i / PARTICLE_COUNT) * 100}%`,
            top: 0,
          }}
        >
          {['0', '1', 'A', 'F', '7', 'C', '3', 'E', '9'][i % 9]}
        </motion.span>
      ))}
    </div>
  );
}

function FeatureCard({ feature, index }) {
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-80, 80], [6, -6]);
  const rotateY = useTransform(mouseX, [-80, 80], [-6, 6]);

  const handleMouseMove = useCallback(
    (e) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - rect.left - rect.width / 2);
      mouseY.set(e.clientY - rect.top - rect.height / 2);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  const IconComponent = Icons[feature.icon] || Icons.HelpCircle;

  const containerVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        delay: index * 0.1,
        ease: 'easeOut',
      },
    },
  };

  return (
    <motion.div
      ref={cardRef}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 800 }}
      className="relative group cursor-default"
    >
      <div
        className="relative rounded-2xl p-px overflow-hidden"
        style={{
          background: hovered
            ? 'linear-gradient(135deg, rgba(10,197,255,0.5) 0%, rgba(99,102,241,0.4) 50%, rgba(0,229,255,0.3) 100%)'
            : 'linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(10,197,255,0.15) 100%)',
          transition: 'background 0.4s ease',
        }}
      >
        <div
          className="relative rounded-2xl p-8 h-full overflow-hidden"
          style={{
            background: hovered
              ? 'linear-gradient(160deg, rgba(7,12,31,0.97) 0%, rgba(15,23,60,0.98) 100%)'
              : 'linear-gradient(160deg, rgba(7,12,31,0.95) 0%, rgba(11,17,46,0.97) 100%)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            transition: 'background 0.4s ease',
            boxShadow: hovered
              ? '0 0 40px rgba(10,197,255,0.12), 0 20px 60px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)'
              : '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)',
          }}
        >
          <MatrixParticles active={hovered} />

          <div className="relative z-10 flex flex-col gap-5">
            <div className="relative inline-flex items-center justify-center w-12 h-12 rounded-xl shrink-0">
              <div
                className="absolute inset-0 rounded-xl"
                style={{
                  background: 'linear-gradient(135deg, rgba(10,197,255,0.15) 0%, rgba(99,102,241,0.2) 100%)',
                  boxShadow: hovered
                    ? `0 0 20px rgba(10,197,255,0.35), 0 0 8px rgba(0,229,255,0.2)`
                    : `0 0 12px rgba(10,197,255,0.15)`,
                  transition: 'box-shadow 0.4s ease',
                }}
              />
              <IconComponent
                size={22}
                strokeWidth={1.75}
                className="relative z-10"
                style={{
                  color: hovered ? '#0AC5FF' : '#818cf8',
                  filter: hovered ? 'drop-shadow(0 0 6px rgba(10,197,255,0.6))' : 'none',
                  transition: 'color 0.35s ease, filter 0.35s ease',
                }}
              />
            </div>

            <div className="flex flex-col gap-2.5">
              <h3
                className="text-base font-semibold leading-snug tracking-tight"
                style={{ color: hovered ? '#e0f7ff' : '#c7d2fe' }}
              >
                {feature.title}
              </h3>
              <p
                className="text-sm font-mono leading-relaxed"
                style={{ color: 'rgba(148,163,184,0.8)', letterSpacing: '0.01em' }}
              >
                {feature.description}
              </p>
            </div>

            {feature.tag && (
              <div className="mt-auto pt-1">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-full border"
                  style={{
                    color: '#0AC5FF',
                    borderColor: 'rgba(10,197,255,0.25)',
                    background: 'rgba(10,197,255,0.07)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      background: '#00E5FF',
                      boxShadow: '0 0 6px #00E5FF',
                    }}
                  />
                  {feature.tag}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FeaturesGrid({ features = [] }) {
  const sectionVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08 },
    },
  };

  const headingVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="features"
      className="relative w-full py-24 md:py-32 overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #070C1F 0%, #0a1128 50%, #070C1F 100%)',
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(99,102,241,0.12) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 60%, rgba(10,197,255,0.07) 0%, transparent 60%)',
        }}
      />

      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(99,102,241,0.06) 39px, rgba(99,102,241,0.06) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(99,102,241,0.06) 39px, rgba(99,102,241,0.06) 40px)',
        }}
      />

      <div className="relative z-10 max-w-screen-xl mx-auto px-6 md:px-10 lg:px-16">
        <motion.div
          variants={headingVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="mb-16 md:mb-20 max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-5">
            <span
              className="inline-block w-6 h-px"
              style={{ background: 'linear-gradient(90deg, #0AC5FF, transparent)' }}
            />
            <span
              className="text-xs font-mono uppercase tracking-[0.2em]"
              style={{ color: '#0AC5FF' }}
            >
              Core Capabilities
            </span>
          </div>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight mb-5"
            style={{
              fontFamily: 'Inter, sans-serif',
              background: 'linear-gradient(135deg, #e0e7ff 0%, #a5b4fc 40%, #0AC5FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Advanced Threat
            <br />
            Simulation Suite
          </h2>
          <p
            className="text-base font-mono leading-relaxed"
            style={{ color: 'rgba(148,163,184,0.75)' }}
          >
            Military-grade CAN bus attack emulation with real-time forensic analysis
            and sub-millisecond frame injection precision.
          </p>
        </motion.div>

        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {features.map((feature, index) => (
            <FeatureCard key={feature.id || index} feature={feature} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturesGrid;
