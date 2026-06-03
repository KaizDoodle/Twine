import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CATEGORIES } from '../data/categories';

const AppContext = createContext(null);

const defaultBudgets = Object.fromEntries(CATEGORIES.map(c => [c.id, c.defaultBudget]));

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

export function AppProvider({ children }) {
  const [transactions, setTransactions] = useState(() => load('pt_transactions', []));
  const [budgets, setBudgets] = useState(() => load('pt_budgets', defaultBudgets));

  useEffect(() => localStorage.setItem('pt_transactions', JSON.stringify(transactions)), [transactions]);
  useEffect(() => localStorage.setItem('pt_budgets', JSON.stringify(budgets)), [budgets]);

  const addTransaction = useCallback((data) => {
    setTransactions(prev => [{
      id: Date.now().toString(),
      timestamp: Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...data,
    }, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const updateBudget = useCallback((categoryId, amount) => {
    setBudgets(prev => ({ ...prev, [categoryId]: Math.max(0, Number(amount) || 0) }));
  }, []);

  // Returns the category id most commonly used for a given store name
  const getSuggestion = useCallback((description) => {
    if (!description || description.trim().length < 2) return null;
    const lower = description.toLowerCase();
    const matches = transactions.filter(t =>
      t.description && t.description.toLowerCase().includes(lower)
    );
    if (!matches.length) return null;
    const counts = {};
    matches.forEach(t => { counts[t.category] = (counts[t.category] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
  }, [transactions]);

  const getMonthSpending = useCallback(() => {
    const now = new Date();
    const prefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
    const spending = Object.fromEntries(CATEGORIES.map(c => [c.id, 0]));
    transactions
      .filter(t => t.date.startsWith(prefix))
      .forEach(t => { spending[t.category] = (spending[t.category] || 0) + t.amount; });
    return spending;
  }, [transactions]);

  return (
    <AppContext.Provider value={{
      transactions, addTransaction, deleteTransaction,
      budgets, updateBudget,
      getSuggestion, getMonthSpending,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
