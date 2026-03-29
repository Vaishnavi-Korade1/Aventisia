import { ChevronDownIcon, SearchIcon, BellIcon } from '../icons/Icons'

// Top navigation bar component
function Topbar() {
  return (
    <header className="h-14 bg-brand-dark rounded-[14px] flex items-center justify-between pl-5 pr-4 shrink-0 shadow-md">
      {/* Left Area */}
      <div className="flex items-center shrink-0">
        {/* Logo / Brand */}
        <div className="flex items-center gap-2 cursor-pointer">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-500">
            <path d="M4 14l4-8 3 6 4-8 5 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span className="text-[15px] font-semibold text-white tracking-wide">Worcspace</span>
        </div>

        {/* Workspace selector */}
        <button
          type="button"
          className="ml-6 flex items-center gap-1.5 text-[11px] text-indigo-100 bg-[#2b2765] hover:bg-[#36317b] px-3 py-1.5 rounded-lg transition-colors font-medium border border-transparent hover:border-[#423d94]"
        >
          Workspace 1
          <div className="opacity-70">
            <ChevronDownIcon />
          </div>
        </button>
      </div>

      {/* Center Search bar */}
      <div className="flex-1 max-w-2xl px-4 flex justify-center">
        <div className="flex items-center gap-2.5 bg-[#25225c] border border-[#302c70] rounded-lg px-3 py-[7px] w-full max-w-lg transition-colors focus-within:border-primary-500 focus-within:bg-[#282463]">
          <div className="text-indigo-300">
            <SearchIcon />
          </div>
          <input
            type="text"
            className="bg-transparent text-sm text-white outline-none flex-1 placeholder:text-indigo-300/70"
            placeholder="Search..."
          />
          <span className="text-[10px] text-indigo-200 bg-[#353177] px-1.5 py-0.5 rounded border border-[#443e99] font-medium tracking-widest uppercase">⌘K</span>
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center justify-end gap-4 w-[240px] shrink-0">
        <button type="button" className="text-indigo-300 hover:text-white transition-colors relative p-1" aria-label="Notifications">
          <BellIcon />
        </button>

        {/* Avatar */}
        <button type="button" className="w-[34px] h-[34px] rounded-full bg-[#4f46e5] flex items-center justify-center text-white text-xs font-semibold hover:bg-primary-500 transition-colors border border-[#3d378a]">
          GK
        </button>
      </div>
    </header>
  )
}

export default Topbar
