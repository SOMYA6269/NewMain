import { useState } from 'react'
import { Link } from 'react-router-dom'
import './DashboardPreview.css'

const DASHBOARD_TABS = [
  { id: 'overview', label: 'Overview', icon: 'grid' },
  { id: 'sales', label: 'Sales', icon: 'chart' },
  { id: 'inventory', label: 'Inventory', icon: 'package' },
  { id: 'customers', label: 'Customers', icon: 'users' },
]

const MOCK_DATA = {
  overview: {
    stats: [
      { label: 'Total Revenue', value: '₹4,52,840', change: '+12.5%', positive: true },
      { label: 'Orders Today', value: '147', change: '+8.2%', positive: true },
      { label: 'Active Customers', value: '2,847', change: '+5.1%', positive: true },
      { label: 'Inventory Items', value: '1,234', change: '-2.3%', positive: false },
    ],
    recentOrders: [
      { id: '#ORD-2847', customer: 'Rahul S.', amount: '₹1,250', status: 'Completed' },
      { id: '#ORD-2846', customer: 'Priya P.', amount: '₹890', status: 'Processing' },
      { id: '#ORD-2845', customer: 'Amit K.', amount: '₹2,100', status: 'Completed' },
    ],
  },
}

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('overview')

  const renderIcon = (icon) => {
    switch (icon) {
      case 'grid':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="7" height="7" />
            <rect x="14" y="3" width="7" height="7" />
            <rect x="14" y="14" width="7" height="7" />
            <rect x="3" y="14" width="7" height="7" />
          </svg>
        )
      case 'chart':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="20" x2="18" y2="10" />
            <line x1="12" y1="20" x2="12" y2="4" />
            <line x1="6" y1="20" x2="6" y2="14" />
          </svg>
        )
      case 'package':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
        )
      case 'users':
        return (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        )
      default:
        return null
    }
  }

  return (
    <section className="dashboard-preview-section">
      <div className="container">
        <div className="preview-header">
          <span className="section-badge">Live Preview</span>
          <h2>See Your Dashboard in Action</h2>
          <p>Experience how Drag & Drop organizes your retail data into actionable insights</p>
        </div>

        <div className="dashboard-mockup">
          <div className="mockup-header">
            <div className="mockup-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div className="mockup-title">Drag & Drop Dashboard</div>
            <div className="mockup-user">
              <span className="user-avatar">RS</span>
            </div>
          </div>

          <div className="mockup-body">
            <aside className="mockup-sidebar">
              {DASHBOARD_TABS.map((tab) => (
                <button
                  key={tab.id}
                  className={`sidebar-item ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {renderIcon(tab.icon)}
                  <span>{tab.label}</span>
                </button>
              ))}
            </aside>

            <main className="mockup-content">
              <div className="content-header">
                <h3>Dashboard Overview</h3>
                <span className="date-badge">Today, Apr 28</span>
              </div>

              <div className="stats-grid">
                {MOCK_DATA.overview.stats.map((stat) => (
                  <div key={stat.label} className="stat-card">
                    <span className="stat-label">{stat.label}</span>
                    <span className="stat-value">{stat.value}</span>
                    <span className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
                      {stat.change}
                    </span>
                  </div>
                ))}
              </div>

              <div className="recent-section">
                <h4>Recent Orders</h4>
                <div className="orders-table">
                  {MOCK_DATA.overview.recentOrders.map((order) => (
                    <div key={order.id} className="order-row">
                      <span className="order-id">{order.id}</span>
                      <span className="order-customer">{order.customer}</span>
                      <span className="order-amount">{order.amount}</span>
                      <span className={`order-status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </main>
          </div>
        </div>

        <div className="preview-cta">
          <Link to="/demo" className="btn btn-primary">
            Try Interactive Demo
          </Link>
          <Link to="/trial" className="btn btn-secondary">
            Start Free Trial
          </Link>
        </div>
      </div>
    </section>
  )
}
