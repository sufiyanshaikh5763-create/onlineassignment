
export const transactions = [
  // --- JANUARY ---
  { id: 1,  date: "2025-01-03", amount: 85000,  category: "Salary",        type: "income",  description: "Monthly salary - January" },
  { id: 2,  date: "2025-01-05", amount: 12000,  category: "Rent",          type: "expense", description: "House rent payment" },
  { id: 3,  date: "2025-01-08", amount: 2400,   category: "Food",          type: "expense", description: "Groceries - DMart" },
  { id: 4,  date: "2025-01-12", amount: 999,    category: "Entertainment", type: "expense", description: "Netflix subscription" },
  { id: 5,  date: "2025-01-15", amount: 5000,   category: "Freelance",     type: "income",  description: "UI design project payment" },
  { id: 6,  date: "2025-01-18", amount: 1800,   category: "Transport",     type: "expense", description: "Uber rides - monthly" },
  { id: 7,  date: "2025-01-22", amount: 3200,   category: "Shopping",      type: "expense", description: "Myntra order - clothes" },
  { id: 8,  date: "2025-01-27", amount: 600,    category: "Food",          type: "expense", description: "Zomato orders" },
  { id: 9,  date: "2025-01-30", amount: 1500,   category: "Utilities",     type: "expense", description: "Electricity & internet bill" },

  // --- FEBRUARY ---
  { id: 10, date: "2025-02-01", amount: 85000,  category: "Salary",        type: "income",  description: "Monthly salary - February" },
  { id: 11, date: "2025-02-04", amount: 12000,  category: "Rent",          type: "expense", description: "House rent payment" },
  { id: 12, date: "2025-02-07", amount: 4500,   category: "Food",          type: "expense", description: "Groceries + restaurant outing" },
  { id: 13, date: "2025-02-10", amount: 8000,   category: "Freelance",     type: "income",  description: "React dashboard project" },
  { id: 14, date: "2025-02-14", amount: 2800,   category: "Shopping",      type: "expense", description: "Valentine's Day gift + dinner" },
  { id: 15, date: "2025-02-17", amount: 1200,   category: "Entertainment", type: "expense", description: "Movie tickets + snacks" },
  { id: 16, date: "2025-02-20", amount: 900,    category: "Transport",     type: "expense", description: "Petrol refill" },
  { id: 17, date: "2025-02-25", amount: 1500,   category: "Utilities",     type: "expense", description: "Electricity & internet bill" },
  { id: 18, date: "2025-02-28", amount: 3000,   category: "Health",        type: "expense", description: "Gym membership renewal" },

  // --- MARCH ---
  { id: 19, date: "2025-03-01", amount: 85000,  category: "Salary",        type: "income",  description: "Monthly salary - March" },
  { id: 20, date: "2025-03-03", amount: 12000,  category: "Rent",          type: "expense", description: "House rent payment" },
  { id: 21, date: "2025-03-06", amount: 2100,   category: "Food",          type: "expense", description: "Weekly groceries" },
  { id: 22, date: "2025-03-10", amount: 15000,  category: "Freelance",     type: "income",  description: "Full stack project - milestone 1" },
  { id: 23, date: "2025-03-13", amount: 6500,   category: "Shopping",      type: "expense", description: "New sneakers - Nike Air Max" },
  { id: 24, date: "2025-03-16", amount: 1800,   category: "Transport",     type: "expense", description: "Uber + auto rickshaw" },
  { id: 25, date: "2025-03-19", amount: 999,    category: "Entertainment", type: "expense", description: "Netflix subscription" },
  { id: 26, date: "2025-03-22", amount: 1200,   category: "Health",        type: "expense", description: "Pharmacy - medicines" },
  { id: 27, date: "2025-03-26", amount: 1500,   category: "Utilities",     type: "expense", description: "Electricity & internet bill" },
  { id: 28, date: "2025-03-29", amount: 4000,   category: "Food",          type: "expense", description: "Friends dinner outing - Pune" },

  // --- APRIL ---
  { id: 29, date: "2025-04-01", amount: 85000,  category: "Salary",        type: "income",  description: "Monthly salary - April" },
  { id: 30, date: "2025-04-04", amount: 12000,  category: "Rent",          type: "expense", description: "House rent payment" },
  { id: 31, date: "2025-04-08", amount: 2600,   category: "Food",          type: "expense", description: "Groceries - weekly stock" },
  { id: 32, date: "2025-04-11", amount: 10000,  category: "Freelance",     type: "income",  description: "Full stack project - milestone 2" },
  { id: 33, date: "2025-04-14", amount: 5200,   category: "Shopping",      type: "expense", description: "Amazon - laptop accessories" },
  { id: 34, date: "2025-04-17", amount: 1500,   category: "Utilities",     type: "expense", description: "Electricity & internet bill" },
  { id: 35, date: "2025-04-20", amount: 2200,   category: "Transport",     type: "expense", description: "Cab + petrol" },
  { id: 36, date: "2025-04-23", amount: 999,    category: "Entertainment", type: "expense", description: "Netflix subscription" },
  { id: 37, date: "2025-04-27", amount: 3500,   category: "Health",        type: "expense", description: "Doctor consultation + medicines" },
];

