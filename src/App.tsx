import React, { useEffect, useState } from "react";
import { Transaction } from "./types";
import Header from "./components/Header";
import Summary from "./components/Summary";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";

const LOCAL_KEY = "budget_app_transactions_v1";

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  // Load saved transactions
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY);
      if (raw) setTransactions(JSON.parse(raw));
    } catch (e) {
      console.warn("Could not load transactions from localStorage", e);
    }
  }, []);

  // Save on update
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(tx: Omit<Transaction, "id">) {
    const newTx: Transaction = { id: Date.now(), ...tx };
    setTransactions((prev) => [newTx, ...prev]);
  }

  function deleteTransaction(id: number) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  function editTransaction(updated: Transaction) {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updated.id ? updated : t))
    );
  }

  return (
    <div className="container">
      <Header />
      <main>
        <Summary transactions={transactions} />

        <div className="content">
          <section className="left">
            <TransactionForm onAdd={addTransaction} />
          </section>

          <section className="right">
            <TransactionList
              transactions={transactions}
              onDelete={deleteTransaction}
              onUpdate={editTransaction}   // ✅ corrected
            />
          </section>
        </div>
      </main>

      <footer className="footer">
        Built with ❤️ — Budget App (React + TypeScript)
      </footer>
    </div>
  );
}
