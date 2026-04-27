'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingCart, Sparkles, Truck } from 'lucide-react'
import Image from 'next/image'

const products = [
  {
    id: 1,
    name: 'Knotless Braid Gel',
    description: 'Premium edge control for sleek, long-lasting styles',
    price: 24.99,
    size: '4 oz',
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 2,
    name: 'Braiding Beeswax',
    description: 'Natural beeswax for perfect grip and shine',
    price: 18.99,
    size: '3 oz',
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 3,
    name: 'Moisturizing Conditioner',
    description: 'Deep conditioning treatment for healthy braids',
    price: 29.99,
    size: '8 oz',
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 4,
    name: 'Scalp Serum',
    description: 'Nourishing serum for scalp health and growth',
    price: 34.99,
    size: '2 oz',
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
  {
    id: 5,
    name: 'Braid Shine Spray',
    description: 'Lightweight shine mist for radiant braids',
    price: 22.99,
    size: '6 oz',
    image: '/images/33577879-33f9-4bba-add3.jpeg',
  },
]

export function ProductsSection() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary tracking-tight">
          Premium Hair Products
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
          Professional-grade products designed specifically for maintaining your luxury braids
        </p>
        <div className="flex justify-center gap-4 pt-4">
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <Sparkles className="w-4 h-4 mr-2 text-primary" />
            Salon Quality
          </Badge>
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <Truck className="w-4 h-4 mr-2 text-primary" />
            Fast Shipping
          </Badge>
        </div>
      </motion.div>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
          >
            <Card className="group overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_40px_rgba(255,215,0,0.15)] hover:scale-[1.02] transition-all duration-500 h-full">
              <CardContent className="p-0">
                {/* Product Image */}
                <div className="relative w-full h-64 bg-gradient-to-br from-secondary/50 to-secondary overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative w-40 h-40 group-hover:scale-110 transition-transform duration-500">
                      <Image
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-contain drop-shadow-[0_0_25px_rgba(255,215,0,0.4)]"
                      />
                    </div>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground font-semibold">
                      {product.size}
                    </Badge>
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-serif font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <p className="text-sm text-muted-foreground text-pretty">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="text-2xl font-bold text-primary">
                      ${product.price}
                    </div>
                    <Button
                      size="sm"
                      className="group/btn hover:scale-105 transition-all duration-300 shadow-[0_0_15px_rgba(255,215,0,0.2)] hover:shadow-[0_0_25px_rgba(255,215,0,0.4)]"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Coming Soon Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.6 }}
        className="mt-12"
      >
        <Card className="overflow-hidden border-primary/30 bg-gradient-to-br from-card/80 to-secondary/30 backdrop-blur-sm">
          <CardContent className="p-12 text-center space-y-6">
            <div className="inline-block p-4 rounded-full bg-primary/10 border border-primary/30">
              <Truck className="w-12 h-12 text-primary" />
            </div>
            <div className="space-y-3">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary">
                Coming Soon
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
                Ship right to your door to maintain your hair with our complete line of healthy hair products
              </p>
            </div>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 font-semibold border-primary/50 hover:bg-primary hover:text-primary-foreground hover:border-primary hover:scale-105 transition-all duration-300 bg-transparent"
            >
              Notify Me When Available
            </Button>
          </CardContent>
        </Card>
      </motion.div>

      {/* Product Care Tips */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="grid md:grid-cols-3 gap-6 mt-12"
      >
        {[
          {
            title: 'Daily Moisture',
            description: 'Apply scalp serum daily to keep your braids hydrated and healthy',
          },
          {
            title: 'Weekly Wash',
            description: 'Use our conditioning treatment once a week for optimal maintenance',
          },
          {
            title: 'Edge Control',
            description: 'Touch up edges with our premium gel for a fresh, polished look',
          },
        ].map((tip, index) => (
          <Card
            key={tip.title}
            className="border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300"
          >
            <CardContent className="p-6 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold">{tip.title}</h3>
              </div>
              <p className="text-sm text-muted-foreground text-pretty pl-10">
                {tip.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </div>
  )
}
