import store from '../../data/store.json'
import { waLink } from '../../lib/whatsapp'

export default function Footer() {
  return (
    <footer id="info" className="contact page-width">
      <h2>Pesan Sekarang</h2>
      <a className="contact-button" href={waLink} target="_blank" rel="noopener noreferrer">Chat Kami</a>
      <a className="instagram-link" href={store.instagram.url} target="_blank" rel="noopener noreferrer">{store.instagram.handle} di Instagram</a>
      <p className="copyright">© {new Date().getFullYear()} {store.name}</p>
    </footer>
  )
}
