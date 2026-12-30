import { useState } from 'react'
import {
  Activity,
  ArrowUpRight,
  Bookmark,
  Check,
  Clock3,
  Code2,
  Compass,
  Flame,
  Heart,
  History,
  Home,
  Menu,
  MessageCircle,
  Play,
  Search,
  Settings,
  Sparkles,
  TrendingUp,
  X as XIcon,
} from 'lucide-react'

const POSTS = [
  {
    id: 1,
    platform: 'YouTube',
    creator: 'AI Explained',
    handle: '@ai-explained',
    time: '2 hours ago',
    title: 'AI Agents Are About to Change Everything',
    description:
      'A practical look at autonomous agents, tool calling, and how the next generation of AI systems actually works.',
    tags: ['AI Agents', 'Artificial Intelligence'],
    meta: '124K views · 8.2K likes',
    gradient: 'from-purple-600/40 via-fuchsia-500/20 to-[#171321]',
    visualTitle: 'THE AGE OF AI AGENTS',
    visualFooter: '18:42',
  },
  {
    id: 2,
    platform: 'GitHub',
    creator: 'browser-use',
    handle: 'github.com/browser-use',
    time: '5 hours ago',
    title: 'browser-use — Let AI agents use your browser',
    description:
      'Make websites accessible for AI agents. Automate browser tasks with natural language and Python.',
    tags: ['Python', 'Automation', 'AI'],
    meta: '16.8K stars · Python',
    language: 'Python',
    gradient: 'from-emerald-500/20 to-[#111b19]',
  },
  {
    id: 3,
    platform: 'Reddit',
    creator: 'r/LocalLLaMA',
    handle: 'Posted by u/agentbuilder',
    time: '4 hours ago',
    title: 'What is the best framework for building AI agents in 2026?',
    description:
      'I have been experimenting with different agent frameworks. Sharing my findings and looking for recommendations from the community.',
    tags: ['AI Agents', 'Discussion'],
    meta: '342 upvotes · 86 comments',
    community: 'LocalLLaMA',
    gradient: 'from-orange-500/25 to-[#211812]',
  },
  {
    id: 4,
    platform: 'X',
    creator: 'Andrej Karpathy',
    handle: '@karpathy',
    time: '6 hours ago',
    title: 'The future of programming is changing.',
    description:
      'The most interesting thing about AI is not just generating code. It is building systems that can understand, execute and improve entire workflows.',
    tags: ['AI', 'Programming'],
    meta: '2.4K likes · 348 reposts',
    gradient: 'from-sky-500/20 to-[#111820]',
  },
  {
    id: 5,
    platform: 'YouTube',
    creator: 'Fireship',
    handle: '@Fireship',
    time: 'Yesterday',
    title: 'I Built an AI Agent That Can Use My Computer',
    description:
      'A fast-paced walkthrough of computer-use agents, browser automation, and practical AI workflows.',
    tags: ['Automation', 'Tutorial'],
    meta: '98K views · 6.1K likes',
    gradient: 'from-blue-500/30 via-purple-500/20 to-[#141625]',
    visualTitle: 'BUILD YOUR FIRST AI AGENT',
    visualFooter: '12:35',
  },
  {
    id: 6,
    platform: 'GitHub',
    creator: 'langchain-ai',
    handle: 'github.com/langchain-ai',
    time: 'Yesterday',
    title: 'Deep Agents — Build more capable AI agents',
    description:
      'A framework for building agents that can plan, delegate tasks, and work through complex problems.',
    tags: ['Agents', 'Open Source'],
    meta: '4.2K stars · Python',
    language: 'Python',
    gradient: 'from-violet-500/25 to-[#191526]',
  },
  {
    id: 7,
    platform: 'Reddit',
    creator: 'r/artificial',
    handle: 'Posted by u/futurethinker',
    time: 'Yesterday',
    title: 'Are personal AI assistants the next big thing?',
    description:
      'A discussion about personalized AI assistants that learn from our habits, interests, and everyday activities.',
    tags: ['AI', 'Future Tech'],
    meta: '218 upvotes · 54 comments',
    community: 'artificial',
    gradient: 'from-orange-400/20 to-[#201b15]',
  },
  {
    id: 8,
    platform: 'X',
    creator: 'Sam Altman',
    handle: '@sama',
    time: '2 days ago',
    title: 'A new era of intelligent software.',
    description:
      'Software is moving toward systems that can take action, understand context, and help people accomplish more.',
    tags: ['Technology', 'AI'],
    meta: '5.1K likes · 602 reposts',
    gradient: 'from-cyan-500/20 to-[#11191c]',
  },
]

