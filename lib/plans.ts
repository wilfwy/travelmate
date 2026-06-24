export const PLANS = {
  FREE: {
    name: 'Free',
    limit: 5,
    features: ['5 matches/month', 'Basic chat', 'Community access'],
    price: '$0'
  },
  PREMIUM: {
    name: 'Premium',
    limit: Infinity,
    features: ['Unlimited matches', 'Biometric verification', 'AI itinerary planning', 'Priority support', 'Global map access'],
    price: '$12/mo'
  }
};

export type PlanType = keyof typeof PLANS;
