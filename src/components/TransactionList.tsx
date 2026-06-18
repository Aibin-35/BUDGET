import React, { useState } from "react";

export type Transaction = {
  id: number;
  title: string;
  amount: number;
  type: "income" | "expense";
};

interface Props {
  transactions: Transaction[];
  onDelete: (id: number) => void;
  onUpdate: (updated: Transaction) => void;
}

export default function TransactionList({
  transactions,
  onDelete,
  onUpdate,
}: Props) {
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");

  const startEdit = (t: Transaction) => {
    setEditingId(t.id);
    setEditTitle(t.title);
    setEditAmount(String(t.amount));
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditAmount("");
  };

  const saveEdit = () => {
    if (!editingId) return;

    onUpdate({
      id: editingId,
      title: editTitle,
      amount: parseFloat(editAmount) || 0,
      type: transactions.find((t) => t.id === editingId)!.type,
    });

    setEditingId(null);
    setEditTitle("");
    setEditAmount("");
  };

  return (
    <div className="list">
      <h2>Transactions</h2>

      {transactions.length === 0 && <p className="muted">No transactions yet.</p>}

      <ul>
        {transactions.map((t) => (
          <li key={t.id} className={`tx ${t.type}`}>
            {editingId === t.id ? (
              <div className="tx-edit">
                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <input
                  value={editAmount}
                  onChange={(e) => setEditAmount(e.target.value)}
                  inputMode="decimal"
                />
                <div className="tx-actions">
                  <button onClick={saveEdit} className="btn small">Save</button>
                  <button onClick={cancelEdit} className="btn small ghost">
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div>
                  <div className="tx-title">{t.title}</div>
                  <div className="tx-type">{t.type}</div>
                </div>

                <div className="tx-right">
                  <div className="tx-amount">₹{t.amount.toFixed(2)}</div>
                  <div className="tx-actions">
                    <button
                      onClick={() => startEdit(t)}
                      className="btn small ghost"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDelete(t.id)}
                      className="btn small danger"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
