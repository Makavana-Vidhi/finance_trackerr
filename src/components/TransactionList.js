import React from "react";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div className="list">
      <h3>Transactions</h3>
      {transactions.length === 0 ? (
        <p>No transactions yet!</p>
      ) : (
        transactions.map((t) => (
          <div
            key={t.id}
            className={`transaction ${t.amount < 0 ? "expense" : "income"}`}
          >
            <span>{t.text}</span>
            <span>
              {t.amount < 0 ? "-" : "+"}₹{Math.abs(t.amount)}
            </span>
            <button onClick={() => deleteTransaction(t.id)}>❌</button>
          </div>
        ))
      )}
    </div>
  );
}

export default TransactionList;
