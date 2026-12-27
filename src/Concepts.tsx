import { useEffect, useState, type ReactNode } from 'react'

const concepts = [
  { id: 'under-the-hood', label: 'Under the Hood', mood: 'Blueprint / Technical', note: 'A working demo first, then a look at the engineering behind it.' },
  { id: 'release-room', label: 'Release Room', mood: 'Editorial / Product Studio', note: 'Flagship projects get the space and treatment of a product launch.' },
  { id: 'vs-workbench', label: 'VS Workbench', mood: 'Desktop / Playful', note: 'Projects are little apps you can open and explore.' },
] as const
const projects = [
  { name: 'CampusConfessions', kind: 'Anonymous social platform', status: 'Live', desc: 'An anonymous campus community with voice posts, polls, and AI moderation.', url: 'https://campusconfessions.in', icon: 'chat', stack: 'Flask / MySQL / Firebase' },
  { name: 'GitGrind', kind: 'Developer productivity', status: 'In progress', desc: 'A habit tracker that turns GitHub contributions into a picture of coding consistency.', url: 'https://github.com/GitGrindHQ/gitgrind', icon: 'grid', stack: 'Python / GitHub API' },
  { name: 'Portfolio Generator', kind: 'AI-powered web tool', status: 'Built', desc: 'A tool that turns a short form into a responsive, ready-to-deploy portfolio.', url: 'https://portgen.vanshonweb.workers.dev/', icon: 'code', stack: 'Python / Templating / AI' },
] as const
const base = import.meta.env.BASE_URL
const resume = `${base}Vansh-Sharma.pdf`
const contact = 'mailto:vansharmaweb@gmail.com'
const github = 'https://github.com/vansharmaweb'

const icons = {
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  up: <path d="M6 18 18 6M8 6h10v10"/>,
  code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>,
  chat: <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.6-3A7.5 7.5 0 1 1 20 11.5Z"/>,
  grid: <path d="M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z"/>,
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>,
  heart: <path d="M12 20s-8-4.8-8-10a4.1 4.1 0 0 1 8-1.4A4.1 4.1 0 0 1 20 10c0 5.2-8 10-8 10Z"/>,
  poll: <path d="M5 20V10m7 10V4m7 16v-7"/>,
  folder: <path d="M3 7h7l2 3h9v10H3zM3 7V5h7l2 2h7v3"/>,
  file: <path d="M6 3h8l4 4v14H6zm8 0v5h4M9 12h6m-6 4h6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  mail: <path d="M3 5h18v14H3zm0 0 9 8 9-8"/>,
}
type IconName = keyof typeof icons
function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
}
const mono = 'font-mono text-sm tracking-[.08em] uppercase'
const shell = 'mx-auto w-full max-w-[1400px] px-5 sm:px-9 lg:px-16'
const button = 'inline-flex min-h-11 items-center justify-center gap-2 px-4 text-sm font-semibold'
const external = { target: '_blank', rel: 'noreferrer' }

