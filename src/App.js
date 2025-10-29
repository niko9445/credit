import React, { useState } from 'react';
import './App.css';
import LoanForm from './components/LoanForm';
import PaymentTable from './components/PaymentTable';
import ExportPDF from './components/ExportPDF';

function App() {
  const [payments, setPayments] = useState([]);
  const [showTable, setShowTable] = useState(false);

  const calculateDifferentiated = ({ amount, term, rate, prepayments }) => {
    const monthlyRate = rate / 12 / 100;
    const payments = [];
    const body = amount / term;
    let balance = amount;

    for (let i = 1; i <= term; i++) {
      const interest = balance * monthlyRate;
      const prepayment = prepayments.find(p => p.month === i)?.amount || 0;
      const total = body + interest;
      balance = balance - body - prepayment;

      payments.push({
        month: i,
        body: body.toFixed(2),
        interest: interest.toFixed(2),
        total: total.toFixed(2),
        remaining: Math.max(balance, 0).toFixed(2),
        prepayment: prepayment.toFixed(2),
      });

      if (balance <= 0) break;
    }

    return payments;
  };

  const handleCalculate = (data) => {
    const result = calculateDifferentiated(data);
    setPayments(result);
    setShowTable(true);
  };

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>Кредитный калькулятор</h1>
        <p>Рассчитайте ваш график платежей с учётом досрочных погашений</p>
      </div>

      <div className="app-content">
        <LoanForm onCalculate={handleCalculate} />
        
        {showTable && (
          <div className="results-container">
            <PaymentTable payments={payments} />
            <div className="export-wrapper">
              <ExportPDF payments={payments} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;