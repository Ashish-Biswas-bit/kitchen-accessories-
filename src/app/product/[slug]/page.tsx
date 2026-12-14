import type { Metadata } from 'next'
import { PRODUCTS } from '@/lib/data'
import ProductDetail from './ProductDetail'

export const dynamicParams = false

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = PRODUCTS.find(p => p.slug === params.slug)
  if (!product) {
    return { title: 'Product Not Found', description: 'The product you are looking for could not be found.' }
  }
  return {
    title: `${product.name} - Chefsy`,
    description: product.description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} - Chefsy`,
      description: product.description,
      images: [product.image],
      siteName: 'Chefsy',
      locale: 'bn_BD',
      type: 'website',
    },
  }
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = PRODUCTS.find(p => p.slug === params.slug)
  if (!product) return <div className="p-10 text-center">Product not found.</div>
  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": [
      product.image,
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1600&q=85',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=1600&q=85',
    ],
    "description": product.description,
    "brand": { "@type": "Brand", "name": "Chefsy" },
    "offers": {
      "@type": "Offer",
      "url": `https://chefsy.com.bd/product/${product.slug}`,
      "priceCurrency": "BDT",
      "price": product.price.toString(),
      "itemCondition": "https://schema.org/NewCondition",
      "availability": product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating.toString(),
      "reviewCount": product.reviews.toString()
    }
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail slug={params.slug} />
    </>
  )
}
