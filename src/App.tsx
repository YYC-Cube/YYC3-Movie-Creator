import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const icons = {
  clapper: <><path d="M3.5 10h17v9a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1zM3.5 10 2.7 6.5l16.6-4 1 3.6zM7 5.5l3 3M13 4l3 3"/><path d="M8 15h8"/></>,
  compass: <><circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/></>,
  film: <><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16m10-16v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/></>,
  tv: <><rect x="3" y="7" width="18" height="13" rx="2"/><path d="m8 3 4 4 4-4"/></>,
  bookmark: <path d="M6 4h12v16l-6-4-6 4z"/>,
  studio: <><path d="m12 2 2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2zM19 15v6m-3-3h6"/></>,
  search: <><circle cx="10.7" cy="10.7" r="6.2"/><path d="m16 16 4 4"/></>,
  plus: <path d="M12 5v14M5 12h14"/>,
  play: <path d="M8 5.5a.7.7 0 0 1 1.1-.6l10 6.5a.7.7 0 0 1 0 1.2l-10 6.5a.7.7 0 0 1-1.1-.6z" fill="currentColor" stroke="none"/>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  left: <path d="m14 6-6 6 6 6"/>,
  right: <path d="m10 6 6 6-6 6"/>,
  flame: <path d="M12 22c4 0 7-3 7-7 0-2.5-1-4.5-3-6-.1 2-1 3-2 3 0-4-1-7-4-10 .1 4-1.1 6.1-3.3 8.5A7.1 7.1 0 0 0 5 15c0 4 3 7 7 7Zm0 0c-1.6 0-3-1.4-3-3 0-1.2.6-2.5 2-3.5 0 1.3.8 2 1.4 2.1.4-.5.6-1 .6-1.6 1.3.9 2 1.8 2 3 0 1.6-1.4 3-3 3Z"/>,
  check: <path d="m5 12 4 4L19 6"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  user: <><circle cx="12" cy="8" r="3"/><path d="M5.5 20v-2a6.5 6.5 0 0 1 13 0v2"/></>,
  image: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.3"/><path d="m3 17 5-4 3 3 4-5 6 6"/></>,
}

type IconName = keyof typeof icons
function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{icons[name]}</svg>
}

type Title = { id: string; name: string; creator: string; type: 'Movie' | 'Series'; genre: string; length: string; description: string; color: string; external?: string }
const feature: Title = { id: 'last-light', name: 'After the Last Light', creator: 'Maya Chen', type: 'Movie', genre: 'Sci-fi Drama', length: '1h 42m', description: "When the sun begins to fade, a young signal operator ventures beyond the city's edge in search of a voice she's only ever heard on the radio.", color: '#3d241e' }
const trending: Title[] = [
  { id: 'neon-rain', name: 'Neon Rain', creator: 'Jules Rivera', type: 'Series', genre: 'Sci-fi', length: '6 episodes', description: 'In a city that never dries out, a courier finds a message that was never meant to be delivered.', color: '#123b36' },
  { id: 'dustline', name: 'Dustline', creator: 'Noah Bennett', type: 'Movie', genre: 'Adventure', length: '1h 28m', description: 'A solitary driver crosses the desert with one last delivery and a reason not to look back.', color: '#523120' },
  { id: 'midnight', name: 'Midnight Frequency', creator: 'Amara Okafor', type: 'Series', genre: 'Mystery', length: '8 episodes', description: 'An underground DJ picks up a strange signal hidden between the tracks of her midnight set.', color: '#321c57' },
  { id: 'northbound', name: 'Northbound', creator: 'Leo Park', type: 'Movie', genre: 'Drama', length: '1h 17m', description: 'A hiker follows an old map into the mountains, looking for the place her father never quite made it to.', color: '#263a51' },
]
const sintel: Title = { id: 'sintel', name: 'Sintel', creator: 'Blender Foundation', type: 'Movie', genre: 'Fantasy', length: '15 min', description: 'A young traveler sets out to find her dragon friend in this animated open movie from the Blender Foundation. Licensed under CC BY 3.0.', color: '#423229', external: 'https://www.youtube.com/watch?v=eRsGyueVLvQ' }
const catalog = [feature, ...trending, sintel]
const navigation: { name: View; icon: IconName }[] = [
  { name: 'Discover', icon: 'compass' }, { name: 'Movies', icon: 'film' }, { name: 'Shows', icon: 'tv' }, { name: 'Watchlist', icon: 'bookmark' },
]
type View = 'Discover' | 'Movies' | 'Shows' | 'Watchlist' | 'My Studio'
type Scene = { id: number; title: string; notes: string }
type Draft = { id: number; title: string; format: 'Movie' | 'Series'; concept: string; scenes: Scene[]; video?: { name: string; url: string } }

