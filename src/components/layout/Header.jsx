import store from '../../data/store.json'
export default function Header() {
  return <header id="top" className="brand-header page-width"><img src="/logo.jpeg" alt="" width="44" height="44" /><div><p className="brand-name">{store.name}</p><p className="brand-tagline">Jajanan pasar &amp; bolu rumahan</p></div></header>
}
