import Icon from '../ui/Icon'

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      <label htmlFor="cari-kue" className="sr-only">
        Cari kue berdasarkan nama
      </label>
      <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink" />
      <input
        id="cari-kue"
        type="search"
        inputMode="search"
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Cari risol, pukis, bolu…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-12 w-full rounded-full border-2 border-brown bg-white pl-11 pr-12 text-base text-ink placeholder:text-ink/80 focus:outline-none focus-visible:ring-[3px] focus-visible:ring-ink/40 focus-visible:ring-offset-0 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Hapus pencarian"
          className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink hover:bg-accent active:scale-95"
        >
          <Icon name="close" className="h-5 w-5" />
        </button>
      )}
    </div>
  )
}
