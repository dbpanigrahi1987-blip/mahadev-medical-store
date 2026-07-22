export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export const BUSINESS_INFO = {
  name: 'Mahadev Medical Store',
  owner: 'Nikhil Jain',
  phone: '+91 9699450143',
  email: 'mahadevmedical2025@gmail.com',
  address: 'Near Ice Cream Factory, Adarsh Nagar, Boisar - 401501, Maharashtra, India',
  hours: {
    morning: { open: '8:00 AM', close: '1:30 PM' },
    evening: { open: '4:30 PM', close: '10:30 PM' },
  },
}

export const CATEGORIES = [
  { id: 'prescription', label: 'Prescription Medicines', icon: '📋' },
  { id: 'otc', label: 'OTC Medicines', icon: '💊' },
  { id: 'diabetes', label: 'Diabetes Care', icon: '🩺' },
  { id: 'baby', label: 'Baby Care', icon: '👶' },
  { id: 'cosmetics', label: 'Cosmetics', icon: '💄' },
  { id: 'beauty', label: 'Beauty Products', icon: '✨' },
  { id: 'healthcare', label: 'Healthcare Products', icon: '🏥' },
  { id: 'personal', label: 'Personal Care', icon: '🛁' },
  { id: 'essentials', label: 'Daily Essentials', icon: '🛒' },
]

export const ORDER_STATUSES = [
  { id: 'pending', label: 'Pending', color: 'yellow' },
  { id: 'confirmed', label: 'Confirmed', color: 'blue' },
  { id: 'ready', label: 'Ready', color: 'purple' },
  { id: 'delivered', label: 'Delivered', color: 'green' },
  { id: 'cancelled', label: 'Cancelled', color: 'red' },
]

export const DELIVERY_TYPES = [
  { id: 'pickup', label: 'Store Pickup', time: '30 mins' },
  { id: 'home', label: 'Home Delivery', time: '1-2 hours' },
]