const NAV_ITEMS = [
  { name: 'Discover', icon: Compass },
  { name: 'Saved', icon: Bookmark },
  { name: 'History', icon: History },
]

const PLATFORMS = [
  { name: 'All', icon: Sparkles },
  { name: 'YouTube', icon: Play },
  { name: 'GitHub', icon: Code2 },
  { name: 'Reddit', icon: MessageCircle },
  { name: 'X', icon: XIcon },
]

function PostVisual({ post }) {
  if (post.platform === 'YouTube') {
    return (
      <div
        className={`platform-preview platform-youtube relative h-48 overflow-hidden bg-gradient-to-br ${post.gradient} p-5`}
      >
        <div className="absolute -right-5 -top-10 h-48 w-40 rounded-full border border-white/10" />
        <div className="absolute -right-1 top-5 h-28 w-28 rounded-full border border-white/10" />

        <span className="relative text-[10px] font-bold tracking-[3px] text-white/60">
          OMNIFEED / VIDEO
        </span>

        <p className="relative mt-5 max-w-[230px] text-2xl font-black leading-tight tracking-tight">
          {post.visualTitle}
        </p>

        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <span className="rounded-md bg-black/50 px-2 py-1 text-xs text-white">
            {post.visualFooter}
          </span>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-black">
            <Play size={17} fill="currentColor" />
          </div>
        </div>
      </div>
    )
  }

  if (post.platform === 'GitHub') {
    return (
      <div
        className={`platform-preview platform-github h-48 overflow-hidden bg-gradient-to-br ${post.gradient} p-5`}
      >
        <div className="mb-4 flex items-center gap-2 text-white/70">
          <Code2 size={17} />
          <span className="text-xs font-semibold">Repository preview</span>
        </div>

        <div className="space-y-2 rounded-xl border border-white/10 bg-black/30 p-3 font-mono text-xs">
          <p className="text-purple-300">const agent = new Agent()</p>
          <p className="text-emerald-300">await agent.run(task)</p>
          <p className="text-white/40">// Build something amazing</p>
        </div>

        <span className="mt-3 inline-block text-[10px] text-white/50">
          {post.language} · Open source
        </span>
      </div>
    )
  }

  if (post.platform === 'Reddit') {
    return (
      <div
        className={`platform-preview platform-reddit flex h-48 flex-col justify-between bg-gradient-to-br ${post.gradient} p-5`}
      >
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500/20 text-orange-300">
            <MessageCircle size={19} />
          </div>

          <span className="text-sm font-bold text-white/90">
            r/{post.community}
          </span>
        </div>

        <p className="max-w-[240px] text-lg font-semibold leading-snug text-white/90">
          Community discussions worth exploring.
        </p>

        <span className="text-[10px] text-white/50">
          REDDIT COMMUNITY
        </span>
      </div>
    )
  }

  return (
    <div
      className={`platform-preview platform-x flex h-48 flex-col justify-between bg-gradient-to-br ${post.gradient} p-5`}
    >
      <div className="flex items-center justify-between">
        <span className="text-lg font-black">𝕏</span>
        <span className="text-xs text-white/50">PUBLIC POST</span>
      </div>

      <p className="max-w-[290px] text-base font-medium leading-relaxed text-white/90">
        "{post.description}"
      </p>

      <span className="text-xs text-white/50">{post.handle}</span>
    </div>
  )
}

