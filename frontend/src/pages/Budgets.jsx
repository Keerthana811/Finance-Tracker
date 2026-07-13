import { useEffect, useState } from 'react'
import api from '../api/axios'

const CATEGORIES = ['Food', 'Rent', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Other']

export default function Budgets() {
  const now = new Date()
  const [budgets, setBudgets] = useState([])
  const [form, setForm] = useState({ category: 'Food', monthlyLimit: '', month: now.getMonth() + 1, year: now.getFullYear() })

  const loadBudgets = () => {
    api.get('/budgets', { params: { month: form.month, year: form.year } }).then((res) => setBudgets(res.data))
  }

  useEffect(() => {
    loadBudgets()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.month, form.year])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    await api.post('/budgets', { ...form, monthlyLimit: Number(form.monthlyLimit), month: Number(form.month), year: Number(form.year) })
    setForm({ ...form, monthlyLimit: '' })
    loadBudgets()
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this budget?')) return
    await api.delete(`/budgets/${id}`)
    loadBudgets()
  }

  return (
    <div className="page">
      <h2>Monthly Budgets</h2>

      <form className="transaction-form" onSubmit={handleSubmit}>
        <select name="category" value={form.category} onChange={handleChange}>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <input type="number" name="monthlyLimit" placeholder="Monthly Limit" value={form.monthlyLimit} onChange={handleChange} step="0.01" required />
        <input type="number" name="month" min="1" max="12" value={form.month} onChange={handleChange} required />
        <input type="number" name="year" value={form.year} onChange={handleChange} required />
        <button type="submit">Set Budget</button>
      </form>

      <div className="budget-list">
        {budgets.length === 0 && <p>No budgets set for this month yet.</p>}
        {budgets.map((b) => {
          const percent = Math.min((b.spent / b.monthlyLimit) * 100, 100)
          return (
            <div key={b.id} className={`budget-item ${b.overBudget ? 'over-budget' : ''}`}>
              <div className="budget-item-header">
                <strong>{b.category}</strong>
                <span>₹{Number(b.spent).toFixed(2)} / ₹{Number(b.monthlyLimit).toFixed(2)}</span>
                <button onClick={() => handleDelete(b.id)} className="danger">Delete</button>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${percent}%` }}></div>
              </div>
              {b.overBudget && <p className="over-budget-alert">⚠ Over budget!</p>}
            </div>
          )
        })}
      </div>
    </div>
  )
}
