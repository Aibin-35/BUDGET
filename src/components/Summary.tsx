import React from 'react'
import { Transaction } from '../types'


interface Props {
transactions: Transaction[]
}


export default function Summary({ transactions }: Props) {
const income = transactions
.filter((t) => t.type === 'income')
.reduce((s, t) => s + t.amount, 0)


const expense = transactions
.filter((t) => t.type === 'expense')
.reduce((s, t) => s + t.amount, 0)


return (
<section className="summary">
<div className="card">
<div className="label">Income</div>
<div className="value">₹{income.toFixed(2)}</div>
</div>
<div className="card">
<div className="label">Expense</div>
<div className="value">₹{expense.toFixed(2)}</div>
</div>
<div className="card">
<div className="label">Balance</div>
<div className="value">₹{(income - expense).toFixed(2)}</div>
</div>
</section>
)
}