function App() {
  const [activeView, setActiveView] = useState('Discover')
  const [activePlatform, setActivePlatform] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [likedIds, setLikedIds] = useState([])
  const [savedIds, setSavedIds] = useState([])
  const [historyIds, setHistoryIds] = useState([])
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  function toggleId(id, setter) {
    setter((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    )
  }

  function markViewed(id) {
    setHistoryIds((current) =>
      current.includes(id) ? current : [id, ...current],
    )
  }

  const filteredPosts = POSTS.filter((post) => {
    const matchesPlatform =
      activePlatform === 'All' || post.platform === activePlatform

    const searchText = [
      post.title,
      post.description,
      post.creator,
      post.platform,
      ...post.tags,
    ]
      .join(' ')
      .toLowerCase()

    const matchesSearch = searchText.includes(searchQuery.toLowerCase())

    const matchesView =
      activeView === 'Discover' ||
      (activeView === 'Saved' && savedIds.includes(post.id)) ||
      (activeView === 'History' && historyIds.includes(post.id))

    return matchesPlatform && matchesSearch && matchesView
  })

  const trendingTopics = ['AI Agents', 'Machine Learning', 'React', 'Open Source']

  return (
    <div className="app-layout min-h-screen bg-[#09090f] text-[#f5f3ff]">

      {/* Mobile background overlay */}
      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-white/[0.07] bg-[#0e0e17] transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-white/[0.06] px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 shadow-lg shadow-purple-900/30">
              <Sparkles size={21} />
            </div>

            <div>
              <h1 className="text-lg font-bold tracking-tight">
                Omni<span className="text-violet-400">Feed</span>
              </h1>
              <p className="text-[9px] font-semibold tracking-[2px] text-white/35">
                ONE FEED. ALL DISCOVERY.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="rounded-lg p-2 text-white/50 hover:bg-white/10 lg:hidden"
          >
            <XIcon size={18} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-5 pt-9">
          <p className="mb-3 px-3 text-[10px] font-bold tracking-[2px] text-white/30">
            WORKSPACE
          </p>

          <nav className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              const isActive = activeView === item.name

              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => {
                    setActiveView(item.name)
                    setMobileMenuOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-[13px] font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-violet-500/15 text-violet-300'
                      : 'text-white/50 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}

                  {item.name === 'Saved' && savedIds.length > 0 && (
                    <span className="ml-auto rounded-full bg-violet-500/20 px-2 py-0.5 text-[10px] text-violet-300">
                      {savedIds.length}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* Personalization card */}
        <div className="mt-auto p-4">
          <div className="rounded-2xl border border-violet-400/15 bg-gradient-to-br from-violet-500/10 to-purple-900/5 p-4">
            <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
              <Activity size={19} />
            </div>

            <h3 className="text-sm font-semibold">Your feed, your way.</h3>

            <p className="mt-2 text-xs leading-relaxed text-white/45">
              Save and like content to build your own personalized discovery experience.
            </p>

            <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-1/3 rounded-full bg-violet-400" />
            </div>

            <p className="mt-2 text-[10px] text-violet-300/70">
              Personalization preview
            </p>
          </div>

          <button
            type="button"
            className="mt-4 flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/40 hover:bg-white/5 hover:text-white"
          >
            <Settings size={18} />
            Settings
          </button>

          <div className="mt-3 flex items-center gap-3 border-t border-white/[0.06] px-2 pt-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-600 text-sm font-bold">
              O
            </div>

            <div>
              <p className="text-sm font-semibold">Personal Workspace</p>
              <p className="text-[11px] text-white/35">Free account</p>
            </div>
          </div>
        </div>
      </aside>

            {/* DESKTOP SIDEBAR SPACER */}
      <div className="sidebar-spacer" aria-hidden="true" />

      {/* MAIN CONTENT */}
      <main className="app-main min-h-screen">

        {/* TOP BAR */}
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#0b0b13]/90 px-6 backdrop-blur-2xl sm:px-9 lg:px-11">

          <div className="flex items-center gap-3">

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="rounded-lg border border-white/10 p-2 text-white/70 lg:hidden"
            >
              <Menu size={20} />
            </button>

            <div>
              <p className="text-sm font-semibold text-white/90">
                Your discovery space
              </p>
              <p className="text-xs text-white/35">
                Explore what's happening across the internet.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 sm:flex">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="text-[11px] text-white/50">All systems ready</span>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-violet-400/20 bg-violet-500/10 text-sm font-bold text-violet-300">
              O
            </div>
          </div>
        </header>

        {/* PAGE BODY */}
        <div className="mx-auto max-w-[1500px] px-6 pb-20 pt-10 sm:px-9 lg:px-12">

          {/* HERO SECTION */}
          

            <section className="relative isolate overflow-hidden rounded-[28px] border border-violet-400/15 bg-gradient-to-br from-[#1b1530] via-[#11111d] to-[#101018] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.22)] sm:p-10 lg:p-12">

            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-violet-600/15 blur-[100px]" />

            <div className="relative max-w-3xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-3 py-1.5 text-[10px] font-bold tracking-[1.5px] text-violet-300">
                <Sparkles size={13} />
                ONE SEARCH. EVERYWHERE.
              </div>

              <h2 className="text-4xl font-extrabold leading-[1.12] tracking-[-1.5px] sm:text-5xl lg:text-[56px]">
                Find your next
                <br />
                <span className="bg-gradient-to-r from-violet-300 via-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                  rabbit hole.
                </span>
              </h2>

              <p className="mt-5 max-w-2xl text-[14px] leading-7 text-white/55 sm:text-[16px]">
                Discover videos, repositories, discussions and ideas from across the internet — all in one place.
              </p>

              {/* SEARCH BAR */}
              <div className="mt-8 flex max-w-2xl items-center gap-3 rounded-2xl border border-white/10 bg-[#09090f]/80 p-2 shadow-2xl shadow-black/20 focus-within:border-violet-400/40">
                <Search className="ml-3 shrink-0 text-violet-300" size={21} />

                <input
                  type="text"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search AI Agents, React, startups..."
                  className="min-w-0 flex-1 bg-transparent py-3 text-sm text-white outline-none placeholder:text-white/30"
                />

                <button
                  type="button"
                  onClick={() => setActiveView('Discover')}
                  className="hidden items-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-500 sm:flex"
                >
                  Search
                  <ArrowUpRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveView('Discover')}
                  className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-white sm:hidden"
                  aria-label="Search"
                >
                  <Search size={19} />
                </button>
              </div>

              {/* TRENDING SEARCHES */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="mr-1 text-xs text-white/35">
                  <Flame size={13} className="mr-1 inline" />
                  Trending:
                </span>

                {trendingTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => {
                      setSearchQuery(topic)
                      setActiveView('Discover')
                      setActivePlatform('All')
                    }}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11px] text-white/55 transition hover:border-violet-400/30 hover:text-violet-300"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* FEED HEADER */}
          <section className="mt-10 px-1 sm:px-2">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2 flex items-center gap-2 text-violet-300">
                  <TrendingUp size={16} />
                  <span className="text-[10px] font-bold tracking-[2px]">
                    EXPLORE CONTENT
                  </span>
                </div>

                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-[28px]">
                  {activeView === 'Discover'
                    ? 'Your discovery feed'
                    : activeView === 'Saved'
                      ? 'Your saved content'
                      : 'Your viewing history'}
                </h2>

                <p className="mt-2 text-xs text-white/55">
                  {filteredPosts.length} pieces of content found across platforms
                </p>
              </div>

              <div className="hidden items-center gap-2 text-xs text-white/40 sm:flex">
                <Clock3 size={14} />
                Updated just now
              </div>
            </div>

            {/* PLATFORM FILTERS */}
            <div className="mt-6 flex gap-2 overflow-x-auto pb-2">
              {PLATFORMS.map((platform) => {
                const Icon = platform.icon
                const isActive = activePlatform === platform.name

                return (
                  <button
                    key={platform.name}
                    type="button"
                    onClick={() => setActivePlatform(platform.name)}
                    className={`flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition ${
                      isActive
                        ? 'border-violet-400/30 bg-violet-500/15 text-violet-300'
                        : 'border-white/[0.07] bg-white/[0.02] text-white/45 hover:border-white/20 hover:text-white/80'
                    }`}
                  >
                    <Icon size={15} />
                    {platform.name}
                  </button>
                )
              })}
            </div>
          </section>

          {/* CONTENT CARDS */}
          {filteredPosts.length > 0 ? (
            <section className="mt-6 grid grid-cols-1 gap-6 pr-4 sm:pr-6 lg:pr-8 md:grid-cols-2 xl:grid-cols-3">
              {filteredPosts.map((post) => {
                const isLiked = likedIds.includes(post.id)
                const isSaved = savedIds.includes(post.id)
                const isViewed = historyIds.includes(post.id)
                const PlatformIcon =
                  PLATFORMS.find((item) => item.name === post.platform).icon

                return (
                  <article
                    key={post.id}
                    className="group relative overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#12121d] shadow-[0_8px_35px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/35 hover:shadow-[0_18px_55px_rgba(91,33,182,0.18)]"
                  >
                    <PostVisual post={post} />

                    <div className="p-6">
                      {/* PLATFORM AND TIME */}
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <PlatformIcon
                            size={15}
                            className={
                              post.platform === 'YouTube'
                                ? 'text-red-400'
                                : post.platform === 'GitHub'
                                  ? 'text-white'
                                  : post.platform === 'Reddit'
                                    ? 'text-orange-400'
                                    : 'text-white'
                            }
                          />

                          <span className="text-[11px] font-bold text-white/70">
                            {post.platform}
                          </span>
                        </div>

                        <span className="text-[10px] text-white/35">
                          {post.time}
                        </span>
                      </div>

                      {/* TITLE */}
                      <h3 className="line-clamp-2 min-h-[54px] text-[17px] font-bold leading-[1.35] text-white/95 transition-colors duration-200 group-hover:text-violet-300">
                        {post.title}
                      </h3>

                      {/* DESCRIPTION */}
                      <p className="mt-3 line-clamp-3 min-h-[57px] text-xs leading-relaxed text-white/45">
                        {post.description}
                      </p>

                      {/* CREATOR */}
                      <div className="mt-4 flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.07] text-[10px] font-bold text-violet-300">
                          {post.creator.charAt(0)}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-[11px] font-semibold text-white/75">
                            {post.creator}
                          </p>
                          <p className="truncate text-[10px] text-white/30">
                            {post.handle}
                          </p>
                        </div>
                      </div>

                      {/* TAGS */}
                      <div className="mt-4 flex flex-wrap gap-2">
                        {post.tags.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => setSearchQuery(tag)}
                            className="rounded-md bg-violet-500/[0.08] px-2 py-1 text-[10px] text-violet-300/80 hover:bg-violet-500/20"
                          >
                            #{tag.replaceAll(' ', '')}
                          </button>
                        ))}
                      </div>

                      {/* ACTIONS */}
                      <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
                        <span className="text-[10px] text-white/35">
                          {post.meta}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            title={isLiked ? 'Unlike' : 'Like'}
                            aria-label={isLiked ? 'Unlike post' : 'Like post'}
                            onClick={() => toggleId(post.id, setLikedIds)}
                            className={`rounded-lg p-2 transition ${
                              isLiked
                                ? 'bg-rose-500/10 text-rose-400'
                                : 'text-white/35 hover:bg-rose-500/10 hover:text-rose-400'
                            }`}
                          >
                            <Heart
                              size={17}
                              fill={isLiked ? 'currentColor' : 'none'}
                            />
                          </button>

                          <button
                            type="button"
                            title={isSaved ? 'Remove bookmark' : 'Bookmark'}
                            aria-label={isSaved ? 'Remove bookmark' : 'Save post'}
                            onClick={() => toggleId(post.id, setSavedIds)}
                            className={`rounded-lg p-2 transition ${
                              isSaved
                                ? 'bg-violet-500/15 text-violet-300'
                                : 'text-white/35 hover:bg-violet-500/10 hover:text-violet-300'
                            }`}
                          >
                            <Bookmark
                              size={17}
                              fill={isSaved ? 'currentColor' : 'none'}
                            />
                          </button>

                          <button
                            type="button"
                            title="Mark as viewed"
                            aria-label="Mark as viewed"
                            onClick={() => markViewed(post.id)}
                            className={`rounded-lg p-2 transition ${
                              isViewed
                                ? 'bg-emerald-500/10 text-emerald-400'
                                : 'text-white/35 hover:bg-white/10 hover:text-white'
                            }`}
                          >
                            {isViewed ? <Check size={17} /> : <ArrowUpRight size={17} />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                )
              })}
            </section>
          ) : (
            /* EMPTY STATE */
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/10 bg-white/[0.02] px-5 py-20 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-300">
                {activeView === 'Saved' ? (
                  <Bookmark size={25} />
                ) : activeView === 'History' ? (
                  <History size={25} />
                ) : (
                  <Search size={25} />
                )}
              </div>

              <h3 className="text-lg font-semibold">
                {activeView === 'Saved'
                  ? 'Nothing saved yet'
                  : activeView === 'History'
                    ? 'Your history is empty'
                    : 'No matching content found'}
              </h3>

              <p className="mt-2 max-w-sm text-sm text-white/40">
                {activeView === 'Saved'
                  ? 'Bookmark interesting content and it will appear here.'
                  : activeView === 'History'
                    ? 'Mark content as viewed to start building your history.'
                    : 'Try another search or select a different platform.'}
              </p>

              <button
                type="button"
                onClick={() => {
                  setActiveView('Discover')
                  setActivePlatform('All')
                  setSearchQuery('')
                }}
                className="mt-6 rounded-xl bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-violet-500"
              >
                Explore content
              </button>
            </div>
          )}

          {/* FOOTER */}
          <footer className="mt-14 border-t border-white/[0.06] pt-7 text-center">
            <div className="mb-2 flex items-center justify-center gap-2 text-white/30">
              <Home size={13} />
              <span className="text-[10px] font-semibold tracking-[2px]">
                OMNIFEED
              </span>
            </div>

            <p className="text-[11px] text-white/25">
              One place for everything worth discovering.
            </p>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App