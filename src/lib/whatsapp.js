import store from '../data/store.json'

export function buildWaLink(message = store.whatsappGreeting) {
  const text = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${store.whatsapp}${text}`
}

export const waLink = buildWaLink()
