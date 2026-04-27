'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, Star, Sparkles } from 'lucide-react'
import Image from 'next/image'

const PRODUCTS = [
  {
    id: 1,
    name: 'Premium Braiding Gel',
    description: 'Professional-grade edge control for sleek, long-lasting styles',
    price: 24.99,
    rating: 4.9,
    reviews: 127,
    inStock: true,
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 2,
    name: 'Moisturizing Hair Oil',
    description: 'Nourishing blend to keep braids healthy and shiny',
    price: 29.99,
    rating: 5.0,
    reviews: 89,
    inStock: true,
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 3,
    name: 'Silk Braiding Spray',
    description: 'Lightweight mist for easy detangling and added shine',
    price: 19.99,
    rating: 4.8,
    reviews: 156,
    inStock: true,
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 4,
    name: 'Deep Conditioning Mask',
    description: 'Intensive treatment for pre-braid hair preparation',
    price: 34.99,
    rating: 4.7,
    reviews: 94,
    inStock: true,
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 5,
    name: 'Scalp Soothing Serum',
    description: 'Calming formula to relieve tension and promote healthy scalp',
    price: 27.99,
    rating: 4.9,
    reviews: 112,
    inStock: true,
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
]

export function ProductsTab() {
  const [cart, setCart] = useState<number[]>([])

  const addToCart = (productId: number) => {
    setCart([...cart, productId])
  }

  return (
    <div className="space-y-8">
      {/* Hero Section with Haircut Background */}
      <Card className="border-primary/20 overflow-hidden relative">
        <div className="absolute inset-0">
          <Image
            src="/images/41663c23-3550-47b1-ad60.jpeg"
            alt="Salon service"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/50 to-white/60" />
        </div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-3xl md:text-4xl font-serif text-primary flex items-center gap-3">
            <Sparkles className="h-8 w-8" />
            Premium Hair Care
          </CardTitle>
          <CardDescription className="text-base">
            Professional products curated specifically for maintaining your beautiful braids
          </CardDescription>
          {cart.length > 0 && (
            <div className="flex items-center gap-2 mt-4">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <span className="text-primary font-semibold">{cart.length} items in cart</span>
            </div>
          )}
        </CardHeader>
      </Card>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {PRODUCTS.map((product, index) => (
          <Card 
            key={product.id} 
            className="group overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 animate-in slide-in-from-bottom"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="p-0">
              <div className="relative h-48 bg-secondary/20 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-contain p-8 transition-transform duration-500 group-hover:scale-110"
                />
                {product.inStock && (
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                    In Stock
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-3">
              <CardTitle className="text-xl font-serif group-hover:text-primary transition-colors">
                {product.name}
              </CardTitle>
              <CardDescription className="line-clamp-2">
                {product.description}
              </CardDescription>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-primary text-primary" />
                  <span className="font-semibold">{product.rating}</span>
                </div>
                <span className="text-sm text-muted-foreground">
                  ({product.reviews} reviews)
                </span>
              </div>
              <div className="text-2xl font-bold text-primary">
                ${product.price}
              </div>
            </CardContent>
            <CardFooter className="p-6 pt-0">
              <Button 
                className="w-full bg-primary hover:bg-primary/90 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/30"
                onClick={() => addToCart(product.id)}
              >
                <ShoppingCart className="h-4 w-4 mr-2" />
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Coming Soon Banner */}
      <Card className="border-primary/30 bg-gradient-to-r from-primary/10 via-transparent to-primary/10 animate-in slide-in-from-bottom duration-1000">
        <CardContent className="p-8 text-center space-y-4">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h3 className="text-2xl font-serif font-bold text-primary">Coming Soon</h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ship right to your door to maintain your hair with our exclusive healthy hair products collection
          </p>
          <p className="text-sm text-muted-foreground">
            Subscribe to be notified when we launch our e-commerce store
          </p>
          <Button size="lg" variant="outline" className="mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
            Notify Me
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
