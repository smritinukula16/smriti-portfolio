'use client'

import { useEffect, useRef, useState } from 'react'
import { Download, Gamepad2, Glasses, Play, ScanLine, X } from 'lucide-react'
import { GithubIcon } from '@/components/brand-icons'
import { Reveal } from '@/components/reveal'

type Game = {
  title: string
  tagline: string
  platform: string
  description: string
  highlights: string[]
  tech: string[]
  loop: string
  poster: string
  gameplay: string
  download: string
  downloadLabel: string
  github: string
}

const games: Game[] = [
  {
    title: 'Mossvale',
    tagline: 'Cozy low-poly farming game',
    platform: 'macOS',
    description:
      'Till, plant, water and harvest, sell at the market and grow your farm from a sprouting plot to a thriving valley. Every building, crop and prop is modelled by me in Blender.',
    highlights: [
      'Full farming loop with tools, crop growth, market stall and barn storage',
      'Farm levels, achievements, daily objectives, upgrades and unlockable areas',
      'Hand-built 50 × 50 m valley in flat-colour low poly, rendered with URP',
    ],
    tech: ['Unity 6', 'URP', 'C#', 'Blender', 'ScriptableObjects'],
    loop: '/projects/mossvale-loop.mp4',
    poster: '/projects/mossvale-poster.jpg',
    gameplay: '/projects/mossvale-gameplay.mp4',
    download: 'https://github.com/smritinukula16/mossvale/releases/latest',
    downloadLabel: 'Download',
    github: 'https://github.com/smritinukula16/mossvale',
  },
  {
    title: 'Dune Drift',
    tagline: 'Endless desert sandboarding game',
    platform: 'Android',
    description:
      'Ride endless procedural dunes, chain backflips for combo multipliers and race the sunset into a starry night. All art and audio are original, and the music is synthesised from code.',
    highlights: [
      'Momentum-based physics with hold-to-backflip and judged landings',
      'Seeded procedural terrain with fair, tested obstacle placement',
      'Day/night cycle with 2D lighting and five parallax layers',
    ],
    tech: ['Unity 6', '2D URP', 'C#', 'Input System', 'Procedural generation'],
    loop: '/projects/dunedrift-loop.mp4',
    poster: '/projects/dunedrift-poster.jpg',
    gameplay: '/projects/dunedrift-gameplay.mp4',
    download: 'https://github.com/smritinukula16/DuneDrift/releases/latest',
    downloadLabel: 'Download APK',
    github: 'https://github.com/smritinukula16/DuneDrift',
  },
]

const xrProjects = [
  {
    title: 'CONSTRUCT-XR',
    subtitle: 'Multiplayer VR design review',
    description:
      'Multiplayer VR app for construction design review on Meta Quest 3. I modelled the two-storey building in Blender as 222 inspectable components at real-world scale.',
    tech: ['Unity', 'XR Interaction Toolkit', 'Netcode', 'Blender', 'Meta Quest'],
    github: 'https://github.com/smritinukula16/XR-Construct-Project',
    image: '/projects/construct-xr.jpg',
    accent: 'from-[#F59E0B]/20 to-[#E23150]/15',
  },
  {
    title: '2616 Cafe AR Menu',
    subtitle: 'Interactive AR menu',
    description:
      'Scan the printed menu card and each dish appears in 3D on the table. Explore ingredients and allergens, then order in a tap.',
    tech: ['Unity 6', 'Vuforia', 'C#', 'AR'],
    github: 'https://github.com/smritinukula16/food-menu-information-ar',
    image: '/projects/ar-menu.jpg',
    accent: 'from-[#7C4DFF]/20 to-[#F472B6]/15',
  },
  {
    title: 'Riddle Escape',
    subtitle: 'VR escape room',
    description:
      'A VR escape room where you solve riddles, find hidden crystals and slot them into sockets to unlock the exit, with hand-presence controllers.',
    tech: ['Unity', 'C#', 'XR Interaction Toolkit', 'OpenXR'],
    github: 'https://github.com/smritinukula16/see-vr',
    image: null,
    accent: 'from-[#E23150]/25 to-[#8F2D56]/20',
  },
  {
    title: 'Laptop Information AR',
    subtitle: 'Marker-based AR',
    description:
      'Scan a printed marker to see a 3D laptop with its specifications. Lean Touch lets you rotate and pinch-zoom the model.',
    tech: ['Unity', 'Vuforia', 'C#', 'AR'],
    github: 'https://github.com/smritinukula16/laptop-information',
    image: null,
    accent: 'from-[#2F6BFF]/20 to-[#4CC9F0]/15',
  },
]

