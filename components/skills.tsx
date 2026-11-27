import { ArrowUpRight, BadgeCheck, Boxes, Code2, Cpu, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'

const groups = [
  {
    title: 'XR Development',
    description: 'Immersive experiences built for Unity, interaction systems, and spatial product concepts.',
    icon: Cpu,
    skills: ['Unity', 'C#', 'Vuforia', 'XR Interaction Toolkit', 'AR', 'VR'],
  },
  {
    title: 'Frontend',
    description: 'Modern interfaces, polished product experiences, and responsive web applications.',
    icon: Code2,
    skills: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'TypeScript'],
  },
  {
    title: 'Backend',
    description: 'Reliable full-stack foundations for data-driven products and business solutions.',
    icon: Boxes,
    skills: ['Node.js', 'Supabase', 'REST APIs'],
  },
  {
    title: 'Tools',
    description: 'Design, development, and collaboration tools used across the product workflow.',
    icon: Sparkles,
    skills: ['Git', 'GitHub', 'Cursor', 'VS Code', 'Blender', 'Figma'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-t border-border px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 font-mono text-sm text-primary">04 / Skills &amp; Certification</p>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Skills &amp; Certification
          </h2>
        </Reveal>

        <Reveal delay={60}>
          <a
            href="https://www.credly.com/badges/f81eb56a-0cc6-4dc2-9d47-c249dddc05c0"
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-12 flex flex-col gap-6 rounded-[1.5rem] border border-[#E23150]/25 bg-gradient-to-br from-[#E23150]/[0.12] via-white/[0.03] to-transparent p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E23150]/45 sm:flex-row sm:items-center md:p-8"
          >
            <img
              src="/projects/unity-certified-badge.png"
              alt="Unity Certified Associate: Game Developer badge"
              width={312}
              height={352}
              loading="lazy"
              className="h-28 w-auto shrink-0 self-start drop-shadow-[0_10px_30px_rgba(226,49,80,0.25)] sm:self-center md:h-32"
            />
            <div className="flex-1">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-primary">
                <BadgeCheck className="size-4" />
                Verified certification
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                Unity Certified Associate: Game Developer
              </h3>
              <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">
                Issued by Unity Technologies. Covers end-to-end game production in Unity across programming and technical art: prototyping, debugging and gameplay scripting.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-foreground transition-colors group-hover:bg-white/[0.08] sm:self-center">
              Verify on Credly
              <ArrowUpRight className="size-4" />
            </span>
          </a>
        </Reveal>

        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {groups.map((group, i) => {
            const Icon = group.icon
            return (
              <Reveal key={group.title} delay={i * 90}>
                <div className="flex h-full flex-col rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                  <div className="inline-flex size-12 items-center justify-center rounded-2xl bg-[#E23150]/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">{group.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-foreground/80">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
