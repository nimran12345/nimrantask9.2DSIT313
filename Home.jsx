import React, { useEffect, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import { useSubscription } from '../context/SubscriptionContext'
import './Home.css'

const Home = () => {
  const location = useLocation()
  const { isPremium, subscription } = useSubscription()
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (location.state?.paymentSuccess) {
      setShowSuccess(true)
      setTimeout(() => setShowSuccess(false), 5000)
    }
  }, [location])

  return (
    <div className="home">
      {showSuccess && (
        <div className="success-banner">
          <svg className="check-circle" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3>Payment Successful!</h3>
            <p>Welcome to DEV@Deakin Premium. Enjoy your exclusive features!</p>
          </div>
        </div>
      )}

      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to DEV@Deakin</h1>
          <p className="hero-subtitle">
            A community-driven platform for developers to learn, share, and grow together
          </p>
          {isPremium && (
            <div className="premium-welcome">
              <h2>🎉 Premium Member</h2>
              <p>You have access to all premium features!</p>
            </div>
          )}
          <div className="hero-actions">
            <Link to="/create-post" className="primary-button">
              Create Post
            </Link>
            {!isPremium && (
              <Link to="/plans" className="secondary-button">
                Upgrade to Premium
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="features">
        <h2>Platform Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Ask Questions</h3>
            <p>Get help from the community on any development topic</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📝</div>
            <h3>Share Articles</h3>
            <p>Write and share your knowledge with fellow developers</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💻</div>
            <h3>Code Editor</h3>
            <p>Built-in code editor with syntax highlighting</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search & Discover</h3>
            <p>Find answers and learn from existing posts</p>
          </div>
        </div>
      </section>

      {isPremium && (
        <section className="premium-features">
          <h2>Your Premium Features</h2>
          <div className="premium-grid">
            {subscription.features.map((feature, index) => (
              <div key={index} className="premium-feature-item">
                <svg className="check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to get started?</h2>
          <p>Join thousands of developers sharing knowledge and building together</p>
          <Link to="/create-post" className="cta-button">
            Create Your First Post
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home