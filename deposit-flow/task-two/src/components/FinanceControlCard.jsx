function FinanceControlCard() {
    return (
      <section className="rounded-[32px] border border-white/10 bg-[#0b1a2d]/80 p-8 shadow-xl shadow-black/20 backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-blue-200/80">
          Finance Control
        </p>
  
        <h2 className="mt-3 text-lg font-semibold text-slate-200">
          Deposit System
        </h2>
  
        <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/10 px-4 py-3 text-sm text-slate-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-lg shadow-emerald-400/50" />
          Live Balance Status
        </div>
      </section>
    );
  }
  
  export default FinanceControlCard;