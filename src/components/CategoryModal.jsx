import { useState, useEffect, useRef } from 'react';
import { CATEGORIES } from '../data/categories';
import { useApp } from '../context/AppContext';
import './CategoryModal.css';

export default function CategoryModal({ onClose }) {
  const { addTransaction, getSuggestion } = useApp();
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [suggestion, setSuggestion] = useState(null);
  const amountRef = useRef(null);

  useEffect(() => {
    // Small delay so the animation plays before keyboard pops
    const t = setTimeout(() => amountRef.current?.focus(), 300);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const s = getSuggestion(description);
      setSuggestion(s);
      if (s && !selectedCategory) setSelectedCategory(s);
    }, 400);
    return () => clearTimeout(t);
  }, [description, getSuggestion, selectedCategory]);

  const handleSubmit = () => {
    const parsed = parseFloat(amount);
    if (!parsed || parsed <= 0 || !selectedCategory) return;
    addTransaction({ amount: parsed, category: selectedCategory, description: description.trim() });
    onClose();
  };

  const handleKey = (e) => {
    if (e.key === 'Enter') handleSubmit();
    if (e.key === 'Escape') onClose();
  };

  return (
    <div className="modal-overlay" onKeyDown={handleKey} onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-card" role="dialog" aria-modal="true">
        <div className="modal-header">
          <h2>Log Purchase</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className="modal-body">
          <div className="input-group">
            <label htmlFor="amount-input">Amount</label>
            <div className="amount-wrap">
              <span className="currency-sign">$</span>
              <input
                id="amount-input"
                ref={amountRef}
                type="number"
                inputMode="decimal"
                placeholder="0.00"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                className="amount-input"
              />
            </div>
          </div>

          <div className="input-group">
            <label htmlFor="desc-input">
              Store / Description <span className="label-optional">(optional)</span>
            </label>
            <input
              id="desc-input"
              type="text"
              placeholder="e.g. Shell, Walmart, Chick-fil-A…"
              value={description}
              onChange={e => setDescription(e.target.value)}
              className="text-input"
            />
            {suggestion && (
              <p className="suggestion-hint">
                💡 Usually logged as <strong>{CATEGORIES.find(c => c.id === suggestion)?.label}</strong>
              </p>
            )}
          </div>

          <div className="input-group">
            <label>Category</label>
            <div className="cat-grid">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  className={`cat-btn${selectedCategory === cat.id ? ' selected' : ''}`}
                  style={selectedCategory === cat.id ? {
                    borderColor: cat.color,
                    background: cat.color + '22',
                    color: cat.color,
                  } : {}}
                  onClick={() => setSelectedCategory(cat.id)}
                  type="button"
                >
                  <span className="cat-btn-icon">{cat.icon}</span>
                  <span className="cat-btn-label">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button
            className="log-btn"
            disabled={!amount || parseFloat(amount) <= 0 || !selectedCategory}
            onClick={handleSubmit}
            type="button"
          >
            Log Purchase
          </button>
        </div>
      </div>
    </div>
  );
}
