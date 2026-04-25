function WithdrawCard({ amount, onAmountChange, onWithdraw }) {
    return (
      <section className="rounded-[32px] border border-white/10 bg-[#0b1a2d]/90 p-7 shadow-xl shadow-black/25 backdrop-blur-xl ring-1 ring-rose-300/50">
        <div className="mb-7 flex items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-rose-200 text-sm font-black text-[#49101c]">
            −
          </span>
  
          <h3 className="text-lg font-bold text-slate-200">Withdraw</h3>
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
              className="w-full border border-transparent bg-[#061120] px-5 py-4 text-slate-200 outline-none placeholder:text-slate-500 transition focus:border-rose-400/40"
            />
          </label>
  
          <button
            onClick={onWithdraw}
            className="w-full bg-rose-600 px-5 py-4 text-sm font-black uppercase tracking-wide text-white transition hover:bg-rose-500 active:scale-[0.98]"
          >
            Withdraw Funds
          </button>
        </div>
      </section>
    );
  }
  
  export default WithdrawCard;