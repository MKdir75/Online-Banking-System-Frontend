import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { refreshAccessToken } from "../utils/auth";

export default function AccountForm() {
  const [balance, setBalance] = useState("");
  const navigate = useNavigate();

  const handleCreateAccount = async (e) => {
    e.preventDefault();

    let token = localStorage.getItem("access");

    let res = await fetch(`${process.env.REACT_APP_API_URL}/accounts/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`
      },
      body: JSON.stringify({ balance: parseFloat(balance) }),
    });

    if (res.status === 401 || res.status === 403) {
      try {
        token = await refreshAccessToken(); 
        res = await fetch(`${process.env.REACT_APP_API_URL}/accounts/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
          },
          body: JSON.stringify({ balance: parseFloat(balance) }),
        });
      } catch (err) {
        alert("Session expired. Please login again.");
        navigate("/login");
        return;
      }
    }

    if (res.ok) {
      alert("Account created successfully!");
      navigate("/dashboard");
    } else {
      const data = await res.json();
      alert("Account creation failed: " + JSON.stringify(data));
    }
  };

  return (
    <div className="bg-blue-100 p-6 rounded-lg shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold text-blue-700 mb-4">Create Account</h2>
      <form onSubmit={handleCreateAccount} className="space-y-4">
        <input
          type="number"
          placeholder="Initial Balance"
          value={balance}
          onChange={(e) => setBalance(e.target.value)}
          className="w-full border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Account
        </button>
      </form>
    </div>
  );
}