const cardClass =
  'group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E23150]/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]'

const chip = 'rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-foreground/80'

function GameplayModal({ game, onClose }: { game: Game; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${game.title} gameplay video`}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-white">
            {game.title} <span className="text-white/60">· full gameplay</span>
          </p>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close video"
            className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-4" />
          </button>
        </div>
        <video
          src={game.gameplay}
          poster={game.poster}
          controls
          autoPlay
          playsInline
          className="aspect-video w-full rounded-2xl border border-white/10 bg-black"
        />
      </div>
    </div>
  )
}

function GameCard({ game, onWatch }: { game: Game; onWatch: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) videoRef.current?.pause()
  }, [])

  return (
    <div className={cardClass}>
      <button
        onClick={onWatch}
        aria-label={`Watch ${game.title} gameplay`}
        className="relative block aspect-video w-full overflow-hidden border-b border-white/10 bg-black"
      >
        <video
          ref={videoRef}
          src={game.loop}
          poster={game.poster}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em] text-white/90 backdrop-blur-sm">
          {game.platform}
        </span>
        <span className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/30">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#E23150] px-4 py-2 text-sm font-medium text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
            <Play className="size-4" /> Watch gameplay
          </span>
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{game.tagline}</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">{game.title}</h3>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{game.description}</p>

        <ul className="mt-4 space-y-2 text-sm text-foreground/80">
          {game.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#E23150]" />
              {h}
            </li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-2">
          {game.tech.map((t) => (
            <li key={t} className={chip}>
              {t}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
          <a
            href={game.download}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#E23150] px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
          >
            <Download className="size-4" />
            {game.downloadLabel}
          </a>
          <button
            onClick={onWatch}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.08]"
          >
            <Play className="size-4" />
            Watch gameplay
          </button>
          <a
            href={game.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.08]"
          >
            <GithubIcon className="size-4" />
            GitHub
          </a>
        </div>
      </div>
    </div>
  )
}

export function GameProjects() {
  const [watching, setWatching] = useState<Game | null>(null)

  return (
    <section id="xr-projects" className="scroll-mt-24 border-t border-border px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 font-mono text-sm text-primary">02 / Games &amp; XR</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
              Games &amp; XR Projects
            </h2>
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-muted-foreground md:inline-flex">
              <ScanLine className="size-4 text-primary" />
              Unity · Games · AR/VR
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h3 className="mt-12 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <Gamepad2 className="size-4 text-primary" /> Featured games
          </h3>
        </Reveal>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {games.map((game, i) => (
            <Reveal as="article" key={game.title} delay={i * 90}>
              <GameCard game={game} onWatch={() => setWatching(game)} />
            </Reveal>
          ))}
        </div>

        <Reveal>
          <h3 className="mt-16 flex items-center gap-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            <Glasses className="size-4 text-primary" /> XR projects
          </h3>
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {xrProjects.map((project, i) => (
            <Reveal as="article" key={project.title} delay={i * 90}>
              <div className={cardClass}>
                <div className={`relative h-48 overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.accent}`}>
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={`${project.title} screenshot`}
                      loading="lazy"
                      className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.24),_transparent_60%)]" />
                      <Glasses className="relative size-12 text-white/70" />
                    </div>
                  )}
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em] text-white/90 backdrop-blur-sm">
                    {project.subtitle}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                  <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <li key={tech} className={chip}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E23150] px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
                    >
                      <GithubIcon className="size-4" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {watching && <GameplayModal game={watching} onClose={() => setWatching(null)} />}
    </section>
  )
}
