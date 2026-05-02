import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

type ComponentInfo = {
  id: string
  title: string
  text: string
  lookFor: string
  choose: string
  badges: string[]
  shape: string
  accent: string
  position: { top: string; left: string }
}

const components: ComponentInfo[] = [
  {
    id: 'cpu',
    title: 'CPU',
    text: 'The Brain of the Operation. Handles all instructions and calculations.',
    lookFor: 'Core Count and Clock Speed.',
    choose:
      'For Gaming: Mid-range CPU (Intel Core i5 / AMD Ryzen 5) is plenty. For Coding & Productivity: Prioritize higher core counts (Intel Core i7/i9 or AMD Ryzen 7/9) for compiling code or running VMs.',
    badges: ['Gaming', 'Coding & Productivity'],
    shape: 'shape-hex',
    accent: 'neon-cyan',
    position: { top: '6%', left: '50%' },
  },
  {
    id: 'gpu',
    title: 'GPU',
    text: 'The Muscle. Renders images, animations, and video. Usually the most expensive part.',
    lookFor: 'Video RAM (VRAM) and raw processing power.',
    choose:
      "Match your monitor. 1080p eSports doesn't need a top-tier GPU. 1440p/4K AAA games or local machine learning models require a massive budget allocation here.",
    badges: ['eSports', '4K / AI'],
    shape: 'shape-diamond',
    accent: 'neon-red',
    position: { top: '28%', left: '82%' },
  },
  {
    id: 'motherboard',
    title: 'Motherboard',
    text: 'The Nervous System. Connects everything together. The wrong one limits your build.',
    lookFor: 'Socket type (must match CPU), Form Factor, VRM quality.',
    choose: 'Check needed features: Wi-Fi, M.2 slots, and supported RAM speeds.',
    badges: ['Connectivity', 'Stability'],
    shape: 'shape-slab',
    accent: 'neon-green',
    position: { top: '65%', left: '74%' },
  },
  {
    id: 'ram',
    title: 'RAM',
    text: 'The Short-Term Workspace. Stores actively used data.',
    lookFor: 'Capacity (GB) and Speed (MHz).',
    choose:
      '16GB is the minimum. 32GB or 64GB for software developers running multiple environments. Fast speeds benefit AMD Ryzen.',
    badges: ['Speed', 'Multitasking'],
    shape: 'shape-arc',
    accent: 'neon-cyan',
    position: { top: '70%', left: '26%' },
  },
  {
    id: 'storage',
    title: 'Storage',
    text: 'The Long-Term Vault. Where the OS, games, and files live.',
    lookFor: 'NVMe SSDs vs. SATA SSDs vs. HDDs.',
    choose:
      'HDDs are obsolete for modern systems. Your primary drive must be an NVMe SSD to drastically reduce boot times.',
    badges: ['NVMe', 'Fast Boot'],
    shape: 'shape-node',
    accent: 'neon-green',
    position: { top: '42%', left: '10%' },
  },
  {
    id: 'psu',
    title: 'PSU',
    text: 'The Heart. Never cheap out. A bad PSU can destroy every component.',
    lookFor: 'Wattage, Efficiency Rating (80 Plus), Modularity.',
    choose: 'Use an online calculator. Buy 20-30% more power than needed for upgrades.',
    badges: ['Safety', 'Upgrade Ready'],
    shape: 'shape-hex',
    accent: 'neon-red',
    position: { top: '30%', left: '22%' },
  },
]

const glowMap: Record<string, string> = {
  'neon-cyan': 'shadow-[0_0_30px_rgba(47,255,231,0.5)] border-neon-cyan',
  'neon-green': 'shadow-[0_0_30px_rgba(65,255,135,0.45)] border-neon-green',
  'neon-red': 'shadow-[0_0_30px_rgba(255,79,109,0.45)] border-neon-red',
}

const dotMap: Record<string, string> = {
  'neon-cyan': 'bg-neon-cyan',
  'neon-green': 'bg-neon-green',
  'neon-red': 'bg-neon-red',
}

