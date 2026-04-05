# 💰 Finance Dashboard UI

A responsive and interactive **Finance Dashboard** built as part of a frontend assignment.  
This application allows users to track financial activity, explore transactions, and gain useful insights through clean UI and data visualization.

---

# 🎯 Objective

The goal of this project is to demonstrate:

- Strong frontend development skills  
- Clean and intuitive UI design  
- Effective state management  
- Ability to derive insights from data  

---

# ✨ Features

## 📊 Dashboard Overview
- Summary cards:
  - Total Balance
  - Total Income
  - Total Expenses
- Time-based visualization (balance trend)
- Category-based visualization (spending breakdown)

---

## 📄 Transactions
- Displays:
  - Date
  - Amount
  - Category
  - Type (Income / Expense)

### Functionalities:
- 🔍 Search transactions  
- 🎯 Filter by category and type  
- ↕️ Sort by date and amount  

---

## 🔐 Role-Based UI (Simulated)

### Viewer
- Can only view data  

### Admin
- Can:
  - Add transactions  
  - Edit transactions  
  - Delete transactions  

Role switching is handled via a dropdown and UI updates dynamically.

---

## 💡 Insights

- Highest spending category  
- Monthly comparison of expenses  
- Additional observations:
  - Average spending  
  - Spending trends  

All insights are calculated dynamically from transaction data.

---

# 🧠 State Management

State is managed using **React Context API**.

### Managed State:
- Transactions data  
- Filters (search, category, type)  
- User role  

Derived values (totals, insights) are computed dynamically.

---

# 🛠️ Tech Stack

- React.js  
- Tailwind CSS  
- Recharts / Chart.js  
- Context API  

---

# 📂 Project Structure

src/
├── components/
│     |
│     ├── Sidebar.jsx
│     ├── Topbar.jsx
│     ├── BottomNav.jsx
│     └── Layout.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   └── Insights.jsx
│
├── context/
│   └── AppContext.jsx
│
├── data/
│   └── mockData.js
│
├── styles/
│   └── index.css
│
├── App.jsx
└── main.jsx

---

# 🚀 Getting Started

## 1. Clone the repository

-git clone

## 2. Install dependencies

-npm install

## 3. Run the project

-npm run dev

---

# 📊 Data Handling

- Uses mock/static transaction data  
- All calculations are done on the frontend  
- No backend integration  

---

# 🧪 Edge Cases Handled

- No transactions available  
- Empty search results  
- Invalid inputs  
- No matching filter results  


---

# ⚠️ Assumptions

- Role-based access is simulated  
- Data is stored locally  
- No authentication system  

---

# 🔮 Future Improvements

- Backend integration  
- Authentication system  
- Advanced analytics  
- Export functionality  

---

# 🧾 Conclusion

This project demonstrates the ability to build a structured, user-friendly frontend application with a focus on clean UI, efficient state management, and meaningful data visualization.
# 💰 Finance Dashboard UI

A responsive and interactive **Finance Dashboard** built as part of a frontend assignment.  
This application allows users to track financial activity, explore transactions, and gain useful insights through clean UI and data visualization.

---

# 🎯 Objective

The goal of this project is to demonstrate:

- Strong frontend development skills  
- Clean and intuitive UI design  
- Effective state management  
- Ability to derive insights from data  

---

# ✨ Features

## 📊 Dashboard Overview
- Summary cards:
  - Total Balance
  - Total Income
  - Total Expenses
- Time-based visualization (balance trend)
- Category-based visualization (spending breakdown)

---

## 📄 Transactions
- Displays:
  - Date
  - Amount
  - Category
  - Type (Income / Expense)

### Functionalities:
- 🔍 Search transactions  
- 🎯 Filter by category and type  
- ↕️ Sort by date and amount  

---

## 🔐 Role-Based UI (Simulated)

### Viewer
- Can only view data  

### Admin
- Can:
  - Add transactions  
  - Edit transactions  
  - Delete transactions  

Role switching is handled via a dropdown and UI updates dynamically.

---

## 💡 Insights

- Highest spending category  
- Monthly comparison of expenses  
- Additional observations:
  - Average spending  
  - Spending trends  

All insights are calculated dynamically from transaction data.

---

# 🧠 State Management

State is managed using **React Context API**.

### Managed State:
- Transactions data  
- Filters (search, category, type)  
- User role  

Derived values (totals, insights) are computed dynamically.

---

# 🛠️ Tech Stack

- React.js  
- Tailwind CSS  
- Recharts / Chart.js  
- Context API  

---

# 📂 Project Structure

src/
├── components/
│     |
│     ├── Sidebar.jsx
│     ├── Topbar.jsx
│     ├── BottomNav.jsx
│     └── Layout.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   └── Insights.jsx
│
├── context/
│   └── AppContext.jsx
│
├── data/
│   └── mockData.js
│
├── styles/
│   └── index.css
│
├── App.jsx
└── main.jsx

---

# 🚀 Getting Started

## 1. Clone the repository

-git clone

## 2. Install dependencies

-npm install

## 3. Run the project

-npm run dev

---

# 📊 Data Handling

- Uses mock/static transaction data  
- All calculations are done on the frontend  
- No backend integration  

---

# 🧪 Edge Cases Handled

- No transactions available  
- Empty search results  
- Invalid inputs  
- No matching filter results  


---

# ⚠️ Assumptions

- Role-based access is simulated  
- Data is stored locally  
- No authentication system  

---

# 🔮 Future Improvements

- Backend integration  
- Authentication system  
- Advanced analytics  
- Export functionality  

---

# 🧾 Conclusion

This project demonstrates the ability to build a structured, user-friendly frontend application with a focus on clean UI, efficient state management, and meaningful data visualization.
