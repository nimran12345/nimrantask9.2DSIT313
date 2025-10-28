import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSubscription } from '../context/SubscriptionContext';
import { getPlans } from '../utils/api'; // 👈 import the fake API
import './PricingPlans.css';

const PricingPlans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ include both subscription and setSelectedPlan from context
  const { subscription, setSelectedPlan } = useSubscription();

  useEffect(() => {
    // simulate fetching from a serverless API
    const fetchPlans = async () => {
      const data = await getPlans();
      setPlans(data);
      setLoading(false);
    };
    fetchPlans();
  }, []);

  const handleSelectPlan = (plan) => {
    // ✅ Check if user already has Free plan
    if (plan.name === 'Free' && subscription === 'Free') {
      alert('You are already using the Free Plan.');
      return;
    }

    // ✅ Update selected plan in context
    setSelectedPlan(plan.name);

    // ✅ Navigate or show success message
    if (plan.price > 0) {
      navigate('/payment');
    } else {
      alert('You have successfully activated the Free Plan.');
    }
  };

  if (loading) return <div className="loading">Loading plans...</div>;

  return (
    <div className="pricing-container">
      <h1>Choose Your Plan</h1>
      <div className="plans-grid">
        {plans.map((plan, index) => (
          <div key={index} className="plan-card">
            <h2>{plan.name}</h2>
            <p className="price">
              {plan.price === 0 ? 'Free' : `$${plan.price}/month`}
            </p>
            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>
            <button
              className="select-button"
              onClick={() => handleSelectPlan(plan)}
            >
              {plan.price === 0 ? 'Start Free' : 'Upgrade'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PricingPlans;
