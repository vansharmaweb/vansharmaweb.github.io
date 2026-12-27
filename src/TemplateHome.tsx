import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'

type Work = {
  id: string
  name: string
  category: string
  description: string
  stack: string[]
  page: string
  url?: string
  source?: string
}
type Milestone = { when: string; title: string; copy: string }
type Props = {
  work: Work[]
  milestones: readonly Milestone[]
  socials: readonly (readonly [string, string])[]
  resume: string
  email: string
  base: string
}

const links = [
  ['skills', 'Skills'], ['work', 'My Work'], ['experience', 'Experience'], ['contact', 'Contact'],
] as const
const skills = [
  { name: 'C', use: 'Low-level programming', tint: '#c8d5ff', glyph: 'C' },
  { name: 'C++', use: 'Object-oriented programming', tint: '#d4c8fa', glyph: 'C++' },
  { name: 'JavaScript', use: 'Web interactions', tint: '#ffe28a', glyph: 'JS' },
  { name: 'TypeScript', use: 'Typed applications', tint: '#b8d9ff', glyph: 'TS' },
  { name: 'React', use: 'Interactive UIs', tint: '#a9e7fa', icon: <><ellipse cx="16" cy="16" rx="13" ry="5.5"/><ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="13" ry="5.5" transform="rotate(120 16 16)"/><circle cx="16" cy="16" r="1.5" fill="currentColor" stroke="none"/></> },
  { name: 'Next.js', use: 'Full-stack web apps', tint: '#e0d9ff', icon: <><circle cx="16" cy="16" r="12"/><path d="M11 22V10l14 16M21 10v8"/></> },
  { name: 'Node.js', use: 'APIs & services', tint: '#cbecad', icon: <><path d="m16 3 11 6.5v13L16 29 5 22.5v-13L16 3Z"/><path d="M13 13v6a2 2 0 0 1-4 0m13-5c-2.5-2.5-6.5-.5-4.5 1.5 1 1 4 0 4.5 2s-3 4-5.5 1.5"/></> },
  { name: 'Python', use: 'Scripts & backends', tint: '#ffdda8', icon: <><path d="M8 23H6a3 3 0 0 1-3-3v-7a3 3 0 0 1 3-3h10M8 10V7a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5a4 4 0 0 1-4 4h-8a4 4 0 0 0-4 4v5a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3m-8 0h10a3 3 0 0 0 3-3v-7a3 3 0 0 0-3-3h-2M13 7h.01M19 25h.01"/></> },
  { name: 'PostgreSQL', use: 'Relational data', tint: '#b9dafa', icon: <><ellipse cx="16" cy="7.5" rx="10" ry="4"/><path d="M6 7.5v17a10 4 0 0 0 20 0v-17M6 16a10 4 0 0 0 20 0"/></> },
  { name: 'ESP32 / IoT', use: 'Connected hardware', tint: '#ffcab9', icon: <><rect x="7" y="7" width="18" height="18" rx="3"/><path d="M11 3v4m5-4v4m5-4v4m-10 18v4m5-4v4m5-4v4M3 11h4m-4 5h4m-4 5h4m18-10h4m-4 5h4m-4 5h4m-13-9-3 4h6l-3 4"/></> },
  { name: 'Git / GitHub', use: 'Version control & collaboration', tint: '#ffc9ae', icon: <><path d="M9 11v10m3-2c6 0 10-2 10-7v-1"/><circle cx="9" cy="8" r="3"/><circle cx="9" cy="24" r="3"/><circle cx="22" cy="8" r="3"/></> },
  { name: 'Automation', use: 'Scripts & CI/CD workflows', tint: '#b9f0d7', icon: <><path d="M9 7h10a7 7 0 0 1 7 7m-3-2 3 3 3-3M23 25H13a7 7 0 0 1-7-7m-3 2 3-3 3 3m8-9-4 6h6l-4 5"/></> },
] as const
const wrap = 'mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-14'
const label = 'text-sm font-semibold tracking-[.14em] uppercase'
const heading = 'font-display text-[clamp(1.85rem,4.2vw,3.4rem)] leading-tight font-bold tracking-[.035em] uppercase'
const cta = 'template-cta relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-[3px] bg-[#2e355d] px-6 text-sm font-bold tracking-[.05em] text-white uppercase'
const textLink = 'inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-semibold hover:text-[#a63c2b] hover:underline hover:underline-offset-4'
const out = { target: '_blank', rel: 'noreferrer' }

