import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSubscription } from '../context/SubscriptionContext'
import './Navbar.css'

const Navbar = () => {
  const location = useLocation()
  const { isPremium } = useSubscription()

  const isActive = (path) => location.pathname === path

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <h1>DEV@Deakin</h1>
        </Link>
        
        <ul className="navbar-menu">
          <li>
            <Link 
              to="/" 
              className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li>
            <Link 
              to="/create-post" 
              className={`navbar-link ${isActive('/create-post') ? 'active' : ''}`}
            >
              Create Post
            </Link>
          </li>
          <li>
            <Link 
              to="/plans" 
              className={`navbar-link ${isActive('/plans') ? 'active' : ''}`}
            >
              Plans
            </Link>
          </li>
        </ul>

        {isPremium && (
          <div className="premium-badge">
            <span>Premium</span>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar