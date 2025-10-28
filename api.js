// src/utils/api.js
export const getPlans = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        {
          name: 'Free',
          price: 0,
          features: ['Basic Ques&ans', ' Support', ' Public Posts']
        },
        {
          name: 'Premium',
          price: 15,
          features: [
            'unique Themes',
            'good  Dashboard',
            'extra Support',
            'different Controls'
          ]
        }
      ]);
    }, 1000); // simulates API delay
  });
};
