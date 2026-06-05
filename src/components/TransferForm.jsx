import React, { useState } from "react";

export default function MoneyTransfer() {
  const [senderID, setSenderID] = useState("");
  const [receiverID, setReceiverID] = useState("");
  const [amount, setAmount] = useState("");

  const handleTransfer = (e) => {
    e.preventDefault();

    fetch(`${process.env.REACT_APP_API_URL}/transfer/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${localStorage.getItem("access")}`
      },
      body: JSON.stringify({ senderID, receiverID, amount }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.message) {
          alert("Transfer successful!");
        } else {
          alert("Transfer failed: " + JSON.stringify(data));
        }
      })
      .catch(() => alert("Error connecting to server"));
  };

  return (
    <div className="bg-yellow-100 p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold text-yellow-700 mb-4">Money Transfer</h2>
      <form onSubmit={handleTransfer} className="space-y-4">
        <input type="text" placeholder="Sender ID" value={senderID}
          onChange={(e) => setSenderID(e.target.value)} className="w-full border p-2 rounded" />
        <input type="text" placeholder="Receiver ID" value={receiverID}
          onChange={(e) => setReceiverID(e.target.value)} className="w-full border p-2 rounded" />
        <input type="number" placeholder="Amount" value={amount}
          onChange={(e) => setAmount(e.target.value)} className="w-full border p-2 rounded" />
        <button type="submit" className="bg-yellow-600 text-white px-4 py-2 rounded">Transfer</button>
      </form>
    </div>
  );
}
