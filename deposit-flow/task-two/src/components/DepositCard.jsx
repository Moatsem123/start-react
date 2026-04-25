function DepositCard({ amount, onAmountChange, onDeposit }) {
    return (
      <section className="rounded-[32px] border border-white/10 bg-[#0b1a2d]/90 p-7 shadow-xl shadow-black/25 backdrop-blur-xl ring-1 ring-emerald-400/40">
        <div className="mb-7 flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-400 text-sm font-black text-[#062116]">
            +
          </span>
  
          <h3 className="text-lg font-bold text-slate-200">Deposit</h3>
        </div>
  
        <div className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-300">
              Enter amount
            </span>
  
            <input
              type="number"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              placeholder="$ 0.00"
              className="w-full border border-transparent bg-[#061120] px-5 py-4 text-slate-200 outline-none placeholder:text-slate-500 transition focus:border-emerald-400/40"
            />
          </label>
  
          <button
            onClick={onDeposit}
            className="w-full bg-emerald-500 px-5 py-4 text-sm font-black uppercase tracking-wide text-[#052116] transition hover:bg-emerald-400 active:scale-[0.98]"
          >
            Deposit Funds
          </button>
        </div>
      </section>
    );
  }
  
  export default DepositCard;