function ConceptBar({ active, select }: { active: number; select: (index: number) => void }) {
  return <header className="bg-[#0f1726] text-white">
    <div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3 lg:gap-4`}>
      <div className="flex items-center gap-2.5">
        <span className="grid size-8 place-items-center rounded-md border border-[#415477] bg-[#1d2b44] text-[#b7d0ff]"><Icon name="layers" size={17}/></span>
        <span className="font-display text-[16px] font-bold">Portfolio Concepts</span>
      </div>
      <nav aria-label="Portfolio concepts" className="order-3 grid w-full grid-cols-3 gap-1 rounded-lg border border-[#364359] bg-[#172132] p-1 lg:order-none lg:w-auto">
        {concepts.map((item, index) => <button key={item.id} type="button" aria-pressed={active === index} onClick={() => select(index)} className={`flex min-h-11 items-center justify-center gap-2 rounded-md px-1.5 text-sm font-semibold sm:px-4 ${active === index ? 'bg-[#e7efff] text-[#15264c]' : 'text-[#cbd5e7] hover:bg-[#263449]'}`}>
          <span className="hidden font-mono text-[12px] sm:inline">0{index + 1}</span>{item.label}
        </button>)}
      </nav>
      <a className="inline-flex min-h-11 items-center gap-2 text-sm text-[#dbe4f4] hover:text-white" href={`${base}classic/`}>Classic <Icon name="up" size={15}/></a>
    </div>
  </header>
}

function SiteNav({ tone = 'paper' }: { tone?: 'paper' | 'dark' | 'green' }) {
  return <nav aria-label="Portfolio" className={`${shell} flex min-h-[74px] flex-wrap items-center justify-between gap-x-4 border-b ${tone === 'paper' ? 'border-wire' : 'border-white/20'}`}>
    <a href="#intro" className="inline-flex min-h-11 items-center gap-3 font-display font-bold"><span className={`grid size-9 place-items-center rounded-md font-mono text-sm ${tone === 'paper' ? 'bg-blueprint text-white' : tone === 'dark' ? 'bg-[#ffd0da] text-[#241720]' : 'bg-[#d4f9ad] text-[#173629]'}`}>VS</span>Vansh Sharma</a>
    <div className="flex flex-wrap gap-x-4 sm:gap-x-7">
      <a className="inline-flex min-h-11 items-center text-sm hover:underline" href="#work">Work</a>
      <a className="inline-flex min-h-11 items-center gap-1 text-sm hover:underline" href={resume} {...external}>Résumé <Icon name="up" size={13}/></a>
      <a className="inline-flex min-h-11 items-center text-sm hover:underline" href={contact}>Contact</a>
    </div>
  </nav>
}

const pipeline = [
  ['Post', 'A student submits a text or voice post from the campus app.'],
  ['Moderate', 'The moderation layer reviews new content before it appears in the feed.'],
  ['Store', 'The Flask application stores posts and reactions in MySQL.'],
  ['Notify', 'Firebase Cloud Messaging delivers push notifications to the app.'],
] as const

function CampusDemo() {
  const [architecture, setArchitecture] = useState(false)
  const [stage, setStage] = useState(0)
  const [liked, setLiked] = useState(false)
  const [vote, setVote] = useState<number | null>(null)
  return <div className="relative rounded-[14px] border border-[#a8bee8] bg-white shadow-[0_18px_45px_#28498a22]">
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-t-[14px] border-b border-wire bg-[#edf3fe] px-4 py-2 sm:px-5">
      <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-[#7995c8]"/><span className="size-2 rounded-full bg-[#a4b8db]"/><span className="size-2 rounded-full bg-[#b8c8e1]"/><span className="ml-2 font-mono text-sm text-steel">PROJECT PREVIEW</span></div>
      <span className="rounded-full border border-[#a8bee8] px-2.5 py-1 font-mono text-xs font-medium text-[#254678]">INTERACTIVE</span>
    </div>
    <div className="p-3 sm:p-5">
      <div className="grid grid-cols-2 gap-1 rounded-lg border border-wire bg-sheet p-1" aria-label="Demo view" role="group">
        {[false, true].map((mode) => <button key={String(mode)} type="button" aria-pressed={architecture === mode} onClick={() => setArchitecture(mode)} className={`flex min-h-11 items-center justify-center gap-2 rounded-md px-1 text-sm font-semibold ${architecture === mode ? 'bg-blueprint text-white' : 'text-steel hover:bg-[#e1eafa]'}`}><Icon name={mode ? 'code' : 'chat'} size={16}/>{mode ? 'Under the hood' : 'Try the app'}</button>)}
      </div>
      <div className="mt-4 min-h-[258px] rounded-lg border border-wire bg-[#f8faff] p-3 sm:p-4">
        <div className="flex flex-wrap items-center gap-2 border-b border-wire pb-3">
          <span className="grid size-9 place-items-center rounded-lg bg-[#e3ebff] text-blueprint"><Icon name={architecture ? 'layers' : 'chat'}/></span>
          <div><h2 className="font-display text-lg leading-tight font-bold">{architecture ? 'How a post travels' : 'CampusConfessions'}</h2><p className="text-sm text-steel">{architecture ? 'A simplified system diagram' : 'Anonymous campus feed'}</p></div>
        </div>
        {architecture ? <div className="pt-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="System stages" role="group">
            {pipeline.map(([label], index) => <button key={label} type="button" aria-pressed={stage === index} onClick={() => setStage(index)} className={`min-h-11 rounded-md border px-1 text-sm font-semibold ${stage === index ? 'border-blueprint bg-blueprint text-white' : 'border-wire bg-white text-steel'}`}>{label}</button>)}
          </div>
          <p aria-live="polite" className="mt-3 rounded-md border border-wire bg-white p-3 text-sm leading-relaxed">{pipeline[stage][1]}</p>
        </div> : <div className="mt-3 rounded-lg border border-wire bg-white px-3 py-2.5">
          <p className="flex items-center gap-2 text-sm font-semibold"><span className="size-2 rounded-full bg-[#3869da]"/> Anonymous <span className="ml-auto font-mono text-xs font-normal text-steel">SAMPLE POST</span></p>
          <p className="mt-1.5 text-sm">Where’s the best place to study on campus?</p>
          <div className="mt-2 grid grid-cols-2 gap-2" role="group" aria-label="Sample campus poll">
            {['Library', 'Café'].map((option, i) => <button key={option} type="button" aria-pressed={vote === i} onClick={() => setVote(vote === i ? null : i)} className={`min-h-11 rounded-md border px-2 text-sm ${vote === i ? 'border-blueprint bg-[#e5eeff] font-semibold text-blueprint' : 'border-wire bg-sheet text-steel hover:border-blueprint'}`}>{option}{vote === i && ' ✓'}</button>)}
          </div>
          <button type="button" aria-label={`Like sample post (${liked ? 25 : 24} likes)`} aria-pressed={liked} onClick={() => setLiked(!liked)} className={`flex min-h-11 items-center gap-2 rounded px-1 text-sm ${liked ? 'font-bold text-blueprint' : 'text-steel'}`}><Icon name="heart" size={16}/>{liked ? 25 : 24}</button>
        </div>}
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-1 text-sm text-steel">
        <span className="inline-flex items-center gap-2"><span className="size-2 rounded-full bg-[#18784c]"/> Local demo · sample data</span>
        <a className="inline-flex min-h-11 items-center gap-1 font-semibold text-blueprint hover:underline" href={projects[0].url} {...external}>Live project <Icon name="up" size={14}/></a>
      </div>
    </div>
  </div>
}

function Blueprint() {
  return <div className="bg-sheet text-ink">
    <SiteNav/>
    <section id="intro" className="relative overflow-hidden border-b border-wire bg-[linear-gradient(#cbdaf1_1px,transparent_1px),linear-gradient(90deg,#cbdaf1_1px,transparent_1px)] bg-size-[32px_32px]">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,#f3f7fe_6%,#f3f7fedd_43%,#f3f7fe30_100%)]"/>
      <div className={`${shell} relative grid items-center gap-10 py-12 md:py-16 lg:grid-cols-[.91fr_1.09fr] lg:gap-14 lg:py-17`}>
        <div>
          <div className={`inline-flex items-center gap-2 rounded border border-[#a9bce6] bg-white/80 px-2.5 py-1.5 text-[#244a91] ${mono}`}><Icon name="code" size={16}/> 01 / Under the Hood</div>
          <h1 className="mt-5 font-display text-[clamp(3.5rem,8.2vw,8.7rem)] leading-[.86] font-bold tracking-[-.082em]">Vansh<br/><span className="text-blueprint">Sharma<span className="text-[#7898eb]">.</span></span></h1>
          <p className="mt-6 font-display text-xl font-bold sm:text-2xl">Full-stack developer & software engineer.</p>
          <p className="mt-3 max-w-[420px] text-[16px] leading-relaxed text-steel">I build software for real people. Try a project, then see the decisions and systems that make it work.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className={`${button} rounded-md bg-blueprint text-white hover:bg-[#103dbb]`} href="#work">Explore my work <Icon name="arrow"/></a>
            <a className={`${button} rounded-md border border-[#a8bce2] bg-white text-ink hover:bg-[#e9f0fd]`} href={resume} {...external}>View résumé <Icon name="up" size={15}/></a>
          </div>
        </div>
        <div className="relative min-w-0">
          <div className={`mb-2 flex justify-between gap-2 text-[#335584] ${mono}`}><span>Fig. 01 · Selected build</span><span aria-hidden="true">+</span></div>
          <CampusDemo/>
        </div>
      </div>
    </section>
    <section id="work" aria-label="Selected projects" className={`${shell} grid divide-y divide-wire md:grid-cols-3 md:divide-x md:divide-y-0`}>
      {projects.map((project, index) => <a key={project.name} className="group flex min-h-[100px] items-center gap-3 py-4 first:pl-0 md:px-5" href={project.url} {...external}>
        <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-wire bg-white text-blueprint"><Icon name={project.icon}/></span>
        <span className="min-w-0"><span className="block font-mono text-sm text-steel">0{index + 1} / {project.status}</span><span className="block break-words font-display text-lg font-bold group-hover:text-blueprint">{project.name}</span></span><span className="ml-auto text-blueprint"><Icon name="up" size={16}/></span>
      </a>)}
    </section>
  </div>
}

function ReleaseArtwork({ index }: { index: number }) {
  const colors = [['#f5a9be', '#431d36'], ['#b3befb', '#242653'], ['#facb9b', '#59321f']][index]
  return <svg role="img" aria-label={`Abstract illustration for ${projects[index].name}`} viewBox="0 0 620 450" className="h-auto w-full" style={{ background: colors[0] }}>
    <defs><pattern id="issue-grid" width="31" height="31" patternUnits="userSpaceOnUse"><path d="M0 31V0h31" fill="none" stroke={colors[1]} strokeOpacity=".27"/></pattern></defs>
    <path d="M0 0h620v450H0z" fill="url(#issue-grid)"/>
    <circle cx="310" cy="225" r="162" fill="none" stroke={colors[1]} strokeDasharray="3 6"/>
    <circle cx="310" cy="225" r="127" fill="none" stroke={colors[1]} strokeWidth="1.2"/>
    <path d="M310 34v382M107 225h406" stroke={colors[1]} strokeOpacity=".45"/>
    {index === 0 ? <g transform="translate(29 -11)">
      <path d="M212 125h192a26 26 0 0 1 26 26v117a26 26 0 0 1-26 26h-46l-52 42v-42h-94a26 26 0 0 1-26-26V151a26 26 0 0 1 26-26Z" fill={colors[1]}/>
      <path d="M165 116h194a26 26 0 0 1 26 26v117a26 26 0 0 1-26 26H222l-52 42v-42h-5a26 26 0 0 1-26-26V142a26 26 0 0 1 26-26Z" fill="#ffdae4" stroke={colors[1]} strokeWidth="3"/>
      {[217, 261, 305].map(x => <circle key={x} cx={x} cy="199" r="10" fill={colors[1]}/>)}
    </g> : index === 1 ? <g transform="translate(162 122)">
      {Array.from({ length: 40 }, (_, i) => <rect key={i} x={(i % 8) * 38} y={Math.floor(i / 8) * 43} width="31" height="31" rx="4" fill={colors[1]} fillOpacity={[.24, .45, .7, 1][(i * 7 + Math.floor(i / 5)) % 4]}/>)}
    </g> : <g stroke={colors[1]} strokeWidth="4" strokeLinejoin="round">
      <rect x="158" y="120" width="304" height="211" rx="15" fill="#ffedda"/>
      <path d="M158 163h304m-185 32-33 34 33 34m66-68 33 34-33 34m-22-78-22 90" fill="none"/>
    </g>}
    <g fill={colors[1]} fontFamily="monospace" fontSize="18"><text x="24" y="38">VS / 0{index + 1}</text><text x="596" y="420" textAnchor="end">PROJECT STUDY</text></g>
  </svg>
}

function ReleaseRoom() {
  const [index, setIndex] = useState(0)
  const project = projects[index]
  return <div className="bg-[#19151c] text-[#fff4f6]">
    <SiteNav tone="dark"/>
    <section id="intro" className={`${shell} py-12 lg:py-15`}>
      <div className={`flex flex-wrap justify-between gap-2 border-b border-[#665360] pb-3 text-[#ffd0dc] ${mono}`}><span>02 / The Release Room</span><span>Vansh Sharma · Selected Work</span></div>
      <div className="grid items-center gap-9 py-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-12">
        <div>
          <h1 className="font-display text-[clamp(3.3rem,7.7vw,8rem)] leading-[.89] font-bold tracking-[-.085em]">Built to<br/><span className="text-[#f6adbf]">be used.</span></h1>
          <p className="mt-5 max-w-[410px] text-[17px] leading-relaxed text-[#ead4df]">I’m Vansh, a full-stack developer. This is a closer look at the products I’ve built and the problems they set out to solve.</p>
          <a href="#work" className={`${button} mt-5 rounded-full bg-[#ffd0dc] text-[#241720] hover:bg-white`}>Browse releases <Icon name="arrow"/></a>
        </div>
        <div className="overflow-hidden rounded-xl border border-[#eaa4bb]"><ReleaseArtwork index={index}/></div>
      </div>
      <section id="work" aria-label="Selected releases" className="grid gap-6 border-t border-[#665360] pt-5 md:grid-cols-[1fr_1.1fr]">
        <div className="grid gap-1" role="group" aria-label="Choose a project">
          {projects.map((item, i) => <button key={item.name} type="button" aria-pressed={i === index} onClick={() => setIndex(i)} className={`flex min-h-11 items-center gap-3 rounded-md px-3 text-left text-sm font-semibold ${i === index ? 'bg-[#ffd0dc] text-[#241720]' : 'text-[#f2d9e4] hover:bg-[#3a2936]'}`}><span className="font-mono">0{i + 1}</span>{item.name}<span className="ml-auto"><Icon name="arrow" size={16}/></span></button>)}
        </div>
        <article aria-live="polite" className="border-l border-[#665360] pl-5">
          <p className={`${mono} text-[#ffd0dc]`}>{project.kind} / {project.status}</p>
          <h2 className="mt-1 break-words font-display text-3xl font-bold">{project.name}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#ead4df]">{project.desc}</p>
          <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#ffd0dc] hover:underline" href={project.url} {...external}>Visit project <Icon name="up" size={15}/></a>
        </article>
      </section>
    </section>
  </div>
}

function Workbench() {
  const [opened, setOpened] = useState<number | null>(0)
  const project = opened === null ? null : projects[opened]
  return <div className="bg-[#102a23] text-[#e8faec]">
    <SiteNav tone="green"/>
    <section id="intro" className={`${shell} grid items-center gap-8 py-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-12 lg:py-16`}>
      <div>
        <p className={`text-[#c6edaa] ${mono}`}>03 / VS Workbench</p>
        <h1 className="mt-4 font-display text-[clamp(3rem,6.5vw,6.8rem)] leading-[.92] font-bold tracking-[-.075em]">Make<br/><span className="text-[#d4f9ad]">yourself</span><br/>at home.</h1>
        <p className="mt-5 max-w-[360px] text-[16px] leading-relaxed text-[#cde6d7]">I’m Vansh, a full-stack developer. Open a project, read the notes, or grab my résumé. This desktop is yours to explore.</p>
        <a href="#work" className={`${button} mt-6 rounded-md bg-[#d4f9ad] text-[#173629] hover:bg-white`}>Open the workbench <Icon name="arrow"/></a>
      </div>
      <div id="work" className="min-w-0 overflow-hidden rounded-xl border border-[#81ad99] bg-[#173c30] shadow-[0_18px_60px_#05120db0]">
        <div className="flex min-h-12 items-center gap-2 border-b border-[#81ad99] bg-[#d4f9ad] px-4 text-[#173629]"><Icon name="folder"/><span className="font-mono text-sm font-medium">VS_WORKBENCH</span><span className="ml-auto font-mono text-sm">● READY</span></div>
        <div className="relative grid gap-3 overflow-hidden bg-[radial-gradient(#9ac6a94d_1px,transparent_1px)] bg-size-[19px_19px] p-3 sm:grid-cols-[136px_1fr] sm:p-5">
          <div className="grid grid-cols-3 gap-1.5 self-start sm:grid-cols-1" role="group" aria-label="Desktop projects">
            {projects.map((item, i) => <button type="button" key={item.name} aria-pressed={opened === i} onClick={() => setOpened(i)} className={`flex min-w-0 flex-col items-center justify-center gap-1 rounded-md border p-2 text-center font-mono text-sm break-words ${opened === i ? 'border-[#d4f9ad] bg-[#d4f9ad] text-[#173629]' : 'border-[#81ad99] bg-[#1b4639] text-[#e8faec] hover:bg-[#285e4d]'}`}><Icon name={item.icon} size={20}/><span className="max-w-full">{['Campus', 'GitGrind', 'PortGen'][i]}</span></button>)}
          </div>
          <div className="min-h-[250px] min-w-0 overflow-hidden rounded-lg border border-[#81ad99] bg-[#eff5e8] text-[#173629]">
            {project ? <>
              <div className="flex min-h-11 items-center gap-2 border-b border-[#81ad99] bg-[#cfe6ca] pl-3"><Icon name="file" size={16}/><span className="min-w-0 break-all font-mono text-sm">project_0{opened! + 1}.app</span><button type="button" onClick={() => setOpened(null)} aria-label="Close project window" className="ml-auto grid size-11 shrink-0 place-items-center border-l border-[#81ad99] hover:bg-[#b8d6b3]"><Icon name="close" size={17}/></button></div>
              <article aria-live="polite" className="p-4 sm:p-5"><p className={`${mono} text-[#365b48]`}>{project.status} / Project</p><h2 className="mt-1 break-words font-display text-[clamp(1.5rem,3vw,2.3rem)] leading-none font-bold tracking-tight">{project.name}</h2><p className="mt-3 text-sm leading-relaxed">{project.desc}</p><p className="mt-3 font-mono text-sm text-[#365b48]">{project.stack}</p><a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4" href={project.url} {...external}>Open project <Icon name="up" size={15}/></a></article>
            </> : <p className="grid min-h-[250px] place-items-center p-5 text-center font-mono text-sm" role="status">Select a desktop icon to open a project.</p>}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-x-4 border-t border-[#81ad99] bg-[#0e2920] px-3 sm:px-5">
          <a className="inline-flex min-h-11 items-center gap-2 font-mono text-sm hover:underline" href={resume} {...external}><Icon name="file" size={16}/> résumé.pdf</a>
          <a className="inline-flex min-h-11 items-center gap-2 font-mono text-sm hover:underline" href={contact}><Icon name="mail" size={16}/> contact</a>
        </div>
      </div>
    </section>
  </div>
}

const views: (() => ReactNode)[] = [Blueprint, ReleaseRoom, Workbench]
function getConcept() {
  const id = new URLSearchParams(window.location.search).get('concept')
  return Math.max(0, concepts.findIndex(item => item.id === id))
}
export default function Concepts() {
  const [active, setActive] = useState(getConcept)
  useEffect(() => {
    const sync = () => setActive(getConcept())
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [])
  function select(index: number) {
    if (index === active) return
    const url = new URL(window.location.href)
    url.searchParams.set('concept', concepts[index].id)
    url.hash = ''
    window.history.pushState(null, '', url)
    setActive(index)
  }
  const View = views[active]
  return <>
    <ConceptBar active={active} select={select}/>
    <main><View/></main>
    <footer className="border-t border-[#344259] bg-[#0f1726] text-[#e3edfd]">
      <div className={`${shell} flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3`}>
        <p className="text-sm"><span className="font-mono text-[#aac4fe]">0{active + 1} / {concepts[active].mood}</span> <span className="ml-1">{concepts[active].note}</span></p>
        <a className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline" href={github} {...external}>GitHub <Icon name="up" size={15}/></a>
      </div>
    </footer>
  </>
}
