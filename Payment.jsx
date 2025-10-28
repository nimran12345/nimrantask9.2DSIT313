import React from 'react'
import { Navigate } from 'react-router-dom'
import PaymentForm from '../components/PaymentForm'
import { useSubscription } from '../context/SubscriptionContext'
import './Payment.css'

const Payment = () => {
  const { selectedPlan, isPremium } = useSubscription()

  // Redirect if no plan selected or already premium
  if (!selectedPlan || isPremium) {
    return <Navigate to="/plans" replace />
  }

  return (
    <div className="payment-page">
      <div className="payment-container">
        <h1>Complete Your Purchase</h1>
        <p className="payment-subtitle">
          You're upgrading to <strong>{selectedPlan.name}</strong> plan
        </p>
        <PaymentForm />
      </div>
    </div>
  )
}

export default Payment