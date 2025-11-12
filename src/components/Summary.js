import React from "react";

function Summary({ transactions }) {
  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div className="summary">
      <div className="box">
        <h3>Balance</h3>
        <p>₹{balance.toFixed(2)}</p>
      </div>
      <div className="box income">
        <h3>Income</h3>
        <p>+₹{income.toFixed(2)}</p>
      </div>
      <div className="box expense">
        <h3>Expense</h3>
        <p>-₹{Math.abs(expense).toFixed(2)}</p>
      </div>
    </div>
  );
}

export default Summary;
