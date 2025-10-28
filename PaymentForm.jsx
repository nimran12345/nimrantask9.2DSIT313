import React, { useState } from 'react'
import { useStripe, useElements, CardElement } from '@stripe/react-stripe-js'
import { useNavigate } from 'react-router-dom'
import { useSubscription } from '../context/SubscriptionContext'
import { confirmPayment } from '../utils/stripe'
import './PaymentForm.css'

const PaymentForm = () => {
  const stripe = useStripe()
  const elements = useElements()
  const navigate = useNavigate()
  const { upgradeToPremium, selectedPlan } = useSubscription()
  
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!stripe || !elements) {
      return
    }

    if (!formData.name || !formData.email) {
      setError('Please fill in all fields')
      return
    }

    setProcessing(true)
    setError(null)

    try {
      // Get card element
      const cardElement = elements.getElement(CardElement)

      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000))

      // In production, you would:
      // 1. Create payment intent on your backend
      // 2. Confirm the payment with Stripe
      // const { error, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
      //   payment_method: {
      //     card: cardElement,
      //     billing_details: {
      //       name: formData.name,
      //       email: formData.email
      //     }
      //   }
      // })

      // Simulate successful payment
      upgradeToPremium()
      navigate('/', { state: { paymentSuccess: true } })
    } catch (err) {
      setError('Payment failed. Please try again.')
      setProcessing(false)
    }
  }

  const cardElementOptions = {
    style: {
      base: {
        fontSize: '16px',
        color: '#333333',
        '::placeholder': {
          color: '#999999',
        },
      },
      invalid: {
        color: '#e53e3e',
      },
    },
  }

  return (
    <div className="payment-form-container">
      <div className="payment-summary">
        <h2>Order Summary</h2>
        <div className="summary-item">
          <span>Plan</span>
          <span className="summary-value">{selectedPlan?.name || 'Premium'}</span>
        </div>
        <div className="summary-item">
          <span>Billing Period</span>
          <span className="summary-value">Monthly</span>
        </div>
        <div className="summary-divider"></div>
        <div className="summary-item total">
          <span>Total</span>
          <span className="summary-value">${selectedPlan?.price || 29}.00/month</span>
        </div>
      </div>

      <form className="payment-form" onSubmit={handleSubmit}>
        <h2>Payment Information</h2>

        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="nimran"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="nimran@example.com"
            required
          />
        </div>

        <div className="form-group">
          <label>Card Details</label>
          <div className="card-element-container">
            <CardElement options={cardElementOptions} />
          </div>
        </div>

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="submit-button"
          disabled={!stripe || processing}
        >
          {processing ? 'Processing...' : `Pay $${selectedPlan?.price || 29}.00`}
        </button>

        <p className="secure-payment">
          <svg className="lock-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Secure payment powered by Stripe
        </p>
      </form>
    </div>
  )
}

export default PaymentForm