const btn = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:text-[#a4a0ad]'
const primary = `${btn} bg-[#773bed] text-white hover:bg-[#6a2ddd]`
const secondary = `${btn} border border-[#38353e] bg-[#242228] text-[#f5f2fb] hover:bg-[#302d36]`
const field = 'min-h-11 w-full rounded-lg border border-[#413c49] bg-[#141217] px-3 py-2.5 text-sm text-white placeholder:text-[#aaa3b3]'

function Artwork({ title, className = '' }: { title: Title; className?: string }) {
  return <div className={`absolute inset-0 overflow-hidden ${className}`} style={{ backgroundColor: title.color }}>
    <div className="absolute inset-0 grid place-items-center text-white" aria-hidden="true"><Icon name="image" size={34}/></div>
    <img src={`/media/${title.id}.webp`} alt="" className="absolute inset-0 h-full w-full object-cover" onError={e => { e.currentTarget.hidden = true }}/>
  </div>
}

function TitleCard({ title, open }: { title: Title; open: (title: Title) => void }) {
  return <button onClick={() => open(title)} className="group block w-full min-w-0 rounded-xl text-left">
    <div className="relative aspect-[1.77] overflow-hidden rounded-[11px] bg-[#252128] ring-1 ring-inset ring-white/10">
      <Artwork title={title} className="transition-transform duration-300 group-hover:scale-[1.045]"/>
      <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"/>
      <span className="absolute right-2.5 top-2.5 rounded-[5px] border border-white/20 bg-[#15121b] px-2 py-1 text-xs leading-none font-semibold tracking-wide text-[#f5f0fa] uppercase">{title.type}</span>
      <span className="absolute bottom-2.5 left-2.5 grid size-9 place-items-center rounded-full bg-[#15121b] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"><Icon name="play" size={19}/></span>
    </div>
    <h3 className="mt-2.5 font-display text-[18px] leading-tight font-semibold text-[#f7f4fa]">{title.name}</h3>
    <p className="mt-1 text-sm leading-5 text-[#b2adbb]">by {title.creator}</p>
  </button>
}

function StudioArt() {
  return <svg aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 hidden h-[158px] w-[250px] -translate-y-1/2 md:block xl:w-[286px]" viewBox="0 0 286 158" fill="none">
    <defs><linearGradient id="plate" x1="120" y1="36" x2="206" y2="128" gradientUnits="userSpaceOnUse"><stop stopColor="#4A2C82"/><stop offset="1" stopColor="#22133F"/></linearGradient></defs>
    <path d="M27 114C86 162 210 23 266 40S169 137 107 139 110 63 229 20" stroke="#8451D1" strokeOpacity=".55"/>
    <path d="M66 120c51 7 157-95 193-75 28 16-81 82-130 89" stroke="#8451D1" strokeOpacity=".35" strokeDasharray="3 5"/>
    <g transform="rotate(-12 161 78)">
      <rect x="111" y="62" width="100" height="59" rx="9" fill="url(#plate)" stroke="#A87BFB" strokeWidth="1.5"/>
      <path d="M112 76h98" stroke="#9E70F5"/>
      <path d="m156 85 17 10-17 10V85Z" fill="#C2A1FF"/>
      <g transform="rotate(-14 111 65)"><rect x="111" y="48" width="100" height="17" rx="4" fill="#8D5DDE" stroke="#C8A6FF" strokeWidth="1.5"/><path d="m128 49-10 15m32-15-10 15m32-15-10 15m32-15-10 15" stroke="#3B225F" strokeWidth="7"/></g>
    </g>
    <path d="m225 77 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8ZM76 45l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6ZM244 26v12m-6-6h12" fill="#A67AFF" stroke="#A67AFF" strokeLinecap="round"/>
    <circle cx="90" cy="105" r="2.5" fill="#AD86F9"/><circle cx="252" cy="107" r="2" fill="#AD86F9"/><circle cx="187" cy="23" r="2" fill="#AD86F9"/>
  </svg>
}

function Dialog({ children, close, label }: { children: ReactNode; close: () => void; label: string }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = ref.current
    const opener = document.activeElement
    node?.showModal()
    return () => {
      node?.close()
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])
  return <dialog ref={ref} aria-label={label} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-[#41384a] bg-[#1b181f] p-0 text-[#f9f6fc] shadow-2xl backdrop:bg-black/80">
    <div className="relative">
      <button type="button" onClick={close} aria-label="Close dialog" className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full border border-[#5a4e61] bg-[#17141b] text-white hover:bg-[#322b39]"><Icon name="close"/></button>
      {children}
    </div>
  </dialog>
}

export default function App() {
  const [view, setView] = useState<View>('Discover')
  const [query, setQuery] = useState('')
  const [offset, setOffset] = useState(0)
  const [watchlist, setWatchlist] = useState<string[]>([])
  const [active, setActive] = useState<Title | null>(null)
  const [videoError, setVideoError] = useState(false)
  const [projects, setProjects] = useState<Draft[]>([])
  const [draft, setDraft] = useState<Draft | null>(null)
  const [footageError, setFootageError] = useState(false)
  const [notice, setNotice] = useState('')
  const counter = useRef(0)
  const videoUrls = useRef<string[]>([])
  const menuItems = [...navigation, { name: 'My Studio' as const, icon: 'studio' as const }]
  const searchTerm = query.trim().toLowerCase()
  const navigatingSearch = Boolean(searchTerm)

  useEffect(() => () => { videoUrls.current.forEach(url => URL.revokeObjectURL(url)) }, [])
  function navigate(next: View) {
    setQuery('')
    setView(next)
    window.scrollTo(0, 0)
  }
  function open(title: Title) {
    setVideoError(false)
    setActive(title)
  }
  function toggleWatch(title: Title) {
    const saved = watchlist.includes(title.id)
    setWatchlist(ids => saved ? ids.filter(id => id !== title.id) : [...ids, title.id])
    setNotice(saved ? `Removed ${title.name} from your watchlist.` : `Added ${title.name} to your watchlist.`)
  }
  function startProject() {
    setFootageError(false)
    setDraft({ id: ++counter.current, title: '', format: 'Movie', concept: '', scenes: [] })
  }
  function saveProject(event: FormEvent) {
    event.preventDefault()
    if (!draft || !draft.title.trim()) return
    const saved = { ...draft, title: draft.title.trim() }
    setProjects(items => items.some(item => item.id === saved.id) ? items.map(item => item.id === saved.id ? saved : item) : [...items, saved])
    setDraft(null)
    navigate('My Studio')
    setNotice(`Saved ${saved.title} for this session.`)
  }

  function navItem(item: typeof menuItems[number]) {
    const selected = view === item.name && !navigatingSearch
    return <button key={item.name} type="button" onClick={() => navigate(item.name)} aria-current={selected ? 'page' : undefined} className={`flex min-h-11 min-w-11 shrink-0 items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors lg:w-full ${selected ? 'bg-[#2b2042] text-[#cfb6ff] ring-1 ring-inset ring-[#3d2a59]' : 'text-[#bdb7c5] hover:bg-[#242127] hover:text-white'}`}>
      <Icon name={item.icon} size={18}/><span className="whitespace-nowrap">{item.name}</span>
    </button>
  }

  const results = navigatingSearch ? catalog.filter(title => `${title.name} ${title.creator} ${title.genre} ${title.type}`.toLowerCase().includes(searchTerm)) : catalog.filter(title => view === 'Movies' ? title.type === 'Movie' : view === 'Shows' ? title.type === 'Series' : watchlist.includes(title.id))
  const orderedTrending = [...trending.slice(offset), ...trending.slice(0, offset)]
  const grid = 'grid grid-cols-1 gap-x-4 gap-y-6 min-[440px]:grid-cols-2 xl:grid-cols-4'
  const profiles = <span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#513a70] bg-[#332347] text-[#d9c3ff]"><Icon name="user" size={17}/></span>

  return <div className="min-h-screen bg-[#101013] text-[#f6f4f8]">
    <aside className="border-b border-[#29262e] bg-[#161518] lg:fixed lg:inset-y-0 lg:left-0 lg:z-10 lg:flex lg:w-[224px] lg:flex-col lg:border-r lg:border-b-0">
      <button onClick={() => navigate('Discover')} aria-label="Reelroom home" className="mx-4 mt-4 inline-flex min-h-11 items-center gap-2.5 rounded-lg text-left lg:mx-5 lg:mt-6">
        <span className="grid size-9 place-items-center rounded-[10px] bg-[#773bed] text-white shadow-[0_3px_16px_#773bed45]"><Icon name="clapper" size={20}/></span>
        <span className="font-display text-[25px] leading-none font-bold tracking-[-0.045em]">reelroom<span className="text-[#af85ff]">.</span></span>
      </button>
      <nav aria-label="Main navigation" className="mt-1 flex gap-1 overflow-x-auto px-4 py-3 lg:mt-[37px] lg:block lg:space-y-7 lg:overflow-visible lg:px-3.5 lg:py-0">
        <div className="flex gap-1 lg:block lg:space-y-1">
          <p className="mb-2.5 hidden px-3 text-sm font-semibold tracking-[.09em] text-[#a6a0af] uppercase lg:block">Browse</p>
          {navigation.map(navItem)}
        </div>
        <div className="lg:border-t lg:border-[#2c2931] lg:pt-6">
          <p className="mb-2.5 hidden px-3 text-sm font-semibold tracking-[.09em] text-[#a6a0af] uppercase lg:block">Create</p>
          {navItem(menuItems[4])}
        </div>
      </nav>
      <div className="mt-auto hidden border-t border-[#2d2933] px-4 py-4 lg:block">
        <button onClick={() => navigate('My Studio')} className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-1.5 text-left hover:bg-[#242127]">
          {profiles}
          <span className="min-w-0 flex-1"><span className="block text-sm leading-5 font-semibold">Guest Creator</span><span className="block text-sm leading-5 text-[#b4aabd]">Local session</span></span>
          <Icon name="right" size={15}/>
        </button>
      </div>
    </aside>

    <main className="mx-auto min-w-0 max-w-[1800px] px-4 pb-9 sm:px-7 lg:ml-[224px] lg:px-8 xl:px-9">
      <header className="flex min-h-[82px] flex-wrap items-center justify-between gap-3 py-3 sm:flex-nowrap">
        <label className="flex h-11 min-w-0 flex-1 items-center gap-2.5 rounded-[9px] border border-[#2f2c35] bg-[#1c1b20] px-3.5 text-[#b9b1c4] sm:max-w-[388px]">
          <Icon name="search" size={18}/>
          <input type="search" aria-label="Search movies, shows, and creators" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search movies, shows, creators..." className="h-full min-w-0 flex-1 bg-transparent text-sm text-white placeholder:text-[#b4adbd] [&::-webkit-search-cancel-button]:appearance-none"/>
          {query && <button type="button" aria-label="Clear search" className="-mr-3 grid size-11 shrink-0 place-items-center" onClick={() => setQuery('')}><Icon name="close" size={16}/></button>}
        </label>
        <button onClick={startProject} className={`${primary} shrink-0`}><Icon name="plus" size={17}/><span>Create<span className="hidden min-[480px]:inline"> Project</span></span></button>
      </header>

      {view === 'Discover' && !navigatingSearch ? <>
        <section aria-labelledby="feature-heading" className="relative isolate flex min-h-[410px] items-end overflow-hidden rounded-2xl border border-[#433238] bg-[#2c1f1e] sm:min-h-[425px] lg:items-center">
          <Artwork title={feature} className="-z-20 [&>img]:object-[62%_center] sm:[&>img]:object-center"/>
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#100d13_0%,#100d13e8_21%,#100d1370_48%,#100d130a_79%),linear-gradient(0deg,#100d13a8,transparent_60%)]"/>
          <div className="w-full px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
            <span className="inline-flex items-center gap-2 rounded-[6px] border border-[#9a6ece] bg-[#331d49] px-2.5 py-1.5 text-xs leading-none font-bold tracking-[.12em] text-[#e7d5ff] uppercase"><span className="size-1.5 rounded-full bg-[#bd96ff]"/>Featured premiere</span>
            <h1 id="feature-heading" className="mt-3.5 font-display text-[clamp(3rem,5.4vw,5.1rem)] leading-[.94] font-bold tracking-[-.055em] text-[#fff8f7]">After the<br/>Last Light</h1>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm font-medium text-[#e0d8df]"><span>2025</span><span aria-hidden="true" className="text-[#bd96ff]">•</span><span>{feature.genre}</span><span aria-hidden="true" className="text-[#bd96ff]">•</span><span>{feature.length}</span></p>
            <p className="mt-2.5 max-w-[395px] text-sm leading-6 text-[#e0d8df]">{feature.description}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button onClick={() => open(feature)} className={primary}><Icon name="play" size={18}/>Watch Preview</button>
              <button onClick={() => toggleWatch(feature)} aria-pressed={watchlist.includes(feature.id)} className={`${btn} border border-[#81747f] bg-[#201a22] text-white hover:bg-[#352b39]`}><Icon name={watchlist.includes(feature.id) ? 'check' : 'plus'} size={17}/>{watchlist.includes(feature.id) ? 'On Watchlist' : 'Watchlist'}</button>
            </div>
          </div>
        </section>

        <section aria-labelledby="trending-heading" className="mt-6">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-x-3">
            <h2 id="trending-heading" className="flex items-center gap-2.5 font-display text-[26px] leading-tight font-semibold tracking-[-.025em]"><span className="text-[#b78bff]"><Icon name="flame" size={23}/></span>Trending Now</h2>
            <div className="flex items-center gap-1.5">
              <button aria-label="Move last title to the front" onClick={() => setOffset(n => (n + trending.length - 1) % trending.length)} className="grid size-11 place-items-center rounded-lg border border-[#343039] bg-[#1d1b21] text-[#d3cbdc] hover:bg-[#332841]"><Icon name="left" size={17}/></button>
              <button aria-label="Move first title to the end" onClick={() => setOffset(n => (n + 1) % trending.length)} className="grid size-11 place-items-center rounded-lg border border-[#343039] bg-[#1d1b21] text-[#d3cbdc] hover:bg-[#332841]"><Icon name="right" size={17}/></button>
            </div>
          </div>
          <div className={grid}>{orderedTrending.map(title => <TitleCard key={title.id} title={title} open={open}/>)}</div>
        </section>

        <section aria-labelledby="banner-heading" className="relative isolate mt-8 flex min-h-[143px] items-center overflow-hidden rounded-2xl border border-[#483267] bg-[linear-gradient(105deg,#241a34,#2a1943_72%,#22172f)] px-5 py-5 sm:px-7">
          <StudioArt/>
          <span className="mr-4 hidden size-12 shrink-0 place-items-center self-start rounded-[13px] border border-[#6a4a93] bg-[#3c265a] text-[#d5b7ff] min-[480px]:grid"><Icon name="studio" size={23}/></span>
          <div className="relative">
            <h2 id="banner-heading" className="font-display text-[24px] leading-tight font-semibold tracking-[-.02em]">Your story belongs on screen.</h2>
            <p className="mt-1 text-sm text-[#dbcee8]">Start a movie or series in Reelroom Studio.</p>
            <button onClick={() => navigate('My Studio')} className="mt-1 flex min-h-11 items-center gap-2 rounded text-sm font-semibold text-[#d9bcff] hover:text-white">Open Studio <Icon name="arrow" size={16}/></button>
          </div>
        </section>

        <section className="mt-8" aria-labelledby="open-cinema">
          <h2 id="open-cinema" className="font-display text-[26px] font-semibold tracking-tight">Open Cinema</h2>
          <p className="mt-1 mb-4 text-sm text-[#b8b0c2]">Watch full-length shorts from independent creators.</p>
          <div className={grid}><TitleCard title={sintel} open={open}/></div>
        </section>
      </> : view === 'My Studio' && !navigatingSearch ? <section className="py-5">
        <p className="text-sm font-semibold tracking-[.14em] text-[#c8a5ff] uppercase">Creator workspace</p>
        <h1 className="mt-2 font-display text-5xl font-bold tracking-tight">My Studio</h1>
        <p className="mt-3 text-[#c7bfce]">Plan a movie or series, outline scenes, and preview your footage. Projects stay in this session and aren’t published.</p>
        {projects.length ? <div className={`${grid} mt-7`}>{projects.map(project => <button key={project.id} onClick={() => { setFootageError(false); setDraft(project) }} className="rounded-xl border border-[#413453] bg-[#231a2e] p-5 text-left hover:bg-[#30223f]">
          <span className="text-[#c8a5ff]"><Icon name="clapper" size={26}/></span><p className="mt-3 break-words font-display text-xl font-semibold">{project.title}</p>
          <p className="mt-1 text-sm text-[#c7bfce]">{project.format} · {project.scenes.length} {project.scenes.length === 1 ? 'scene' : 'scenes'}</p>
        </button>)}</div> : <div className="mt-7 rounded-2xl border border-[#423450] bg-[#231a2e] px-6 py-8">
          <h2 className="font-display text-2xl font-semibold">Start with an idea</h2><p className="mt-1 text-sm text-[#c7bfce]">Give your project a title, then add a concept or your first scene.</p>
          <button className={`${primary} mt-4`} onClick={startProject}><Icon name="plus" size={17}/>New Project</button>
        </div>}
      </section> : <section className="py-5">
        <h1 className="font-display text-5xl font-bold tracking-tight">{navigatingSearch ? 'Search results' : view}</h1>
        <p className="mt-3 break-words text-[#c7bfce]">{navigatingSearch ? `${results.length} ${results.length === 1 ? 'match' : 'matches'} for “${query.trim()}”` : view === 'Watchlist' ? `${results.length} saved ${results.length === 1 ? 'title' : 'titles'} in this session.` : `Browse ${view.toLowerCase()} from the Reelroom library.`}</p>
        {results.length ? <div className={`${grid} mt-6`}>{results.map(title => <TitleCard key={title.id} title={title} open={open}/>)}</div> : <div className="mt-6 rounded-xl border border-[#353039] bg-[#1b181f] p-6">
          <p className="text-[#d0c6d8]">{navigatingSearch ? 'Try another title, creator, or genre.' : 'Add a title to your watchlist to find it here later.'}</p>
          <button className={`${secondary} mt-4`} onClick={() => navigate('Discover')}>Back to Discover <Icon name="arrow" size={16}/></button>
        </div>}
      </section>}
      <p role="status" className="sr-only">{notice}</p>
    </main>

    {active && <Dialog close={() => setActive(null)} label={active.name}>
      <div className="relative aspect-video bg-black">
        {active.external ? <iframe title={`${active.name} by ${active.creator}`} className="h-full w-full" src="https://www.youtube-nocookie.com/embed/eRsGyueVLvQ" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen/> : videoError ? <><Artwork title={active}/><p className="absolute bottom-4 left-4 rounded-lg bg-black p-3 text-sm" role="status">This preview couldn’t be played.</p></> : <video className="h-full w-full" src={`/media/${active.id}.mp4`} poster={`/media/${active.id}.webp`} controls playsInline autoPlay muted aria-label={`${active.name} concept preview`} onError={() => setVideoError(true)}/>}
      </div>
      <div className="p-5 sm:p-7">
        <p className="text-sm font-semibold text-[#c9a7ff]">{active.external ? 'Open movie · 15 min' : `Concept preview · 8 sec · ${active.genre}`}</p>
        <h2 className="mt-1 font-display text-4xl font-semibold tracking-tight">{active.name}</h2>
        <p className="mt-1 text-sm text-[#c7bfce]">by {active.creator}</p>
        <p className="mt-3 text-sm leading-6 text-[#e0d9e6]">{active.description}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button className={secondary} onClick={() => toggleWatch(active)} aria-pressed={watchlist.includes(active.id)}><Icon name={watchlist.includes(active.id) ? 'check' : 'plus'} size={17}/>{watchlist.includes(active.id) ? 'On Watchlist' : 'Add to Watchlist'}</button>
          {active.external && <a href={active.external} target="_blank" rel="noreferrer" className={secondary}>Watch on YouTube <Icon name="arrow" size={16}/></a>}
        </div>
      </div>
    </Dialog>}

    {draft && <Dialog close={() => setDraft(null)} label="Project editor">
      <form onSubmit={saveProject} className="space-y-4 p-5 pt-7 sm:p-7">
        <h2 className="pr-12 font-display text-3xl font-semibold tracking-tight">{projects.some(project => project.id === draft.id) ? 'Edit project' : 'Create a project'}</h2>
        <p className="text-sm text-[#c7bfce]">Build an outline and optionally add a video from this device. Nothing is uploaded or published.</p>
        <div className="grid gap-3 sm:grid-cols-[2fr_1fr]">
          <label className="block text-sm font-medium">Title<input autoFocus required maxLength={100} value={draft.title} onChange={e => setDraft({ ...draft, title: e.target.value })} placeholder="e.g. The Quiet Hours" className={`${field} mt-1.5`}/></label>
          <label className="block text-sm font-medium">Format<select value={draft.format} onChange={e => setDraft({ ...draft, format: e.target.value as Draft['format'] })} className={`${field} mt-1.5 min-h-11`}><option>Movie</option><option>Series</option></select></label>
        </div>
        <label className="block text-sm font-medium">Concept<textarea rows={3} maxLength={2000} value={draft.concept} onChange={e => setDraft({ ...draft, concept: e.target.value })} placeholder="What is your story about?" className={`${field} mt-1.5 block`}/></label>
        <fieldset className="space-y-3 border-t border-[#41374a] pt-3">
          <legend className="pr-3 text-sm font-semibold">Scene outline</legend>
          {draft.scenes.map((scene, index) => {
            const edit = (updates: Partial<Scene>) => setDraft({ ...draft, scenes: draft.scenes.map(item => item.id === scene.id ? { ...item, ...updates } : item) })
            return <div key={scene.id} className="space-y-2 rounded-xl border border-[#41374a] p-3">
              <div className="flex items-center justify-between text-sm"><label htmlFor={`scene-${scene.id}`}>Scene {index + 1}</label><button type="button" aria-label={`Remove scene ${index + 1}`} onClick={() => setDraft({ ...draft, scenes: draft.scenes.filter(item => item.id !== scene.id) })} className="grid size-11 place-items-center rounded-lg text-[#dbcced] hover:bg-[#372b44]"><Icon name="close" size={17}/></button></div>
              <input id={`scene-${scene.id}`} value={scene.title} onChange={e => edit({ title: e.target.value })} placeholder="Scene title" className={field}/>
              <textarea aria-label={`Notes for scene ${index + 1}`} rows={2} value={scene.notes} onChange={e => edit({ notes: e.target.value })} placeholder="What happens in this scene?" className={field}/>
            </div>
          })}
          <button type="button" className={secondary} onClick={() => setDraft({ ...draft, scenes: [...draft.scenes, { id: ++counter.current, title: '', notes: '' }] })}><Icon name="plus" size={17}/>Add Scene</button>
        </fieldset>
        <label className="block text-sm font-medium">Local footage<input type="file" accept="video/*" className={`${field} mt-1.5 block min-h-11 file:mr-3 file:text-[#d8b9ff]`} onChange={e => {
          const file = e.target.files?.[0]
          if (!file) return
          const url = URL.createObjectURL(file)
          videoUrls.current.push(url)
          setFootageError(false)
          setDraft({ ...draft, video: { name: file.name, url } })
        }}/></label>
        {draft.video && <div><p className="mb-2 break-all text-sm text-[#d0c4da]">{draft.video.name}</p>{footageError ? <p role="status" className="rounded-lg bg-[#311e30] p-3 text-sm text-[#f4dded]">This video format couldn’t be played. Try an MP4 file.</p> : <video key={draft.video.url} controls playsInline src={draft.video.url} aria-label="Preview your footage" className="max-h-72 w-full rounded-lg bg-black" onError={() => setFootageError(true)}/>}<button type="button" className={`${secondary} mt-2`} onClick={() => setDraft({ ...draft, video: undefined })}>Remove Footage</button></div>}
        <div className="flex flex-wrap justify-end gap-2 pt-2"><button type="button" onClick={() => setDraft(null)} className={secondary}>Cancel</button><button type="submit" disabled={!draft.title.trim()} className={primary}>Save Project</button></div>
      </form>
    </Dialog>}
  </div>
}
