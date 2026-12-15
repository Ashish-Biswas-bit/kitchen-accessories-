'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

export type ProductSort = 'new' | 'best-selling' | 'discounted'

interface NavbarProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  searchTerm: string
  onSearchTermChange: (searchTerm: string) => void
  sortOption: ProductSort
  onSortChange: (sortOption: ProductSort) => void
}

const categoryOptions = ['All', 'Cookware', 'Storage', 'Appliances', 'Utensils']
const quickCategories = ['Cookware', 'Storage', 'Appliances', 'Utensils']
const drawerCategories = [
  { label: 'Cookware', filter: 'Cookware' },
  { label: 'Storage', filter: 'Storage' },
  { label: 'Appliances', filter: 'Appliances' },
  { label: 'Utensils', filter: 'Utensils' },
  { label: 'Frying Pans', filter: 'Cookware' },
  { label: 'Spice Jars', filter: 'Storage' },
]
const sortOptions: { value: ProductSort; label: string }[] = [
  { value: 'new', label: 'New Product' },
  { value: 'best-selling', label: 'Best Selling' },
  { value: 'discounted', label: 'Discounted' },
]

function SearchIcon() {
  return (
    <svg aria-hidden="true" className="h-5 w-5 shrink-0 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
      <circle cx="11" cy="11" r="7" />
      <path strokeLinecap="round" d="m20 20-4-4" />
    </svg>
  )
}

