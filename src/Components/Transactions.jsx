import { useState, useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import '../Layout/transaction.css';

function Transactions() {
  let { addTransaction, deleteTransaction, transactions } = useContext(TransactionContext);
  
  let [formData, setFormData] = useState({
    type: 'income',
    date: new Date().toISOString().split('T')[0],
    amount: '',
    category: 'salary',
    description: ''
  });

  let [searchTerm, setSearchTerm] = useState('');
  let [filterDate, setFilterDate] = useState('');

  let categoryIcons = {
    salary: '💼',
    freelance: '💻',
    investment: '📈',
    food: '🍔',
    transport: '🚗',
    shopping: '🛍️',
    entertainment: '🎮',
    utilities: '💡',
    health: '🏥',
    education: '📚',
    other: '📌'
  };

  let handleTypeChange = (type) => {
    let newCategory = type === 'income' ? 'salary' : 'food';
    setFormData({
      ...formData,
      type,
      category: newCategory
    });
  };

  let handleInputChange = (e) => {
    let { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    if (formData.amount && formData.date) {
      addTransaction(formData);
      setFormData({
        type: formData.type,
        date: new Date().toISOString().split('T')[0],
        amount: '',
        category: formData.type === 'income' ? 'salary' : 'food',
        description: ''
      });
    }
  };

  let incomeCategories = ['salary', 'freelance', 'investment', 'other'];
  let expenseCategories = ['food', 'transport', 'shopping', 'entertainment', 'utilities', 'health', 'education', 'other'];
  let availableCategories = formData.type === 'income' ? incomeCategories : expenseCategories;

  let filteredTransactions = transactions.filter(t => {
    let matchesSearch = t.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
                        t.category.toLowerCase().includes(searchTerm.toLowerCase());
    let matchesDate = !filterDate || t.date === filterDate;
    return matchesSearch && matchesDate;
  });

  let sortedTransactions = [...filteredTransactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="transactions-container">
      <div className="transaction-card">
        <h2>Add Transaction</h2>
        
        <div className="button-group">
          <button 
            className={`type-btn ${formData.type === 'income' ? 'active' : ''}`}
            onClick={() => handleTypeChange('income')}
          >
            Income
          </button>
          <button 
            className={`type-btn ${formData.type === 'expense' ? 'active' : ''}`}
            onClick={() => handleTypeChange('expense')}
          >
            Expense
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <input
              type="number"
              id="amount"
              name="amount"
              placeholder="0.00"
              value={formData.amount}
              onChange={handleInputChange}
              step="0.01"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
            >
              {availableCategories.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              placeholder="Add a note..."
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
            ></textarea>
          </div>

          <button type="submit" className="btn-submit">ADD</button>
        </form>
      </div>

      <div className="history-card">
        <div className="history-header">
          <h2>Transaction History</h2>
          <div className="filter-controls">
            <input
              type="text"
              className="search-input"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <input
              type="date"
              className="date-filter"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
            />
          </div>
        </div>

        <div className="transactions-list">
          {sortedTransactions.length === 0 ? (
            <div className="empty-state">No transactions yet. Add your first transaction!</div>
          ) : (
            sortedTransactions.map(transaction => (
              <div key={transaction.id} className="transaction-item">
                <div className="item-left">
                  <span className="category-icon">{categoryIcons[transaction.category]}</span>
                  <div className="item-details">
                    <div className="item-title">{transaction.category.charAt(0).toUpperCase() + transaction.category.slice(1)}</div>
                    <div className="item-description">{transaction.description || transaction.date}</div>
                  </div>
                </div>
                <div className="item-right">
                  <div className={`item-amount ${transaction.type === 'income' ? 'text-success' : 'text-danger'}`}>
                    {transaction.type === 'income' ? '+' : '-'}₹{parseFloat(transaction.amount).toFixed(2)}
                  </div>
                  <button
                    type="button"
                    className={`delete-btn ${transaction.type === 'income' ? 'delete-btn--income' : 'delete-btn--expense'}`}
                    onClick={() => deleteTransaction(transaction.id)}
                    aria-label="Delete transaction"
                    title="Delete"
                  >
                    ✕
                  </button>
                </div>

              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Transactions;