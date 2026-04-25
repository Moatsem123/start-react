function BottomNav() {
    return (
      <nav className="fixed bottom-0 left-1/2 z-20 grid w-full max-w-[430px] -translate-x-1/2 grid-cols-4 border-t border-white/10 bg-[#071226]/95 px-4 py-3 backdrop-blur-xl">
        <button className="flex flex-col items-center gap-1 text-blue-400">
          <span className="text-xl">▦</span>
          <span className="text-[10px] font-black uppercase tracking-[0.18em]">
            Dashboard
          </span>
        </button>
  
        <button className="flex flex-col items-center gap-1 text-slate-500 transition hover:text-slate-300">
          <span className="text-xl">↔</span>
          <span className="text-[10px] font-black uppercase tracking-[0.18em]">
            Transact
          </span>
        </button>
  
        <button className="flex flex-col items-center gap-1 text-slate-500 transition hover:text-slate-300">
          <span className="text-xl">▣</span>
          <span className="text-[10px] font-black uppercase tracking-[0.18em]">
            Assets
          </span>
        </button>
  
        <button className="flex flex-col items-center gap-1 text-slate-500 transition hover:text-slate-300">
          <span className="text-xl">↺</span>
          <span className="text-[10px] font-black uppercase tracking-[0.18em]">
            History
          </span>
        </button>
      </nav>
    );
  }
  
  export default BottomNav;