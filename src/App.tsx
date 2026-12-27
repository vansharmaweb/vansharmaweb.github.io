import { lazy, Suspense, useEffect, useId, useRef, useState, type PointerEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { pages, pageTitle } from './pages'
import TemplateHome, { PortfolioThemeNav } from './TemplateHome'
import NotFound, { type ErrorTheme } from './NotFound'
import './styles.css'

const Concepts = lazy(() => import('./Concepts'))
const base = import.meta.env.BASE_URL
const href = (path = '') => `${base}${path ? `${path}/` : ''}`
const projectAnchors = {
  campus: 'campusconfessions',
  gatigo: 'gatigo',
  vajra: 'vajranet',
  gitgrind: 'gitgrind',
  portgen: 'portfolio-generator',
} as const
const projectHref = (id: keyof typeof projectAnchors) => `${href('work')}#${projectAnchors[id]}`
const noteHref = (id: string) => `${href('field-notes')}#note-${id}`
const resume = `${base}Vansh-Sharma.pdf`
const email = 'mailto:vansharmaweb@gmail.com'
const github = 'https://github.com/vansharmaweb'
const linkedin = 'https://www.linkedin.com/in/vansharmaweb/'
const external = { target: '_blank', rel: 'noreferrer' }
const socials = [
  ['GitHub', github],
  ['LinkedIn', linkedin],
  ['X', 'https://x.com/vansharmaweb'],
  ['Instagram', 'https://instagram.com/vansharmaweb'],
  ['Buy Me a Coffee', 'https://buymeacoffee.com/vansharmaweb'],
] as const

type Project = {
  id: keyof typeof projectAnchors
  name: string
  category: string
  status: string
  headline: string
  description: string
  notes: string
  stack: string[]
  url?: string
  source?: string
  palette: [string, string, string]
}

const projects: Project[] = [
  {
    id: 'campus', name: 'CampusConfessions', category: 'Social platform', status: 'Live',
    headline: 'A place to speak freely on campus.',
    description: 'An anonymous campus community where students can publish text and voice posts, run polls, and react to each other’s stories.',
    notes: 'The progressive web app pairs push notifications with AI-assisted moderation and an admin backend.',
    stack: ['Flask', 'MySQL', 'Firebase FCM', 'AI moderation'], url: 'https://campusconfessions.in',
    palette: ['#f5a9be', '#431d36', '#ffdae4'],
  },
  {
    id: 'gatigo', name: 'GatiGo', category: 'Mobility / IoT', status: 'Live site',
    headline: 'A clearer picture of the daily commute.',
    description: 'A multimodal public transit platform with live vehicle tracking, estimated arrivals, QR tickets, and the ability to compare transport options.',
    notes: 'Operators can monitor vehicles and manage fleets and routes. ESP32 devices supply GPS telemetry; Socket.IO delivers live updates to the interface.',
    stack: ['ESP32', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'Next.js'],
    url: 'https://gatigo.onrender.com', source: 'https://github.com/bitsbynilesh/GatiGo',
    palette: ['#d7e6a7', '#223b23', '#f1f8d3'],
  },
  {
    id: 'vajra', name: 'VajraNet', category: 'Offline communication', status: 'MVP',
    headline: 'Stay in touch when the network goes down.',
    description: 'An emergency communications project designed to bring citizens, government teams, and NGOs and other private organizations into one system.',
    notes: 'The Android MVP uses Google’s Nearby Connections API for direct device discovery and messaging. The competition demo also included a hosted SOS flow. Multi-hop relaying is a longer-term goal, not part of the MVP.',
    stack: ['Kotlin', 'Jetpack Compose', 'MVVM', 'Nearby Connections'],
    url: 'https://vajranet.vercel.app', source: 'https://github.com/VajraNet',
    palette: ['#c4bafa', '#33244c', '#eae2ff'],
  },
  {
    id: 'gitgrind', name: 'GitGrind', category: 'Developer tools', status: 'In progress',
    headline: 'Make a habit of showing up.',
    description: 'A developer habit tracker that turns GitHub activity into contribution patterns, commit history, and coding streaks.',
    notes: 'The focus is consistency: making it easier to see when you’re showing up, not just how much code you’ve written.',
    stack: ['Python', 'GitHub API', 'Data visualization'], source: 'https://github.com/GitGrindHQ/gitgrind',
    palette: ['#b3befb', '#242653', '#e2e7ff'],
  },
  {
    id: 'portgen', name: 'Portfolio Generator', category: 'AI-powered web tool', status: 'Built',
    headline: 'From a short form to a site you can ship.',
    description: 'Enter your details, skills, and projects to generate a styled, responsive portfolio you can deploy.',
    notes: 'The project combines structured inputs and templates with AI to get from a blank page to a finished site.',
    stack: ['Python', 'Templating', 'AI'],
    url: 'https://portgen.vanshonweb.workers.dev/', source: 'https://github.com/vansharmaweb/Portfolio-Generator',
    palette: ['#facb9b', '#59321f', '#ffedda'],
  },
]

const fieldNotes = [
  {
    id: 'gatigo',
    kicker: 'GatiGo / Software lead',
    title: 'Ten hours to make it move.',
    intro: 'The hardware worked. The website existed. The two had not been introduced. Ten hours before the presentation, that became my job.',
    steps: [
      { label: 'The starting point', tag: '10 hours to go', copy: 'I had a working GPS device and a static site. I needed to turn that starting point into a real app that could show the device’s location as it changed.' },
      { label: 'Connecting the pieces', tag: 'Overnight build', copy: 'I built the frontend, backend, and database, connected the ESP32 telemetry, and deployed the app. I used AI to speed up parts of the work and owned the software integration end to end.' },
      { label: 'The presentation', tag: 'Live GPS', copy: 'By the presentation, the deployed app was showing the ESP32’s location live. I had never been happier to see a dot move. Our team went on to win prize money for GatiGo.' },
    ],
  },
  {
    id: 'vajra',
    kicker: 'VajraNet / Competition finalist',
    title: 'The demo before the demo.',
    intro: 'Two days before round one, the competition build was working. The day before we presented, I sent one last test SOS. It never reached the hosted backend.',
    steps: [
      { label: 'Round one', tag: 'The last test', copy: 'The backend had hit its free-tier limit. I panicked for a second, then redeployed it in time for our first round.' },
      { label: 'Round two', tag: 'Back again', copy: 'The hosting limit came back for an encore. I redeployed the backend, and our team advanced to the finals.' },
      { label: 'The finale', tag: 'One more redeploy', copy: 'The finale ran all day, and the backend needed one more redeploy before it started. Legend has it the backend still needs a shift.' },
    ],
  },
] as const

const parts = [
  { name: 'ESP32', job: 'Sent live GPS coordinates to GatiGo. This part was already working before the all-nighter.' },
  { name: 'Socket.IO', job: 'Pushed those coordinates to the map. Made the dot move. The dot was the presentation.' },
  { name: 'Nearby Connections', job: 'Lets nearby Android phones discover and message each other in VajraNet. No Wi-Fi password swaps required.' },
] as const

const profile = [
  ['Current chapter', 'Second-year CS Engineering · AI & ML'],
  ['Default setting', '“Let me see how this works.”'],
  ['Two modes', 'Laptop open / Eyes closed'],
] as const

const milestones = [
  { when: 'Grades 7–8', title: 'Engineering crossed my mind.', copy: 'I’d already spent hours exploring phones and smartwatches. Computer science at school gave me a first glimpse of what was happening behind the screen.' },
  { when: 'Grade 10', title: 'It started in Notepad.', copy: 'Our HTML assignment was simple: make an About Me page with a form. I wrote it in Notepad, opened it in the browser, and couldn’t get over how those lines turned into a colorful page.' },
  { when: 'Grades 11–12', title: 'Python made it stick.', copy: 'Learning Python made programming something I wanted to keep doing. That’s when I knew I wanted to study computer science.' },
  { when: 'Now', title: 'Still figuring out how things work.', copy: 'I’m in my second year of Computer Science Engineering with an AI & ML specialization at PSIT Kanpur, and I’m having a great time building and learning.' },
] as const

const mono = 'font-mono text-sm uppercase tracking-[.09em]'
const wrapper = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-16'
const pill = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 text-sm font-semibold motion-safe:transition-colors'
const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-medium hover:text-roseprint hover:underline hover:underline-offset-4'
const number = (index: number) => String(index + 1).padStart(2, '0')

function Arrow({ direction = 'up', size = 17 }: { direction?: 'up' | 'right' | 'down'; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={direction === 'right' ? 'M4 12h15m-6-6 6 6-6 6' : direction === 'down' ? 'M12 4v15m-6-6 6 6 6-6' : 'M6 18 18 6M8 6h10v10'}/>
  </svg>
}

function Header({ route }: { route: string }) {
  const links = [['work', 'Projects'], ['field-notes', 'Field Notes'], ['blog', 'Blog'], ['about', 'About'], ['unreleased', 'Unreleased'], ['contact', 'Contact']] as const
  return <header className="border-b border-rule bg-room">
    <nav aria-label="Portfolio" className={`${wrapper} flex min-h-[68px] flex-wrap items-center justify-between gap-x-5`}>
      <a href={href()} aria-current={route === '' ? 'page' : undefined} className="flex min-h-11 items-center gap-3 font-display font-bold">
        <span className="grid size-9 place-items-center rounded-md bg-roseprint font-mono text-sm text-room">VS</span>
        Vansh Sharma
      </a>
      <div className="flex flex-wrap gap-x-4 text-soft sm:gap-x-6">
        {links.map(([path, label]) => <a key={path} className={`${textLink} ${route === path ? 'text-roseprint underline underline-offset-4' : ''}`} href={route || path === 'blog' ? href(path) : `#${path}`} aria-current={route === path ? 'page' : undefined}>{label}</a>)}
      </div>
    </nav>
  </header>
}

function Artwork({ project, cover = false, wide = false }: { project: Project; cover?: boolean; wide?: boolean }) {
  const grid = useId()
  const [paper, ink, highlight] = project.palette
  return <svg role="img" aria-label={`${project.name} ${cover ? 'cover' : 'project'} illustration`} viewBox={wide ? '0 93 620 264' : '0 0 620 450'} className="block h-auto w-full" style={{ backgroundColor: paper, color: ink }}>
    <defs><pattern id={grid} width="31" height="31" patternUnits="userSpaceOnUse"><path d="M0 31V0h31" fill="none" stroke="currentColor" strokeOpacity=".23"/></pattern></defs>
    <path d="M0 0h620v450H0z" fill={`url(#${grid})`}/>
    <g fill="none" stroke="currentColor">
      <path d="M310 40v365M115 225h390" opacity=".38"/>
      <circle cx="310" cy="225" r="163" strokeDasharray="3 6"/>
      <circle cx="310" cy="225" r="128" opacity=".7"/>
      <path d="M21 70V54h16m546 0h16v16M21 378v16h16m546 0h16v-16"/>
    </g>
    <g className="origin-center motion-safe:animate-print-in">
      {project.id === 'campus' && <g transform="translate(26 -6)">
        <path d="M210 126h192a26 26 0 0 1 26 26v117a26 26 0 0 1-26 26h-46l-52 42v-42h-94a26 26 0 0 1-26-26V152a26 26 0 0 1 26-26Z" fill="currentColor"/>
        <path d="M165 112h194a26 26 0 0 1 26 26v117a26 26 0 0 1-26 26H222l-52 42v-42h-5a26 26 0 0 1-26-26V138a26 26 0 0 1 26-26Z" fill={highlight} stroke="currentColor" strokeWidth="3"/>
        {[215, 261, 307].map(x => <circle key={x} cx={x} cy="197" r="10" fill="currentColor"/>)}
      </g>}
      {project.id === 'gatigo' && <g stroke="currentColor" strokeWidth="3">
        <path d="M147 303h80l51-62h86l54-111h52" fill="none" strokeWidth="6" strokeLinejoin="round" pathLength="1" className="motion-safe:animate-route-draw motion-safe:[stroke-dasharray:1]"/>
        <path d="M150 152h72l35 48h80l52 101h81" fill="none" strokeDasharray="7 8"/>
        {[[147,303], [227,303], [278,241], [364,241], [418,130], [470,130], [150,152], [470,301]].map(([x,y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="10" fill={highlight}/>)}
        <g className="origin-[364px_241px] motion-safe:animate-signal"><circle cx="364" cy="241" r="30" fill="none"/></g>
        <circle cx="364" cy="241" r="4" fill="currentColor"/>
      </g>}
      {project.id === 'vajra' && <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <rect x="144" y="145" width="85" height="164" rx="13" fill={highlight}/>
        <rect x="391" y="145" width="85" height="164" rx="13" fill={highlight}/>
        <path d="M173 166h26m221 0h26M178 287h16m231 0h16M254 221a79 79 0 0 1 112 0m-94 18a54 54 0 0 1 76 0m-57 18a27 27 0 0 1 38 0"/>
        <circle cx="310" cy="274" r="5" fill="currentColor"/>
      </g>}
      {project.id === 'gitgrind' && <g transform="translate(162 122)">
        {Array.from({ length: 40 }, (_, i) => <rect key={i} x={(i % 8) * 38} y={Math.floor(i / 8) * 43} width="31" height="31" rx="4" fill="currentColor" fillOpacity={[.24, .45, .7, 1][(i * 7 + Math.floor(i / 5)) % 4]}/>)}
      </g>}
      {project.id === 'portgen' && <g stroke="currentColor" strokeWidth="4" strokeLinejoin="round">
        <rect x="158" y="120" width="304" height="211" rx="15" fill={highlight}/>
        <path d="M158 163h304m-185 32-33 34 33 34m66-68 33 34-33 34m-22-78-22 90" fill="none"/>
      </g>}
    </g>
    {!wide && <g fill="currentColor" fontFamily="DM Mono, monospace" fontSize="18"><text x="22" y="34">{cover ? 'VS / VOL. 01' : `VS / ${number(projects.indexOf(project))}`}</text><text x="598" y="425" textAnchor="end">{cover ? 'COVER STUDY / 01' : 'PROJECT STUDY'}</text></g>}
  </svg>
}

function Hero() {
  const cover = useRef<HTMLDivElement>(null)
  function moveCover(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !cover.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    cover.current.style.setProperty('--foil-x', `${(x + .5) * 100}%`)
    cover.current.style.setProperty('--foil-y', `${(y + .5) * 100}%`)
    cover.current.style.setProperty('--tilt-x', `${-y * 9}deg`)
    cover.current.style.setProperty('--tilt-y', `${x * 9}deg`)
  }
  function resetCover() {
    for (const name of ['--foil-x', '--foil-y', '--tilt-x', '--tilt-y']) cover.current?.style.removeProperty(name)
  }
  return <section id="intro" className={wrapper}>
    <div className={`${mono} flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-rule pt-7 pb-3 text-roseprint sm:pt-10`}>
      <span>Independent portfolio</span><span>Volume 01 / The Release Room</span>
    </div>
    <div className="grid items-center gap-8 py-9 md:grid-cols-[.91fr_1.09fr] md:gap-9 lg:gap-14 lg:py-12">
      <div className="motion-safe:animate-issue-in">
        <h1 className="font-display text-[clamp(3.55rem,8.5vw,8.25rem)] leading-[.88] font-bold tracking-[-.082em]"><span className="block motion-safe:animate-type-in">Built to</span><span className="block text-roseprint motion-safe:animate-type-in motion-safe:[animation-delay:110ms]">be used.</span></h1>
        <p className="mt-6 max-w-[450px] text-[17px] leading-relaxed text-soft">I’m Vansh Sharma, a full-stack developer. I got hooked on making things in Notepad. These are the projects I’ve worked on since, and the stories behind them.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a className={`${pill} bg-roseprint text-room hover:bg-cream`} href="#work">Browse releases <Arrow direction="down" size={16}/></a>
          <a className={`${pill} border border-rule text-cream hover:border-roseprint hover:text-roseprint`} href={resume} {...external}>View résumé <Arrow size={14}/></a>
        </div>
      </div>
      <figure className="min-w-0 motion-safe:animate-issue-in">
        <div onPointerMove={moveCover} onPointerLeave={resetCover}>
          <div ref={cover} className="cover-foil relative isolate overflow-hidden rounded-[10px] border border-roseprint"><Artwork project={projects[0]} cover/></div>
        </div>
        <figcaption className="mt-2.5 flex flex-wrap justify-between gap-x-3 gap-y-1 font-mono text-sm text-soft"><span>FIG 01 / CampusConfessions</span><span>Speech bubbles, names redacted.</span></figcaption>
      </figure>
    </div>
  </section>
}

function PageIntro({ label, title, description }: { label: string; title: string; description: string }) {
  return <header className="border-b border-rule pt-10 pb-6 sm:pt-14">
    <p className={`${mono} text-roseprint`}>{label}</p>
    <h1 className="mt-2 font-display text-[clamp(2.9rem,7.3vw,6rem)] leading-none font-bold tracking-[-.065em]">{title}</h1>
    <p className="mt-4 max-w-[55ch] text-[17px] leading-relaxed text-soft">{description}</p>
  </header>
}

function HomeReleases() {
  const [active, setActive] = useState(0)
  const project = projects[active]
  return <section id="work" className={`${wrapper} pb-14 lg:pb-20`} aria-labelledby="home-work">
    <header className="flex flex-wrap items-end justify-between gap-2 border-t border-rule pt-4 pb-5">
      <div><p className={`${mono} text-roseprint`}>01 / Selected work</p><h2 id="home-work" className="mt-1 font-display text-4xl font-bold tracking-tight sm:text-5xl">The releases.</h2></div>
      <a href={href('work')} className={`${textLink} text-roseprint`}>All projects <Arrow direction="right" size={15}/></a>
    </header>
    <div className="editorial-rise grid gap-5 lg:grid-cols-[.75fr_1.25fr]">
      <div>
        <div role="group" aria-label="Select a project" className="grid content-start gap-1">
          {projects.map((item, index) => <button type="button" key={item.id} aria-pressed={index === active} aria-controls="release-detail" onClick={() => setActive(index)} className={`flex min-h-14 min-w-0 items-center gap-3 rounded-md border px-3 text-left motion-safe:transition-colors sm:px-4 ${index === active ? 'border-roseprint bg-roseprint text-room' : 'border-transparent text-cream hover:border-rule hover:bg-panel'}`}>
            <span className={`font-mono text-sm ${index === active ? 'text-[#523341]' : 'text-soft'}`}>{number(index)}</span><span className="min-w-0 flex-1 break-words font-display text-lg font-bold">{item.name}</span>
            <span className={`hidden font-mono text-xs sm:block ${index === active ? 'text-[#523341]' : 'text-soft'}`}>{item.status}</span><Arrow direction="right" size={17}/>
          </button>)}
        </div>
        <PartsDrawer/>
      </div>
      <div className="min-w-0" id="release-detail">
        <p className="sr-only" role="status">Showing {project.name}</p>
        <ReleaseDetails project={project} key={project.id} embedded/>
      </div>
    </div>
  </section>
}

function ReleaseIndex() {
  return <section className={`${wrapper} pb-14 lg:pb-20`}>
    <PageIntro label="01 / Selected work" title="The releases." description="Five projects, from campus social software to offline emergency communication. Jump to any release for the build, the stack, and links to what shipped."/>
    <div className="mt-5 grid gap-5 lg:grid-cols-[1.35fr_.65fr]">
      <ul className="divide-y divide-rule rounded-xl border border-rule bg-panel">
        {projects.map((item, index) => <li key={item.id}>
          <a href={`#${projectAnchors[item.id]}`} className="group flex min-h-16 items-center gap-3 rounded-md px-3 py-3 hover:bg-[#312232] focus-visible:outline-offset-[-4px] sm:gap-4 sm:px-5">
            <span className="font-mono text-sm text-roseprint">{number(index)}</span>
            <span className="min-w-0 flex-1"><span className="block break-words font-display text-xl font-bold group-hover:text-roseprint">{item.name}</span><span className="block text-sm text-soft">{item.category}</span></span>
            <span className="hidden rounded-full border border-rule px-2.5 py-1 font-mono text-xs text-soft sm:inline">{item.status}</span>
            <span className="shrink-0 text-roseprint"><Arrow direction="right" size={17}/></span>
          </a>
        </li>)}
      </ul>
      <div><PartsDrawer/></div>
    </div>
    <div className="mt-8 grid gap-8">{projects.map(project => <div key={project.id} id={projectAnchors[project.id]} className="grid gap-5 lg:grid-cols-[1.25fr_.75fr]">
      <ReleaseDetails project={project}/>
      <div className="hidden self-start overflow-hidden rounded-xl border border-rule lg:block"><Artwork project={project}/></div>
    </div>)}</div>
  </section>
}

function ReleaseDetails({ project, embedded = false }: { project: Project; embedded?: boolean }) {
  const [commentary, setCommentary] = useState(false)
  const note = fieldNotes.find(item => item.id === project.id)
  const Title = embedded ? 'h3' : 'h2'
  const Commentary = embedded ? 'h4' : 'h3'
  const titleId = useId()
  const viewId = useId()
  return <article className="min-w-0 rounded-xl border border-rule bg-panel p-4 sm:p-6" aria-labelledby={titleId}>
        <div className={`grid gap-4 motion-safe:animate-issue-in ${embedded ? 'sm:grid-cols-[1fr_142px]' : ''}`}>
          <div className="min-w-0">
            <p className={`${mono} text-roseprint`}>{project.category} / {project.status}</p>
            <Title id={titleId} className="mt-2 break-words font-display text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{project.name}</Title>
            <p className="mt-2 font-display text-xl leading-tight font-semibold">{project.headline}</p>
          </div>
          {embedded && <div className="hidden self-start overflow-hidden rounded-md sm:block"><Artwork project={project}/></div>}
          <div className={embedded ? 'sm:col-span-2' : ''}>
            {note && <div role="group" aria-label="How to read this release" className="mb-4 inline-flex max-w-full rounded-lg border border-rule bg-room p-1">
              {['The build', 'Director’s Commentary'].map((label, index) => <button key={label} type="button" aria-pressed={commentary === Boolean(index)} aria-controls={viewId} onClick={() => setCommentary(Boolean(index))} className={`min-h-11 rounded-md px-2.5 text-sm font-semibold sm:px-3 ${commentary === Boolean(index) ? 'bg-roseprint text-room' : 'text-soft hover:text-cream'}`}>{label}</button>)}
            </div>}
            <div id={viewId} aria-live={note ? 'polite' : undefined}>
              {note && commentary ? <div className="motion-safe:animate-issue-in">
                <Commentary className="font-display text-xl font-bold text-roseprint">{note.title}</Commentary>
                <p className="mt-2 text-[15px] leading-relaxed text-soft">{note.intro}</p>
                <a className={`${textLink} mt-1 text-roseprint`} href={noteHref(note.id)}>Read the whole story <Arrow direction="right" size={15}/></a>
              </div> : <div>
                <p className="text-[15px] leading-relaxed text-soft">{project.description}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-soft">{project.notes}</p>
                <ul aria-label="Technology stack" className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map(tech => <li key={tech} className="rounded-full border border-rule px-2.5 py-1 font-mono text-xs text-cream">{tech}</li>)}
                </ul>
              </div>}
            </div>
            <div className="mt-4 flex flex-wrap gap-3">
              {project.url && <a className={`${pill} bg-roseprint text-room hover:bg-cream`} href={project.url} {...external}>Visit project <Arrow size={15}/></a>}
              {project.source && <a className={`${pill} border border-rule text-cream hover:border-roseprint hover:text-roseprint`} href={project.source} {...external}>GitHub <Arrow size={15}/></a>}
              {note && !commentary && <a className={`${textLink} text-roseprint`} href={noteHref(note.id)}>Field note <Arrow direction="right" size={15}/></a>}
              {embedded && <a className={`${textLink} text-roseprint`} href={projectHref(project.id)}>Full project <Arrow direction="right" size={15}/></a>}
            </div>
          </div>
        </div>
      </article>
}

function PartsDrawer() {
  return <details className="group mt-3 rounded-lg border border-rule bg-panel px-3 sm:px-4">
    <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-sm font-display font-bold outline-offset-4 focus-visible:outline-2 focus-visible:outline-roseprint [&::-webkit-details-marker]:hidden">
      <span>The parts drawer</span><span className="text-roseprint motion-safe:transition-transform group-open:rotate-180"><Arrow direction="down" size={15}/></span>
    </summary>
    <dl className="divide-y divide-rule border-t border-rule">{parts.map(part => <div key={part.name} className="py-3"><dt className="font-mono text-sm text-roseprint">{part.name}</dt><dd className="mt-1 text-sm leading-relaxed text-soft">{part.job}</dd></div>)}</dl>
  </details>
}

function FieldNote({ note, embedded = false }: { note: (typeof fieldNotes)[number]; embedded?: boolean }) {
  const [active, setActive] = useState(0)
  const project = projects.find(item => item.id === note.id)!
  const detail = `note-detail-${note.id}`
  const Title = embedded ? 'h3' : 'h2'
  return <article id={`note-${note.id}`} className="grid min-w-0 content-start overflow-hidden rounded-xl border border-rule bg-panel">
    <div key={active}><Artwork project={project} wide/></div>
    <div className="p-4 sm:p-6">
      <p className={`${mono} text-roseprint`}>{note.kicker}</p>
      <Title className={`mt-2 font-display leading-none font-bold tracking-tight ${embedded ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'}`}>{note.title}</Title>
      <p className="mt-3 text-[15px] leading-relaxed text-soft">{note.intro}</p>
      <div className="mt-5 grid grid-cols-1 gap-1 lg:grid-cols-3" role="group" aria-label={`${project.name} story chapters`}>
        {note.steps.map((step, index) => <button key={step.label} type="button" aria-pressed={active === index} aria-controls={detail} onClick={() => setActive(index)} className={`flex min-h-11 items-center gap-2 rounded-md border px-2 text-left text-sm font-semibold motion-safe:transition-colors ${active === index ? 'border-roseprint bg-roseprint text-room' : 'border-rule text-cream hover:border-roseprint'}`}>
          <span className="font-mono text-xs">{number(index)}</span>{step.label}
        </button>)}
      </div>
      <div id={detail} className="mt-4 rounded-md border border-rule bg-room p-3 sm:min-h-[128px]" aria-live="polite">
        <div key={active} className="motion-safe:animate-issue-in"><p className={`${mono} text-roseprint`}>{note.steps[active].tag}</p><p className="mt-1.5 text-[15px] leading-relaxed text-soft">{note.steps[active].copy}</p></div>
      </div>
      {embedded ? <a href={noteHref(note.id)} className={`${textLink} mt-2 text-roseprint`}>Read the full field note <Arrow direction="right" size={15}/></a> :
        <div className="mt-3 flex flex-wrap gap-x-5">
          <a className={`${textLink} text-roseprint`} href={projectHref(note.id)}>View the project <Arrow direction="right" size={15}/></a>
          {note.id === 'vajra' && <a className={`${textLink} text-soft`} href={href('vajranet-offline')}>Check on the VajraNet backend <Arrow size={15}/></a>}
        </div>}
    </div>
  </article>
}

function FieldNotes({ embedded = false }: { embedded?: boolean }) {
  if (embedded) return <section id="field-notes" className={`${wrapper} pb-14 lg:pb-20`} aria-labelledby="home-notes">
    <header className="flex flex-wrap items-end justify-between gap-2 border-t border-rule pt-4 pb-5">
      <div><p className={`${mono} text-roseprint`}>02 / Behind the work</p><h2 id="home-notes" className="mt-1 font-display text-4xl font-bold tracking-tight sm:text-5xl">Field notes.</h2></div>
      <a href={href('field-notes')} className={`${textLink} text-roseprint`}>All field notes <Arrow direction="right" size={15}/></a>
    </header>
    <div className="editorial-rise grid gap-5 md:grid-cols-2">{fieldNotes.map(note => <FieldNote key={note.id} note={note} embedded/>)}</div>
  </section>
  return <section id="field-notes" className={`${wrapper} pb-14 lg:pb-20`} aria-label="Field notes">
    <PageIntro label="02 / Behind the work" title="Field notes." description="Two builds. Two very different deadlines. These are the stories that didn’t fit in the project description."/>
    <div className="mt-5 grid gap-5 md:grid-cols-2">{fieldNotes.map(note => <FieldNote key={note.id} note={note}/>)}</div>
  </section>
}

function Blog() {
  return <section className={`${wrapper} pb-14 lg:pb-20`}>
    <PageIntro label="Writing" title="Blog." description="Notes on what I’m building and what I learn along the way."/>
    <div className="mt-5 rounded-xl border border-rule bg-panel p-4 sm:p-6">
      <h2 className="font-display text-2xl font-bold">No posts yet.</h2>
      <p className="mt-2 text-base text-soft">In the meantime, the field notes tell the stories behind GatiGo and VajraNet.</p>
      <a className={`${textLink} mt-2 text-roseprint`} href={href('field-notes')}>Read the field notes <Arrow direction="right" size={15}/></a>
    </div>
  </section>
}

function NotepadStudy() {
  const [preview, setPreview] = useState(false)
  const original = 'About me!'
  const [title, setTitle] = useState(original)
  const [status, setStatus] = useState('')
  function openBrowser() {
    setPreview(true)
    setStatus('Browser preview is showing your page.')
  }
  return <figure className="overflow-hidden rounded-xl border border-rule bg-room">
    <div className="flex flex-wrap items-center justify-between gap-x-3 border-b border-rule px-3 py-1 sm:px-4">
      <span className="font-mono text-sm text-cream">about-me.html</span>
      <div className="flex gap-1" role="group" aria-label="View the reconstructed school project">
        <button type="button" aria-pressed={!preview} aria-controls="school-project" onClick={() => { setPreview(false); setStatus('Notepad editor is open.') }} className={`min-h-11 rounded-md px-2 text-sm font-semibold ${!preview ? 'bg-roseprint text-room' : 'text-soft hover:text-cream'}`}>Notepad</button>
        <button type="button" aria-pressed={preview} aria-controls="school-project" onClick={openBrowser} className={`min-h-11 rounded-md px-2 text-sm font-semibold ${preview ? 'bg-roseprint text-room' : 'text-soft hover:text-cream'}`}>Open in browser</button>
      </div>
    </div>
    <p role="status" className="sr-only">{status}</p>
    <div id="school-project" className="min-h-[220px] p-3 sm:p-4">
      {preview ? <div className="rounded bg-[#ffdce5] p-3 text-room motion-safe:animate-print-in">
        <p className="break-words font-display text-2xl leading-none font-bold text-[#642447]">{title.trim() || 'Untitled masterpiece'}</p>
        <p className="mt-1 text-sm">Hi, I’m Vansh. This is my first website.</p>
        <div className="mt-3 flex flex-wrap items-center gap-2.5 text-sm"><span>Your name:</span><span className="inline-block rounded border border-[#a46d85] bg-white px-3 py-1 text-[#5f4251]">A sample form field</span></div>
        <p className="mt-3 text-sm font-medium text-[#642447]">No build step. No dependencies. We had it so good.</p>
      </div> : <div className="font-mono text-sm leading-relaxed text-[#f6bfce] motion-safe:animate-issue-in">
        <label htmlFor="demo-heading" className="block pb-1.5 font-medium text-cream">Edit the page heading</label>
        <code aria-hidden="true">&lt;html&gt;</code>
        <div className="flex min-w-0 items-center gap-1.5 py-1 pl-2">
          <code aria-hidden="true">&lt;h1&gt;</code>
          <input id="demo-heading" type="text" maxLength={80} value={title} onChange={event => setTitle(event.target.value)} className="min-h-11 min-w-0 flex-1 rounded border border-rule bg-panel px-2 text-cream outline-offset-2" />
          <code aria-hidden="true">&lt;/h1&gt;</code>
        </div>
        <code aria-hidden="true" className="block pl-2">&lt;p&gt;Hi, I’m Vansh.&lt;/p&gt;<br/>&lt;form&gt;…&lt;/form&gt;</code>
        <code aria-hidden="true">&lt;/html&gt;</code>
      </div>}
    </div>
    <figcaption className="flex flex-wrap items-center justify-between gap-x-3 border-t border-rule px-3 py-1 text-sm text-soft sm:px-4">
      <span className="py-1">Grade 10, reconstructed. Edits aren’t saved.</span>
      <button type="button" onClick={() => { setTitle(original); setStatus('Original heading restored.') }} className={`${textLink} text-roseprint`}>Undo my artistic decisions</button>
    </figcaption>
  </figure>
}

function Journey() {
  const timeline = useRef<HTMLOListElement>(null)
  useEffect(() => {
    const element = timeline.current
    if (!element) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    function draw() {
      if (!element || frame) return
      frame = window.requestAnimationFrame(() => {
        frame = 0
        const { top, height } = element.getBoundingClientRect()
        const range = Math.max(window.innerHeight * .34, height * .76)
        const progress = reduced.matches ? 1 : Math.max(0, Math.min(1, (window.innerHeight * .91 - top) / range))
        element.style.setProperty('--journey-progress', String(progress))
      })
    }
    draw()
    window.addEventListener('scroll', draw, { passive: true })
    window.addEventListener('resize', draw)
    reduced.addEventListener('change', draw)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', draw)
      window.removeEventListener('resize', draw)
      reduced.removeEventListener('change', draw)
    }
  }, [])

  return <ol ref={timeline} aria-label="My path into engineering" className="relative mt-8 grid gap-5 pl-6 lg:grid-cols-4 lg:gap-4 lg:pt-6 lg:pl-0">
    <li aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-1 h-full w-px bg-rule lg:inset-x-0 lg:top-1 lg:h-px lg:w-full">
      <span className="block h-full w-full origin-top scale-y-[var(--journey-progress,1)] bg-roseprint shadow-[0_0_9px_#f6adbf88] lg:origin-left lg:scale-x-[var(--journey-progress,1)] lg:scale-y-100"/>
    </li>
    {milestones.map(item => <li key={item.when} className="relative">
      <span aria-hidden="true" className="absolute top-1.5 -left-[25px] size-2.5 rounded-full border-2 border-roseprint bg-panel lg:-top-6 lg:left-0"/>
      <p className={`${mono} text-roseprint`}>{item.when}</p><h3 className="mt-2 font-display text-xl leading-tight font-bold">{item.title}</h3><p className="mt-2 text-[15px] leading-relaxed text-soft">{item.copy}</p>
    </li>)}
  </ol>
}

function About({ embedded = false }: { embedded?: boolean }) {
  const Title = embedded ? 'h2' : 'h1'
  return <section id="about" className="border-y border-rule bg-panel" aria-labelledby="about-title">
    <div className={`${wrapper} py-12 lg:py-17`}>
      <div className="grid gap-8 md:grid-cols-[1.05fr_.95fr] md:items-end lg:gap-14">
        <div><p className={`${mono} text-roseprint`}>03 / About</p><Title id="about-title" className="mt-2 font-display text-[clamp(2.7rem,6vw,6rem)] leading-[.94] font-bold tracking-[-.065em]">I wanted to know what happened <span className="text-roseprint">after the tap.</span></Title>
          <p className="mt-4 max-w-[465px] text-[17px] leading-relaxed text-soft">I was the kid who went through every feature on a new phone or smartwatch, just to see what it did and figure out how it worked.</p>
          {embedded && <a className={`${textLink} mt-2 text-roseprint`} href={href('about')}>More about me <Arrow direction="right" size={15}/></a>}
        </div>
        <NotepadStudy/>
      </div>
      <Journey/>
      <div className="mt-8 grid gap-4 rounded-xl border border-rule bg-room p-4 sm:grid-cols-2 sm:p-6 lg:gap-8">
        <div><h3 className="font-display text-2xl font-bold">Off the clock</h3><p className="mt-2 text-[15px] leading-relaxed text-soft">I sing, write, cook a little, and watch a lot of comedy. I like sci-fi and thrillers too. I just tend to start another comedy before I get around to them.</p></div>
        <div><h3 className="font-display text-2xl font-bold">Vansh, in brief.</h3><dl className="mt-2 divide-y divide-rule">{profile.map(([label, value]) => <div key={label} className="grid gap-1 py-2 text-sm first:pt-0 sm:grid-cols-[minmax(0,130px)_1fr]"><dt className="font-mono text-roseprint">{label}</dt><dd className="text-soft">{value}</dd></div>)}</dl></div>
      </div>
    </div>
  </section>
}

function Unreleased({ embedded = false }: { embedded?: boolean }) {
  const intro = 'I’m building a few things I’m not ready to share yet. For once, the lack of screenshots is intentional.'
  return <section id="unreleased" className={`${wrapper} ${embedded ? 'pt-10 sm:pt-13' : 'pb-14'}`}>
    {!embedded && <PageIntro label="04 / From the notebook" title="Unreleased." description={intro}/>}
    <div className={`${embedded ? '' : 'mt-5'} grid items-center gap-4 rounded-xl border border-dashed border-rule bg-panel p-4 sm:grid-cols-[1fr_auto] sm:p-6`}>
      {embedded ? <div><p className={`${mono} text-roseprint`}>From the notebook</p><h2 className="mt-1 font-display text-3xl font-bold tracking-tight">Unreleased.</h2><p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-soft">{intro}</p><a href={href('unreleased')} className={`${textLink} text-roseprint`}>Open the notebook <Arrow direction="right" size={15}/></a></div> :
        <p className="max-w-[52ch] text-[15px] leading-relaxed text-soft">If you like figuring out how things work and want someone to build with, I’d love to hear from you.</p>}
      <a className={`${pill} justify-self-start border border-roseprint text-roseprint hover:bg-roseprint hover:text-room`} href={`${email}?subject=${encodeURIComponent('I have a weird idea')}`}>Send me a weird idea <Arrow size={15}/></a>
    </div>
  </section>
}

function Contact({ embedded = false }: { embedded?: boolean }) {
  return <section id="contact" className={`${wrapper} pb-12`}>
    {embedded ? <div className="flex flex-wrap items-end justify-between gap-2 pt-12"><div><p className={`${mono} text-roseprint`}>05 / Contact</p><h2 className="mt-2 font-display text-[clamp(2.45rem,6.2vw,6.25rem)] leading-none font-bold tracking-[-.065em]">Let’s build something.</h2></div><a href={href('contact')} className={`${textLink} text-roseprint`}>Contact page <Arrow direction="right" size={15}/></a></div> :
      <PageIntro label="05 / Contact" title="Let’s build something." description="Have a project, an opportunity, or a weird idea you can’t stop thinking about? I’d love to hear about it."/>}
    <div className={`mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 ${embedded ? '' : 'rounded-xl border border-rule bg-panel p-4 sm:p-6'}`}>
      <a className={`${pill} bg-roseprint text-room hover:bg-cream`} href={email}>Email me <Arrow size={15}/></a>
      {socials.map(([name, url]) => <a key={name} className={textLink} href={url} {...external}>{name} <Arrow size={14}/></a>)}
      <a className={textLink} href={resume} {...external}>Résumé <Arrow size={14}/></a>
    </div>
  </section>
}

function OfflinePage() {
  const [attempts, setAttempts] = useState(0)
  const responses = ['Still offline. The backend has started packing.', 'No response. Its forwarding address is also on the free tier.', 'Still offline. It requested a moment to “circle back after the finale.”']
  return <section className={`${wrapper} max-w-[980px] py-10 sm:py-14`}>
    <div className="overflow-hidden rounded-xl border border-rule bg-[#171318]">
      <div className="flex flex-wrap justify-between gap-2 border-b border-rule bg-panel px-4 py-3 sm:px-6"><span className={`${mono} text-soft`}>VajraNet / Unofficial status desk</span><span className="inline-flex items-center gap-2 font-mono text-sm text-roseprint"><span aria-hidden="true" className="size-2 rounded-full bg-roseprint"/> Simulated incident</span></div>
      <div className="grid items-center gap-6 p-5 sm:p-8 md:grid-cols-[1fr_240px]">
        <div className="min-w-0">
          <p className={`${mono} text-roseprint`}>503 / Service unavailable</p>
          <h1 className="mt-2 font-display text-[clamp(2.9rem,7vw,5.6rem)] leading-[.9] font-bold tracking-[-.07em]">Backend <span className="text-roseprint">offline.</span></h1>
          <p className="mt-4 max-w-[43ch] text-base leading-relaxed text-soft">Last seen packing for another move. The frontend is here and would like you to know it did show up.</p>
        </div>
        <svg aria-hidden="true" viewBox="0 0 244 164" className="mx-auto w-full max-w-[220px] text-roseprint" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 136h220M23 23h15m-7-7v14m177 71h13m-6-6v12" opacity=".45"/>
          <path d="M18 117h35m-24-10h28m-10-10h17" opacity=".6"/>
          <rect x="68" y="48" width="110" height="78" rx="10" fill="#30212d"/>
          <path d="M97 48v-9a9 9 0 0 1 9-9h33a9 9 0 0 1 9 9v9M90 49v75m66-75v75M82 126v10m83-10v10"/>
          <path d="M109 66h28l9 9v23h-37zM137 66v10h9M117 85h19"/>
          <path d="m199 43 18 18m0-18-18 18"/>
        </svg>
      </div>
      <div className="border-t border-rule bg-room px-5 py-5 sm:px-8">
        <div className="rounded-lg border border-rule bg-panel p-3 font-mono text-sm text-soft">
          <p><span className="text-roseprint">SIMULATION &gt;</span> Hosted demo backend not reachable.</p>
          <p className="mt-2" role="status">{attempts > 0 ? `Retry ${attempts}: ${responses[(attempts - 1) % responses.length]}` : 'Next action: wait, retry, or read what actually happened.'}</p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className={`${pill} bg-roseprint text-room hover:bg-cream`} onClick={() => setAttempts(value => value + 1)}>Retry the pretend check</button>
          <a className={`${pill} border border-rule hover:border-roseprint hover:text-roseprint`} href={noteHref('vajra')}>Read the real story <Arrow direction="right" size={15}/></a>
          <a className={textLink} href={projectHref('vajra')}>Back to VajraNet</a>
        </div>
        <p className="mt-4 text-sm text-soft">This is a portfolio Easter egg, not a live status report. No backend was contacted.</p>
      </div>
    </div>
  </section>
}

function Footer({ route }: { route: string }) {
  return <footer className={wrapper}>
    <div className="flex flex-wrap items-center justify-between gap-x-5 border-t border-rule py-3 text-soft"><p className="font-mono text-sm">© {new Date().getFullYear()} Vansh Sharma / The Release Room</p><PortfolioThemeNav base={base} current={route} linkClass={textLink}/></div>
    <div className="flex flex-wrap gap-x-5 border-t border-rule py-1 text-soft"><a className={textLink} href={href('contact')}>Contact</a><a className={textLink} href={href('privacy')}>Privacy</a><a className={textLink} href={resume} {...external}>Résumé <Arrow size={14}/></a><a className={textLink} href={href('vajranet-offline')}>Check on the VajraNet backend <Arrow size={14}/></a></div>
  </footer>
}

function Privacy() {
  const sections = [
    ['Contact', 'The contact forms open a draft in your email app. This site doesn’t receive or store the draft. If you send the email, its contents are used to respond to your message.'],
    ['Classic visitor and heart counts', 'On the live site, Classic stores a random identifier in your browser and sends it to Supabase to count that browser once and remember whether you left a heart. Classic does not ask for your name or email for these counts. You can remove your heart on Classic before clearing the identifier through your browser settings.'],
    ['Outside services', 'Google Fonts serves the typefaces, and the hosting provider may process routine request information when serving the site. Links to project demos, social profiles, and Buy Me a Coffee take you to other sites with their own privacy policies.'],
  ]
  return <section className={`${wrapper} pb-14`}>
    <PageIntro label="Site information" title="Privacy." description="This portfolio doesn’t require an account. Classic shows a shared count of visitors and hearts."/>
    <div className="mt-8 grid max-w-[70ch] gap-6">{sections.map(([title, copy]) => <section key={title}>
      <h2 className="font-display text-2xl font-bold">{title}</h2><p className="mt-2 text-base leading-relaxed text-soft">{copy}</p>
    </section>)}</div>
    <a className={`${textLink} mt-5 text-roseprint`} href={email}>Email me with a privacy question <Arrow size={15}/></a>
  </section>
}

function App() {
  useEffect(() => {
    const anchor = window.location.hash.slice(1)
    if (anchor) document.getElementById(anchor)?.scrollIntoView()
  }, [])
  const search = new URLSearchParams(window.location.search)
  if (search.has('concepts') || ['under-the-hood', 'vs-workbench'].includes(search.get('concept') ?? '')) {
    return <Suspense fallback={<p className="p-6 text-cream">Loading concept previews…</p>}><Concepts/></Suspense>
  }
  const prefix = new URL(base, window.location.origin).pathname
  const pathname = window.location.pathname
  const route = (pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname).replace(/^\/|\/?(?:index\.html)?$/, '')
  if (route === '') return <TemplateHome
    work={projects.map(project => ({ ...project, page: projectHref(project.id) }))}
    milestones={milestones} socials={socials} email={email} resume={resume} base={base}
  />
  if (!Object.hasOwn(pages, route)) {
    const section = route.split('/')[0]
    const theme: ErrorTheme = section === 'classic' || section === 'release-room' ? section : 'main'
    document.title = pageTitle(theme === 'classic' ? 'Quest not found' : theme === 'release-room' ? 'Not in this issue' : 'Page not found')
    return <NotFound theme={theme} base={base}/>
  }
  const content = route === 'work' ? <ReleaseIndex/> :
    route === 'field-notes' ? <FieldNotes/> :
    route === 'blog' ? <Blog/> :
    route === 'about' ? <About/> :
    route === 'unreleased' ? <Unreleased/> :
    route === 'contact' ? <Contact/> :
    route === 'privacy' ? <Privacy/> :
    route === 'vajranet-offline' ? <OfflinePage/> :
    <><Hero/><HomeReleases/><FieldNotes embedded/><About embedded/><Unreleased embedded/><Contact embedded/></>
  document.title = pageTitle(pages[route as keyof typeof pages])
  return <div className="flex min-h-screen flex-col bg-room text-cream"><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-room focus:p-3">Skip to content</a><Header route={route === 'release-room' ? '' : route}/><main id="main" className="flex-1">{content}</main><Footer route={route}/></div>
}

createRoot(document.getElementById('root')!).render(<App/>)
