import React, { useEffect } from 'react'
import {useState, useContext, createContext} from 'react'
import { transactions as initialTransactions, transactions} from '../data/MockData';

export const AppDataContext = createContext();

const AppContext = ({children}) => {

    const [transactions, setTransactions] = useState(() => {
      const stored = localStorage.getItem("transactions")
      return stored ? JSON.parse(stored) : initialTransactions
    })
    const [activeRole, setActiveRole] = useState(() => {
      return localStorage.getItem("role") || "viewer";
    })

    useEffect(() => {
      localStorage.setItem("role", activeRole)
    }, [activeRole])

  useEffect(() => {
      localStorage.setItem("transactions", JSON.stringify(transactions))
  }, [transactions])

    const [filters, setFilters] = useState({
    search: "",
    category: "All",
    type: "All",
  })


  const addTransaction = (newTxn) => {
    const txnWithId = { ...newTxn, id: Date.now() };
    setTransactions((prev) => [txnWithId, ...prev]);
  };
 
  const editTransaction = (id, updatedTxn) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedTxn } : t))
    );
  };
 
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const switchRole = (role) => {
    setActiveRole(role);
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };
 
  const resetFilters = () => {
    setFilters({ search: "", category: "All", type: "All" });
  };
 
  const value = {
    // State
    transactions,
    activeRole,
    filters,
 
    // Functions
    addTransaction,
    editTransaction,
    deleteTransaction,
    switchRole,
    updateFilters,
    resetFilters,
  };


  return (
    <div>
        <AppDataContext.Provider value={value}>
            {children}
        </AppDataContext.Provider>
    </div>
  )
}

export default AppContext;

export const useAppContext = () => {
  return useContext(AppDataContext);
};