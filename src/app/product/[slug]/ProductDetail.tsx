'use client'
import Image from 'next/image'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PRODUCTS } from '@/lib/data'



export default function ProductDetail({ slug }: { slug: string }) {
  const params = { slug }
  const router = useRouter()
  const [orderForm, setOrderForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    deliveryZone: 'insideDhaka',
    paymentMethod: 'cod',
  })

  const [imageIndex, setImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)

  const product = PRODUCTS.find(p => p.slug === params.slug)

  if (!product) {
    return <div>Product not found.</div>
  }

  const productImages = [
    product.image,
    'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85',
    'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=85',
  ]

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setOrderForm(prev => ({ ...prev, [name]: value }))
  }

  const calculateTotal = () => {
    const productTotal = product.price * quantity
    const deliveryFee = orderForm.deliveryZone === 'insideDhaka' ? 60 : 120
    return productTotal + deliveryFee
  }

  const handleSubmitOrder = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Validate phone number (11-digit)
    const phoneRegex = /^01[3-9]\d{8}$/
    if (!phoneRegex.test(orderForm.phone)) {
      alert('Please enter a valid 11-digit Bangladeshi mobile number (e.g., 01712345678)')
      return
    }

    if (!orderForm.fullName.trim() || !orderForm.address.trim()) {
      alert('Please fill in all required fields.')
      return
    }

    const eventId = `purchase_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

    // Fire Meta Pixel event (client-side)
    if ((window as any).fbq) {
      (window as any).fbq('track', 'Purchase', {
        value: calculateTotal(),
        currency: 'BDT',
        content_ids: [product.slug],
        content_type: 'product',
        event_id: eventId
      })
    }

    // Send to API
    const response = await fetch('/api/order', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...orderForm,
        quantity,
        totalAmount: calculateTotal(),
        eventId,
      }),
    })

    if (response.ok) {
      alert('Order placed successfully! We will contact you soon.')
      router.push('/')
    } else {
      alert('There was an error placing your order. Please try again.')
    }
  }


  return (
    <>
      {/* Meta Pixel Script */}
      <script
        dangerouslySetInnerHTML={{
          __html: `
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', 'YOUR_PIXEL_ID', {app_id: 'YOUR_APP_ID'});
            fbq('track', 'PageView');
          `
        }}
      />

      <div className="min-h-screen bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Left: Image Gallery */}
            <div className="w-full lg:w-1/2">
              <div className="relative w-full h-96 lg:h-auto rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src={productImages[imageIndex]}
                  alt={product.name}
                  width={800}
                  height={800}
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 flex space-x-2">
                  {product.isNew && (
                    <span className="bg-white text-primary px-3 py-1 rounded-full text-sm font-medium">NEW</span>
                  )}
                  {product.discount && product.discount > 0 && (
                    <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                      -{product.discount}% OFF
                    </span>
                  )}
                </div>
              </div>
              <div className="flex space-x-4 mt-4">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setImageIndex(index)}
                    className={`rounded-2xl overflow-hidden shadow-sm ${index === imageIndex ? 'ring-2 ring-primary' : ''}`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - view ${index + 1}`}
                      width={100}
                      height={100}
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Details */}
            <div className="w-full lg:w-1/2">
              <h1 className="text-3xl lg:text-4xl font-bold text-primaryText mb-4">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-primaryText">
                  ৳{product.price.toLocaleString('bn')}
                </span>
                <span className="text-xl text-gray-400 line-through">
                  ৳{product.oldPrice.toLocaleString('bn')}
                </span>
                {product.discount && product.discount > 0 && (
                  <span className="bg-orange-500 text-white px-2 py-1 rounded-full text-sm font-medium">
                    -{product.discount}% OFF
                  </span>
                )}
              </div>

              <p className="text-gray-700 leading-relaxed mb-8">
                {product.description}
              </p>

              <div className="border-t border-b border-gray-200 py-8 mb-8">
                <h2 className="text-xl font-semibold text-primaryText mb-4">Specifications</h2>
                <ul className="list-disc list-inside space-y-2 text-gray-700">
                  {product.specs.map((spec, index) => (
                    <li key={index}>{spec}</li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>
                <div className="flex items-center space-x-4">
                  <button
                    type="button"
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="bg-gray-200 rounded-full p-2 hover:bg-gray-300 transition-colors duration-200"
                  >
                    -
                  </button>
                  <span className="text-xl font-bold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="bg-gray-200 rounded-full p-2 hover:bg-gray-300 transition-colors duration-200"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mb-8">
                <button
                  className="w-full bg-primary text-white rounded-full px-8 py-4 text-xl font-bold hover:bg-primary/90 transition-colors duration-200"
                  onClick={() => {
                    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Order Now (অর্ডার করুন)
                </button>
              </div>

              <div className="text-sm text-gray-600 space-y-2 mb-8">
                <p className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5l-4-8H3v2l.4 2M21 21H3" />
                  </svg>
                  Fast nationwide delivery
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l9 21H3L12 2z" />
                  </svg>
                  Cash on Delivery available
                </p>
                <p className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15a3 3 0 100-6 3 3 0 000 6z" />
                  </svg>
                  7-day easy replacement
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Sticky Bottom Order Bar */}
        <div className="fixed bottom-0 left-0 w-full bg-primary text-white shadow-lg sm:hidden">
          <div className="flex justify-between items-center px-4 py-3">
            <span className="text-2xl font-bold">৳{calculateTotal().toLocaleString('bn')}</span>
            <button
              className="bg-white text-primary px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors duration-200"
              onClick={() => {
                document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Order Now
            </button>
          </div>
        </div>
      </div>
    </>
  )
}