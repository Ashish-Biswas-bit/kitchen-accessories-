'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PRODUCTS, CATEGORIES, TESTIMONIALS, GALLERY, TRUST_FEATURES, QUICK_FILTERS } from '@/lib/data'
import Image from 'next/image'
import Link from 'next/link'

export default function Home() {
  const router = useRouter()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [filterTab, setFilterTab] = useState<'All' | 'Cookware' | 'Tools & Utensils' | 'Storage'>('All')
  const [selectedTab, setSelectedTab] = useState<'All' | 'Cookware' | 'Tools & Utensils' | 'Storage'>('All')
  const [selectedFilter, setSelectedFilter] = useState<'All' | 'Stainless Steel' | 'Wooden Products' | 'Plastic Items' | 'View All Product'>('All')

  const categories = [
    'Frying Pans',
    'Mixing Bowls',
    'Spice Jars',
    'Serving Trays'
  ]

  const quickFilters = ['Cookware', 'Storage', 'Appliances', 'Utensils']

  const productTabs = ['All', 'Cookware', 'Tools & Utensils', 'Storage']

  const galleryImages = GALLERY

  const trustFeatures = TRUST_FEATURES

  const testimonials = TESTIMONIALS

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex space-x-6">
              <button className="hamburger-menu">
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
              <div className="flex items-center justify-center">
                <div className="flex items-center space-x-2">
                  <svg className="w-8 h-8 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .88-3 2s1.35 2 3 2 3-.88 3-2-1.35-2-3-2z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16c-1.657 0-3 .88-3 2s1.35 2 3 2 3-.88 3-2-1.35-2-3-2z" />
                  </svg>
                  <span className="text-xl font-bold text-gray-900">Chefsy</span>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <a href="#" className="text-gray-600 hover:text-gray-900">About</a>
                <a href="#" className="text-gray-600 hover:text-gray-900">FAQ</a>
                <button className="circle">
                  <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5l-4-8H3v2l.4 2M21 21H3" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 md:space-y-0 md:space-x-0">
            <div className="relative">
              <input
                type="text"
                placeholder="New Product"
                className="w-full rounded-full px-4 py-2 border border-gray-300 focus:ring-2 focus:ring-primary text-sm"
                aria-label="New Product search"
              />
              <button className="absolute right-2 top-2">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>

            <div className="flex items-center space-x-2 md:space-x-4">
              {QUICK_FILTERS.map((f) => (
                <button key={f} onClick={() => setFilterTab(f as any)} className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 hover:border-[#112A24]">{f}</button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <section className="relative w-full h-[600px] sm:h-[800px]">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85')" }} />
        <div className="relative z-10 flex flex-col items-center h-full justify-center px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white sm:text-7xl mb-4">Smart Kitchen Delicious Results.</h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl">
            Discover the perfect blend of style, functionality, and quality with our handpicked kitchen essentials.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center rounded-full bg-white text-primary text-sm font-medium shadow-sm hover:bg-gray-100 transition-colors duration-200"
          >
            Shop Now
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4M6 8h12" />
            </svg>
          </Link>
        </div>

        <div className="absolute bottom-0 left-0 w-full">
          <div className="flex items-center gap-4 bg-primary/40 rounded-full px-4 py-2">
            <div className="flex items-center gap-2">
              <span className="text-white">▲ 12K+ Satisfied Customers</span>
              <div className="flex items-center gap-2">
                <img src="https://i.pravatar.cc/40?img=12" alt="Customer 1" className="w-6 h-6 rounded-full" />
                <img src="https://i.pravatar.cc/40?img=32" alt="Customer 2" className="w-6 h-6 rounded-full" />
                <img src="https://i.pravatar.cc/40?img=45" alt="Customer 3" className="w-6 h-6 rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 right-0 w-16">
          <div className="flex items-center justify-between">
            <button className="bg-primary/40 rounded-full p-2">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11h8" />
              </svg>
            </button>
            <button className="bg-primary/40 rounded-full p-2">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Categories Carousel */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-primaryText">Categories</h2>
            <div className="flex items-center space-x-4">
              <button className="bg-white rounded-full p-2">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11h8" />
                </svg>
              </button>
              <button className="bg-white rounded-full p-2">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto whitespace-no-wrap">
            <div className="inline-block py-1 px-3 rounded-full bg-gray-50 text-sm text-gray-600">
              Frying Pans
            </div>
            <div className="inline-block py-1 px-3 rounded-full bg-gray-50 text-sm text-gray-600">
              Mixing Bowls
            </div>
            <div className="inline-block py-1 px-3 rounded-full bg-gray-50 text-sm text-gray-600">
              Spice Jars
            </div>
            <div className="inline-block py-1 px-3 rounded-full bg-gray-50 text-sm text-gray-600">
              Serving Trays
            </div>
          </div>
        </div>
      </section>

      {/* Featured Arrivals Carousel */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-primaryText">New Arrivals</h2>
            <div className="flex items-center space-x-4">
              <button
                className={`px-4 py-2 rounded-full bg-gray-800 text-white active`}
                onClick={() => setFilterTab('All')}
              >
                All
              </button>
              <button
                className={`px-4 py-2 rounded-full bg-white text-gray-600`}
                onClick={() => setFilterTab('Cookware')}
              >
                Cookware
              </button>
              <button
                className={`px-4 py-2 rounded-full bg-white text-gray-600`}
                onClick={() => setFilterTab('Tools & Utensils')}
              >
                Tools & Utensils
              </button>
              <button
                className={`px-4 py-2 rounded-full bg-white text-gray-600`}
                onClick={() => setFilterTab('Storage')}
              >
                Storage
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map(product => (
              <div
                key={product.slug}
                className="bg-white rounded-2xl overflow-hidden shadow-sm transition-transform hover:-translate-y-1 duration-300"
              >
                <div className="relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="object-cover"
                  />
                  {product.isNew && (
                    <div className="absolute top-2 left-2 bg-white/80 rounded-tl">
                      <span className="absolute top-1 left-1 bg-orange-500 text-xs px-1 py-0.5 rounded-tl">NEW</span>
                    </div>
                  )}
                  {product.discount && product.discount > 0 && (
                    <div className="absolute top-2 left-2 bg-orange-500 text-xs text-white rounded-tl">
                      -{product.discount}% OFF
                    </div>
                  )}
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-medium text-primaryText">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primaryText">৳{product.price.toLocaleString('bn')}</span>
                    <span className="text-gray-500 line-through">
                      ৳{product.oldPrice.toLocaleString('bn')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <button className="rounded-full bg-primary text-white px-4 py-2 hover:bg-primary/90 transition-colors duration-200">
                      Order Now
                    </button>
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Banner */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="h-64 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=85')" }} />
            <div className="absolute bottom-0 left-0 w-full bg-primary/40 rounded-xl p-6">
              <p className="text-xl md:text-2xl text-white">
                At Chefsy, we believe the heart of every home is the kitchen. That's why we're dedicated to providing high-quality kitchen products that make cooking easier and enjoyable.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center rounded-full bg-white text-primary text-sm font-medium shadow-sm hover:bg-gray-100 transition-colors duration-200"
              >
                Explore More ↗
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Main Product Catalog Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-primaryText">New Arrivals</h2>
            <div className="flex items-center space-x-4">
              <button
                className={`px-4 py-2 rounded-full bg-gray-800 text-white active`}
                onClick={() => setSelectedFilter('All')}
              >
                All
              </button>
              <button
                className={`px-4 py-2 rounded-full bg-white text-gray-600`}
                onClick={() => setSelectedFilter('Stainless Steel')}
              >
                Stainless Steel
              </button>
              <button
                className={`px-4 py-2 rounded-full bg-white text-gray-600`}
                onClick={() => setSelectedFilter('Wooden Products')}
              >
                Wooden Products
              </button>
              <button
                className={`px-4 py-2 rounded-full bg-white text-gray-600`}
                onClick={() => setSelectedFilter('Plastic Items')}
              >
                Plastic Items
              </button>
              <button
                className={`px-4 py-2 rounded-full bg-white text-gray-600`}
                onClick={() => setSelectedFilter('View All Product')}
              >
                View All Product
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PRODUCTS.map(product => (
              <div
                key={product.slug}
                className="bg-white rounded-2xl overflow-hidden shadow-sm transition-transform hover:-translate-y-1 duration-300"
              >
                <div className="relative">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={300}
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-medium text-primaryText">{product.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primaryText">৳{product.price.toLocaleString('bn')}</span>
                    <span className="text-gray-500 line-through">
                      ৳{product.oldPrice.toLocaleString('bn')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <button
                      className="rounded-full bg-primary text-white px-4 py-2 hover:bg-primary/90 transition-colors duration-200"
                      onClick={() => router.push(`/product/${product.slug}`)}
                    >
                      Order Now
                    </button>
                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-12 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col space-y-8 md:flex-row md:space-y-0 md:space-x-8">
            {TRUST_FEATURES.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <svg
                  className="w-8 h-8 text-primary mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  {feature.icon === 'Truck' && (
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5l-4-8H3v2l.4 2M21 21H3" />
                  )}
                  {feature.icon === 'Shield' && (
                    <path d="M12 2l9 21H3L12 2z" />
                  )}
                  {feature.icon === 'Lock' && (
                    <path d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                  )}
                  {feature.icon === 'Phone' && (
                    <path d="M21 12V9a2 2 0 00-2-2H9a2 2 0 00-2 2v5m-9 0V9a2 2 0 00-2 2h.01" />
                  )}
                </svg>

                <h3 className="text-xl font-bold text-primaryText">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Gallery Carousel */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-primaryText">Gallery</h2>
            <div className="flex items-center space-x-4">
              <button className="bg-white rounded-full p-2">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11h8" />
                </svg>
              </button>
              <button className="bg-white rounded-full p-2">
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h16" />
                </svg>
              </button>
            </div>
          </div>

          <div className="overflow-x-auto whitespace-no-wrap">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`w-full md:w-3/5 ${image.heightClass} rounded-2xl overflow-hidden shadow-sm ${index % 2 === 0 ? 'mx-2' : '-mx-2'}`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col space-y-8 md:flex-row md:space-y-0 md:space-x-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <svg className="w-10 h-10 text-gray-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4" />
                </svg>

                <p className="text-center text-gray-800 text-base mb-4">
                  {testimonial.text}
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-lg font-bold text-primaryText">
                    {testimonial.name}
                  </div>
                  <div className="text-gray-600 text-sm">
                    {testimonial.role}
                  </div>
                </div>

                <div className="flex justify-between mt-4">
                  <button className="bg-white rounded-full p-2">
                    <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11h8" />
                    </svg>
                  </button>
                  <button className="bg-white rounded-full p-2">
                    <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Promo Banner */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            <div className="h-64 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1600&q=85')" }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative bg-white rounded-2xl p-8 text-center">
                <h2 className="text-4xl font-bold text-primaryText mb-4">Get 45% off on Everything</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Upgrade your kitchen with premium essentials — cook smarter, serve beautifully, every day.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center rounded-full bg-primary text-white text-sm font-medium shadow-sm hover:bg-primary/90 transition-colors duration-200"
                >
                  Shop Now ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <div className="flex flex-col space-y-2">
                <div className="flex items-center space-x-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5l-4-8H3v2l.4 2M21 21H3" />
                  </svg>
                  <span className="text-white">support@chefsy.com.bd</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5l-4-8H3v2l.4 2M21 21H3" />
                  </svg>
                  <span className="text-white">+8801701076703456</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-6 md:space-y-0 md:space-x-0">
              <div>
                <h2 className="text-xl font-bold mb-4">Quick Links</h2>
                <div className="flex flex-col space-y-2">
                  <Link href="#" className="text-gray-300 hover:text-white">Home</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">About</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">Shop</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">FAQ</Link>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold mb-4">Services</h2>
                <div className="flex flex-col space-y-2">
                  <Link href="#" className="text-gray-300 hover:text-white">Product Sealing</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">Kitchen Product</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">Blog Tips</Link>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold mb-4">Community</h2>
                <div className="flex flex-col space-y-2">
                  <Link href="#" className="text-gray-300 hover:text-white">Invite a Friend</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">News & Blog</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">Affiliates</Link>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-bold mb-4">Support</h2>
                <div className="flex flex-col space-y-2">
                  <Link href="#" className="text-gray-300 hover:text-white">Help & Support</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">Contact</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">Trust & Safety</Link>
                  <Link href="#" className="text-gray-300 hover:text-white">Community</Link>
                </div>
              </div>
            </div>

            <div className="text-center mt-8">
              <div className="flex items-center justify-center space-x-4">
                <span className="text-5xl font-bold">Chefsy</span>
              </div>
              <div className="flex justify-center space-x-4 mt-4">
                <Link href="#" className="text-gray-300 hover:text-white">Instagram</Link>
                <Link href="#" className="text-gray-300 hover:text-white">Youtube</Link>
                <Link href="#" className="text-gray-300 hover:text-white">Facebook</Link>
                <Link href="#" className="text-gray-300 hover:text-white">TikTok</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}