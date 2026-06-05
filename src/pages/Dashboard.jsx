import React from "react";
import AccountForm from "../components/AccountForm";
import TransferForm from "../components/TransferForm";
import TransactionHistory from "../components/TransactionHistory";
import AdminPanel from "../components/AdminPanel";

export default function Dashboard() {
  return (
    <div className="bg-purple-100 p-8 rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-purple-700 mb-6">Dashboard</h2>
      <div className="space-y-6">
        <AccountForm />
        <TransferForm />
        <TransactionHistory />
        <AdminPanel />
      </div>
    </div>
  );
}
