import { ArrowUpRight, Globe, Layers3, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'

type WebProject = {
  title: string
  result: string
  description: string
  tech: string[]
  demo: string | null
  image: string | null
  icon: typeof Globe
  accent: string
}

const projects: WebProject[] = [
  {
    title: 'Patel Yarn House',
    result: 'Client project',
    description:
      'Complete e-commerce platform with admin dashboard, Razorpay integration and product management for a growing textile business.',
    tech: ['React', 'Node.js', 'Supabase', 'Razorpay'],
    demo: 'https://patelyarnhouse.com',
    image: '/projects/web-patel.jpg',
    icon: Globe,
    accent: 'from-[#E23150]/20 to-[#F59E0B]/10',
  },
  {
    title: 'Jain Metals',
    result: 'Client project',
    description:
      'Responsive e-commerce website for a brass handicrafts business with clear product browsing and conversion-focused interactions.',
    tech: ['React', 'Node.js', 'Supabase'],
    demo: 'https://jainmetals.co.in',
    image: '/projects/web-jain.jpg',
    icon: Layers3,
    accent: 'from-[#38BDF8]/20 to-[#4F46E5]/10',
  },
  {
    title: 'Victory Aluminium',
    result: 'Client project',
    description:
      'Modern responsive landing page designed to present the brand clearly and encourage customer enquiries.',
    tech: ['React', 'Next.js', 'Tailwind CSS'],
    demo: null,
    image: null,
    icon: Sparkles,
    accent: 'from-[#7C4DFF]/20 to-[#EC4899]/10',
  },
]

export function WebProjects() {
  return (
    <section id="web-development" className="scroll-mt-24 border-t border-border px-6 py-24 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-3 font-mono text-sm text-primary">03 / Web Development</p>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Web Development
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <Reveal as="article" key={project.title} delay={i * 90}>
                <div className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.06] via-white/[0.03] to-transparent shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E23150]/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
                  <div className={`relative aspect-[16/10] overflow-hidden border-b border-white/10 bg-gradient-to-br ${project.accent}`}>
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={`${project.title} homepage`}
                        loading="lazy"
                        className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex size-full items-center justify-center">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_60%)]" />
                        <span className="relative inline-flex size-14 items-center justify-center rounded-2xl bg-black/20 text-white">
                          <Icon className="size-6" />
                        </span>
                      </div>
                    )}
                    <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/55 px-2.5 py-1 text-[10px] uppercase tracking-[0.25em] text-white/90 backdrop-blur">
                      {project.result}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">{project.title}</h3>
                    <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">{project.description}</p>

                    <ul className="mt-5 flex flex-wrap gap-2">
                      {project.tech.map((tech) => (
                        <li key={tech} className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-foreground/80">
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {project.demo && (
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-white/[0.08]"
                      >
                        <ArrowUpRight className="size-4" />
                        Visit Website
                      </a>
                    </div>
                    )}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
