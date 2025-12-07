"use client";
import { useBudgetStore } from "../store/budgetStore";
import SyncButton from "./SyncButton";

const fields = [
  { key: "income", label: "Income" },
  { key: "bills", label: "Monthly Bills" },
  { key: "food", label: "Food" },
  { key: "transport", label: "Transport" },
  { key: "subscriptions", label: "Subscriptions" },
  { key: "misc", label: "Miscellaneous" },
];

export default function BudgetForm() {
  const { budget, updateBudget } = useBudgetStore();

  return (
    <div className="max-w-lg mx-auto bg-white shadow p-6 mt-6 rounded">
      <h2 className="text-xl font-semibold mb-4">Monthly Budget</h2>

      {fields.map((f) => (
        <div key={f.key} className="mb-4">
          <label className="block">{f.label}</label>
          <input
            className="w-full border p-2 rounded"
            type="number"
            value={budget[f.key] || ""}
            onChange={(e) => updateBudget(f.key, e.target.value)}
          />
        </div>
      ))}
      <SyncButton />
    </div>
  );
}
