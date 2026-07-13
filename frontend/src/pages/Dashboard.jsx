import { useEffect, useState } from 'react'
import api from '../api/axios'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts'

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4', '#a855f7', '#ec4899']

export default function Dashboard() {
  const [transactions, setTransactions] = useState([])

  useEffect(() => {
    api.get('/transactions').then((res) => setTransactions(res.data))
  }, [])

  const totalIncome = transactions.filter(t => t.type === 'INCOME').reduce((sum, t) => sum + Number(t.amount), 0)
  const totalExpense = transactions.filter(t => t.type === 'EXPENSE').reduce((sum, t) => sum + Number(t.amount), 0)
  const balance = totalIncome - totalExpense

  const categoryMap = {}
  transactions.filter(t => t.type === 'EXPENSE').forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + Number(t.amount)
  })
  const categoryData = Object.entries(categoryMap).map(([name, value]) => ({ name, value }))

  const barData = [
    { name: 'Income', amount: totalIncome },
    { name: 'Expense', amount: totalExpense },
  ]

  return (
    <div className="page">
      <h2>Dashboard</h2>

      <div className="summary-cards">
        <div className="card income-card">
          <p>Total Income</p>
          <h3>₹{totalIncome.toFixed(2)}</h3>
        </div>
        <div className="card expense-card">
          <p>Total Expenses</p>
          <h3>₹{totalExpense.toFixed(2)}</h3>
        </div>
        <div className="card balance-card">
          <p>Balance</p>
          <h3>₹{balance.toFixed(2)}</h3>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-box">
          <h4>Expenses by Category</h4>
          {categoryData.length === 0 ? <p>No expense data yet</p> : (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" nameKey="name" outerRadius={90} label>
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="chart-box">
          <h4>Income vs Expense</h4>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="amount" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}
