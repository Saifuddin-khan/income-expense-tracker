import { useContext, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import '../Layout/budget.css';

function Budget() {
  const { budgets, addBudget, deleteBudget, getBudgetSpending, getDaysRemainingInBudget, budgetSpentOverrides } = useContext(TransactionContext);
  const [budgetsVersion, setBudgetsVersion] = useState(0);


  const [showForm, setShowForm] = useState(false);
  const [selectedBudget, setSelectedBudget] = useState(null);
  const [showSpendSoFarModal, setShowSpendSoFarModal] = useState(false);
  const [overrideSpentSoFar, setOverrideSpentSoFar] = useState(null);

  // Load any saved manual override for the selected budget (stays after reload)
  const savedSpentSoFarForSelected = selectedBudget?.id && budgetSpentOverrides ? budgetSpentOverrides[selectedBudget.id] : undefined;

  // Keep the modal/override state in sync when selecting budgets or after reload.
  if (savedSpentSoFarForSelected !== undefined && overrideSpentSoFar === null) {
    setOverrideSpentSoFar(savedSpentSoFarForSelected);
  }


  const [spendSoFarInput, setSpendSoFarInput] = useState('');
  const [formData, setFormData] = useState({

    name: '',
    amount: '',
    category: 'shopping',
    recurrence: 'Monthly',
    startDate: new Date().toISOString().split('T')[0]
  });

  const categories = ['shopping', 'food', 'entertainment', 'transportation', 'utilities', 'health', 'other'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCreateBudget = (e) => {
    e.preventDefault();
    if (formData.name && formData.amount) {
      addBudget({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      setFormData({
        name: '',
        amount: '',
        category: 'shopping',
        recurrence: 'Monthly',
        startDate: new Date().toISOString().split('T')[0]
      });
      setShowForm(false);
    }
  };

  const handleDeleteBudget = (id) => {
    deleteBudget(id);
    if (selectedBudget?.id === id) {
      setSelectedBudget(null);
      setOverrideSpentSoFar(null);
    }
  };


  const openSpendSoFarModal = () => {
    const prefill = savedSpentSoFarForSelected !== undefined ? savedSpentSoFarForSelected : '';
    setSpendSoFarInput(prefill === '' ? '' : String(prefill));
    setShowSpendSoFarModal(true);
  };

  const { setBudgetSpentOverrides } = useContext(TransactionContext);


  const handleApplySpentSoFar = () => {
    // Allow budgets to be updated without relying on stale state.
    setBudgetsVersion(v => v + 1);

    const parsed = parseFloat(spendSoFarInput);
    if (Number.isNaN(parsed) || parsed < 0) return;
    if (!selectedBudget) return;

    setOverrideSpentSoFar(parsed);
    setBudgetSpentOverrides(prev => ({
      ...(prev || {}),
      [selectedBudget.id]: parsed
    }));
    setShowSpendSoFarModal(false);
  };

  const calculateBudgetStats = (budget) => {
    const manual = budgetSpentOverrides && budget?.id ? budgetSpentOverrides[budget.id] : undefined;
    const spent = overrideSpentSoFar !== null
      ? Number(overrideSpentSoFar)
      : manual !== undefined
        ? Number(manual)
        : getBudgetSpending(budget);

    const remaining = budget.amount - spent;

    const daysRemaining = getDaysRemainingInBudget(budget);
    const dailyAllowance = Math.max(0, remaining / daysRemaining).toFixed(2);
    const percentage = Math.min(100, ((spent / budget.amount) * 100).toFixed(1));

    return {
      spent: spent.toFixed(2),
      remaining: remaining.toFixed(2),
      daysRemaining,
      dailyAllowance,
      percentage
    };
  };

  return (
    <div className="budget-container">
      {selectedBudget ? (
        <div className="budget-detail-view">
          <div className="budget-header">
            <button className="back-btn" onClick={() => setSelectedBudget(null)}>← Back</button>
            <h2>{selectedBudget.name}</h2>
            <button 
              className="delete-btn" 
              onClick={() => handleDeleteBudget(selectedBudget.id)}
            >
              Delete
            </button>
          </div>

          <div className="budget-period-info">
            <p>
              {new Date(selectedBudget.startDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })} – {new Date(new Date(selectedBudget.startDate).getTime() + 
                (selectedBudget.recurrence === 'Daily' ? 1 :
                 selectedBudget.recurrence === 'Weekly' ? 7 :
                 selectedBudget.recurrence === 'Biweekly' ? 14 :
                 selectedBudget.recurrence === 'Monthly' ? 30 :
                 selectedBudget.recurrence === 'Yearly' ? 365 : 1) * 24 * 60 * 60 * 1000)
                .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          <div className="budget-stats">
            <div className="stat-box">
              <label>Originally Budgeted</label>
              <h3>+₹{selectedBudget.amount.toFixed(2)} INR</h3>
            </div>

            <div className="stat-box">
              <label>Spent so far</label>
              <h3>₹{calculateBudgetStats(selectedBudget).spent} INR</h3>
              <button className="spend-so-far-btn" type="button" onClick={openSpendSoFarModal}>
                Enter spent so far
              </button>
            </div>

            <div className="stat-box">
              <label>Money left</label>
              <h3>+₹{calculateBudgetStats(selectedBudget).remaining} INR</h3>
            </div>

            <div className="stat-box">
              <label>You can spend</label>
              <h3>₹{calculateBudgetStats(selectedBudget).dailyAllowance} INR/Day</h3>
            </div>
          </div>

          {showSpendSoFarModal && (
            <div className="budget-form-container">
              <div className="form-backdrop" onClick={() => setShowSpendSoFarModal(false)}></div>
              <div className="budget-form">
                <h3>Update Spent so far</h3>
                <div className="form-group">
                  <label>How much have you spent so far?</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={spendSoFarInput}
                    onChange={(e) => setSpendSoFarInput(e.target.value)}
                    placeholder="Enter amount"
                  />
                </div>
                <div className="form-actions">
                  <button
                    type="button"
                    className="submit-btn"
                    onClick={handleApplySpentSoFar}
                    disabled={spendSoFarInput === ''}
                    style={spendSoFarInput === '' ? { opacity: 0.6, cursor: 'not-allowed' } : undefined}
                  >
                    OK
                  </button>
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => {
                      setShowSpendSoFarModal(false);
                      setSpendSoFarInput('');
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="budget-progress-section">
            <h4>Budget progress</h4>
            <p className="progress-message">
              {parseFloat(calculateBudgetStats(selectedBudget).remaining) > 0 
                ? `Keep spending. You can spend ₹${calculateBudgetStats(selectedBudget).dailyAllowance} INR each day for the rest of the period.`
                : 'Budget exceeded! No more spending allowed.'}
            </p>
            <div className="progress-bar-container">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${calculateBudgetStats(selectedBudget).percentage}%` }}
                ></div>
              </div>
              <p className="progress-percentage">{calculateBudgetStats(selectedBudget).percentage}%</p>
            </div>
            <p className="date-range">
              {new Date(selectedBudget.startDate).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })} – {new Date(new Date(selectedBudget.startDate).getTime() + 
                (selectedBudget.recurrence === 'Daily' ? 1 :
                 selectedBudget.recurrence === 'Weekly' ? 7 :
                 selectedBudget.recurrence === 'Biweekly' ? 14 :
                 selectedBudget.recurrence === 'Monthly' ? 30 :
                 selectedBudget.recurrence === 'Yearly' ? 365 : 1) * 24 * 60 * 60 * 1000)
                .toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>
        </div>
      ) : (
        <div className="budgets-list-view">
          <div className="budgets-header">
            <h2>Budgets</h2>
          </div>

          {budgets.length > 0 && (
            <div className="budgets-grid">
              {budgets.map(budget => {
                const stats = calculateBudgetStats(budget);
                return (
                  <div 
                    key={budget.id} 
                    className="budget-card"
                    onClick={() => setSelectedBudget(budget)}
                  >
                    <div className="budget-card-header">
                      <h3>{budget.name}</h3>
                      <p className="category-label">{budget.category.charAt(0).toUpperCase() + budget.category.slice(1)}</p>
                    </div>
                    <div className="budget-card-amount">
                      <span className="money-left">+₹{stats.remaining} INR</span>
                      <span className="money-info">left</span>
                    </div>
                    <p className="budget-from">From ₹{budget.amount.toFixed(2)} INR</p>
                    <div className="budget-card-progress">
                      <div className="small-progress-bar">
                        <div 
                          className="small-progress-fill"
                          style={{ width: `${stats.percentage}%` }}
                        ></div>
                      </div>
                      <p className="small-percentage">{stats.percentage}%</p>
                    </div>
                    <p className="budget-dates">
                      {new Date(budget.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – {new Date(new Date(budget.startDate).getTime() + 
                        (budget.recurrence === 'Daily' ? 1 :
                         budget.recurrence === 'Weekly' ? 7 :
                         budget.recurrence === 'Biweekly' ? 14 :
                         budget.recurrence === 'Monthly' ? 30 :
                         budget.recurrence === 'Yearly' ? 365 : 1) * 24 * 60 * 60 * 1000)
                        .toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                );
              })}
            </div>
          )}

          <div className="create-budget-section">
            {budgets.length === 0 && !showForm && (
              <div className="empty-budget-message">
                <p>Take control of your expenses and save more money with budgets!</p>
                <button 
                  className="create-budget-btn"
                  onClick={() => setShowForm(true)}
                >
                  Create a New Budget
                </button>
              </div>
            )}

            {budgets.length > 0 && !showForm && (
              <button 
                className="create-budget-btn small"
                onClick={() => setShowForm(true)}
              >
                Create a New Budget
              </button>
            )}

            {showForm && (
              <div className="budget-form-container">
                <div className="form-backdrop" onClick={() => setShowForm(false)}></div>
                <div className="budget-form">
                  <h3>Create New Budget</h3>
                  <form onSubmit={handleCreateBudget}>
                    <div className="form-group">
                      <label>Budget Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter budget name"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Category</label>
                      <select
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                      >
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Amount</label>
                      <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleInputChange}
                        placeholder="Enter budget amount"
                        step="0.01"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label>Budget Period 📅</label>
                      <div className="recurrence-options">
                        {['Once', 'Daily', 'Weekly', 'Biweekly', 'Monthly', 'Yearly'].map(option => (
                          <button
                            key={option}
                            type="button"
                            className={`recurrence-btn ${formData.recurrence === option ? 'active' : ''}`}
                            onClick={() => setFormData(prev => ({ ...prev, recurrence: option }))}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>Start date</label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div className="form-actions">
                      <button type="submit" className="submit-btn">Create a Budget</button>
                      <button 
                        type="button" 
                        className="cancel-btn"
                        onClick={() => setShowForm(false)}
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Budget;
