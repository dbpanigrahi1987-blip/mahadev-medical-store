export const formatPrice = (price: number): string => {
  return `₹${price.toLocaleString('en-IN')}`
}

export const formatDate = (date: Date): string => {
  return new Date(date).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const validateEmail = (email: string): boolean => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return re.test(email)
}

export const validatePhone = (phone: string): boolean => {
  const re = /^[0-9]{10}$/
  return re.test(phone.replace(/\D/g, ''))
}

export const truncateText = (text: string, length: number): string => {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

export const generateOrderId = (): string => {
  const timestamp = Date.now()
  const random = Math.floor(Math.random() * 1000)
  return `ORD${timestamp}${random}`.slice(-10)
}

export const calculateDiscount = (originalPrice: number, discountPercent: number): number => {
  return Math.round(originalPrice * (1 - discountPercent / 100))
}
