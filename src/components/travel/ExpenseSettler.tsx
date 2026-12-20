"use client";

import { useState } from "react";
import { 
  CreditCard, 
  Plus, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Receipt,
  QrCode,
  X
} from "lucide-react";
import UPISettleModal from "./UPISettleModal";

interface ExpenseItem {
  id: string;
  title: string;
  amount: number;
  paidBy: string;
  category: "Flights" | "Stays" | "Food" | "Activities" | "Transport";
  date: string;
  splitWith: string[];
}

interface SettlementItem {
  id: string;
  from: string;
  to: string;
  amount: number;
  toUpiId: string;
  isSettled: boolean;
}

const INITIAL_EXPENSES: ExpenseItem[] = [
  {
    id: "exp-1",
    title: "IndiGo Squad Round Flights",
    amount: 32900,
    paidBy: "Amitabha",
    category: "Flights",
    date: "Oct 17, 2026",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
  },
  {
    id: "exp-2",
    title: "The Westin Beach Resort Advance",
    amount: 39200,
    paidBy: "Priya",
    category: "Stays",
    date: "Oct 18, 2026",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
  },
  {
    id: "exp-3",
    title: "Fisherman's Wharf Seafood Lunch",
    amount: 6850,
    paidBy: "Amitabha",
    category: "Food",
    date: "Oct 23, 2026",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
  },
  {
    id: "exp-4",
    title: "Grande Island Scuba Diving Passes",
    amount: 14000,
    paidBy: "Rohan",
    category: "Activities",
    date: "Oct 24, 2026",
    splitWith: ["Amitabha", "Priya", "Rohan", "Aarav"],
  },
];

const INITIAL_SETTLEMENTS: SettlementItem[] = [
  {
    id: "set-1",
    from: "Rohan",
    to: "Amitabha",
    amount: 1450,
    toUpiId: "amitabha@okhdfcbank",
    isSettled: false,
  },
  {
    id: "set-2",
    from: "Aarav",
    to: "Priya",
    amount: 2820,
    toUpiId: "priya@okaxis",
    isSettled: false,
  },
  {
    id: "set-3",
    from: "Sneha",
    to: "Amitabha",
    amount: 980,
    toUpiId: "amitabha@okhdfcbank",
    isSettled: false,
  },
];

