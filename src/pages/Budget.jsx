import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';

export default function Budget() {
  const { budgets, updateBudget, getMonthSpending } = useApp();
  const spending = getMonthSpending();

  const totalBudget = Object.values(budgets).reduce((a, b) => a + b, 0);
  const totalSpent  = Object.values(spending).reduce((a, b) => a + b, 0);

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header-title">Budget Settings</h1>
        <p className="page-header-sub">Set monthly limits per category</p>
      </header>

      <div className="budget-hero">
        <p className="budget-hero-label">Total Monthly Budget</p>
        <p className="budget-hero-amount">${totalBudget.toFixed(2)}</p>
        <p className="budget-hero-spent">${totalSpent.toFixed(2)} spent this month</p>
      </div>

      <div className="budget-rows">
        {CATEGORIES.map(cat => {
          const spent = spending[cat.id] || 0;
          const budget = budgets[cat.id] || 0;
          const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;
          return (
            <div key={cat.id} className="budget-row">
              <div className="budget-row-left">
                <span className="budget-row-icon" style={{ color: cat.color }}>{cat.icon}</span>
                <div>
                  <p className="budget-row-name">{cat.label}</p>
                  <p className="budget-row-spent" style={{ color: pct > 90 ? '#ef4444' : pct > 70 ? '#f59e0b' : '#64748b' }}>
                    ${spent.toFixed(2)} spent
                  </p>
                </div>
              </div>
              <div className="budget-field">
                <span className="budget-field-prefix">$</span>
                <input
                  type="number"
                  className="budget-field-input"
                  value={budgets[cat.id] ?? cat.defaultBudget}
                  onChange={e => updateBudget(cat.id, e.target.value)}
                  min="0"
                  step="10"
                  inputMode="numeric"
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
