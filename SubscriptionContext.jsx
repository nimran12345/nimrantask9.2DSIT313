import React, { createContext, useContext, useState } from 'react'

const SubscriptionContext = createContext()

export const useSubscription = () => {
  const context = useContext(SubscriptionContext)
  if (!context) {
    throw new Error('useSubscription must be used within a SubscriptionProvider')
  }
  return context
}

export const SubscriptionProvider = ({ children }) => {
  const [subscription, setSubscription] = useState({
    plan: 'free',
    features: []
  })
  const [selectedPlan, setSelectedPlan] = useState(null)

  const upgradeToPremium = () => {
    setSubscription({
      plan: 'premium',
      features: [
        'Custom Messages & Banners',
        'Custom Themes',
        'Content Controls',
        'Analytics Dashboard',
        'Priority Support',
        'Advanced Code Editor'
      ]
    })
  }

  const value = {
    subscription,
    selectedPlan,
    setSelectedPlan,
    upgradeToPremium,
    isPremium: subscription.plan === 'premium'
  }

  return (
    <SubscriptionContext.Provider value={value}>
      {children}
    </SubscriptionContext.Provider>
  )
}