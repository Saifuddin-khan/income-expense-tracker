import { useState } from 'react';
import '../Layout/savings.css';
import '../Layout/budget.css';

const initialGoals = [];

const iconOptions = ['🚗', '✈️', '🏠', '💍', '💼', '📚'];

function Savings() {
  const [goals, setGoals] = useState(initialGoals);
  const [formOpen, setFormOpen] = useState(false);
  const [editGoalId, setEditGoalId] = useState(null);
  const [updateFormOpen, setUpdateFormOpen] = useState(false);
  const [updateGoalId, setUpdateGoalId] = useState(null);
  const [updateAmount, setUpdateAmount] = useState('');
  const [formData, setFormData] = useState({
    icon: '🚗',
    name: '',
    target: '',
    date: '',
    notes: ''
  });

  const totalSaved = goals.reduce((sum, goal) => sum + goal.saved, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.target, 0);

  const calculateProgress = (goal) => {
    const rate = goal.target ? Math.round((goal.saved / goal.target) * 100) : 0;
    return Math.min(100, Math.max(0, rate));
  };

  const progressColor = (progress) => {
    return progress >= 50 ? '#16a34a' : '#2563eb';
  };

  const handleInput = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const openNewGoalForm = () => {
    setEditGoalId(null);
    setFormData({ icon: '🚗', name: '', target: '', date: '', notes: '' });
    setFormOpen(true);
  };

  const openEditGoalForm = (goal) => {
    setEditGoalId(goal.id);
    setFormData({
      icon: goal.icon,
      name: goal.name,
      target: goal.target,
      date: goal.date,
      notes: goal.notes
    });
    setFormOpen(true);
  };

  const saveGoal = (event) => {
    event.preventDefault();
    const newGoal = {
      id: editGoalId || Date.now(),
      icon: formData.icon,
      name: formData.name.trim() || 'New Savings Goal',
      target: Number(formData.target) || 0,
      saved: editGoalId ? goals.find((goal) => goal.id === editGoalId)?.saved || 0 : 0,
      date: formData.date,
      notes: formData.notes.trim()
    };

    setGoals((prevGoals) => {
      if (editGoalId) {
        return prevGoals.map((goal) => (goal.id === editGoalId ? newGoal : goal));
      }
      return [newGoal, ...prevGoals];
    });
    setFormOpen(false);
  };

  const openUpdateSavingsForm = (goal) => {
    setUpdateGoalId(goal.id);
    setUpdateAmount(goal.saved.toString());
    setUpdateFormOpen(true);
  };

  const closeUpdateSavingsForm = () => {
    setUpdateFormOpen(false);
    setUpdateGoalId(null);
    setUpdateAmount('');
  };

  const handleUpdateAmountChange = (e) => {
    setUpdateAmount(e.target.value);
  };

  const saveUpdatedSavings = (e) => {
    e.preventDefault();
    if (!updateGoalId) return;

    const numberValue = Number(updateAmount);
    if (Number.isNaN(numberValue) || numberValue < 0) return;

    setGoals((prevGoals) =>
      prevGoals.map((item) =>
        item.id === updateGoalId ? { ...item, saved: Math.min(numberValue, item.target) } : item
      )
    );

    closeUpdateSavingsForm();
  };


  const deleteGoal = (goalId) => {
    setGoals((prevGoals) => prevGoals.filter((goal) => goal.id !== goalId));
  };

  return (
    <div className="savings-page">
      <div className="savings-header card">
        <div>
          <p className="heading-meta">Savings Goals</p>
          <h1 className="heading-title">Keep your goals in one place</h1>
          <p className="heading-copy">Create goals, track progress, and update savings with a polished, modern layout.</p>
        </div>
        <button className="new-goal-btn" onClick={openNewGoalForm}>
          <span className="plus-icon">+</span> New Goal
        </button>
      </div>

      {formOpen && (
        <div className="budget-form-container">
          <div className="form-backdrop" onClick={() => setFormOpen(false)} />
          <div className="budget-form card">
            <div className="form-header">
              <div>
                <p className="form-title">{editGoalId ? 'Edit Savings Goal' : 'Add New Savings Goal'}</p>
                <p className="form-subtitle">Use this form to create a new target and personalize your savings goal.</p>
              </div>
              <button className="cancel-btn" onClick={() => setFormOpen(false)} type="button">
                Cancel
              </button>
            </div>
            <form onSubmit={saveGoal}>



              <div className="form-group">
                <label>Goal Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInput}
                  placeholder="Goal Name (e.g. Vacation Fund)"
                />
              </div>
              <div className="form-group">
                <label>Target Amount</label>
                <div className="amount-input">
                  <span>₹</span>
                  <input
                    name="target"
                    type="number"
                    min="0"
                    value={formData.target}
                    onChange={handleInput}
                    placeholder="Target Amount"
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Target Completion Date</label>
                <input name="date" type="date" value={formData.date} onChange={handleInput} />
              </div>
              <div className="form-group">
                <label>Optional Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInput}
                  placeholder="Optional goal description or notes"
                  rows="3"
                />
              </div>
              <div className="form-group">
                <label>Choose Icon</label>
                <div className="icon-picker">
                  {iconOptions.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      className={formData.icon === icon ? 'icon-button active' : 'icon-button'}
                      onClick={() => setFormData((prev) => ({ ...prev, icon }))}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-actions">
                <button className="submit-btn" type="submit">
                  {editGoalId ? 'Save Goal' : 'Create Goal'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {updateFormOpen && (
        <div className="budget-form-container">
          <div className="form-backdrop" onClick={closeUpdateSavingsForm} />
          <div className="budget-form card">
            <div className="form-header">
              <div>
                <p className="form-title">Update Savings</p>
                <p className="form-subtitle">Update how much you have saved so far.</p>
              </div>
              <button className="cancel-btn" onClick={closeUpdateSavingsForm} type="button">
                Cancel
              </button>
            </div>

            <form onSubmit={saveUpdatedSavings}>
              <div className="form-group">
                <label>Amount Saved</label>
                <div className="amount-input">
                  <span>₹</span>
                  <input
                    type="number"
                    name="saved"
                    min="0"
                    value={updateAmount}
                    onChange={handleUpdateAmountChange}
                    placeholder="Enter amount"
                    required
                  />
                </div>
              </div>

              <div className="form-actions">
                <button className="submit-btn" type="submit">
                  Save
                </button>
                <button className="cancel-btn" type="button" onClick={closeUpdateSavingsForm}>
                  Close
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      <div className="summary-row">
        <div className="summary-card card">
          <p>Total Saved</p>
          <h2>₹{totalSaved.toLocaleString('en-IN')}</h2>
          <span className="detail-label">Across {goals.length} goals</span>
        </div>
        <div className="summary-card card">
          <p>Target Total</p>
          <h2>₹{totalTarget.toLocaleString('en-IN')}</h2>
          <span className="detail-label">Combined goal amount</span>
        </div>
      </div>

      <div className="goal-grid">
        {goals.map((goal) => {
          const progress = calculateProgress(goal);
          return (
            <div key={goal.id} className="goal-card card">
              <div className="goal-top-row">
                <div className="goal-badge">{goal.icon}</div>
                <div>
                  <p className="goal-name">{goal.name}</p>
                  <p className="goal-target">Target ₹{goal.target.toLocaleString('en-IN')}</p>
                </div>
              </div>

              <div className="progress-wrapper">
                <div className="progress-container">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${progress}%`, backgroundColor: progressColor(progress) }}
                  />
                </div>
                <div className="progress-meta">
                  <span>{progress}% Saved</span>
                  <span>Due {goal.date}</span>
                </div>
              </div>

              <div className="goal-details">
                <div className="detail-row">
                  <span className="detail-label">Amount Saved</span>
                  <span className="detail-value">₹{goal.saved.toLocaleString('en-IN')}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Remaining</span>
                  <span className="detail-value">₹{Math.max(goal.target - goal.saved, 0).toLocaleString('en-IN')}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Notes</span>
                  <span className="detail-value">{goal.notes || 'No notes added'}</span>
                </div>
              </div>

              <div className="goal-actions">
                <button className="action-btn edit-btn" onClick={() => openEditGoalForm(goal)} type="button">
                  Edit
                </button>
                <button
                  className="action-btn update-btn"
                  onClick={() => openUpdateSavingsForm(goal)}
                  type="button"
                >
                  Update Savings
                </button>

                <button className="action-btn delete-btn" onClick={() => deleteGoal(goal.id)} type="button">
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Savings;