export default function ExpenseSettler() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>(INITIAL_EXPENSES);
  const [settlements, setSettlements] = useState<SettlementItem[]>(INITIAL_SETTLEMENTS);
  const [activeModalSettlement, setActiveModalSettlement] = useState<SettlementItem | null>(null);
  const [isAddExpenseOpen, setIsAddExpenseOpen] = useState(false);

  // New expense form
  const [newTitle, setNewTitle] = useState("");
  const [newAmount, setNewAmount] = useState("");
  const [newPaidBy, setNewPaidBy] = useState("Amitabha");
  const [newCategory, setNewCategory] = useState<"Flights" | "Stays" | "Food" | "Activities" | "Transport">("Food");

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const targetBudget = 120000;
  const budgetPercent = Math.min(100, Math.round((totalSpent / targetBudget) * 100));

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAmount) return;

    const added: ExpenseItem = {
      id: `exp-${Date.now()}`,
      title: newTitle,
      amount: Number(newAmount),
      paidBy: newPaidBy,
      category: newCategory,
      date: "Just now",
      splitWith: ["Amitabha", "Priya", "Rohan", "Aarav", "Sneha"],
    };

    setExpenses([added, ...expenses]);
    setNewTitle("");
    setNewAmount("");
    setIsAddExpenseOpen(false);
  };

  const markSettlementDone = (id: string) => {
    setSettlements((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isSettled: true } : s))
    );
  };

  return (
    <section id="fintech-section" className="py-16 sm:py-24 bg-slate-50/80 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Smart Travel Splitter & Minimal Debt Engine</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Split Squad Bills & Settle in Seconds
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              No more awkward maths or 20 back-and-forth bank transfers. TripTrap collapses multi-way debts into the minimum number of UPI transactions.
            </p>
          </div>

          <button
            onClick={() => setIsAddExpenseOpen(true)}
            className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 shadow-md shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 text-xs sm:text-sm self-start md:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Squad Expense</span>
          </button>
        </div>

        {/* Top Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Total Spend & Budget Meter */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-bold uppercase tracking-wider">Group Spend</span>
              <span className="text-emerald-600 font-bold">{budgetPercent}% of Target</span>
            </div>
            <div className="text-3xl font-black text-slate-900">
              ₹{totalSpent.toLocaleString("en-IN")}
              <span className="text-xs text-slate-400 font-medium"> / ₹{targetBudget.toLocaleString("en-IN")}</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-500 rounded-full"
                style={{ width: `${budgetPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-slate-500 font-medium">
              5 squad members sharing bills equally. Average per member: ₹{Math.round(totalSpent / 5).toLocaleString("en-IN")}
            </p>
          </div>

          {/* Category Breakdown */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Expense Categories
            </span>
            <div className="space-y-1.5 text-xs font-semibold">
              <div className="flex justify-between items-center text-slate-700">
                <span>🏨 Stays & Villas</span>
                <span className="font-bold text-slate-900">₹39,200</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span>✈️ Flights & Transit</span>
                <span className="font-bold text-slate-900">₹32,900</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span>🤿 Scuba & Tours</span>
                <span className="font-bold text-slate-900">₹14,000</span>
              </div>
              <div className="flex justify-between items-center text-slate-700">
                <span>🍤 Seafood & Drinks</span>
                <span className="font-bold text-slate-900">₹6,850</span>
              </div>
            </div>
          </div>

          {/* Debt Simplifier Status */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-bold uppercase tracking-wider">Settlement Engine</span>
              <span className="text-sky-600 font-bold">3 Net Transactions</span>
            </div>
            <h4 className="text-lg font-bold text-slate-900">Zero Debt Loops</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              14 individual restaurant and flight splits reduced to 3 direct peer settlements via UPI QR.
            </p>
            <div className="inline-flex items-center space-x-1.5 text-xs text-emerald-600 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Optimal Settle Active</span>
            </div>
          </div>
        </div>

        {/* Minimal Settlement Actions Strip */}
        <div className="mb-10 p-6 rounded-3xl bg-white border border-emerald-200 shadow-sm">
          <div className="flex items-center space-x-2 mb-4">
            <QrCode className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-bold text-slate-900">Instant UPI Settlement Queue</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {settlements.map((s) => (
              <div
                key={s.id}
                className={`p-4 rounded-2xl border transition-all ${
                  s.isSettled
                    ? "bg-slate-50 border-slate-200 opacity-60"
                    : "bg-slate-50 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20"
                }`}
              >
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-slate-500 font-medium">{s.from} owes</span>
                  <span className="font-bold text-slate-900">{s.to}</span>
                </div>

                <div className="text-2xl font-black text-emerald-600 mb-3">
                  ₹{s.amount.toLocaleString("en-IN")}
                </div>

                {s.isSettled ? (
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-600">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Settled via UPI</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setActiveModalSettlement(s)}
                    className="w-full py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition-colors shadow-xs"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Scan UPI QR & Settle</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Expense History Table */}
        <div className="rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Receipt className="w-4 h-4 text-sky-600" />
              <h4 className="font-bold text-slate-900 text-sm">Recent Squad Ledger Entries</h4>
            </div>
            <span className="text-xs text-slate-500 font-medium">{expenses.length} Total Receipts</span>
          </div>

          <div className="divide-y divide-slate-100">
            {expenses.map((exp) => (
              <div
                key={exp.id}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div>
                  <div className="flex items-center space-x-2 mb-0.5">
                    <h5 className="font-bold text-slate-900 text-sm">{exp.title}</h5>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                      {exp.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Paid by <span className="font-bold text-slate-800">{exp.paidBy}</span> • Split equally among {exp.splitWith.length} travellers ({exp.date})
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <div className="text-base font-bold text-slate-900">
                    ₹{exp.amount.toLocaleString("en-IN")}
                  </div>
                  <span className="text-[11px] text-slate-400 font-medium">
                    ₹{Math.round(exp.amount / exp.splitWith.length).toLocaleString("en-IN")} / person
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Expense Modal */}
      {isAddExpenseOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="relative w-full max-w-md bg-white rounded-3xl border border-slate-200 p-6 shadow-2xl text-slate-800">
            <button
              onClick={() => setIsAddExpenseOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-slate-900 mb-1">Add Squad Expense</h3>
            <p className="text-xs text-slate-500 mb-4">Record a bill to split equally among squad members.</p>

            <form onSubmit={handleAddExpense} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Bill / Item Title</label>
                <input
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Thalassa Greek Dinner & Cocktails"
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    required
                    value={newAmount}
                    onChange={(e) => setNewAmount(e.target.value)}
                    placeholder="4500"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Category</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                  >
                    <option value="Food">Food & Drinks</option>
                    <option value="Stays">Stays & Villa</option>
                    <option value="Flights">Flights & Transit</option>
                    <option value="Activities">Activities & Passes</option>
                    <option value="Transport">Local Cabs / Scooters</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Paid By</label>
                <select
                  value={newPaidBy}
                  onChange={(e) => setNewPaidBy(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none"
                >
                  <option value="Amitabha">Amitabha (Organizer)</option>
                  <option value="Priya">Priya</option>
                  <option value="Rohan">Rohan</option>
                  <option value="Aarav">Aarav</option>
                  <option value="Sneha">Sneha</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsAddExpenseOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 rounded-xl shadow-xs"
                >
                  Save & Split
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* UPI QR Modal */}
      {activeModalSettlement && (
        <UPISettleModal
          isOpen={!!activeModalSettlement}
          fromName={activeModalSettlement.from}
          toName={activeModalSettlement.to}
          amount={activeModalSettlement.amount}
          upiId={activeModalSettlement.toUpiId}
          onClose={() => setActiveModalSettlement(null)}
          onSettled={() => markSettlementDone(activeModalSettlement.id)}
        />
      )}
    </section>
  );
}