export default function Navbar({
  selectedCategory,
  onCategoryChange,
  searchTerm,
  onSearchTermChange,
  sortOption,
  onSortChange,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [desktopDropdown, setDesktopDropdown] = useState<'categories' | 'sort' | null>(null)
  const [mobileDropdown, setMobileDropdown] = useState<'categories' | 'sort' | null>(null)
  const sortLabel = sortOptions.find((option) => option.value === sortOption)?.label ?? 'New Product'

  useEffect(() => {
    if (!mobileMenuOpen) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [mobileMenuOpen])

  const selectCategory = (category: string) => {
    onCategoryChange(category)
    setDesktopDropdown(null)
    setMobileDropdown(null)
  }

  const selectSort = (sort: ProductSort) => {
    onSortChange(sort)
    setDesktopDropdown(null)
    setMobileDropdown(null)
  }

  return (
    <>
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl space-y-3.5 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-3 items-center">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(true)}
            className="justify-self-start cursor-pointer text-gray-800"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
              <path strokeLinecap="round" d="M4 6h13M4 12h16M4 18h13" />
            </svg>
          </button>

          <Link href="/" className="flex items-center justify-self-center gap-2.5 text-[#112A24]" aria-label="KitchenBD home">
            <svg className="h-7 w-7 text-[#112A24]" fill="none" stroke="currentColor" viewBox="0 0 32 32" strokeWidth="1.8" aria-hidden="true">
              <rect x="3.5" y="3.5" width="25" height="25" rx="5" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 10h12v12H10zM10 16h12M16 10v12" />
            </svg>
            <span className="text-xl font-bold tracking-tight text-[#112A24] sm:text-2xl">KitchenBD</span>
          </Link>

          <div className="justify-self-end flex items-center gap-5">
            <Link href="/about" className="hidden text-sm font-medium text-gray-600 hover:text-[#112A24] md:inline-block">About</Link>
            <Link href="/faq" className="hidden text-sm font-medium text-gray-600 hover:text-[#112A24] md:inline-block">FAQ</Link>
            <button
              type="button"
              aria-label="Shopping bag"
              className="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 transition hover:border-[#112A24]"
            >
              <svg className="h-5 w-5 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.7" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14l1 13H4L5 8Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V6a3 3 0 0 1 6 0v3" />
              </svg>
            </button>
          </div>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <div className="relative">
            <button
              type="button"
              aria-expanded={desktopDropdown === 'categories'}
              onClick={() => setDesktopDropdown(desktopDropdown === 'categories' ? null : 'categories')}
              className="flex h-11 min-w-[165px] cursor-pointer items-center justify-between gap-6 rounded-full bg-[#F5F5F4] px-5 text-sm font-medium text-gray-700 transition hover:bg-gray-200/70"
            >
              Categories <span aria-hidden="true">⌄</span>
            </button>
            {desktopDropdown === 'categories' && (
              <div role="menu" className="absolute left-0 top-full z-30 mt-2 w-52 rounded-2xl border border-gray-100 bg-white p-2 shadow-lg">
                {categoryOptions.map((category) => (
                  <button
                    type="button"
                    role="menuitem"
                    key={category}
                    onClick={() => selectCategory(category)}
                    className={`w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F5F5F4] ${selectedCategory === category ? 'font-semibold text-[#112A24]' : 'text-gray-700'}`}
                  >
                    {category === 'All' ? 'All Categories' : category}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              aria-expanded={desktopDropdown === 'sort'}
              onClick={() => setDesktopDropdown(desktopDropdown === 'sort' ? null : 'sort')}
              className="flex h-11 min-w-[155px] cursor-pointer items-center justify-between gap-5 rounded-full bg-[#F5F5F4] px-5 text-sm font-medium text-gray-700 transition hover:bg-gray-200/70"
            >
              {sortLabel} <span aria-hidden="true">⌄</span>
            </button>
            {desktopDropdown === 'sort' && (
              <div role="menu" className="absolute left-0 top-full z-30 mt-2 w-52 rounded-2xl border border-gray-100 bg-white p-2 shadow-lg">
                {sortOptions.map((option) => (
                  <button
                    type="button"
                    role="menuitem"
                    key={option.value}
                    onClick={() => selectSort(option.value)}
                    className={`w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-[#F5F5F4] ${sortOption === option.value ? 'font-semibold text-[#112A24]' : 'text-gray-700'}`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <label className="flex h-11 min-w-0 flex-1 items-center justify-between gap-3 rounded-full bg-[#F5F5F4] px-5">
            <input
              aria-label="Search kitchen products"
              value={searchTerm}
              onChange={(event) => onSearchTermChange(event.target.value)}
              placeholder="Search kitchen products..."
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-500"
            />
            <SearchIcon />
          </label>

          <div className="ml-auto flex items-center gap-3">
            {quickCategories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={selectedCategory === category}
                onClick={() => selectCategory(category)}
                className={`h-11 whitespace-nowrap rounded-full border px-5 text-sm font-medium transition ${selectedCategory === category ? 'border-[#112A24] bg-[#112A24] text-white' : 'border-gray-200 bg-white text-gray-700 hover:border-[#112A24] hover:bg-[#112A24] hover:text-white'}`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2.5 lg:hidden">
          <label className="flex h-10 w-full items-center justify-between gap-3 rounded-full bg-[#F5F5F4] px-4">
            <input
              aria-label="Search kitchen products"
              value={searchTerm}
              onChange={(event) => onSearchTermChange(event.target.value)}
              placeholder="Search kitchen products..."
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-500"
            />
            <SearchIcon />
          </label>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              aria-expanded={mobileDropdown === 'categories'}
              onClick={() => setMobileDropdown(mobileDropdown === 'categories' ? null : 'categories')}
              className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#F5F5F4] px-4 text-sm font-medium text-gray-700"
            >
              Categories <span aria-hidden="true">⌄</span>
            </button>
            <button
              type="button"
              aria-expanded={mobileDropdown === 'sort'}
              onClick={() => setMobileDropdown(mobileDropdown === 'sort' ? null : 'sort')}
              className="flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#F5F5F4] px-4 text-sm font-medium text-gray-700"
            >
              {sortLabel} <span aria-hidden="true">⌄</span>
            </button>
            {quickCategories.map((category) => (
              <button
                type="button"
                key={category}
                aria-pressed={selectedCategory === category}
                onClick={() => selectCategory(category)}
                className={`h-10 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition ${selectedCategory === category ? 'border-[#112A24] bg-[#112A24] text-white' : 'border-gray-200 bg-white text-gray-700'}`}
              >
                {category}
              </button>
            ))}
          </div>

          {mobileDropdown === 'categories' && (
            <div className="flex flex-wrap gap-2 rounded-2xl bg-[#F5F5F4] p-3">
              {categoryOptions.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => selectCategory(category)}
                  className={`rounded-full bg-white px-3 py-2 text-sm ${selectedCategory === category ? 'font-semibold text-[#112A24]' : 'text-gray-700'}`}
                >
                  {category === 'All' ? 'All Categories' : category}
                </button>
              ))}
            </div>
          )}
          {mobileDropdown === 'sort' && (
            <div className="flex flex-wrap gap-2 rounded-2xl bg-[#F5F5F4] p-3">
              {sortOptions.map((option) => (
                <button
                  type="button"
                  key={option.value}
                  onClick={() => selectSort(option.value)}
                  className={`rounded-full bg-white px-3 py-2 text-sm ${sortOption === option.value ? 'font-semibold text-[#112A24]' : 'text-gray-700'}`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

    </header>
    <button
      type="button"
      aria-label="Close menu"
      aria-hidden={!mobileMenuOpen}
      tabIndex={mobileMenuOpen ? 0 : -1}
      onClick={() => setMobileMenuOpen(false)}
      className={`fixed inset-0 z-[90] h-[100dvh] bg-black/50 backdrop-blur-[2px] transition-opacity ${mobileMenuOpen ? 'visible opacity-100' : 'invisible pointer-events-none opacity-0'}`}
    />
    <div
      aria-hidden={!mobileMenuOpen}
      className={`pointer-events-none fixed inset-0 z-[100] h-[100dvh] ${mobileMenuOpen ? 'visible' : 'invisible'}`}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`pointer-events-auto absolute inset-y-0 left-0 flex h-[100dvh] w-[82%] max-w-sm flex-col justify-between overflow-y-auto bg-white p-6 shadow-2xl transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-gray-100 pb-4">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-2 text-[#112A24]" aria-label="KitchenBD home">
              <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 32 32" strokeWidth="1.8" aria-hidden="true">
                <rect x="3.5" y="3.5" width="25" height="25" rx="5" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 10h12v12H10zM10 16h12M16 10v12" />
              </svg>
              <span className="text-xl font-bold tracking-tight">KitchenBD</span>
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-xl text-gray-700 transition hover:border-[#112A24] hover:text-[#112A24]"
            >
              ×
            </button>
          </div>

          <nav aria-label="Main menu" className="pt-2">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="block border-b border-gray-50 py-3 text-base font-semibold text-gray-800 hover:text-[#112A24]">Home</Link>
            <Link href="/#collection" onClick={() => setMobileMenuOpen(false)} className="block border-b border-gray-50 py-3 text-base font-semibold text-gray-800 hover:text-[#112A24]">Shop All</Link>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="block border-b border-gray-50 py-3 text-base font-semibold text-gray-800 hover:text-[#112A24]">About</Link>
            <Link href="/faq" onClick={() => setMobileMenuOpen(false)} className="block border-b border-gray-50 py-3 text-base font-semibold text-gray-800 hover:text-[#112A24]">FAQ</Link>
            <Link href="/track-order" onClick={() => setMobileMenuOpen(false)} className="block border-b border-gray-50 py-3 text-base font-semibold text-gray-800 hover:text-[#112A24]">Track Order</Link>
          </nav>

          <section aria-labelledby="drawer-categories-heading" className="pt-5">
            <h2 id="drawer-categories-heading" className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-500">Categories</h2>
            <div className="grid grid-cols-2 gap-2">
              {drawerCategories.map(({ label, filter }) => (
                <button
                  type="button"
                  key={label}
                  onClick={() => {
                    selectCategory(filter)
                    setMobileMenuOpen(false)
                  }}
                  className="rounded-xl bg-[#F5F5F4] px-3 py-3 text-left text-sm font-medium text-gray-700 transition hover:bg-[#112A24] hover:text-white"
                >
                  {label}
                </button>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-5">
          <Link
            href="/#collection"
            onClick={() => setMobileMenuOpen(false)}
            className="flex min-h-12 items-center justify-center rounded-full bg-[#112A24] px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-[#1a3d35]"
          >
            Order Now / View Cart
          </Link>
          <a href="tel:+8801700000000" className="mt-4 block text-center text-sm font-medium text-gray-600">
            📞 +880 1700-000000
          </a>
        </div>
      </aside>
    </div>
    </>
  )
}
