"use client";

import { useState } from "react";
import { 
  CheckSquare, 
  Square, 
  Plus, 
  Sparkles, 
  Luggage, 
  FileText, 
  Shirt, 
  Zap, 
  HeartPulse, 
  CheckCircle2,
  Trash2
} from "lucide-react";

interface PackingItem {
  id: string;
  name: string;
  category: "DOCUMENTS" | "CLOTHING" | "ELECTRONICS" | "HEALTH";
  assignedTo?: string;
  packed: boolean;
  isShared?: boolean;
}

const INITIAL_PACKING_ITEMS: PackingItem[] = [
  { id: "p-1", name: "Govt Photo ID / Passports", category: "DOCUMENTS", assignedTo: "Everyone", packed: true },
  { id: "p-2", name: "IndiGo Flight E-Boarding Passes", category: "DOCUMENTS", assignedTo: "Everyone", packed: true },
  { id: "p-3", name: "Westin Resort Voucher & Confirmation", category: "DOCUMENTS", assignedTo: "Amitabha", packed: true, isShared: true },
  { id: "p-4", name: "Swimwear / Boardshorts / Rashguards", category: "CLOTHING", assignedTo: "Everyone", packed: true },
  { id: "p-5", name: "Polarized UV400 Sunglasses", category: "CLOTHING", assignedTo: "Everyone", packed: false },
  { id: "p-6", name: "Evening Dinner / Beach Party Attire", category: "CLOTHING", assignedTo: "Everyone", packed: true },
  { id: "p-7", name: "GoPro Hero 12 + Underwater Floating Grip", category: "ELECTRONICS", assignedTo: "Rohan", packed: true, isShared: true },
  { id: "p-8", name: "20,000mAh High-Speed Power Banks", category: "ELECTRONICS", assignedTo: "Priya", packed: false, isShared: true },
  { id: "p-9", name: "JBL Waterproof Bluetooth Speaker", category: "ELECTRONICS", assignedTo: "Aarav", packed: true, isShared: true },
  { id: "p-10", name: "Reef-Safe Sunscreen SPF 50+ & Aloe Vera", category: "HEALTH", assignedTo: "Sneha", packed: true, isShared: true },
  { id: "p-11", name: "Motion Sickness / Scuba Ear Drops", category: "HEALTH", assignedTo: "Everyone", packed: false },
  { id: "p-12", name: "Mosquito Repellent Cream / Spray", category: "HEALTH", assignedTo: "Everyone", packed: true },
];

export default function PackingChecklist() {
  const [items, setItems] = useState<PackingItem[]>(INITIAL_PACKING_ITEMS);
  const [activeCategory, setActiveCategory] = useState<string>("ALL");
  const [newItemName, setNewItemName] = useState("");
  const [newItemCat, setNewItemCat] = useState<"DOCUMENTS" | "CLOTHING" | "ELECTRONICS" | "HEALTH">("CLOTHING");

  const packedCount = items.filter((i) => i.packed).length;
  const totalCount = items.length;
  const packedPercent = Math.round((packedCount / totalCount) * 100);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, packed: !i.packed } : i))
    );
  };

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    const newItem: PackingItem = {
      id: `p-${Date.now()}`,
      name: newItemName.trim(),
      category: newItemCat,
      assignedTo: "Squad",
      packed: false,
    };

    setItems([...items, newItem]);
    setNewItemName("");
  };

  const deleteItem = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  const filteredItems = activeCategory === "ALL"
    ? items
    : items.filter((i) => i.category === activeCategory);

  return (
    <section className="py-16 sm:py-24 bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
              <Luggage className="w-3.5 h-3.5" />
              <span>Smart Travel Packing & Gear Coordination</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Squad Packing Checklist
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Never forget passports or chargers. Mark personal gear and assign shared items (speakers, GoPros, sunscreen) so nobody overpacks luggage.
            </p>
          </div>

          {/* Packing Progress Ring / Pill */}
          <div className="p-4 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-black text-slate-900">{packedPercent}%</div>
              <span className="text-[10px] text-slate-500 uppercase font-bold">Packed</span>
            </div>
            <div className="w-36">
              <div className="text-xs font-bold text-slate-700 mb-1">
                {packedCount} of {totalCount} items packed
              </div>
              <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-500 transition-all duration-300 rounded-full"
                  style={{ width: `${packedPercent}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Categories */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar pb-3 mb-6">
          {[
            { id: "ALL", label: "All Items", icon: Luggage },
            { id: "DOCUMENTS", label: "Passports & Vouchers", icon: FileText },
            { id: "CLOTHING", label: "Beach & Clothes", icon: Shirt },
            { id: "ELECTRONICS", label: "Gadgets & Chargers", icon: Zap },
            { id: "HEALTH", label: "Health & Sunscreen", icon: HeartPulse },
          ].map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? "bg-amber-500 text-white shadow-md shadow-amber-500/20"
                    : "bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Checklist Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => toggleItem(item.id)}
              className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between group ${
                item.packed
                  ? "bg-slate-50 border-slate-200 text-slate-400 line-through"
                  : "bg-white border-slate-200 hover:border-amber-400 text-slate-800 shadow-xs"
              }`}
            >
              <div className="flex items-center space-x-3 overflow-hidden">
                <div
                  className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors flex-shrink-0 ${
                    item.packed
                      ? "bg-emerald-500 text-white"
                      : "border-2 border-slate-300 group-hover:border-amber-500"
                  }`}
                >
                  {item.packed ? <CheckCircle2 className="w-4 h-4 text-white" /> : null}
                </div>

                <div className="truncate">
                  <span className={`text-xs sm:text-sm font-semibold ${item.packed ? "text-slate-400" : "text-slate-900"}`}>
                    {item.name}
                  </span>
                  <div className="flex items-center space-x-1 text-[10px] text-slate-500 no-underline font-medium">
                    <span>{item.assignedTo}</span>
                    {item.isShared && (
                      <span className="px-1.5 py-0.2 rounded-md bg-sky-50 text-sky-700 border border-sky-200 font-bold">
                        Squad Shared
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteItem(item.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-500 transition-opacity"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Add custom packing item form */}
        <form onSubmit={handleAddItem} className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <input
            type="text"
            value={newItemName}
            onChange={(e) => setNewItemName(e.target.value)}
            placeholder="Add new item (e.g. Scuba Mask, Extra Towel, First Aid Tape)"
            className="flex-1 w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-amber-500 focus:bg-white shadow-xs"
          />

          <select
            value={newItemCat}
            onChange={(e) => setNewItemCat(e.target.value as any)}
            className="w-full sm:w-auto py-3 px-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs sm:text-sm text-slate-800 font-medium focus:outline-none"
          >
            <option value="CLOTHING">Clothing & Beach</option>
            <option value="DOCUMENTS">Passports & Docs</option>
            <option value="ELECTRONICS">Tech & Chargers</option>
            <option value="HEALTH">Health & Meds</option>
          </select>

          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center space-x-1.5 px-6 py-3 rounded-2xl font-bold text-white bg-amber-500 hover:bg-amber-600 transition-all text-xs sm:text-sm shadow-sm"
          >
            <Plus className="w-4 h-4" />
            <span>Add to Checklist</span>
          </button>
        </form>
      </div>
    </section>
  );
}
