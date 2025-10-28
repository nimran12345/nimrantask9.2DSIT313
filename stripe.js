export const createPaymentIntent = async (amount) => {
  // In production, this would call your backend API
  // For demonstration, we'll simulate the response
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        clientSecret: 'pi_test_secret_' + Math.random().toString(36).substr(2, 9),
        id: 'pi_' + Math.random().toString(36).substr(2, 9)
      })
    }, 1000)
  })
}

export const confirmPayment = async (stripe, clientSecret, paymentMethod) => {
  // Simulate payment confirmation
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        paymentIntent: {
          status: 'succeeded',
          id: 'pi_' + Math.random().toString(36).substr(2, 9)
        }
      })
    }, 2000)
  })
}