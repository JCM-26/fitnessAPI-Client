import { Notyf } from 'notyf'
import 'notyf/notyf.min.css'

// One shared Notyf instance for the whole app.
export const notyf = new Notyf({
  duration: 3500,
  position: { x: 'right', y: 'top' },
  dismissible: true,
  types: [
    {
      type: 'success',
      background: '#1f7a71',
      icon: false,
    },
    {
      type: 'error',
      background: '#c2452d',
      icon: false,
    },
  ],
})

/**
 * Pull the most useful message out of an axios error and show it.
 */
export function notifyError(error, fallback = 'Something went wrong. Try again.') {
  // const message = error?.response?.data?.message || error?.message || fallback
  const message = error?.response?.data?.error || error?.response?.data?.message || error?.message || fallback
  notyf.error(message)
}

export function notifySuccess(message) {
  notyf.success(message)
}
