import Icon from '../ui/Icon'
import { waLink } from '../../lib/whatsapp'

// Hidden while the product modal is open (see .fab-wa in index.css); the modal has its own WhatsApp button.
export default function FloatingWhatsApp() {
  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat WhatsApp Roemah Pastry"
      className="fab-wa fixed bottom-4 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-wa text-white shadow-lifted ring-4 ring-white transition hover:bg-wa-dark active:scale-95 sm:bottom-6 sm:right-6"
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <Icon name="whatsapp" className="h-7 w-7" />
    </a>
  )
}
