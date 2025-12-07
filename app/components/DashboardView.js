"use client";
import { PieChart, Pie, Tooltip } from "recharts";
import { useBudgetStore } from "../store/budgetStore";

export default function DashboardView() {
  const { budget } = useBudgetStore();

  const nums = Object.fromEntries(
    Object.entries(budget).map(([k, v]) => [k, Number(v) || 0])
  );

  const totalSpend =
    nums.bills + nums.food + nums.transport + nums.subscriptions + nums.misc;

  const burnRate = totalSpend / (nums.income || 1);
  const savings = (nums.income || 0) - totalSpend;

  const data = [
    { name: "Bills", value: nums.bills },
    { name: "Food", value: nums.food },
    { name: "Transport", value: nums.transport },
    { name: "Subscriptions", value: nums.subscriptions },
    { name: "Misc", value: nums.misc },
  ];

  return (
    <div className="max-w-xl mx-auto mt-6 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-semibold mb-2">Dashboard</h2>

      <p> Burn Rate: {(burnRate * 100).toFixed(1)}%</p>
      <p> Savings Potential: {savings}</p>
      <p> Month-End Prediction: {savings >= 0 ? "Positive" : "Negative"}</p>

      <div className="flex justify-center mt-6">
        <PieChart width={300} height={300}>
          <Pie dataKey="value" data={data} cx="50%" cy="50%" outerRadius={100} />
          <Tooltip />
        </PieChart>
      </div>
    </div>
  );
}
