import React from 'react';
import './PaymentTable.css';

const PaymentTable = ({ payments }) => {
  return (
    <div className="table-container">
      <h2 className="table-title">График платежей</h2>
      <div className="table-scroll">
        <table className="payment-table">
          <thead>
            <tr>
              <th>Месяц</th>
              <th>Основной долг</th>
              <th>Проценты</th>
              <th>Платёж</th>
              <th>Досрочное погашение</th>
              <th>Остаток долга</th>
            </tr>
          </thead>
          <tbody>
            {payments.map(({ month, body, interest, total, remaining, prepayment }) => (
              <tr key={month}>
                <td>{month}</td>
                <td>{body} ₽</td>
                <td>{interest} ₽</td>
                <td>{total} ₽</td>
                <td>{prepayment} ₽</td>
                <td>{remaining} ₽</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentTable;