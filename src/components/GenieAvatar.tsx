import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Terminal, Shield, Cpu, Zap } from 'lucide-react';

export type GenieMood = 'idle' | 'thinking' | 'eureka' | 'confident' | 'searching';

interface GenieAvatarProps {
  mood?: GenieMood;
  confidenceScore?: number;
  size?: 'sm' | 'md' | 'lg';
  speechBubbleText?: string;
}

export const GenieAvatar: React.FC<GenieAvatarProps> = ({
  mood = 'idle',
  confidenceScore,
  size = 'md',
  speechBubbleText
}) => {
  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-32 h-32 md:w-36 md:h-36',
    lg: 'w-44 h-44 md:w-52 md:h-52'
  }[size];

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Speech Bubble if provided */}
      {speechBubbleText && (
        <motion.div
          initial={{ opacity: 0, y: 8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          key={speechBubbleText}
          className="mb-4 relative max-w-md bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-indigo-500/40 text-indigo-100 px-4 py-2.5 rounded-2xl shadow-xl shadow-indigo-950/50 backdrop-blur-md text-sm md:text-base font-medium text-center"
        >
          <span className="text-emerald-400 font-semibold mr-1">✦</span>
          {speechBubbleText}
          {/* Tail */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-indigo-950 border-r border-b border-indigo-500/40 rotate-45" />
        </motion.div>
      )}

      {/* Cyber Genie Container */}
      <div className={`relative ${sizeClasses} flex items-center justify-center`}>
        {/* Holographic Glowing Aura Ring */}
        <motion.div
          animate={{
            rotate: [0, 360],
            scale: mood === 'thinking' ? [1, 1.08, 1] : [1, 1.03, 1],
            opacity: mood === 'eureka' ? [0.8, 1, 0.8] : [0.4, 0.7, 0.4]
          }}
          transition={{
            rotate: { duration: 12, repeat: Infinity, ease: 'linear' },
            scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
          }}
          className={`absolute inset-0 rounded-full blur-md ${
            mood === 'eureka'
              ? 'bg-gradient-to-tr from-amber-500 via-rose-500 to-indigo-600'
              : mood === 'thinking'
              ? 'bg-gradient-to-tr from-cyan-500 via-indigo-600 to-purple-600'
              : 'bg-gradient-to-tr from-indigo-600 via-cyan-600 to-emerald-500'
          }`}
        />

        {/* Orbiting Cyber Particles */}
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]" />
          <div className="absolute top-1/2 -left-1 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
        </motion.div>

        {/* Floating Avatar Motion Wrapper */}
        <motion.div
          animate={{
            y: mood === 'thinking' ? [-4, 4, -4] : [-6, 6, -6],
            rotate: mood === 'thinking' ? [-2, 2, -2] : [0, 0, 0]
          }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative w-full h-full rounded-2xl bg-slate-900/90 border border-indigo-400/30 p-2 shadow-2xl backdrop-blur-xl flex items-center justify-center overflow-hidden"
        >
          {/* Background Grid Pattern */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#6366f1_1px,transparent_1px)] [background-size:8px_8px]" />

          {/* SVG Character */}
          <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-[0_0_12px_rgba(99,102,241,0.5)]">
            <defs>
              {/* Gradients */}
              <linearGradient id="turbanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="50%" stopColor="#4338ca" />
                <stop offset="100%" stopColor="#1e1b4b" />
              </linearGradient>
              <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#0284c7" />
              </linearGradient>
              <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0f172a" />
                <stop offset="50%" stopColor="#1e293b" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Cyber Turban / Headpiece */}
            <path
              d="M38 65 C35 32, 60 14, 80 14 C100 14, 125 32, 122 65 C115 50, 95 44, 80 44 C65 44, 45 50, 38 65 Z"
              fill="url(#turbanGrad)"
              stroke="#818cf8"
              strokeWidth="2"
            />
            {/* Turban Gem / Central Cyber Core */}
            <polygon
              points="80,24 88,34 80,44 72,34"
              fill={mood === 'eureka' ? '#fbbf24' : '#22d3ee'}
              stroke="#ffffff"
              strokeWidth="1.5"
              filter="url(#glow)"
            />
            {/* Gem Glow Pulse */}
            <circle cx="80" cy="34" r="3" fill="#ffffff" />

            {/* Genie Chin / Face Shape */}
            <path
              d="M48 60 C48 95, 62 120, 80 128 C98 120, 112 95, 112 60 C98 64, 62 64, 48 60 Z"
              fill="url(#skinGrad)"
              stroke="#38bdf8"
              strokeWidth="1.5"
            />

            {/* Pointed Cyber Ears */}
            <polygon points="46,65 32,60 45,74" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />
            <polygon points="114,65 128,60 115,74" fill="#0284c7" stroke="#38bdf8" strokeWidth="1" />

            {/* Cyber Visor / Eye Region */}
            <rect
              x="52"
              y="66"
              width="56"
              height="22"
              rx="6"
              fill="url(#visorGrad)"
              stroke={mood === 'eureka' ? '#f59e0b' : '#38bdf8'}
              strokeWidth="1.5"
            />

            {/* Glowing Cyber Eyes inside Visor */}
            {mood === 'thinking' ? (
              <>
                {/* Thinking scan line eyes */}
                <motion.line
                  x1="58"
                  y1="77"
                  x2="72"
                  y2="77"
                  stroke="#22d3ee"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#glow)"
                />
                <motion.line
                  x1="88"
                  y1="77"
                  x2="102"
                  y2="77"
                  stroke="#22d3ee"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#glow)"
                />
              </>
            ) : mood === 'eureka' ? (
              <>
                {/* Happy arched victor eyes */}
                <path
                  d="M58 80 Q66 70 74 80"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#glow)"
                />
                <path
                  d="M86 80 Q94 70 102 80"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  filter="url(#glow)"
                />
              </>
            ) : (
              <>
                {/* Regular glowing cyber eyes */}
                <circle cx="66" cy="77" r="4.5" fill="#22d3ee" filter="url(#glow)">
                  <animate attributeName="r" values="4.5;2;4.5" dur="4s" repeatCount="indefinite" />
                </circle>
                <circle cx="94" cy="77" r="4.5" fill="#22d3ee" filter="url(#glow)">
                  <animate attributeName="r" values="4.5;2;4.5" dur="4s" repeatCount="indefinite" />
                </circle>
                <circle cx="68" cy="75" r="1.5" fill="#ffffff" />
                <circle cx="96" cy="75" r="1.5" fill="#ffffff" />
              </>
            )}

            {/* Cybernetic Facial Lines */}
            <path d="M56 94 L64 98 L72 98" fill="none" stroke="#0369a1" strokeWidth="1" strokeDasharray="2 2" />
            <path d="M104 94 L96 98 L88 98" fill="none" stroke="#0369a1" strokeWidth="1" strokeDasharray="2 2" />

            {/* Smart Beard / Chin Tip */}
            <polygon
              points="74,116 86,116 80,132"
              fill="#1e1b4b"
              stroke="#6366f1"
              strokeWidth="1.5"
            />
            {/* Beard LED Light */}
            <circle cx="80" cy="126" r="2" fill={mood === 'eureka' ? '#10b981' : '#6366f1'} />

            {/* Mouth */}
            {mood === 'eureka' ? (
              <path
                d="M72 105 Q80 114 88 105"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : mood === 'thinking' ? (
              <line
                x1="74"
                y1="106"
                x2="86"
                y2="104"
                stroke="#ffffff"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M74 105 Q80 109 86 105"
                fill="none"
                stroke="#e0f2fe"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}

            {/* Smoke / Genie Tail base */}
            <path
              d="M60 134 Q80 148 70 158 Q85 154 95 146 Q88 138 100 134 Z"
              fill="url(#turbanGrad)"
              opacity="0.8"
            />
          </svg>
        </motion.div>

        {/* Confidence Badge */}
        {typeof confidenceScore === 'number' && (
          <div className="absolute -bottom-2.5 px-2.5 py-0.5 rounded-full bg-slate-900 border border-indigo-400 text-[11px] font-mono font-bold text-cyan-300 shadow-md flex items-center gap-1 z-10">
            <Zap className="w-3 h-3 text-amber-400 animate-pulse" />
            <span>{confidenceScore}% Certeza</span>
          </div>
        )}
      </div>
    </div>
  );
};
