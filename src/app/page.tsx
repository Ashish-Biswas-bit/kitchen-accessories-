'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import heroImage from '../../hero section.jpeg'
import storyImage from '../../Our story.jpeg'
import { CATEGORIES, GALLERY, PRODUCTS, TESTIMONIALS, TRUST_FEATURES } from '@/lib/data'
import type { Product } from '@/lib/types'

const collectionProductSlugs = new Set([
  'air-fryer-kitchen-appliances',
  'electric-kettle-cooker',
  'gazis-miss-double-burner',
  'silicone-utensil-set',
  'philips-hl7757-blender',
  'multifunctional-grater',
  'pressure-canner-cooker',
  'airtight-glass-spice-jars',
])
const collectionProducts = PRODUCTS.filter((product) => collectionProductSlugs.has(product.slug))
const featuredProducts = collectionProducts.slice(0, 4)
const quickCategories = ['All', 'Cookware', 'Storage', 'Appliances', 'Utensils'] as const

function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white transition-transform duration-300 hover:-translate-y-1">
      <Link
        href={`/product/${product.slug}`}
        className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-[#F4F3EF] p-3 sm:p-5"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="h-full w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
        />
        {(product.isNew || (product.discount ?? 0) > 0) && (
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isNew && <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-primary sm:text-xs">NEW</span>}
            {(product.discount ?? 0) > 0 && (
              <span className="rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold text-white sm:text-xs">-{product.discount}% OFF</span>
            )}
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-4">
        <div>
          <h3 className="line-clamp-1 text-xs font-semibold text-gray-900 sm:text-base">{product.name}</h3>
          <div className="mt-1 flex flex-wrap items-baseline gap-x-1 gap-y-0.5 sm:gap-2">
            <span className="text-sm font-bold text-primary sm:text-lg">৳ {product.price.toLocaleString('en-BD')}</span>
            <span className="text-[11px] text-gray-500 line-through sm:text-sm">৳ {product.oldPrice.toLocaleString('en-BD')}</span>
          </div>
        </div>
        <Link
          href={`/product/${product.slug}`}
          className="mt-3 flex w-full items-center justify-center gap-1 whitespace-nowrap rounded-full bg-[#112A24] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#1a3d35] sm:mt-4 sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm"
        >
          Order Now <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </article>
  )
}

function PillArrow() {
  return <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full bg-[#112A24] text-white">↗</span>
}

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const matchesCategory = (product: Product) => {
    if (selectedCategory === 'All') return true
    if (selectedCategory === 'Cookware') return ['Cookware', 'Stainless Steel'].includes(product.category)
    if (selectedCategory === 'Storage') return ['Storage', 'Wooden Products', 'Plastic Items'].includes(product.category)
    if (selectedCategory === 'Utensils') return ['Utensils', 'Tools'].includes(product.category)
    return product.category === selectedCategory
  }

  const filteredFeatured = featuredProducts.filter(matchesCategory)
  const filteredCollection = collectionProducts.filter(matchesCategory)

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <header className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid h-16 grid-cols-3 items-center">
            <button type="button" aria-label="Open menu" aria-expanded={mobileMenuOpen} onClick={() => setMobileMenuOpen(true)} className="flex w-fit items-center justify-start text-primary md:hidden">
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <Link href="/" className="flex items-center justify-center gap-1 text-primary sm:gap-2" aria-label="KitchenBD home">
              <svg className="h-5 w-5 shrink-0 sm:h-8 sm:w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 3 12l9 9 9-9-9-9Z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8M12 8v8" />
              </svg>
              <span className="text-lg font-bold sm:text-2xl">KitchenBD</span>
            </Link>
            <div className="flex items-center justify-end gap-4">
              <Link href="/about" className="hidden text-sm text-gray-600 hover:text-primary md:inline">About</Link>
              <Link href="/faq" className="hidden text-sm text-gray-600 hover:text-primary md:inline">FAQ</Link>
              <button type="button" aria-label="Shopping bag" className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-primary hover:bg-cream">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 8h14l1 13H4L5 8Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V6a3 3 0 0 1 6 0v3" />
                </svg>
              </button>
            </div>
          </div>
          <nav aria-label="Product navigation" className="flex flex-col gap-3 pb-4 md:flex-row md:flex-wrap md:items-center md:justify-between">
            <div className="hidden shrink-0 items-center gap-3 md:flex">
              <button type="button" className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 px-4 text-sm text-primary">
                Categories <span aria-hidden="true">⌄</span>
              </button>
              <button type="button" className="inline-flex h-10 items-center gap-2 rounded-full border border-gray-200 px-4 text-sm text-primary">
                New Product <span aria-hidden="true">⌄</span>
              </button>
            </div>
            <label className="flex h-10 w-full items-center gap-2 rounded-full border border-gray-200 px-4 text-gray-500 md:min-w-[180px] md:max-w-md md:flex-1">
              <svg className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <circle cx="11" cy="11" r="7" /><path strokeLinecap="round" d="m20 20-4-4" />
              </svg>
              <input aria-label="Search products" placeholder="Search products" className="w-full bg-transparent text-sm outline-none placeholder:text-gray-500" />
            </label>
            <div className="no-scrollbar flex w-full items-center gap-2 overflow-x-auto pb-1 md:w-auto md:flex-1 md:justify-end md:overflow-visible">
              {quickCategories.map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={selectedCategory === category}
                  className={`inline-flex h-10 shrink-0 items-center whitespace-nowrap rounded-full px-4 text-sm transition ${selectedCategory === category ? 'bg-primary text-white' : 'bg-cream text-primary hover:bg-[#e9e6dc]'}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </nav>
        </div>
        <div className={`fixed inset-0 z-50 md:hidden ${mobileMenuOpen ? 'visible' : 'invisible'}`}>
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className={`absolute inset-0 bg-black/40 transition-opacity ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          />
          <nav
            aria-label="Mobile menu"
            aria-hidden={!mobileMenuOpen}
            className={`absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col gap-5 bg-white p-6 shadow-xl transition-transform duration-300 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xl font-bold text-primary">KitchenBD</span>
              <button type="button" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)} className="text-2xl text-primary">×</button>
            </div>
            <Link href="/about" onClick={() => setMobileMenuOpen(false)} className="font-medium text-gray-700">About</Link>
            <Link href="/faq" onClick={() => setMobileMenuOpen(false)} className="font-medium text-gray-700">FAQ</Link>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative isolate min-h-[360px] overflow-hidden bg-primary sm:min-h-[480px]">
          <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(rgba(17,42,36,.48), rgba(17,42,36,.48)), url('${heroImage.src}')` }} />
          <div className="mx-auto flex min-h-[360px] max-w-7xl items-center justify-center p-5 text-center sm:min-h-[480px] sm:p-10">
            <div className="max-w-3xl">
              <h1 className="mb-4 text-2xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">Smart Kitchen Delicious Results.</h1>
              <p className="mx-auto mb-6 max-w-2xl text-sm text-white/85 sm:mb-8 sm:text-lg">
                Discover the perfect blend of style, functionality, and quality with our handpicked kitchen essentials.
              </p>
              <Link href="/shop" className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 font-semibold text-[#112A24] transition hover:bg-cream">
                Shop Now <PillArrow />
              </Link>
            </div>
          </div>
          <div className="absolute bottom-6 left-4 hidden rounded-2xl border border-white/30 bg-white/20 px-4 py-3 text-sm text-white shadow-lg backdrop-blur-md sm:left-6 sm:block">
            <span className="font-semibold">▲ 12K+ Satisfied Customers</span>
          </div>
          <div className="absolute bottom-6 right-4 hidden gap-2 sm:flex sm:right-6">
            <button type="button" aria-label="Previous slide" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-xl text-white backdrop-blur">←</button>
            <button type="button" aria-label="Next slide" className="flex h-11 w-11 items-center justify-center rounded-full bg-white/25 text-xl text-white backdrop-blur">→</button>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-primary">Categories</h2>
              <Link href="/shop" className="text-sm font-semibold text-primary hover:underline">View all</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {CATEGORIES.map((category) => (
                <Link href="/shop" key={category.id} className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-cream">
                  <Image src={category.image} alt={category.name} fill sizes="(max-width: 640px) 50vw, 25vw" className="object-cover transition duration-300 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12 font-semibold text-white">{category.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#F4F2EA] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">Fresh picks</p>
                <h2 className="text-2xl font-bold text-primary">New Arrivals</h2>
              </div>
              <Link href="/shop" className="text-sm font-semibold text-primary hover:underline">Shop all</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {filteredFeatured.map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative min-h-[320px] overflow-hidden rounded-3xl bg-primary sm:min-h-[450px] lg:min-h-[540px]">
              <Image src={storyImage} alt="KitchenBD's story in the kitchen" fill sizes="100vw" className="object-cover object-center" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#112A24]/90 via-[#112A24]/45 to-transparent" />
              <div className="absolute bottom-0 left-0 z-10 max-w-lg p-5 sm:p-10">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/75">Our story</p>
                <p className="mb-4 text-base leading-relaxed text-white sm:mb-6 sm:text-2xl">
                  At KitchenBD, we believe the heart of every home is the kitchen. We bring you thoughtful essentials that make cooking easier and more enjoyable.
                </p>
                <Link href="/about" className="inline-flex items-center gap-3 rounded-full bg-white py-2 pl-6 pr-2 font-semibold text-[#112A24]">
                  Explore More <PillArrow />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#F4F2EA] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col items-start gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">Made for everyday cooking</p>
                <h2 className="text-2xl font-bold text-primary">Featured Kitchen Collection</h2>
              </div>
              <Link href="/shop" className="text-sm font-semibold text-primary hover:underline">View all products</Link>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {filteredCollection.map((product) => <ProductCard key={product.slug} product={product} />)}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-4 sm:px-6 lg:px-8">
            {TRUST_FEATURES.map((feature) => (
              <div key={feature.title} className="flex items-center gap-4 rounded-2xl bg-cream p-4 sm:p-6">
                <span aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-xl text-primary">
                  {feature.icon === 'Truck' ? '↗' : feature.icon === 'Shield' ? '✓' : feature.icon === 'Lock' ? '◆' : '☎'}
                </span>
                <div>
                  <h3 className="font-semibold text-primary">{feature.title}</h3>
                  <p className="text-sm text-gray-600">{feature.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#F4F2EA] py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">Find your inspiration</p>
                <h2 className="text-2xl font-bold text-primary">In the Kitchen</h2>
              </div>
              <Link href="/shop" className="text-sm font-semibold text-primary hover:underline">Explore more</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
              {GALLERY.map((image) => (
                <div key={image.src} className={`relative overflow-hidden rounded-2xl bg-white ${image.heightClass ?? 'h-48'}`}>
                  <Image src={image.src} alt={image.alt} fill sizes="(max-width: 768px) 50vw, 20vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 text-center">
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-gray-500">Kind words from our community</p>
              <h2 className="text-2xl font-bold text-primary">What Our Customers Say</h2>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TESTIMONIALS.map((testimonial) => (
                <article key={testimonial.name}                 className="flex h-full flex-col justify-between rounded-2xl bg-white p-4 shadow-sm sm:p-6">
                  <div>
                    <div className="mb-4 text-lg tracking-widest text-amber-500" aria-label={`${testimonial.rating} out of 5 stars`}>
                      {'★'.repeat(testimonial.rating)}
                    </div>
                    <p className="mb-6 leading-relaxed text-gray-700">“{testimonial.text}”</p>
                  </div>
                  <div className="border-t border-gray-100 pt-4">
                    <p className="font-semibold text-primary">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="relative isolate flex min-h-[440px] items-center py-12 md:py-16">
          <div className="absolute inset-0 -z-10 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(17,42,36,.45), rgba(17,42,36,.45)), url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85')" }} />
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-4 max-w-xl rounded-3xl bg-white p-6 text-center shadow-xl sm:mx-auto sm:p-10">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-gray-500">A little something for your kitchen</p>
              <h2 className="mb-4 text-xl font-bold text-primary sm:text-3xl">Get 45% off on Everything</h2>
              <p className="mb-6 text-sm text-gray-600 sm:text-base">Upgrade your kitchen with premium essentials — cook smarter, serve beautifully, every day.</p>
              <Link href="/shop" className="inline-flex items-center gap-3 rounded-full bg-[#112A24] py-2 pl-6 pr-2 font-semibold text-white transition hover:bg-[#1a3d35]">
                Shop Now <PillArrow />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#112A24] py-12 text-white md:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            <div>
              <h2 className="mb-4 text-lg font-bold">Contact Us</h2>
              <div className="space-y-2 text-sm text-white/75">
                <p className="break-all">support@kitchenbd.com.bd</p>
                <p className="break-words">+880 1701 076 703</p>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-bold">Quick Links</h2>
              <div className="flex flex-col gap-2 text-sm text-white/75">
                <Link href="/">Home</Link><Link href="/about">About</Link><Link href="/shop">Shop</Link><Link href="/faq">FAQ</Link>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-bold">Services</h2>
              <div className="flex flex-col gap-2 text-sm text-white/75">
                <Link href="/shop">Kitchen Products</Link><Link href="/blog">Blog Tips</Link><Link href="/contact">Product Support</Link>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-bold">Community</h2>
              <div className="flex flex-col gap-2 text-sm text-white/75">
                <Link href="/blog">News &amp; Blog</Link><Link href="/about">Our Story</Link><Link href="/contact">Get in touch</Link>
              </div>
            </div>
            <div>
              <h2 className="mb-4 text-lg font-bold">Support</h2>
              <div className="flex flex-col gap-2 text-sm text-white/75">
                <Link href="/faq">Help &amp; Support</Link><Link href="/contact">Contact</Link><Link href="/faq">Returns &amp; Exchanges</Link>
              </div>
            </div>
          </div>
          <div className="mt-12 border-t border-white/20 pt-8 text-center">
            <Link href="/" className="inline-flex items-center gap-2 text-3xl font-bold" aria-label="KitchenBD home">
              <span aria-hidden="true">◇</span> KitchenBD
            </Link>
            <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/75">
              <Link href="#">Instagram</Link><Link href="#">YouTube</Link><Link href="#">Facebook</Link><Link href="#">TikTok</Link>
            </div>
            <p className="mt-6 text-xs text-white/50">© 2026 KitchenBD. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
