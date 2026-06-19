import { createContext, useState, useEffect } from 'react';

export const TransactionContext = createContext();

export function TransactionProvider({ children }) {
  let [transactions, setTransactions] = useState(() => {
    try {
      const savedTransactions = localStorage.getItem('transactions');
      return savedTransactions ? JSON.parse(savedTransactions) : [];
    } catch (e) {
      return [];
    }
  });

  let [budgets, setBudgets] = useState(() => {
    try {
      const savedBudgets = localStorage.getItem('budgets');
      return savedBudgets ? JSON.parse(savedBudgets) : [];
    } catch (e) {
      return [];
    }
  });

  // Save to localStorage whenever transactions change
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save to localStorage whenever budgets change
  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  let [budgetSpentOverrides, setBudgetSpentOverrides] = useState(() => {
    try {
      const saved = localStorage.getItem('budgetSpentOverrides');
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem('budgetSpentOverrides', JSON.stringify(budgetSpentOverrides));
  }, [budgetSpentOverrides]);

  let addTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
  };

  let deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  let addBudget = (budget) => {
    setBudgets([...budgets, { ...budget, id: Date.now() }]);
  };

  let deleteBudget = (id) => {
    setBudgets(budgets.filter(b => b.id !== id));
    setBudgetSpentOverrides(prev => {
      if (!prev || typeof prev !== 'object') return prev;
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  let updateBudget = (id, updatedBudget) => {
    setBudgets(budgets.map(b => b.id === id ? { ...b, ...updatedBudget } : b));
  };

  let getTotalBalance = () => {
    return transactions.reduce((total, t) => {
      return t.type === 'income' ? total + parseFloat(t.amount) : total - parseFloat(t.amount);
    }, 0);
  };

  let getMonthlyIncome = () => {
    let now = new Date();
    return transactions
      .filter(t => {
        let tDate = new Date(t.date);
        return t.type === 'income' && tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
      })
      .reduce((total, t) => total + parseFloat(t.amount), 0);
  };

  let getMonthlyExpense = () => {
    let now = new Date();
    return transactions
      .filter(t => {
        let tDate = new Date(t.date);
        return t.type === 'expense' && tDate.getMonth() === now.getMonth() && tDate.getFullYear() === now.getFullYear();
      })
      .reduce((total, t) => total + parseFloat(t.amount), 0);
  };

  let getSavingsRate = () => {
    let income = getMonthlyIncome();
    if (income === 0) return 0;
    return (((income - getMonthlyExpense()) / income) * 100).toFixed(1);
  };

  let getExpensesByCategory = () => {
    let expenses = transactions.filter(t => t.type === 'expense');
    let categoryMap = {};
    expenses.forEach(t => {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + parseFloat(t.amount);
    });
    return categoryMap;
  };

  let getBudgetSpending = (budget) => {
    let expenses = transactions.filter(t => t.type === 'expense');
    let startDate = new Date(budget.startDate);
    let endDate = new Date(startDate);

    if (budget.recurrence === 'Once') {
      endDate.setDate(endDate.getDate() + 1);
    } else if (budget.recurrence === 'Daily') {
      endDate.setDate(endDate.getDate() + 1);
    } else if (budget.recurrence === 'Weekly') {
      endDate.setDate(endDate.getDate() + 7);
    } else if (budget.recurrence === 'Biweekly') {
      endDate.setDate(endDate.getDate() + 14);
    } else if (budget.recurrence === 'Monthly') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else if (budget.recurrence === 'Yearly') {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    return expenses
      .filter(t => {
        let tDate = new Date(t.date);
        return budget.category.toLowerCase() === t.category.toLowerCase() && tDate >= startDate && tDate < endDate;
      })
      .reduce((total, t) => total + parseFloat(t.amount), 0);
  };

  let getDaysRemainingInBudget = (budget) => {
    let startDate = new Date(budget.startDate);
    let endDate = new Date(startDate);

    if (budget.recurrence === 'Once') {
      endDate.setDate(endDate.getDate() + 1);
    } else if (budget.recurrence === 'Daily') {
      endDate.setDate(endDate.getDate() + 1);
    } else if (budget.recurrence === 'Weekly') {
      endDate.setDate(endDate.getDate() + 7);
    } else if (budget.recurrence === 'Biweekly') {
      endDate.setDate(endDate.getDate() + 14);
    } else if (budget.recurrence === 'Monthly') {
      endDate.setMonth(endDate.getMonth() + 1);
    } else if (budget.recurrence === 'Yearly') {
      endDate.setFullYear(endDate.getFullYear() + 1);
    }

    let today = new Date();
    let daysRemaining = Math.max(0, Math.ceil((endDate - today) / (1000 * 60 * 60 * 24)));
    return daysRemaining === 0 ? 1 : daysRemaining;
  };

  let value = {
    transactions,
    budgets,
    budgetSpentOverrides,
    setBudgetSpentOverrides,
    addTransaction,
    deleteTransaction,
    addBudget,
    deleteBudget,
    updateBudget,
    getTotalBalance,
    getMonthlyIncome,
    getMonthlyExpense,
    getSavingsRate,
    getExpensesByCategory,
    getBudgetSpending,
    getDaysRemainingInBudget
  };

  return (
    <TransactionContext.Provider value={value}>
      {children}
    </TransactionContext.Provider>
  );
}
