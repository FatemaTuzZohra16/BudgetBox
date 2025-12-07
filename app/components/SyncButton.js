"use client";
import { useBudgetStore } from "../store/budgetStore";

export default function SyncButton() {
  const { budget, markSynced, status } = useBudgetStore();

  const doSync = async () => {
    console.log("Syncing...", budget);
    setTimeout(() => {
      markSynced();
    }, 1000);
  };

  return (
    <button
      onClick={doSync}
      className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
    >
      Sync ({status})
    </button>
  );
}
