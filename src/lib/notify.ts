import toast from 'react-hot-toast'

export function notifyOrderSuccess(orderId?: string) {
  toast.success('Order placed successfully' + (orderId ? ` (#${orderId})` : ''))
}

export function notifyError(msg = 'Something went wrong') {
  toast.error(msg)
}
