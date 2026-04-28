import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import './Profile.css'

const MENU_ITEMS = [
  { id: 'profile', label: 'Profile', icon: 'user' },
  { id: 'orders', label: 'Orders', icon: 'package' },
  { id: 'billing', label: 'Billing', icon: 'credit-card' },
  { id: 'settings', label: 'Settings', icon: 'settings' },
]

export default function Profile() {
  const { user, logout, updateProfile, isLoading } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
  })
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [orders, setOrders] = useState([])

  useEffect(() => {
    if (!isLoading && !user) {
      navigate('/account')
    }
  }, [user, isLoading, navigate])

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        company: user.company || '',
      })
    }
  }, [user])

  useEffect(() => {
    // Load mock orders
    const savedOrders = localStorage.getItem('dragdrop_orders')
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders))
    } else {
      // Create sample orders
      const sampleOrders = [
        {
          id: 'ORD-001',
          plan: 'Standard Plan',
          amount: 799,
          status: 'active',
          date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
          nextBilling: new Date(Date.now() + 23 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ]
      setOrders(sampleOrders)
      localStorage.setItem('dragdrop_orders', JSON.stringify(sampleOrders))
    }
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setSaved(false)
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await updateProfile(formData)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      console.error('Error saving profile:', err)
    } finally {
      setSaving(false)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  if (isLoading) {
    return (
      <div className="profile-page">
        <Navbar />
        <main className="profile-main">
          <div className="loading-spinner">Loading...</div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!user) return null

  const renderIcon = (icon) => {
    switch (icon) {
      case 'user':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        )
      case 'package':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        )
      case 'credit-card':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
            <line x1="1" y1="10" x2="23" y2="10" />
          </svg>
        )
      case 'settings':
        return (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
          </svg>
        )
      default:
        return null
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
  }

  return (
    <div className="profile-page">
      <Navbar />
      <main className="profile-main">
        <div className="profile-container">
          {/* Sidebar */}
          <aside className="profile-sidebar">
            <div className="sidebar-user">
              <div className="user-avatar">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="user-info">
                <h3>{user.name}</h3>
                <span className="user-plan">{user.plan === 'free' ? 'Free Trial' : user.plan} Plan</span>
              </div>
            </div>

            <nav className="sidebar-nav">
              {MENU_ITEMS.map((item) => (
                <button
                  key={item.id}
                  className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  {renderIcon(item.icon)}
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>

            <button className="logout-btn" onClick={handleLogout}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
              <span>Log Out</span>
            </button>
          </aside>

          {/* Main Content */}
          <div className="profile-content">
            {activeTab === 'profile' && (
              <div className="content-section">
                <div className="section-header">
                  <h2>Profile Information</h2>
                  <p>Update your personal details and contact information</p>
                </div>

                <form onSubmit={handleSave} className="profile-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        disabled
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="company">Company Name</label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your company"
                      />
                    </div>
                  </div>

                  <div className="form-actions">
                    <button type="submit" className="save-btn" disabled={saving}>
                      {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="content-section">
                <div className="section-header">
                  <h2>Order History</h2>
                  <p>View your subscription and order details</p>
                </div>

                <div className="orders-list">
                  {orders.length === 0 ? (
                    <div className="empty-state">
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                      </svg>
                      <h3>No orders yet</h3>
                      <p>Start your subscription to see orders here</p>
                      <Link to="/pricing" className="btn-primary">View Plans</Link>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <div key={order.id} className="order-card">
                        <div className="order-header">
                          <div className="order-id">
                            <span className="label">Order ID</span>
                            <span className="value">{order.id}</span>
                          </div>
                          <span className={`order-status ${order.status}`}>
                            {order.status === 'active' ? 'Active' : order.status}
                          </span>
                        </div>
                        <div className="order-body">
                          <div className="order-plan">
                            <h4>{order.plan}</h4>
                            <p className="order-amount">₹{order.amount}/month</p>
                          </div>
                          <div className="order-dates">
                            <div>
                              <span className="label">Started</span>
                              <span className="value">{formatDate(order.date)}</span>
                            </div>
                            <div>
                              <span className="label">Next Billing</span>
                              <span className="value">{formatDate(order.nextBilling)}</span>
                            </div>
                          </div>
                        </div>
                        <div className="order-actions">
                          <button className="btn-outline">View Invoice</button>
                          <button className="btn-outline">Manage</button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div className="content-section">
                <div className="section-header">
                  <h2>Billing & Payments</h2>
                  <p>Manage your payment methods and billing information</p>
                </div>

                <div className="billing-content">
                  <div className="billing-card">
                    <h4>Current Plan</h4>
                    <div className="plan-info">
                      <div className="plan-badge">
                        {user.plan === 'free' ? 'Free Trial' : user.plan}
                      </div>
                      <p>Your trial ends in 7 days</p>
                    </div>
                    <Link to="/pricing" className="btn-primary">Upgrade Plan</Link>
                  </div>

                  <div className="billing-card">
                    <h4>Payment Method</h4>
                    <div className="payment-empty">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="1" y="4" width="22" height="16" rx="2" ry="2" />
                        <line x1="1" y1="10" x2="23" y2="10" />
                      </svg>
                      <p>No payment method added</p>
                      <button className="btn-outline">Add Payment Method</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="content-section">
                <div className="section-header">
                  <h2>Account Settings</h2>
                  <p>Manage your account preferences and security</p>
                </div>

                <div className="settings-content">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Email Notifications</h4>
                      <p>Receive updates about your account and orders</p>
                    </div>
                    <label className="toggle">
                      <input type="checkbox" defaultChecked />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item">
                    <div className="setting-info">
                      <h4>Marketing Emails</h4>
                      <p>Get news about features and special offers</p>
                    </div>
                    <label className="toggle">
                      <input type="checkbox" />
                      <span className="toggle-slider"></span>
                    </label>
                  </div>

                  <div className="setting-item danger">
                    <div className="setting-info">
                      <h4>Delete Account</h4>
                      <p>Permanently delete your account and all data</p>
                    </div>
                    <button className="btn-danger">Delete</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
