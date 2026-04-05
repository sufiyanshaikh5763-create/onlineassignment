import { useAppContext } from "../context/AppContext";
import {
  getHighestSpendingCategory,
  getMonthOverMonthComparison,
  getTotalExpenses,
  getTotalIncome,
  CATEGORY_COLORS,
} from "../data/MockData";

import { TrendingUp } from "lucide-react";

const Insights = () => {
  const { transactions } = useAppContext();

  const highestCategory = getHighestSpendingCategory(transactions);
  const comparison = getMonthOverMonthComparison(transactions);

  const totalExpenses = getTotalExpenses(transactions);
  const totalIncome = getTotalIncome(transactions);

  // 🎨 Dynamic color
  const highestColor =
    CATEGORY_COLORS[highestCategory?.category] || "#ef4444";

  // 🧠 Insight Message
  const getInsightMessage = () => {
    if (!highestCategory) return "No data available";

    if (comparison.percentageChange > 0) {
      return `Your spending increased by ${comparison.percentageChange}% compared to last month.`;
    } else if (comparison.percentageChange < 0) {
      return `Great job! Your spending decreased by ${Math.abs(
        comparison.percentageChange
      )}%.`;
    } else {
      return "Your spending stayed consistent this month.";
    }
  };

const savingsRate = ((totalIncome - totalExpenses) / totalIncome) * 100

  return (
    <div className="p-6 text-white">

      <h1 className="text-xl font-semibold mb-6">Insights</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-zinc-900 p-5 rounded-xl relative overflow-hidden">

          <p className="text-zinc-400 text-sm">Highest Spending</p>

          {highestCategory ? (
            <div className="mt-3">

              <div className="flex items-center gap-2">
                <TrendingUp
                  className="w-5 h-5"
                  style={{ color: highestColor }}
                />
                <h2 className="text-xl font-bold">
                  {highestCategory.category}
                </h2>
              </div>

              <p
                className="text-2xl font-semibold mt-2"
                style={{ color: highestColor }}
              >
                ₹{highestCategory.amount.toLocaleString()}
              </p>

              <p className="text-xs text-zinc-500 mt-2">
                {highestCategory.category} accounts for the highest spending this period
              </p>

            </div>
          ) : (
            <p className="mt-2 text-zinc-500">No data available</p>
          )}
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          <p className="text-zinc-400 text-sm">Monthly Comparison</p>

          <h2 className="text-2xl font-bold mt-2">
            {comparison.percentageChange}%
          </h2>

          <p
            className={`mt-1 ${
              comparison.percentageChange > 0
                ? "text-red-400"
                : "text-green-400"
            }`}
          >
            {comparison.percentageChange > 0
              ? "Increase in spending"
              : "Decrease in spending"}
          </p>
        </div>

        <div className="bg-zinc-900 p-5 rounded-xl">
          <p className="text-zinc-400 text-sm">Overview</p>

          <p className="mt-2 text-green-400">
            Income: ₹{totalIncome.toLocaleString()}
          </p>

          <p className="text-red-400">
            Expenses: ₹{totalExpenses.toLocaleString()}
          </p>
        </div>

      </div>

      <div className="bg-zinc-900 p-6 rounded-xl mt-6 grid grid-cols-1 md:grid-cols-4 gap-6">

        <div className="flex flex-col items-center text-center">
             <div className="w-14 h-14 flex items-center justify-center rounded-full bg-red-500/20 text-red-400 text-xl mb-3">
                ↑
             </div>
             <p className="text-zinc-400 text-sm">Spending Up</p>
             <h3 className="text-red-400 text-2xl font-bold">
                 {comparison.percentageChange}%
             </h3>
             <p className="text-zinc-500 text-xs mt-1">
              Compared to last month
             </p>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-green-500/20 text-green-400 text-xl mb-3">
               💳
          </div>
          <p className="text-zinc-400 text-sm"> Top Category</p>
          <h3 className="text-green-400 text-xl font-semibold"> {highestCategory.category}</h3>
          <p className="text-zinc-500 text-xs mt-1">
            ₹{highestCategory.amount.toLocaleString()}
          </p>
        </div>

        <div className="flex flex-col items-center text-center">
             <div className="w-14 h-14 flex items-center justify-center rounded-full bg-purple-500/20 text-purple-400 text-xl mb-3">
                  📈
             </div>
             <p className="text-purple-400 text-sm ">This Month</p>
             <h3 className="text-purple-400 text-xl font-semibold">
              ₹{totalExpenses.toLocaleString()}
             </h3>
             <p className="text-zinc-500 text-xs mt-1"> Total Spending</p>
        </div>

        <div className="flex flex-col items-center text-center">
          <div className="w-14 h-14 flex items-center justify-center rounded-full bg-yellow-500/20 text-yellow-400 text-xl mb-3">
               🐷
          </div>
          <p className="text-zinc-400 text-sm">Savings</p>
          <h3 className="text-yellow-400 text-xl font-semibold">
            {savingsRate.toFixed(1)}%
          </h3>
          <p className="text-zinc-500 text-xs mt-1">Based on income</p>
        </div>
      </div>

    </div>
  );
};

export default Insights;