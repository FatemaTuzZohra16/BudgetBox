"use client";
import { create } from "zustand";
import localforage from "localforage";

localforage.config({
  name: "budgetbox",
  storeName: "budgetData",
});

export const useBudgetStore = create((set, get) => ({
  budget: {
    income: "",
    bills: "",
    food: "",
    transport: "",
    subscriptions: "",
    misc: "",
  },

  status: "Local Only",

  loadBudget: async () => {
    const saved = await localforage.getItem("budget");
    if (saved) set({ budget: saved });
  },

  updateBudget: (field, value) => {
    const updated = { ...get().budget, [field]: value };
    set({ budget: updated });
    localforage.setItem("budget", updated);
    set({ status: "Local Only" });
  },

  markSynced: () => set({ status: "Synced" }),
}));
