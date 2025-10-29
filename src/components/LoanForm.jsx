import React, { useState } from 'react';
import './LoanForm.css';

const LoanForm = ({ onCalculate }) => {
  const [amount, setAmount] = useState('');
  const [term, setTerm] = useState('');
  const [rate, setRate] = useState('');
  const [prepayments, setPrepayments] = useState([]);
  const [isCalculating, setIsCalculating] = useState(false);

  const addPrepayment = () => {
    setPrepayments([...prepayments, { month: '', amount: '' }]);
  };

  const removePrepayment = (index) => {
    setPrepayments(prepayments.filter((_, i) => i !== index));
  };

  const handlePrepaymentChange = (index, field, value) => {
    const newPrepayments = [...prepayments];
    newPrepayments[index][field] = value;
    setPrepayments(newPrepayments);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCalculating(true);

    if (!amount || !term || !rate) {
      alert('Пожалуйста, заполните основные поля');
      setIsCalculating(false);
      return;
    }

    // Имитация задержки расчета
    await new Promise(resolve => setTimeout(resolve, 800));

    const parsedPrepayments = prepayments
      .filter(p => p.month && p.amount)
      .map(p => ({
        month: parseInt(p.month, 10),
        amount: parseFloat(p.amount),
      }));

    onCalculate({
      amount: parseFloat(amount),
      term: parseInt(term, 10),
      rate: parseFloat(rate),
      prepayments: parsedPrepayments,
    });

    setIsCalculating(false);
  };

  return (
    <div className="form-card">
      <form className="loan-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Сумма кредита (₽)</label>
            <input
              type="number"
              className="form-input"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              min="1"
              step="any"
              required
              placeholder="100 000"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Срок (месяцев)</label>
            <input
              type="number"
              className="form-input"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              min="1"
              step="1"
              required
              placeholder="12"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Процентная ставка (%)</label>
            <input
              type="number"
              className="form-input"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              min="0"
              step="0.1"
              required
              placeholder="10.5"
            />
          </div>
        </div>

        <div className="prepayments-section">
          <h3 className="section-title">Досрочные погашения</h3>
          
          {prepayments.map((p, i) => (
            <div key={i} className="prepayment-row">
              <div className="form-group">
                <label className="form-label">Месяц</label>
                <input
                  type="number"
                  className="form-input"
                  value={p.month}
                  onChange={(e) => handlePrepaymentChange(i, 'month', e.target.value)}
                  min="1"
                  step="1"
                  required
                  placeholder="3"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Сумма (₽)</label>
                <input
                  type="number"
                  className="form-input"
                  value={p.amount}
                  onChange={(e) => handlePrepaymentChange(i, 'amount', e.target.value)}
                  min="0"
                  step="any"
                  required
                  placeholder="10 000"
                />
              </div>

              <button
                type="button"
                className="remove-btn"
                onClick={() => removePrepayment(i)}
                title="Удалить"
              >
                &times;
              </button>
            </div>
          ))}

          <button
            type="button"
            className="add-btn"
            onClick={addPrepayment}
          >
            + Добавить погашение
          </button>
        </div>

        <button
          type="submit"
          className="calculate-btn"
          disabled={isCalculating}
        >
          {isCalculating ? (
            <span className="loading">
              <span className="loading-dot">.</span>
              <span className="loading-dot">.</span>
              <span className="loading-dot">.</span>
            </span>
          ) : (
            'Рассчитать график'
          )}
        </button>
      </form>
    </div>
  );
};

export default LoanForm;