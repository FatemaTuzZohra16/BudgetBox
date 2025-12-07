"use client";

import { useEffect } from "react";
import { useBudgetStore } from "./store/budgetStore";

import BudgetForm from "./components/BudgetForm";
import OfflineIndicator from "./components/OfflineIndicator";
import SyncButton from "./components/SyncButton";

export default function Page() {
  const { loadBudget } = useBudgetStore();

  useEffect(() => {
    loadBudget();
  }, []);

  return (
    <div className="p-6">
      <OfflineIndicator />
      <BudgetForm />
      {/* <SyncButton /> */}
    </div>
  );
}
