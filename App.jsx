import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { SubscriptionProvider } from './context/SubscriptionContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Plans from './pages/Plans'
import Payment from './pages/Payment'
import CreatePost from './pages/CreatePost'
import './App.css'

// Load Stripe with your publishable key
const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder')

function App() {
  return (
    <Router>
      <SubscriptionProvider>
        <Elements stripe={stripePromise}>
          <div className="app">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/plans" element={<Plans />} />
              <Route path="/payment" element={<Payment />} />
              <Route path="/create-post" element={<CreatePost />} />
            </Routes>
          </div>
        </Elements>
      </SubscriptionProvider>
    </Router>
  )
}

export default App