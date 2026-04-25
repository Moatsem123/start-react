import { useState } from "react";
import { motion } from "framer-motion";

import TopBar from "./components/TopBar";
import FinanceControlCard from "./components/FinanceControlCard";
import BalanceCard from "./components/BalanceCard";
import DepositCard from "./components/DepositCard";
import WithdrawCard from "./components/WithdrawCard";
import TransactionsCard from "./components/TransactionsCard";
import BottomNav from "./components/BottomNav";

function App() {
  const [balance, setBalance] = useState(12450);
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");

  const reveal = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.96,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 1.1,
        ease: "easeOut",
      },
    },
  };

  const handleDeposit = () => {
    const value = Number(depositAmount);

    if (!value || value <= 0) {
      alert("Enter a valid amount");
      return;
    }

    setBalance(balance + value);
    setDepositAmount("");
  };

  const handleWithdraw = () => {
    const value = Number(withdrawAmount);

    if (!value || value <= 0) {
      alert("Enter your withdraw amount");
      return;
    }

    if (value > balance) {
      alert("Not enough balance");
      return;
    }

    setBalance(balance - value);
    setWithdrawAmount("");
  };

  const transactions = [
    {
      id: 1,
      type: "Deposit",
      amount: "+$2,400.00",
      note: "Quick Deposit",
    },
    {
      id: 2,
      type: "Withdraw",
      amount: "-$1,120.00",
      note: "Rent Payment",
    },
    {
      id: 3,
      type: "Deposit",
      amount: "+$500.00",
      note: "Bonus Payment",
    },
    {
      id: 4,
      type: "Withdraw",
      amount: "-$45.00",
      note: "Cloud Storage",
    },
    {
      id: 5,
      type: "Deposit",
      amount: "+$10,000.00",
      note: "Wire Transfer",
    },
  ];

  return (
    <main className="min-h-screen bg-[#061427] text-[#e5ecff]">
      <section className="relative mx-auto min-h-screen max-w-[430px] overflow-hidden border-x border-blue-500/40 bg-[#071a2f] pb-24 shadow-2xl shadow-black/40">
        <div className="pointer-events-none absolute left-[-80px] top-20 h-56 w-56 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="pointer-events-none absolute right-[-90px] top-80 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

        <TopBar />

        <div className="relative z-10 space-y-6 px-6 py-8">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <FinanceControlCard />
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <BalanceCard balance={balance} />
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <button
              onClick={() => setBalance(balance + 100)}
              className="w-full rounded-2xl bg-blue-500 px-5 py-4 font-bold text-white transition hover:bg-blue-400 active:scale-[0.98]"
            >
              Test Add 100
            </button>
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <DepositCard
              amount={depositAmount}
              onAmountChange={setDepositAmount}
              onDeposit={handleDeposit}
            />
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <WithdrawCard
              amount={withdrawAmount}
              onAmountChange={setWithdrawAmount}
              onWithdraw={handleWithdraw}
            />
          </motion.div>

          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            <TransactionsCard transactions={transactions} />
          </motion.div>
        </div>

        <BottomNav />
      </section>
    </main>
  );
}

export default App;