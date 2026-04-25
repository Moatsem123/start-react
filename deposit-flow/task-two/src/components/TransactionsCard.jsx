function TransactionsCard({ transactions }) {
    return (
      <section className="rounded-[32px] border border-white/10 bg-[#0b1a2d]/90 p-7 shadow-xl shadow-black/25 backdrop-blur-xl">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-bold leading-tight text-slate-300">
              Recent
            </p>
            <p className="text-lg font-bold leading-tight text-slate-300">
              Transactions
            </p>
          </div>
  
          <div className="rounded-full bg-slate-700/60 px-5 py-4 text-center text-sm font-semibold text-blue-100">
            <span className="block text-lg leading-none">
              {transactions.length}
            </span>
            Transactions
          </div>
        </div>
  
        <div className="grid grid-cols-[1fr_1.2fr_1.2fr] border-b border-white/10 pb-4 text-xs font-black uppercase tracking-wide text-slate-400">
          <span>Type</span>
          <span>Amount</span>
          <span>Note</span>
        </div>
  
        <div className="divide-y divide-white/10">
          {transactions.map((transaction) => {
            const isDeposit = transaction.type === "Deposit";
  
            return (
              <div
                key={transaction.id}
                className="grid grid-cols-[1fr_1.2fr_1.2fr] items-center gap-2 py-6"
              >
                <div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-black ${
                      isDeposit
                        ? "bg-emerald-400/10 text-emerald-300"
                        : "bg-rose-400/10 text-rose-300"
                    }`}
                  >
                    {transaction.type}
                  </span>
                </div>
  
                <p
                  className={`text-sm font-black ${
                    isDeposit ? "text-emerald-300" : "text-rose-300"
                  }`}
                >
                  {transaction.amount}
                </p>
  
                <p className="line-clamp-2 text-sm font-medium leading-5 text-slate-400">
                  {transaction.note}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    );
  }
  
  export default TransactionsCard;