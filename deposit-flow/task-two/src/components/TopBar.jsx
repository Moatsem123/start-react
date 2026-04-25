function TopBar() {
    return (
      <header className="relative z-10 flex items-center justify-between border-b border-white/5 bg-[#071226]/95 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-400/20 ring-1 ring-white/10">
            <span className="text-sm font-bold text-cyan-300">D</span>
          </div>
  
          <h1 className="text-lg font-bold tracking-tight text-white">
            Deposit Flow
          </h1>
        </div>
  
        <button className="flex h-10 w-10 items-center justify-center rounded-2xl text-slate-400 transition hover:bg-white/5 hover:text-white">
          <span className="text-lg">⚙</span>
        </button>
      </header>
    );
  }
  
  export default TopBar;