export const getCategories = () => {
  return [...new Set(transactions.map((t) => t.category))];
};

export const getTotalBalance = (txns = transactions) => {
  return txns.reduce((acc, t) => {
    return t.type === "income" ? acc + t.amount : acc - t.amount;
  }, 0);
};

export const getTotalIncome = (txns = transactions) => {
  return txns
    .filter((t) => t.type === "income")
    .reduce((acc, t) => acc + t.amount, 0);
};

export const getTotalExpenses = (txns = transactions) => {
  return txns
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => acc + t.amount, 0);
};

export const getMonthlyTrend = (txns = transactions) => {
  const map = {};

  txns.forEach((t) => {
    const date = new Date(t.date);
    const key = date.toLocaleString("default", { month: "short", year: "numeric" });

    if (!map[key]) map[key] = { month: key, income: 0, expenses: 0, balance: 0 };

    if (t.type === "income") map[key].income += t.amount;
    else map[key].expenses += t.amount;
  });

  Object.values(map).forEach((m) => {
    m.balance = m.income - m.expenses;
  });

  return Object.values(map);
};

export const getExpensesByCategory = (txns = transactions) => {
  const map = {};

  txns
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      if (!map[t.category]) map[t.category] = { category: t.category, amount: 0 };
      map[t.category].amount += t.amount;
    });

  return Object.values(map).sort((a, b) => b.amount - a.amount);
};

export const getHighestSpendingCategory = (txns = transactions) => {
  const byCategory = getExpensesByCategory(txns);
  return byCategory[0] || null;
};

export const getMonthOverMonthComparison = (txns = transactions) => {
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const current = txns
    .filter((t) => {
      const d = new Date(t.date);
      return (
        t.type === "expense" &&
        d.getMonth() === currentMonth &&
        d.getFullYear() === currentYear
      );
    })
    .reduce((acc, t) => acc + t.amount, 0);

  const previous = txns
    .filter((t) => {
      const d = new Date(t.date);
      return (
        t.type === "expense" &&
        d.getMonth() === prevMonth &&
        d.getFullYear() === prevYear
      );
    })
    .reduce((acc, t) => acc + t.amount, 0);

  const percentageChange =
    previous === 0 ? 100 : (((current - previous) / previous) * 100).toFixed(1);

  return { current, previous, percentageChange: Number(percentageChange) };
};

export const CATEGORY_COLORS = {
  Salary:        "#22c55e",
  Freelance:     "#3b82f6",
  Rent:          "#ef4444",
  Food:          "#f97316",
  Transport:     "#eab308",
  Shopping:      "#a855f7",
  Entertainment: "#ec4899",
  Utilities:     "#06b6d4",
  Health:        "#14b8a6",
};