function BalanceCard({ balance }) {
    return (
      <section className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#3678ff] via-[#2367ee] to-[#075ee8] p-8 shadow-2xl shadow-blue-900/40">
        <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute bottom-[-50px] left-[-20px] h-44 w-44 rounded-full bg-cyan-300/20 blur-2xl" />
  
        <div className="relative z-10">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-100">
            Current Balance
          </p>
  
          <h2 className="mt-4 text-2xl font-bold text-white">
  $
  {balance.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}
</h2>
  
          <div className="mt-28 flex items-end justify-between">
            <div className="flex -space-x-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#062033] ring-2 ring-blue-500">
                📊
              </div>
  
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-400/90 text-white ring-2 ring-blue-500">
                ↗
              </div>
            </div>
  
            <div className="text-5xl text-blue-200/30">▣</div>
          </div>
        </div>
      </section>
    );
  }
  
  export default BalanceCard;