import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';
import CategoryModal from '../components/CategoryModal';

export default function Home() {
  const { budgets, getMonthSpending } = useApp();
  const [showModal, setShowModal] = useState(false);

  const spending = getMonthSpending();
  const totalBudget = Object.values(budgets).reduce((a, b) => a + b, 0);
  const totalSpent = Object.values(spending).reduce((a, b) => a + b, 0);
  const totalLeft = Math.max(0, totalBudget - totalSpent);
  const totalPct = totalBudget > 0 ? Math.min(100, (totalSpent / totalBudget) * 100) : 0;
  const over = totalSpent > totalBudget;

  const now = new Date();
  const monthLabel = now.toLocaleString('default', { month: 'long', year: 'numeric' });

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-header-month">{monthLabel}</p>
        <h1 className="page-header-title">Budget Overview</h1>
      </header>

      <div className="summary-card">
        <div className="summary-row">
          <div className="summary-stat">
            <p className="summary-stat-label">Spent</p>
            <p className="summary-stat-value spent">${totalSpent.toFixed(2)}</p>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <p className="summary-stat-label">Budget</p>
            <p className="summary-stat-value">${totalBudget.toFixed(2)}</p>
          </div>
          <div className="summary-divider" />
          <div className="summary-stat">
            <p className="summary-stat-label">{over ? 'Over by' : 'Left'}</p>
            <p className={`summary-stat-value ${over ? 'over' : 'left'}`}>${over ? (totalSpent - totalBudget).toFixed(2) : totalLeft.toFixed(2)}</p>
          </div>
        </div>
        <div className="bar-track">
          <div
            className={`bar-fill${totalPct > 90 ? ' danger' : totalPct > 70 ? ' warn' : ''}`}
            style={{ width: `${totalPct}%` }}
          />
        </div>
        <p className="bar-label">{totalPct.toFixed(0)}% of monthly budget used</p>
      </div>

      <section className="cat-section">
        <h2 className="section-heading">By Category</h2>
        <div className="cat-list">
          {CATEGORIES.map(cat => {
            const spent = spending[cat.id] || 0;
            const budget = budgets[cat.id] || 0;
            const pct = budget > 0 ? Math.min(100, (spent / budget) * 100) : 0;
            return (
              <div key={cat.id} className="cat-row-card">
                <div className="cat-row-top">
                  <div className="cat-row-icon" style={{ background: cat.color + '22', color: cat.color }}>
                    {cat.icon}
                  </div>
                  <div className="cat-row-meta">
                    <p className="cat-row-name">{cat.label}</p>
                    <p className="cat-row-amounts">
                      <span style={{ color: cat.color, fontWeight: 700 }}>${spent.toFixed(2)}</span>
                      <span className="cat-row-of"> / ${budget.toFixed(2)}</span>
                    </p>
                  </div>
                  <span className={`cat-row-pct${pct > 90 ? ' pct-danger' : pct > 70 ? ' pct-warn' : ''}`}>
                    {pct.toFixed(0)}%
                  </span>
                </div>
                <div className="cat-bar-track">
                  <div
                    className="cat-bar-fill"
                    style={{
                      width: `${pct}%`,
                      background: pct > 90 ? '#ef4444' : pct > 70 ? '#f59e0b' : cat.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <button className="fab" onClick={() => setShowModal(true)} aria-label="Add purchase">
        <span className="fab-plus">+</span>
        <span>Add Purchase</span>
      </button>

      {showModal && <CategoryModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
