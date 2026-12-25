import store from '../../data/store.json'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import { waLink } from '../../lib/whatsapp'

const textLink =
  'inline-flex min-h-[44px] items-center font-bold text-ink underline decoration-2 underline-offset-4 hover:decoration-4'

function Row({ icon, label, children }) {
  return (
    <li className="flex gap-4 py-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream text-ink">
        <Icon name={icon} />
      </span>
      <div className="min-w-0 flex-1 text-base">
        <h3 className="font-body text-base font-bold text-ink">{label}</h3>
        <div className="mt-1 text-ink">{children}</div>
      </div>
    </li>
  )
}

export default function StoreInfo() {
  return (
    <section id="info" aria-labelledby="info-title" className="bg-accent">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-[1fr_1.3fr] md:gap-16">
        <div>
          <h2 id="info-title" className="text-3xl font-bold sm:text-4xl">
            Info Toko
          </h2>
          <p className="mt-3 max-w-sm text-base text-ink">
            Pesanan untuk acara sebaiknya dikabari lebih awal lewat WhatsApp supaya bisa disiapkan.
          </p>
          <Button href={waLink} variant="whatsapp" external className="mt-6">
            <Icon name="whatsapp" />
            Chat WhatsApp
          </Button>
        </div>

        <ul className="divide-y divide-tan">
          {store.minimumOrder && (
            <Row icon="box" label="Minimal order">
              {store.minimumOrder}
            </Row>
          )}
          <Row icon="pin" label="Alamat">
            <span className="block">{store.address}</span>
            {store.mapsUrl && (
              <a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className={textLink}>
                Buka di Google Maps
              </a>
            )}
          </Row>
          <Row icon="clock" label="Jam buka">
            <ul className="space-y-1">
              {store.hours.map((h) => (
                <li key={h.days} className="flex justify-between gap-4 sm:max-w-xs">
                  <span>{h.days}</span>
                  <span className="font-bold">{h.time}</span>
                </li>
              ))}
            </ul>
          </Row>
          <Row icon="instagram" label="Instagram">
            <a href={store.instagram.url} target="_blank" rel="noopener noreferrer" className={textLink}>
              {store.instagram.handle}
            </a>
          </Row>
        </ul>
      </div>
    </section>
  )
}
