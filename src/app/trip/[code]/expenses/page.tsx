"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { 
  CreditCard, 
  Plus, 
  ArrowRight, 
  QrCode, 
  Check, 
  Sparkles, 
  Users, 
  X,
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from "lucide-react";
import { INITIAL_EXPENSES, INITIAL_MEMBERS, ExpenseItem, Settlement } from "@/lib/mock-data";
import { calculateMinimalSettlements, generateUpiPayload } from "@/lib/debt-simplifier";

export default function ExpensesPage() {
  const params = useParams();
  const tripCode = (params?.code as string)?.toUpperCase() || "GOA789";

  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeSettlement, setActiveSettlement] = useState<Settlement | null>(null);
  const [settledList, setSettledList] = useState<string[]>([]);
  const [mockRazorpaySuccess, setMockRazorpaySuccess] = useState(false);

  // New expense form
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [paidBy, setPaidBy] = useState("Amitabha");
  const [category, setCategory] = useState("Dining");
  const [splitMembers, setSplitMembers] = useState<string[]>(INITIAL_MEMBERS.map((m) => m.name));

  const minimalSettlements = calculateMinimalSettlements(expenses);
  const totalGroupSpend = expenses.reduce((sum, item) => sum + item.amount, 0);

  const toggleMemberSplit = (name: string) => {
    if (splitMembers.includes(name)) {
      if (splitMembers.length > 1) {
        setSplitMembers(splitMembers.filter((m) => m !== name));
      }
    } else {
      setSplitMembers([...splitMembers, name]);
    }
  };

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newExpense: ExpenseItem = {
      id: `exp-${Date.now()}`,
      title,
      amount: Number(amount),
      paidBy,
      date: "Today",
      category,
      splitWith: splitMembers,
    };

    setExpenses([newExpense, ...expenses]);
    setTitle("");
    setAmount("");
    setShowAddModal(false);
  };

  const handleMarkSettled = (settlementKey: string) => {
    setSettledList([...settledList, settlementKey]);
    setActiveSettlement(null);
    setMockRazorpaySuccess(true);
    setTimeout(() => setMockRazorpaySuccess(false), 3500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center space-x-2">
            <CreditCard className="w-6 h-6 text-coral-500" />
            <span>Fintech Debt Simplifier & UPI Settlement</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Trip #{tripCode}. Our greedy graph algorithm minimizes transactions so you settle balances in seconds.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-coral-500 to-amber-600 hover:from-coral-400 hover:to-amber-500 shadow-md shadow-coral-500/20 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add Group Expense</span>
        </button>
      </div>

      {mockRazorpaySuccess && (
        <div className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-800 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Payment verified! Debt settled via Razorpay/UPI gateway and balances updated.</span>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Total Group Spend</span>
          <span className="text-2xl font-bold text-white">₹{totalGroupSpend.toLocaleString("en-IN")}</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Expenses Logged</span>
          <span className="text-2xl font-bold text-white">{expenses.length} receipts</span>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 border border-slate-800">
          <span className="text-xs text-slate-400 block mb-1">Algorithm Efficiency</span>
          <span className="text-2xl font-bold text-emerald-400">
            {minimalSettlements.length} Settlements Needed
          </span>
        </div>
      </div>

      {/* 2-Column: Minimal Settlements (Left) and Expense History (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Minimal Settlements List */}
        <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h3 className="text-base font-bold text-white">Suggested Minimal Settlements</h3>
            </div>
            <span className="text-xs text-emerald-400 font-semibold">Min-Flow Graph</span>
          </div>

          <p className="text-xs text-slate-400">
            Instead of multiple back-and-forth payments between friends, complete only these direct settlements:
          </p>

          <div className="space-y-3">
            {minimalSettlements.map((settle, idx) => {
              const key = `${settle.from}-${settle.to}-${settle.amount}`;
              const isSettled = settledList.includes(key);

              return (
                <div
                  key={idx}
                  className={`p-4 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                    isSettled
                      ? "bg-emerald-950/20 border-emerald-800/40 opacity-70"
                      : "bg-slate-950 border-slate-800"
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-sm font-bold text-white">
                      <span>{settle.from}</span>
                      <ArrowRight className="w-4 h-4 text-slate-500" />
                      <span>{settle.to}</span>
                    </div>
                    <p className="text-xs text-slate-400">UPI: {settle.toUpiId}</p>
                  </div>

                  <div className="flex items-center space-x-3">
                    <span className="text-base font-bold text-emerald-400">
                      ₹{settle.amount.toLocaleString("en-IN")}
                    </span>

                    {isSettled ? (
                      <span className="px-3 py-1 rounded-lg text-xs font-bold text-emerald-400 bg-emerald-950 border border-emerald-800 flex items-center space-x-1">
                        <Check className="w-3.5 h-3.5" />
                        <span>Settled</span>
                      </span>
                    ) : (
                      <button
                        onClick={() => setActiveSettlement(settle)}
                        className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 text-white shadow-md shadow-sky-500/20 flex items-center space-x-1.5"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Settle Up</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expense History Feed */}
        <div className="bg-slate-900 rounded-2xl p-5 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="text-base font-bold text-white">Expense Ledger ({expenses.length})</h3>
            <span className="text-xs text-slate-400">All Group Spends</span>
          </div>

          <div className="space-y-3">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="text-sm font-semibold text-white">{exp.title}</h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Paid by <strong className="text-slate-200">{exp.paidBy}</strong> • Split with {exp.splitWith.length} people
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold text-white">
                    ₹{exp.amount.toLocaleString("en-IN")}
                  </span>
                  <span className="block text-[10px] text-slate-400">{exp.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Settle Up UPI / Razorpay Modal */}
      {activeSettlement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            <button
              onClick={() => setActiveSettlement(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-coral-500">
                Direct UPI Settlement
              </span>
              <h3 className="text-xl font-bold text-white">
                {activeSettlement.from} → {activeSettlement.to}
              </h3>
              <p className="text-2xl font-extrabold text-emerald-400 pt-1">
                ₹{activeSettlement.amount.toLocaleString("en-IN")}
              </p>
            </div>

            {/* Dynamic UPI QR Code */}
            {(() => {
              const { upiUrl, qrCodeUrl } = generateUpiPayload(
                activeSettlement.toUpiId,
                activeSettlement.to,
                activeSettlement.amount,
                tripCode
              );

              return (
                <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 text-center">
                  <div className="w-48 h-48 mx-auto bg-white p-3 rounded-xl shadow-lg flex items-center justify-center">
                    <img
                      src={qrCodeUrl}
                      alt="Dynamic UPI QR Code"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-white">
                      Scan with Google Pay, PhonePe, or Paytm
                    </p>
                    <p className="text-[11px] text-slate-400 font-mono">
                      Pay to: {activeSettlement.toUpiId}
                    </p>
                  </div>

                  {/* Deep link button for mobile devices */}
                  <a
                    href={upiUrl}
                    className="inline-flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-semibold underline"
                  >
                    <span>Open in Installed UPI App</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              );
            })()}

            {/* Razorpay Mock Action */}
            <div className="space-y-2">
              <button
                onClick={() => {
                  const key = `${activeSettlement.from}-${activeSettlement.to}-${activeSettlement.amount}`;
                  handleMarkSettled(key);
                }}
                className="w-full py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 shadow-lg shadow-emerald-500/20 transition-all"
              >
                Simulate Razorpay Webhook Confirmation & Mark Paid
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Expense Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white">Add Shared Expense</h3>

            <form onSubmit={handleAddExpense} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Expense Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Saturday Seafood Dinner"
                  className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Total Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="3500"
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                  >
                    <option value="Dining">Dining</option>
                    <option value="Transit">Transit / Cabs</option>
                    <option value="Activities">Activities</option>
                    <option value="Stay">Stay & Villa</option>
                    <option value="General">General</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">Paid By</label>
                <select
                  value={paidBy}
                  onChange={(e) => setPaidBy(e.target.value)}
                  className="w-full py-2 px-3 bg-slate-950 border border-slate-800 rounded-xl text-xs sm:text-sm text-white focus:border-sky-500 outline-none"
                >
                  {INITIAL_MEMBERS.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Split Between ({splitMembers.length} members)
                </label>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {INITIAL_MEMBERS.map((m) => {
                    const isSelected = splitMembers.includes(m.name);
                    return (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => toggleMemberSplit(m.name)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-coral-500 text-white"
                            : "bg-slate-950 text-slate-400 border border-slate-800"
                        }`}
                      >
                        {m.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-coral-500 hover:bg-coral-400 shadow-md shadow-coral-500/20"
                >
                  Save & Update Debts
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