const themes = [
  ['main', '', 'Main Portfolio'],
  ['classic', 'classic/index.html', 'Classic'],
  ['release-room', 'release-room/index.html', 'Release Room'],
] as const

export function PortfolioThemeNav({ base, current, linkClass }: { base: string; current?: string; linkClass: string }) {
  return <nav aria-label="Portfolio themes" className="flex flex-wrap gap-x-5">
    {themes.map(([id, path, name]) => <a key={id} href={`${base}${path}`} aria-current={id === current ? 'page' : undefined} className={`${linkClass} ${id === current ? 'underline underline-offset-4' : ''}`}>{name}</a>)}
  </nav>
}

function SkillsSection() {
  return <section id="skills" aria-labelledby="skills-heading" className="border-y border-[#42486d] bg-[#252a49] text-[#faf8f3]">
    <div className={`${wrap} py-12 sm:py-16`}>
      <div className="flex items-end justify-between gap-8">
        <div>
          <p className={`${label} flex items-center gap-2 text-[#ffcab9]`}><span aria-hidden="true" className="size-2 rounded-full bg-current"/> My toolkit</p>
          <h2 id="skills-heading" className={`${heading} mt-3`}>I’m good at this<span className="text-[#ffcab9]">.</span></h2>
          <p className="mt-3 max-w-[50ch] text-base leading-relaxed text-[#e3e6f6]">The tools I reach for to build interfaces, run backends, and connect hardware to the web.</p>
        </div>
        <svg aria-hidden="true" viewBox="0 0 252 112" fill="none" className="hidden w-64 shrink-0 md:block">
          <g stroke="#858eb7" strokeWidth="1.2"><path d="M0 56h98m53 0h96M20 22h50l24 22h13m38 24h18l24 22h46M36 90h34l24-22h13m38-24h18l24-22h32"/><circle cx="126" cy="56" r="35" strokeDasharray="2 4"/><circle cx="20" cy="22" r="3"/><circle cx="36" cy="90" r="3"/><circle cx="219" cy="22" r="3"/><circle cx="233" cy="90" r="3"/><circle cx="247" cy="56" r="3"/></g>
          <circle cx="126" cy="56" r="24" fill="#ffcab9"/>
          <path d="m120 50-6 6 6 6m12-12 6 6-6 6m-4-14-4 16" stroke="#252a49" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <ul className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 xl:grid-cols-6">
        {skills.map(skill => <li key={skill.name} className="group relative min-w-0 rounded-lg border border-[#51597e] bg-[#303657] p-3 hover:border-[#aab3dd] hover:bg-[#373e63] motion-safe:transition-[background-color,border-color,transform] motion-safe:duration-200 motion-safe:hover:-translate-y-1 sm:p-4">
          <div className="flex items-start justify-between gap-2">
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-md text-[#252a49] motion-safe:transition-transform motion-safe:group-hover:rotate-6 sm:size-12" style={{ backgroundColor: skill.tint }}>
              {'glyph' in skill ? <span className="font-mono text-lg font-medium">{skill.glyph}</span> : <svg viewBox="0 0 32 32" className="size-6 sm:size-7" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{skill.icon}</svg>}
            </span>
            <span aria-hidden="true" className="mt-1 size-1.5 rounded-full" style={{ backgroundColor: skill.tint }}/>
          </div>
          <p className="mt-3 font-display text-base leading-tight font-bold sm:text-lg">{skill.name}</p>
          <p className="mt-1 text-sm leading-snug text-[#e3e6f6]">{skill.use}</p>
        </li>)}
      </ul>
    </div>
  </section>
}

function SmallIcon({ name }: { name: string }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {name === 'GitHub' ? <path d="M9 19c-4 1.3-4-2.1-5-2.5M15 21v-3.6c0-1 .1-1.5-.5-2 3-.3 5-1.5 5-5 0-1-.3-1.7-1-2.4.1-.5.3-1.4-.1-2.5 0 0-.8-.3-2.6.9a10 10 0 0 0-7.6 0c-1.8-1.2-2.6-.9-2.6-.9-.4 1.1-.2 2-.1 2.5-.7.7-1 1.4-1 2.4 0 3.5 2 4.7 5 5-.6.5-.5 1.2-.5 2V21"/> :
    name === 'LinkedIn' ? <><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10v7m0-10v.1m4 9.9v-7m0 2a2.5 2.5 0 0 1 5 0v5"/></> :
    name === 'Instagram' ? <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></> :
    name === 'X' ? <path d="m4 4 12 16h4L8 4zm16 0L4 20"/> :
    name === 'Buy Me a Coffee' ? <path d="M5 7h14l-1 4H6L5 7Zm2 4 1.5 10h7L17 11M8 7l1-3h6l1 3"/> :
    <path d="M6 18 18 6M8 6h10v10"/>}
  </svg>
}

const stops = [
  { x: 390, narrowX: 106, y: 250, art: 'M15 4h18a4 4 0 0 1 4 4v32a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm3 6h12m-8 28h4m-8-15 4 4 8-8' },
  { x: 270, narrowX: 73, y: 625, art: 'M5 8h38v30H5zM5 15h38m-27 8-5 4 5 4m16-8 5 4-5 4m-6-10-4 12' },
  { x: 445, narrowX: 110, y: 955, art: 'M24 5h9a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5H18a5 5 0 0 0-5 5v4H9a5 5 0 0 1-5-5V18a5 5 0 0 1 5-5h15m0 30h-9a5 5 0 0 1-5-5v-5m14 10h9a5 5 0 0 0 5-5v-8h1a5 5 0 0 0 5-5v-8a5 5 0 0 0-5-5h-1M24 35h14M27 11h.01M20 37h.01' },
  { x: 240, narrowX: 68, y: 1370, art: 'm3 17 21-10 21 10-21 10L3 17Zm7 4v13q14 10 28 0V21m7-4v18' },
] as const

// Each segment ends at a milestone so the reveal and the drawn line share the same timing.
const timelineRoutes = {
  wide: [
    'M240 0C240 92 390 139 390 250',
    'M390 250C390 365 65 362 65 490C65 601 169 600 270 625',
    'M270 625C315 643 220 675 220 748C220 842 445 882 445 955',
    'M445 955C337 1065 64 1131 63 1020C62 937 165 965 203 1060C244 1162 243 1266 240 1370',
    'M240 1370C239 1445 240 1516 240 1600',
  ],
  narrow: [
    'M61 0C61 113 106 153 106 250',
    'M106 250C106 374 39 394 39 504C39 570 50 594 73 625',
    'M73 625C88 645 44 680 44 754C44 842 110 890 110 955',
    'M110 955C91 1062 29 1121 29 1043C29 995 57 1007 63 1092C70 1188 68 1291 68 1370',
    'M68 1370V1600',
  ],
} as const

const clamp = (value: number) => Math.min(1, Math.max(0, value))

function Timeline({ milestones }: { milestones: readonly Milestone[] }) {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const container = root.current
    if (!container) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const lists = Array.from(container.querySelectorAll<HTMLElement>('li'))
    const routes = Array.from(container.querySelectorAll('svg[data-route]'))
    let segments: { path: SVGPathElement; start: number; length: number }[] = []
    let total = 0
    let frame = 0
    let previousTime = 0
    let progress = 0
    let target = 0

    function measureRoute() {
      const visible = routes.find(route => getComputedStyle(route).display !== 'none')
      total = 0
      segments = Array.from(visible?.querySelectorAll('path') ?? [], path => {
        const length = path.getTotalLength()
        const start = total
        total += length
        return { path, start, length }
      })
    }

    function paint() {
      const distance = progress * total
      segments.forEach(({ path, start, length }, index) => {
        const part = clamp((distance - start) / length)
        path.style.strokeDashoffset = String(1 - part)
        path.style.visibility = part > 0 ? 'visible' : 'hidden'
        const item = lists[index]
        if (item) {
          const reached = part >= .999 ? 'true' : 'false'
          if (item.dataset.reached !== reached) item.dataset.reached = reached
        }
      })
    }

    function scrub(time: number) {
      const delta = previousTime ? Math.min(70, time - previousTime) : 16
      previousTime = time
      const { top, height } = container!.getBoundingClientRect()
      target = motion.matches ? 1 : clamp((window.innerHeight * .73 - top) / height)
      progress = motion.matches || Math.abs(target - progress) < .001
        ? target
        : progress + (target - progress) * (1 - Math.exp(-delta / 130))
      paint()
      frame = progress === target ? 0 : requestAnimationFrame(scrub)
      if (!frame) previousTime = 0
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(scrub)
    }

    function resize() {
      measureRoute()
      schedule()
    }

    measureRoute()
    const { top, height } = container.getBoundingClientRect()
    progress = motion.matches ? 1 : clamp((window.innerHeight * .73 - top) / height)
    paint()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    motion.addEventListener('change', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      motion.removeEventListener('change', schedule)
    }
  }, [])
  return <div ref={root} className="relative mx-auto h-[1460px] max-w-[920px] sm:h-[1530px] lg:h-[1650px]">
    {(['wide', 'narrow'] as const).map(mode => <svg key={mode} data-route={mode} aria-hidden="true" viewBox="0 0 1000 1600" preserveAspectRatio="none" className={`pointer-events-none absolute inset-0 h-full w-full ${mode === 'wide' ? 'hidden md:block' : 'md:hidden'}`}>
      {timelineRoutes[mode].map(d => <path key={d} d={d} pathLength="1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="1" vectorEffect="non-scaling-stroke"/>)}
    </svg>)}
    <ol>
      {milestones.map((item, index) => {
        const stop = stops[index]
        if (!stop) return null
        return <li key={item.when} className="group absolute right-0 left-(--narrow-x) md:left-(--wide-x)" style={{ '--narrow-x': `${stop.narrowX / 10}%`, '--wide-x': `${stop.x / 10}%`, top: `${stop.y / 16}%` } as React.CSSProperties}>
          <div className="absolute -top-px left-0 z-10 grid size-6 -translate-1/2 place-items-center sm:size-8" aria-hidden="true">
            <span className="size-full rounded-full border-[3px] border-white bg-[#2e355d] motion-safe:group-data-[reached=false]:opacity-0 motion-safe:group-data-[reached=true]:animate-timeline-pop"/>
          </div>
          <div className="absolute right-0 bottom-0 left-0 motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:group-data-[reached=false]:translate-y-2 motion-safe:group-data-[reached=false]:opacity-0">
            <div className="grid items-end gap-2 pb-3 pl-5 sm:grid-cols-[1fr_auto] sm:gap-5 sm:pb-5 sm:pl-8">
              <svg aria-hidden="true" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="size-9 sm:order-2 sm:size-16 lg:size-20"><path d={stop.art}/></svg>
              <div>
                <h3 className="font-display text-xl leading-tight font-bold sm:text-3xl">{item.title}</h3>
                <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-[#48506e] sm:text-base">{item.copy}</p>
              </div>
            </div>
            <div aria-hidden="true" className="h-px w-full bg-current"/>
          </div>
          <p className={`${label} absolute top-0 left-5 pt-2 font-mono sm:left-8 sm:pt-3 motion-safe:transition-opacity motion-safe:duration-300 motion-safe:group-data-[reached=false]:opacity-0`}>{item.when}</p>
        </li>
      })}
    </ol>
  </div>
}

function ContactDraft({ email }: { email: string }) {
  const [prepared, setPrepared] = useState(false)
  const field = 'min-h-12 w-full rounded-[3px] border border-[#b5b8c4] bg-white px-3 py-2.5 text-[15px] outline-offset-2'
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const subject = encodeURIComponent(String(data.get('subject')))
    const body = encodeURIComponent(`${data.get('message')}\n\n${data.get('name')}\n${data.get('email')}`)
    window.location.href = `${email}?subject=${subject}&body=${body}`
    setPrepared(true)
  }
  return <form onSubmit={submit} className="grid min-w-0 gap-4 rounded-[3px] border border-[#e4e1d8] bg-white p-5 sm:grid-cols-2 sm:p-8">
    <label className="grid gap-1.5 text-sm font-semibold">Name<input required name="name" autoComplete="name" maxLength={80} className={field} placeholder="Your name"/></label>
    <label className="grid gap-1.5 text-sm font-semibold">Email<input required type="email" name="email" autoComplete="email" maxLength={150} className={field} placeholder="you@example.com"/></label>
    <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Subject<input required name="subject" maxLength={100} className={field} placeholder="A project, an opportunity, or a weird idea"/></label>
    <label className="grid gap-1.5 text-sm font-semibold sm:col-span-2">Message<textarea required name="message" rows={4} maxLength={800} className={`${field} resize-y`} placeholder="Tell me what you have in mind."/></label>
    <div className="flex flex-wrap items-center justify-between gap-3 sm:col-span-2"><p className="max-w-[30ch] text-sm text-[#48506e]" role="status">{prepared ? 'Draft requested. If nothing opened, use the direct email link.' : 'Opens a draft in your email app. Nothing is sent or saved here.'}</p><button className={cta} type="submit"><span>Open email draft</span></button></div>
  </form>
}

export default function TemplateHome({ work, milestones, socials, resume, email, base }: Props) {
  return <div className="bg-[#f5f3ef] text-[#2e355d]">
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-white focus:p-3">Skip to content</a>
    <header className="bg-[#f5f3ef]">
      <nav aria-label="Portfolio" className="mx-auto flex min-h-[78px] w-full max-w-[1740px] flex-wrap items-center justify-between gap-x-5 px-6 sm:px-10 lg:px-[7vw]">
        <a href={base} aria-label="Vansh Sharma home" className="flex min-h-11 items-center font-mono text-[39px] leading-none font-medium tracking-[-.12em]">vs</a>
        <div className="flex flex-wrap gap-x-4 sm:gap-x-8">
          {links.map(([id, name]) => <a className={`${textLink} tracking-[.10em] sm:tracking-[.15em]`} key={id} href={`#${id}`}>{name}</a>)}
          <a className={`${textLink} tracking-[.10em] sm:tracking-[.15em]`} href={`${base}blog/`}>Blog</a>
        </div>
      </nav>
    </header>
    <aside aria-label="Social links" className="fixed bottom-0 left-1.5 z-10 hidden w-11 flex-col items-center gap-1 lg:flex">
      {socials.map(([name, url]) => <a key={name} href={url} aria-label={name} {...out} className="grid size-11 place-items-center rounded-full bg-[#f5f3ef] hover:text-[#a63c2b] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5"><SmallIcon name={name}/></a>)}
      <span aria-hidden="true" className="mt-2 h-16 w-px bg-current"/>
    </aside>
    <main id="main">
      <section id="intro" className="mx-auto grid min-h-[min(650px,calc(100svh-78px))] w-full max-w-[1120px] items-center px-6 py-14 sm:px-10 md:min-h-[calc(100svh-78px)] md:w-[78%] md:grid-cols-[1fr_1fr] md:px-0 lg:w-[55%]">
        <div className="min-w-0">
          <p className="font-display text-5xl leading-none text-[#b64029] sm:text-6xl motion-safe:animate-template-entry" aria-hidden="true">Hi<span className="inline-block origin-bottom-left motion-safe:animate-template-wave">!</span></p>
          <h1 className="mt-7 font-display text-[clamp(1.65rem,3vw,2.95rem)] leading-tight tracking-[.035em] motion-safe:animate-template-entry motion-safe:[animation-delay:110ms]"><span className="text-[#a63c2b]">I’m </span><strong className="font-bold">Vansh Sharma.</strong></h1>
          <p className="mt-2 font-display text-[clamp(1.2rem,2vw,1.75rem)] tracking-[.035em] text-[#a63c2b] motion-safe:animate-template-entry motion-safe:[animation-delay:180ms]">I turn “how does that work?” into code.</p>
          <p className="mt-6 max-w-[42ch] text-[16px] leading-relaxed tracking-[.04em] text-[#48506e] motion-safe:animate-template-entry motion-safe:[animation-delay:240ms]">I’m a full-stack developer and CS student in Kanpur, India. I build across the stack, from campus communities to GPS tracking and offline emergency communication.</p>
          <div className="mt-7 flex flex-wrap items-center gap-4 motion-safe:animate-template-entry motion-safe:[animation-delay:300ms]"><a className={`${cta} min-w-48`} href="#contact"><span>Get in touch</span></a><a href={resume} {...out} className={textLink}>Résumé <SmallIcon name="External"/></a></div>
        </div>
      </section>
      <SkillsSection/>
      <section id="work" className={`${wrap} py-13 sm:py-18`}>
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1"><h2 className={heading}>Things I worked on.</h2><a href={`${base}work/`} className={textLink}>Project index <SmallIcon name="External"/></a></div>
        <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {work.map((project, index) => <article key={project.id} className="template-rise flex min-w-0 flex-col rounded-[4px] border border-[#e4e1d8] bg-white p-5 motion-safe:transition-shadow hover:shadow-[0_12px_30px_#2e355d14] sm:p-6">
            <p className={`${label} text-[#a63c2b]`}>{String(index + 1).padStart(2, '0')} / {project.category}</p>
            <h3 className="mt-3 break-words font-display text-2xl leading-tight font-bold"><a href={project.page} className="hover:text-[#a63c2b] hover:underline">{project.name}</a></h3>
            <p className="mt-3 text-[15px] leading-relaxed text-[#48506e]">{project.description}</p>
            <ul aria-label="Technology" className="mb-4 mt-4 flex flex-wrap gap-2">{project.stack.map(tech => <li className="rounded-sm bg-[#f1efe9] px-2 py-1 text-xs font-medium text-[#394164]" key={tech}>{tech}</li>)}</ul>
            <div className="mt-auto flex flex-wrap gap-x-4 border-t border-[#e8e5dd] pt-1.5">
              <a href={project.page} className={textLink}>Read more <SmallIcon name="External"/></a>
              {project.url && <a href={project.url} {...out} className={textLink}>Visit project</a>}
              {project.source && <a href={project.source} {...out} className={textLink}>Source</a>}
            </div>
          </article>)}
          <article className="template-rise flex min-w-0 flex-col rounded-[4px] border border-dashed border-[#b9b6a9] bg-[#eeece5] p-5 sm:p-6"><p className={`${label} text-[#a63c2b]`}>06 / In the works</p><h3 className="mt-3 font-display text-2xl font-bold">Unreleased.</h3><p className="my-3 text-[15px] leading-relaxed text-[#48506e]">A few ideas are still on the workbench. For once, the missing screenshots are intentional.</p><a href={`${base}unreleased/`} className={`${textLink} mt-auto`}>Open the notebook <SmallIcon name="External"/></a></article>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-6"><a href={`${base}field-notes/`} className={textLink}>Read the field notes <SmallIcon name="External"/></a><a href={`${base}vajranet-offline/`} className={textLink}>Check on the VajraNet backend <SmallIcon name="External"/></a></div>
      </section>
      <section id="experience" className="border-y border-[#e0dfd9] bg-white bg-[linear-gradient(#dedfe6_1px,transparent_1px),linear-gradient(90deg,#dedfe6_1px,transparent_1px)] bg-size-[50px_50px]">
        <div className={wrap}>
          <h2 className={`${heading} pt-13 pb-8 text-center sm:pt-18 sm:pb-10`}>How I got here.</h2>
          <Timeline milestones={milestones}/>
          <div className="flex justify-center pt-5 pb-10"><a href={`${base}about/`} className={`${textLink} bg-white px-3`}>More about me & the Notepad demo <SmallIcon name="External"/></a></div>
        </div>
      </section>
      <section id="contact" className={`${wrap} py-13 sm:py-18`}>
        <h2 className={heading}>Contact me.</h2>
        <div className="mt-6 grid gap-7 md:grid-cols-[.7fr_1.3fr] md:gap-10">
          <div><p className="max-w-[34ch] text-base leading-relaxed text-[#48506e]">Want to build something, talk through an idea, or tell me there’s a better way to deploy a backend? I’d love to hear from you.</p><a href={email} className={`${textLink} mt-3 break-all`}>{email.replace(/^mailto:/, '')} <SmallIcon name="External"/></a>
            <div className="mt-4 flex flex-wrap gap-2">{socials.map(([name, url]) => {
              const coffee = name === 'Buy Me a Coffee'
              return <a href={url} key={name} {...out} aria-label={name} className={coffee ? `${textLink} border border-[#d7d6d0] px-3` : 'grid size-11 place-items-center rounded-full border border-[#d7d6d0] hover:text-[#a63c2b]'}><SmallIcon name={name}/>{coffee && name}</a>
            })}</div>
          </div>
          <ContactDraft email={email}/>
        </div>
      </section>
    </main>
    <footer className="border-t border-[#dedad2] bg-white">
      <div className={`${wrap} flex flex-wrap items-center justify-between gap-x-5 gap-y-1 py-3 text-sm text-[#48506e]`}>
        <p>© {new Date().getFullYear()} Vansh Sharma · Layout inspired by <a className="underline underline-offset-4" href="https://www.tim-gesemann.dev/" {...out}>Tim Gesemann</a></p>
        <div className="flex flex-wrap gap-x-5"><PortfolioThemeNav base={base} current="main" linkClass={textLink}/><a className={textLink} href={`${base}privacy/`}>Privacy</a><a className={textLink} href={resume} {...out}>Résumé</a><a className={`${textLink} font-mono text-[#48506e] hover:text-[#a63c2b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a63c2b]`} href="https://vanshvault.pages.dev/" aria-label="Psst… visit Vansh’s vault">Psst…</a></div>
      </div>
    </footer>
  </div>
}