function App() {
  const explorerRef = useRef<HTMLDivElement | null>(null)
  const [selectedId, setSelectedId] = useState('cpu')
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const activeId = hoveredId ?? selectedId
  const activeComponent = useMemo(
    () => components.find((item) => item.id === activeId) ?? components[0],
    [activeId]
  )

  return (
    <div className="min-h-screen bg-base-950 text-slate-100">
      <div className="grid-overlay absolute inset-0 -z-10"></div>
      <div className="glow-ring"></div>
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(47,255,231,0.15),_transparent_55%)]"></div>

      <header className="relative overflow-hidden px-6 pb-24 pt-16 md:px-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            className="max-w-3xl"
          >
            <motion.h1
              initial={{ clipPath: 'inset(0 100% 0 0)', opacity: 0 }}
              animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1 }}
              transition={{ duration: 1.1, ease: 'easeOut' }}
              className="text-balance font-display text-3xl font-semibold leading-tight text-slate-100 md:text-5xl"
            >
              <span
                className="glitch font-display"
                data-text="The Ultimate PC Component Choosing Guide: How to Build Without Bottlenecks"
              >
                The Ultimate PC Component Choosing Guide: How to Build Without Bottlenecks
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-5 max-w-2xl text-base text-slate-300 md:text-lg"
            >
              Building a PC is like putting together a high-tech puzzle. Every piece relies on the others.
            </motion.p>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => explorerRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-neon-cyan bg-[rgba(47,255,231,0.12)] px-6 py-3 font-mono text-sm uppercase tracking-[0.2em] text-neon-cyan shadow-neon transition hover:bg-[rgba(47,255,231,0.2)]"
            >
              Initialize Guide
              <span className="text-neon-cyan">↘</span>
            </motion.button>
          </motion.div>
        </div>
      </header>

      <main ref={explorerRef} className="mx-auto flex max-w-6xl flex-col gap-20 px-6 pb-24 md:px-12">
        <section
          id="explorer"
          className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="glass relative overflow-hidden rounded-3xl p-6 shadow-card md:p-10">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.35em] text-neon-cyan">
                  Component Explorer
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold md:text-3xl">
                  Select a component node
                </h2>
              </div>
              <div className="hidden rounded-full border border-neon-cyan/40 px-4 py-2 text-xs text-neon-cyan md:block">
                Live Diagnostic Mode
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:relative md:h-[420px]">
              {components.map((component) => {
                const isActive = activeId === component.id
                return (
                  <button
                    key={component.id}
                    type="button"
                    onClick={() => setSelectedId(component.id)}
                    onMouseEnter={() => setHoveredId(component.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    style={component.position}
                    className={`component-shape ${component.shape} md:absolute md:-translate-x-1/2 md:-translate-y-1/2 flex w-full items-center justify-center gap-2 rounded-2xl border px-4 py-3 font-display text-sm uppercase tracking-[0.18em] transition duration-300 md:w-40 focus:outline-none ${
                      isActive
                        ? `scale-105 text-white ${glowMap[component.accent]}`
                        : 'border-slate-700/60 text-slate-400'
                    } ${activeId && !isActive ? 'opacity-40' : 'opacity-100'} bg-slate-900/70 hover:text-white`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${dotMap[component.accent]}`}
                    ></span>
                    {component.title}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeComponent.id}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className="glass rounded-3xl p-6 shadow-card md:p-8"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-400">
                      Selected Component
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                      {activeComponent.title}
                    </h3>
                  </div>
                  <div className="h-10 w-10 rounded-2xl border border-neon-cyan/40 bg-[rgba(47,255,231,0.15)]"></div>
                </div>

                <p className="mt-6 text-sm text-slate-200 md:text-base">
                  {activeComponent.text}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {activeComponent.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full border border-neon-cyan/40 bg-[rgba(47,255,231,0.12)] px-3 py-1 text-[0.7rem] uppercase tracking-[0.2em] text-neon-cyan"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <div className="mt-8 space-y-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan">
                      What to look for
                    </p>
                    <p className="mt-2 text-sm text-slate-200 md:text-base">
                      {activeComponent.lookFor}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-green">
                      How to choose
                    </p>
                    <p className="mt-2 text-sm text-slate-200 md:text-base">
                      {activeComponent.choose}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        <section className="glass rounded-3xl border border-neon-red/40 bg-[rgba(255,79,109,0.08)] p-6 shadow-card md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-neon-red">
                Navigating the Local Market & Warranties
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-white md:text-2xl">
                Warning Console Output
              </h3>
            </div>
            <div className="rounded-full border border-neon-red/50 px-4 py-2 font-mono text-xs uppercase text-neon-red">
              Pro Tip
            </div>
          </div>
          <div className="mt-6 rounded-2xl border border-neon-red/30 bg-black/30 p-5 font-mono text-sm leading-relaxed text-red-100">
            International MSRPs don't always match reality. Check warranty periods from local IT retailers. Keep receipts and original boxes for RMAs. Some RAM/SSDs have lifetime warranties; GPUs usually have 2-3 years.
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
