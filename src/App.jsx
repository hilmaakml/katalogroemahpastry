import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import FloatingWhatsApp from './components/layout/FloatingWhatsApp'
import Hero from './components/sections/Hero'
import Catalog from './components/sections/Catalog'
export default function App() {
  return <><a href="#katalog" className="skip-link">Langsung ke katalog</a><Header /><main><Hero /><Catalog /></main><Footer /><FloatingWhatsApp /></>
}
