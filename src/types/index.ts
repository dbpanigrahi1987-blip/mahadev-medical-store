export interface Medicine {
  id: string
  name: string
  brand: string
  category: string
  price: number
  originalPrice?: number
  discount?: number
  description: string
  image: string
  requiresPrescription: boolean
  inStock: boolean
  rating: number
  reviews: number
  createdAt: Date
}

export interface Order {
  id: string
  customerId: string
  medicines: Array<{
    medicineId: string
    name: string
    quantity: number
    price: number
  }>
  totalAmount: number
  deliveryType: 'pickup' | 'home'
  address?: string
  status: 'pending' | 'confirmed' | 'ready' | 'delivered' | 'cancelled'
  createdAt: Date
  updatedAt: Date
}

export interface Prescription {
  id: string
  customerId: string
  fileName: string
  fileUrl: string
  fileType: 'pdf' | 'jpeg' | 'png'
  status: 'pending' | 'reviewed' | 'approved' | 'rejected'
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface Customer {
  id: string
  name: string
  phone: string
  email: string
  address: string
  city: string
  pincode: string
  createdAt: Date
  orders: string[]
}

export interface Review {
  id: string
  customerId: string
  customerName: string
  rating: number
  text: string
  medicineId?: string
  createdAt: Date
  verified: boolean
}