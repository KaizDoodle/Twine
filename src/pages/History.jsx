import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/categories';
import CategoryModal from '../components/CategoryModal';

function formatDate(dateStr) {
  const d = new Date(dateStr + 'T12:00:00');
  const today = new Date();
  const yest = new Date(today);
  yest.setDate(today.getDate() - 1);
  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yest.toDateString()) return 'Yesterday';
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
}

export default function History() {
  const { transactions, deleteTransaction } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const grouped = transactions.reduce((acc, t) => {
    (acc[t.date] = acc[t.date] || []).push(t);
    return acc;
  }, {});
  const dates = Object.keys(grouped).sort((a, b) => b.localeCompare(a));

  const handleDelete = (id) => {
    setDeletingId(id);
    setTimeout(() => deleteTransaction(id), 280);
  };

  return (
    <div className="page">
      <header className="page-header">
        <h1 className="page-header-title">Transactions</h1>
        {transactions.length > 0 && (
          <p className="page-header-sub">{transactions.length} total</p>
        )}
      </header>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">📋</p>
          <p className="empty-title">No transactions yet</p>
          <p className="empty-sub">Tap + to log your first purchase.</p>
        </div>
      ) : (
        <div className="history-groups">
          {dates.map(date => {
            const dayTotal = grouped[date].reduce((s, t) => s + t.amount, 0);
            return (
              <div key={date} className="date-group">
                <div className="date-group-header">
                  <span>{formatDate(date)}</span>
                  <span className="date-group-total">-${dayTotal.toFixed(2)}</span>
                </div>
                {grouped[date].map(t => {
                  const cat = CATEGORIES.find(c => c.id === t.category);
                  return (
                    <div
                      key={t.id}
                      className={`txn-row${deletingId === t.id ? ' removing' : ''}`}
                    >
                      <div
                        className="txn-icon"
                        style={{ background: (cat?.color || '#6b7280') + '22', color: cat?.color || '#6b7280' }}
                      >
                        {cat?.icon || '📦'}
                      </div>
                      <div className="txn-info">
                        <p className="txn-desc">{t.description || cat?.label || 'Purchase'}</p>
                        <p className="txn-cat">{cat?.label || 'Other'}</p>
                      </div>
                      <div className="txn-right">
                        <p className="txn-amount">-${t.amount.toFixed(2)}</p>
                        <button
                          className="txn-delete"
                          onClick={() => handleDelete(t.id)}
                          aria-label="Delete transaction"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}

      <button className="fab" onClick={() => setShowModal(true)} aria-label="Add purchase">
        <span className="fab-plus">+</span>
        <span>Add Purchase</span>
      </button>

      {showModal && <CategoryModal onClose={() => setShowModal(false)} />}
    </div>
  );
}
