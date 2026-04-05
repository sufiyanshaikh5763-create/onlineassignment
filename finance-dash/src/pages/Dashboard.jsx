import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import {
  transactions,
  getTotalBalance,
  getTotalIncome,
  getTotalExpenses,
  getMonthlyTrend,
  getExpensesByCategory,
  CATEGORY_COLORS,
} from "../data/MockData";

const balance = getTotalBalance(transactions);
const income = getTotalIncome(transactions);
const expenses = getTotalExpenses(transactions);

const trendData = getMonthlyTrend(transactions);
const categoryData = getExpensesByCategory(transactions);

const Dashboard = () => {


  return (
    <div className="p-6 text-white">

      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-zinc-900 p-5 rounded-2xl shadow">
            <p className="text-zinc-400 text-sm">Total Balance</p>
            <h2 className="text-xl font-bold mt-2">₹{balance.toLocaleString()}</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl shadow">
            <p className="text-zinc-400 text-sm">Income</p>
            <h2 className="text-green-400 text-xl font-bold mt-2">₹{income.toLocaleString()}</h2>
        </div>

        <div className="bg-zinc-900 p-5 rounded-2xl shadow">
            <p className="text-zinc-400 text-sm">Expenses</p>
            <h2 className="text-red-400 text-xl font-bold mt-2">₹{expenses.toLocaleString()}</h2>
        </div>
      </div>

      {/* 🔹 Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* 📈 Line Chart */}
        <div className="bg-zinc-900 p-5 rounded-2xl shadow">
          <h2 className="mb-4 font-semibold">Balance Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <XAxis dataKey="month" stroke="#888" />
              <YAxis stroke="#888" />
              <Tooltip />
              <Line type="monotone" dataKey="balance" stroke="#22c55e" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 🥧 Pie Chart */}
        <div className="bg-zinc-900 p-5 rounded-2xl shadow">
          <h2 className="mb-4 font-semibold">Spending Breakdown</h2>
    <ResponsiveContainer width="100%" height={250}>
  <PieChart>
    <Pie
      data={categoryData}
      dataKey="amount"
      nameKey="category"
      outerRadius={80}
      label
    >
      {categoryData.map((entry, index) => (
        <Cell
          key={index}
          fill={CATEGORY_COLORS[entry.category] || "#8884d8"}
        />
      ))}
    </Pie>
    <Tooltip />
  </PieChart>
</ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

// 🔹 Reusable Card Component
const Card = ({ title, value }) => (
  <div className="bg-zinc-900 p-5 rounded-2xl shadow">
    <p className="text-zinc-400 text-sm">{title}</p>
    <h2 className="text-xl font-bold mt-2">{value}</h2>
  </div>
);


export default Dashboard;