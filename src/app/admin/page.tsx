'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiBarChart3, FiPackage, FiUsers, FiMessageSquare, FiLogOut } from 'react-icons/fi'

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [loginForm, setLoginForm] = useState({ email: '', password: '' })

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (loginForm.email && loginForm.password) {
      setIsLoggedIn(true)
      setLoginForm({ email: '', password: '' })
    }
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl p-8 w-full max-w-md shadow-2xl"
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-2xl">M</span>
            </div>
            <h1 className="text-3xl font-bold text-neutral-900">Admin Login</h1>
            <p className="text-neutral-600 mt-2">Mahadev Medical Store</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">Email *</label>
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="owner@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-900 mb-2">Password *</label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-semibold"
            >
              Sign In
            </button>
          </form>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 w-64 h-screen bg-neutral-900 text-white p-6 overflow-y-auto">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
            <span className="font-bold">M</span>
          </div>
          <span className="font-bold text-lg">Admin</span>
        </div>

        <nav className="space-y-2">
          {[
            { id: 'overview', label: 'Overview', icon: FiBarChart3 },
            { id: 'orders', label: 'Orders', icon: FiPackage },
            { id: 'customers', label: 'Customers', icon: FiUsers },
            { id: 'messages', label: 'Messages', icon: FiMessageSquare },
          ].map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeTab === item.id ? 'bg-primary-600' : 'hover:bg-neutral-800'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            )
          })}
        </nav>

        <button
          onClick={() => setIsLoggedIn(false)}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-red-600/20 text-red-400 transition-colors mt-8"
        >
          <FiLogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>

      {/* Main Content */}
      <div className="ml-64 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
          <div className="text-right">
            <p className="text-neutral-600">Owner: Nikhil Jain</p>
            <p className="text-sm text-neutral-500">Mahadev Medical Store</p>
          </div>
        </div>

        {activeTab === 'overview' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: 'Total Visitors', value: '2,450', change: '+12%' },
                { label: 'Today Visitors', value: '156', change: '+5%' },
                { label: 'Pending Orders', value: '12', change: '-3%' },
                { label: 'Total Orders', value: '486', change: '+18%' },
              ].map((stat, index) => (
                <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-neutral-600 text-sm mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-neutral-900">{stat.value}</p>
                  <p className="text-sm text-secondary-600 mt-2">{stat.change} from last week</p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-neutral-900 mb-4">Visitor Trends</h2>
                <div className="h-64 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-500">
                  Chart placeholder
                </div>
              </div>
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="text-lg font-bold text-neutral-900 mb-4">Order Status</h2>
                <div className="h-64 bg-neutral-100 rounded-lg flex items-center justify-center text-neutral-500">
                  Chart placeholder
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {activeTab === 'orders' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-100 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Order ID</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Customer</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Amount</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: '#ORD001', customer: 'Rajesh Kumar', amount: '₹1,299', status: 'Delivered', date: '2025-07-20' },
                    { id: '#ORD002', customer: 'Priya Sharma', amount: '₹899', status: 'Pending', date: '2025-07-20' },
                    { id: '#ORD003', customer: 'Vikram Singh', amount: '₹2,150', status: 'Ready', date: '2025-07-19' },
                  ].map((order, index) => (
                    <tr key={index} className="border-b hover:bg-neutral-50">
                      <td className="px-6 py-4 text-sm text-neutral-900 font-medium">{order.id}</td>
                      <td className="px-6 py-4 text-sm text-neutral-700">{order.customer}</td>
                      <td className="px-6 py-4 text-sm text-neutral-900 font-medium">{order.amount}</td>
                      <td className="px-6 py-4">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                          order.status === 'Delivered' ? 'bg-secondary-100 text-secondary-700' :
                          order.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-neutral-600">{order.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'customers' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-100 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Name</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Phone</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Orders</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Total Spent</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Joined</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Rajesh Kumar', phone: '+91 98765 43210', orders: '5', spent: '₹8,499', joined: '2025-01-15' },
                    { name: 'Priya Sharma', phone: '+91 98765 43211', orders: '3', spent: '₹4,299', joined: '2025-03-22' },
                    { name: 'Vikram Singh', phone: '+91 98765 43212', orders: '8', spent: '₹12,999', joined: '2024-12-10' },
                  ].map((customer, index) => (
                    <tr key={index} className="border-b hover:bg-neutral-50">
                      <td className="px-6 py-4 text-sm text-neutral-900 font-medium">{customer.name}</td>
                      <td className="px-6 py-4 text-sm text-neutral-700">{customer.phone}</td>
                      <td className="px-6 py-4 text-sm text-neutral-900">{customer.orders}</td>
                      <td className="px-6 py-4 text-sm text-neutral-900 font-medium">{customer.spent}</td>
                      <td className="px-6 py-4 text-sm text-neutral-600">{customer.joined}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === 'messages' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-100 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">From</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Subject</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Message</th>
                    <th className="px-6 py-4 text-left text-sm font-bold text-neutral-900">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { from: 'Rajesh Kumar', subject: 'Order Inquiry', message: 'When will my order arrive?', date: '2025-07-20' },
                    { from: 'Priya Sharma', subject: 'Feedback', message: 'Great service, thank you!', date: '2025-07-19' },
                    { from: 'Vikram Singh', subject: 'Product Question', message: 'Do you have this medicine in stock?', date: '2025-07-18' },
                  ].map((message, index) => (
                    <tr key={index} className="border-b hover:bg-neutral-50">
                      <td className="px-6 py-4 text-sm text-neutral-900 font-medium">{message.from}</td>
                      <td className="px-6 py-4 text-sm text-neutral-900 font-medium">{message.subject}</td>
                      <td className="px-6 py-4 text-sm text-neutral-700 max-w-xs truncate">{message.message}</td>
                      <td className="px-6 py-4 text-sm text-neutral-600">{message.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard