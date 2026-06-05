import React, { useEffect, useState } from "react";

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/transactions/`, {
      headers: {
        "Authorization": `Bearer ${localStorage.getItem("access")}`,
        "Content-Type": "application/json"
      }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setTransactions(data);
        } else if (Array.isArray(data.results)) {
          setTransactions(data.results);
        } else {
          setTransactions([]);
        }
      })
      .catch(() => alert("Error loading transactions"));
  }, []);

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="font-bold mb-2">Transaction History</h3>
      <ul>
        {transactions.map(tx => (
          <li key={tx.id} className="border-b py-1">
            {tx.sender} → {tx.receiver} : ${tx.amount}
          </li>
        ))}
      </ul>
    </div>
  );
}
