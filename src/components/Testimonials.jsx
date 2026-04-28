import './Testimonials.css'

const TESTIMONIALS = [
  {
    name: 'Rahul Sharma',
    role: 'Owner',
    company: 'Fresh Mart Groceries',
    avatar: 'RS',
    content: 'Drag & Drop transformed how we manage inventory. Setup was instant and the ROI was visible within the first week. Our stock-outs reduced by 40%.',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    role: 'Operations Manager',
    company: 'SuperStore Chain',
    avatar: 'PP',
    content: 'The billing module alone saved us 3 hours daily. The AI assistant helps with voice commands during rush hours. Game changer for retail ops.',
    rating: 5,
  },
  {
    name: 'Amit Kumar',
    role: 'Founder',
    company: 'QuickBazaar',
    avatar: 'AK',
    content: 'We went from Excel chaos to organized dashboards in days. Customer management, purchase orders, and reporting - all seamlessly integrated.',
    rating: 5,
  },
  {
    name: 'Neha Gupta',
    role: 'Finance Head',
    company: 'Metro Mart',
    avatar: 'NG',
    content: 'The financial reports are incredibly detailed. We can track profit margins by product, by day, by store. Decision making has never been easier.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-badge">Trusted by 500+ Businesses</span>
          <h2>What Our Customers Say</h2>
          <p>Join thousands of retailers who have transformed their operations with Drag & Drop</p>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((testimonial) => (
            <div key={testimonial.name} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>
              <blockquote className="testimonial-content">
                &ldquo;{testimonial.content}&rdquo;
              </blockquote>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.avatar}</div>
                <div className="author-info">
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}, {testimonial.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="testimonials-stats">
          <div className="stat-box">
            <span className="stat-value">500+</span>
            <span className="stat-label">Active Businesses</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">4.9/5</span>
            <span className="stat-label">Average Rating</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">98%</span>
            <span className="stat-label">Customer Retention</span>
          </div>
          <div className="stat-box">
            <span className="stat-value">24/7</span>
            <span className="stat-label">Support Available</span>
          </div>
        </div>
      </div>
    </section>
  )
}
