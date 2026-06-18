import React, { useState } from "react";
import { TxType } from "../types";

interface Props {
  onAdd: (tx: { title: string; amount: number; type: TxType }) => void;
}

export default function TransactionForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TxType>("income");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const parsed = parseFloat(amount);
    if (!title.trim() || Number.isNaN(parsed) || parsed <= 0) return;

    onAdd({ title: title.trim(), amount: parsed, type });

    // Reset form
    setTitle("");
    setAmount("");
    setType("income");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Add Transaction</h2>

      <label>
        Title
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Salary, Groceries"
        />
      </label>

      <label>
        Amount
        <input
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="e.g., 2500"
          inputMode="decimal"
        />
      </label>

      <label>
        Type
        <select
          value={type}
          onChange={(e) => setType(e.target.value as TxType)}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </label>

      <div className="form-actions">
        <button type="submit" className="btn">Add</button>
      </div>
    </form>
  );
}
