import { useEffect, useState } from 'react'
import api from '../api/axios'

const CATEGORIES = ['Food', 'Rent', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Salary', 'Other']

export default function Transactions() {
  const [transactions, setTransactions] = useState([])
  const [form, setForm] = useState({ type: 'EXPENSE', category: 'Food', amount: '', description: '', date: '' })
  const [editingId, setEditingId] = useState(null)

  const loadTransactions = () => {
    api.get('/transactions').then((res) => setTransactions(res.data))
  }

  useEffect(() => {
    loadTransactions()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = { ...form, amount: Number(form.amount) }

    if (editingId) {
      await api.put(`/transactions/${editingId}`, payload)
      setEditingId(null)
    } else {
      await api.post('/transactions', payload)
    }

    setForm({ type: 'EXPENSE', category: 'Food', amount: '', description: '', date: '' })
    loadTransactions()
  }

  const handleEdit = (t) => {
    setForm({ type: t.type, category: t.category, amount: t.amount, description: t.description || '', date: t.date })
    setEditingId(t.id)
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this transaction?')) return
    await api.delete(`/transactions/${id}`)
    loadTransactions()
  }

  const handleExport = async () => {
    const now = new Date()
    const res = await api.get('/reports/export', {
      params: { month: now.getMonth() + 1, year: now.getFullYear() },
      responseType: 'blob',
    })
    const url = window.URL.createObjectURL(new Blob([res.data]))
    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', `transactions_${now.getMonth() + 1}_${now.getFullYear()}.csv`)
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2>Transactions</h2>
        <button onClick={handleExport}>Export CSV</button>
      </div>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <select name="type" value={form.type} onChange={handleChange}>
          <option value="EXPENSE">Expense</option>
          <option value="INCOME">Income</option>
        </select>

        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>

        <input type="number" name="amount" placeholder="Amount" value={form.amount} onChange={handleChange} step="0.01" required />
        <input type="text" name="description" placeholder="Description (optional)" value={form.description} onChange={handleChange} />
        <input type="date" name="date" value={form.date} onChange={handleChange} required />

        <button type="submit">{editingId ? 'Update' : 'Add'}</button>
      </form>

      <table className="data-table">
        <thead>
          <tr>
            <th>Date</th><th>Type</th><th>Category</th><th>Amount</th><th>Description</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td className={t.type === 'INCOME' ? 'text-income' : 'text-expense'}>{t.type}</td>
              <td>{t.category}</td>
              <td>₹{Number(t.amount).toFixed(2)}</td>
              <td>{t.description}</td>
              <td>
                <button onClick={() => handleEdit(t)}>Edit</button>
                <button onClick={() => handleDelete(t.id)} className="danger">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
