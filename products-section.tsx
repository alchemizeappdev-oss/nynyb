'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { BookingTab } from './booking-tab'
import { ProductsTab } from './products-tab'
import { MobileServiceTab } from './mobile-service-tab'
import { Calendar, Package, MapPin } from 'lucide-react'
import Image from 'next/image'

type Tab = 'bookings' | 'products' | 'mobile'

export function MainApp() {
  const [activeTab, setActiveTab] = useState<Tab>('bookings')

  const tabs = [
    { id: 'bookings' as const, label: 'Bookings', icon: Calendar },
    { id: 'products' as const, label: 'Products', icon: Package },
    { id: 'mobile' as const, label: 'Mobile Service', icon: MapPin },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen bg-background text-foreground relative"
    >
      {/* Background salon image */}
      <div className="fixed inset-0 -z-10">
        <Image
          src="/images/c0d4e3ee-bfc1-457e-aaea.jpeg"
          alt="Salon background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/60 to-white/70" />
      </div>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Brand Logo */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="relative w-12 h-12 rounded-full overflow-hidden"
            >
              <Image
                src="/images/logo-black-bg.jpeg"
                alt="SlayedbyNy"
                fill
                className="object-cover"
              />
            </motion.div>

            {/* Brand Name */}
            <motion.h1
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-2xl md:text-3xl font-serif font-bold text-primary tracking-wider"
            >
              SlayedbyNy
            </motion.h1>

            {/* Sign In Button */}
            <motion.button
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="px-6 py-2 text-sm font-semibold border border-primary text-primary rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              Sign In
            </motion.button>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="sticky top-[88px] z-30 border-b border-border bg-background/95 backdrop-blur-lg">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-1 md:gap-2">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative flex items-center gap-2 px-4 md:px-8 py-4 text-sm md:text-base font-semibold transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                  {activeTab === tab.id && (
                    <motion.div
                      layoutId="activeTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary shadow-[0_0_10px_rgba(255,215,0,0.5)]"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          >
            {activeTab === 'bookings' && <BookingTab />}
            {activeTab === 'products' && <ProductsTab />}
            {activeTab === 'mobile' && <MobileServiceTab />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-20 py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          <p>© 2024 SlayedbyNy. All rights reserved.</p>
          <p className="mt-2">Luxury Knotless Braids • Sacramento & Florida</p>
        </div>
      </footer>
    </motion.div>
  )
}
