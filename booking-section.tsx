'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { BookingModal } from '@/components/booking-modal'
import {
  CreditCard,
  DollarSign,
  Phone,
  Instagram,
  ChevronDown,
  MapPin
} from 'lucide-react'

const GOLD = '#D4AF37'
const GOLD_DIM = 'rgba(212,175,55,0.25)'

const services = {
  'Knotless Braids': [
    { name: 'Large Knotless', price: 160, duration: '3h' },
    { name: 'Medium Knotless', price: 200, duration: '3h 30m' },
    { name: 'Small Knotless', price: 260, duration: '5h' },
    { name: 'Bora Bora Knotless', price: 340, duration: '6h 30m' },
    { name: 'Miracle Knotless', price: 240, duration: '3h 45m' },
  ],
  'Braids': [
    { name: 'Lemonade Braids', price: 180, duration: '3h' },
    { name: 'Fulani/Tribal Braids', price: 180, duration: '3h 30m' },
    { name: 'Braided Mohawk', price: 180, duration: '3h 30m' },
    { name: '2 Braids', price: 60, duration: '1h' },
    { name: 'Ponytails', price: 120, duration: '2h 30m' },
  ],
  'Loc Services': [
    { name: 'Loc Retwist', price: 100, duration: '1h 30m' },
    { name: '2 Strand Locs', price: 120, duration: '2h' },
    { name: 'Loc Retwist with Style', price: 120, duration: '1h 30m' },
    { name: 'Medium Faux/Butterfly/Soft Locs', price: 200, duration: '4h' },
  ],
  'Protective Styles': [
    { name: 'Men Braided Styles', price: null, duration: '1h 30m' },
    { name: 'Woman Protective Style', price: null, duration: '2h 30m' },
  ],
  'Add-Ons': [
    { name: 'Take Down Style', price: 60, duration: '30m' },
  ],
}

const goldGradient = 'linear-gradient(135deg, #F5D76E 0%, #D4AF37 40%, #B8962E 100%)'
const goldGlow = '0 0 20px rgba(212,175,55,0.25)'

export default function Page() {
  const [openCategory, setOpenCategory] = useState<string | null>('Knotless Braids')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [preSelectedService, setPreSelectedService] = useState<{ name: string; price: number; duration: string } | null>(null)

  const openBooking = (service?: { name: string; price: number; duration: string }) => {
    setPreSelectedService(service || null)
    setBookingOpen(true)
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        preSelectedService={preSelectedService}
      />

      {/* Background */}
      <div className="fixed inset-0 -z-10 opacity-40">
        <Image
          src="/images/c0d4e3ee-bfc1-457e-aaea.jpeg"
          alt="Salon background"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="max-w-md mx-auto px-4 py-8">

        {/* Header */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-white/50 text-xs tracking-widest uppercase mb-4"
        >
          Welcome to my booking website
        </motion.p>

        {/* Profile & Brand */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center mb-6"
        >
          <div className="relative w-36 h-36 mb-4">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/a39ee2c9-69d2-490a-b8be-62965308999f.jpeg"
              alt="SlayedByNy Logo"
              fill
              className="object-contain"
              priority
            />
          </div>

          <h1
            className="text-4xl font-serif italic text-transparent bg-clip-text mb-1"
            style={{ backgroundImage: goldGradient }}
          >
            SlayedByNy
          </h1>

          <div className="flex items-center gap-1 text-sm" style={{ color: GOLD }}>
            <MapPin className="w-3 h-3" />
            <span>California & Florida</span>
          </div>
        </motion.div>

        {/* Ready to Book */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-center mb-8"
        >
          <p
            className="font-bold text-lg mb-3 tracking-widest text-transparent bg-clip-text"
            style={{ backgroundImage: goldGradient }}
          >
            READY TO BOOK?
          </p>
          <button
            onClick={() => openBooking()}
            className="rounded-full px-8 py-2.5 text-sm font-semibold transition-all duration-300"
            style={{
              background: goldGradient,
              color: '#000',
              boxShadow: goldGlow,
            }}
          >
            Tap here to book
          </button>
        </motion.div>

        {/* Business Hours & Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-2 gap-4 mb-6 text-sm"
        >
          <div className="space-y-1">
            <h3
              className="font-semibold text-sm mb-2 pb-1 text-transparent bg-clip-text"
              style={{ backgroundImage: goldGradient, borderBottom: `1px solid rgba(212,175,55,0.3)` }}
            >
              BUSINESS HOURS
            </h3>
            {['MONDAY: 8AM - 8PM','TUESDAY: 9AM - 9PM','WEDNESDAY: 9AM - 9PM','THURSDAY: 10AM - 9PM','FRIDAY: 8AM - 8PM','SATURDAY: 8AM - 8PM','SUNDAY: CLOSED'].map(h => (
              <p key={h} className="text-white/75 text-[11px]">{h}</p>
            ))}
          </div>

          <div className="space-y-3">
            <h3
              className="font-semibold text-sm mb-2 pb-1 text-transparent bg-clip-text"
              style={{ backgroundImage: goldGradient, borderBottom: `1px solid rgba(212,175,55,0.3)` }}
            >
              CONTACT INFO.
            </h3>
            <div className="flex items-center gap-2 text-white/80">
              <Phone className="w-4 h-4" style={{ color: GOLD }} />
              <span className="text-xs">(279) 220-5652</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <Instagram className="w-4 h-4" style={{ color: GOLD }} />
              <span className="text-xs">@_slayedbyny_</span>
            </div>
          </div>
        </motion.div>

        {/* Policy Reminder */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-white/50 text-[10px] mb-8 px-4 tracking-wide"
        >
          PLEASE BE SURE TO READ ALL OF MY POLICIES BEFORE YOU BOOK. I CAN&apos;T WAIT TO SEE YOU!
        </motion.p>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: goldGradient, opacity: 0.4 }} />

        {/* Booking Policies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-8"
        >
          <h2
            className="text-center font-semibold text-lg mb-6 pb-2 text-transparent bg-clip-text"
            style={{ backgroundImage: goldGradient, borderBottom: `1px solid rgba(212,175,55,0.3)` }}
          >
            BOOKING POLICIES
          </h2>

          <div className="grid grid-cols-2 gap-5">
            {[
              { icon: <CreditCard className="w-6 h-6" />, title: 'DEPOSITS', desc: '$40 non-refundable deposit. Remaining balance in CASH. CashApp: $boyyymom2023' },
              { icon: <span className="text-xl font-bold">✓</span>, title: 'NO TENDER HEADS', desc: 'Not recommended for sensitive scalps' },
              { icon: <span className="text-xl">💨</span>, title: 'BLOW DRY', desc: '$20 fee if hair not blow dried' },
            ].map((policy) => (
              <div key={policy.title} className="text-center">
                <div
                  className="w-12 h-12 mx-auto mb-2 rounded-full flex items-center justify-center"
                  style={{ border: `1px solid rgba(212,175,55,0.45)`, color: GOLD, boxShadow: `0 0 12px rgba(212,175,55,0.15)` }}
                >
                  {policy.icon}
                </div>
                <p className="text-xs font-semibold mb-1 text-transparent bg-clip-text" style={{ backgroundImage: goldGradient }}>
                  {policy.title}
                </p>
                <p className="text-white/55 text-[10px] leading-tight">{policy.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: goldGradient, opacity: 0.4 }} />

        {/* Before Your Appointment */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-8"
        >
          <h2
            className="text-center font-semibold text-lg mb-6 pb-2 text-transparent bg-clip-text"
            style={{ backgroundImage: goldGradient, borderBottom: `1px solid rgba(212,175,55,0.3)` }}
          >
            BEFORE YOUR APPOINTMENT
          </h2>

          <div className="grid grid-cols-2 gap-3">
            {['WASHED & BLOW DRIED','NO TENDER HEADS','REMOVE ALL BRAIDS','ARRIVE ON TIME','DETANGLED HAIR','DRINKS & SNACKS PROVIDED'].map((item) => (
              <div
                key={item}
                className="rounded-full py-2 px-3 text-center text-white/80 text-[10px] font-medium transition-all"
                style={{ border: `1px solid rgba(212,175,55,0.4)` }}
              >
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Divider */}
        <div className="h-px mb-8" style={{ background: goldGradient, opacity: 0.4 }} />

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-8"
        >
          <h2
            className="text-center font-semibold text-lg mb-6 pb-2 text-transparent bg-clip-text"
            style={{ backgroundImage: goldGradient, borderBottom: `1px solid rgba(212,175,55,0.3)` }}
          >
            SERVICES & PRICING
          </h2>

          <div className="space-y-3">
            {Object.entries(services).map(([category, items]) => (
              <div
                key={category}
                className="rounded-xl overflow-hidden"
                style={{ border: `1px solid rgba(212,175,55,0.25)`, boxShadow: openCategory === category ? goldGlow : 'none' }}
              >
                <button
                  onClick={() => setOpenCategory(openCategory === category ? null : category)}
                  className="w-full flex items-center justify-between p-4 bg-black/60 hover:bg-black/80 transition-colors"
                >
                  <span className="text-white font-semibold text-sm">{category}</span>
                  <motion.div animate={{ rotate: openCategory === category ? 180 : 0 }}>
                    <ChevronDown className="w-5 h-5" style={{ color: GOLD }} />
                  </motion.div>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: openCategory === category ? 'auto' : 0, opacity: openCategory === category ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <div className="bg-black/40 divide-y" style={{ borderColor: 'rgba(212,175,55,0.1)' }}>
                    {items.map((service) => (
                      <div key={service.name} className="p-4 flex justify-between items-center">
                        <div>
                          <p className="text-white text-sm font-medium">{service.name}</p>
                          <p className="text-white/45 text-xs">{service.duration}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm text-transparent bg-clip-text" style={{ backgroundImage: goldGradient }}>
                            ${service.price}
                          </p>
                          <button
                            onClick={() => openBooking(service)}
                            className="mt-1 text-xs h-7 px-3 rounded-lg font-semibold transition-all"
                            style={{ background: goldGradient, color: '#000', boxShadow: '0 0 10px rgba(212,175,55,0.2)' }}
                          >
                            Book
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-8"
        >
          <h2
            className="text-center font-semibold text-lg mb-4 pb-2 text-transparent bg-clip-text"
            style={{ backgroundImage: goldGradient, borderBottom: `1px solid rgba(212,175,55,0.3)` }}
          >
            GALLERY
          </h2>
          <div
            className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {[
              { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/F117C092-CB1B-4D09-882E-A0249530F437-KmKHtkIkbGyixMtLxzokOpJPAHJY3V.png', alt: "Men's box braids" },
              { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6C6753C0-0C9D-40D1-B7FE-055D63DC13DF-1Db0NEtjD1XQ2UOq6Zkeb7hCncuFKI.png', alt: "Cornrows into buns" },
              { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/C10B517D-A49E-4A2E-84F0-ED527D393435-lonnc6ks8yX0XcBTaoJ2y1ZpNwhg4w.png', alt: "Large feed-in braids" },
              { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/53570DD5-1915-4783-9145-15C69116F0C3-D5Yif44eGuw7siUh1loxAmeeRmAfp0.png', alt: "Red and black knotless braids" },
              { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/27422881-6cf0-4971-a96b-cfd1167bdc3f.jpeg', alt: "Micro braids with curly ends" },
              { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/0bf2ed81-0311-4d6c-b400-327e8d80a22c.jpeg', alt: "Red and black tribal ponytail" },
              { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/b7d57ce8-62b0-4dfe-96f0-78e879817c8e.jpeg', alt: "Knotless braids with caramel curly ends" },
            ].map((img, idx) => (
              <div
                key={idx}
                className="relative flex-shrink-0 rounded-xl overflow-hidden snap-start"
                style={{ width: 'calc(33.333% - 8px)', aspectRatio: '1 / 1', border: `1px solid rgba(212,175,55,0.3)` }}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
          <p className="text-center text-white/30 text-[10px] mt-2 tracking-wide">SWIPE TO SEE MORE</p>
        </motion.div>

        {/* Tag Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="text-center mb-8 py-6"
          style={{ borderTop: `1px solid rgba(212,175,55,0.3)`, borderBottom: `1px solid rgba(212,175,55,0.3)` }}
        >
          <p
            className="font-semibold text-base mb-2 tracking-widest text-transparent bg-clip-text"
            style={{ backgroundImage: goldGradient }}
          >
            THANK YOU FOR BOOKING
          </p>
          <p className="text-2xl font-bold text-white">TAG US</p>
          <p
            className="text-3xl font-bold mb-3 text-transparent bg-clip-text"
            style={{ backgroundImage: goldGradient }}
          >
            IN YOUR SELFIES!
          </p>
          <p className="text-white text-lg font-semibold">@_slayedbyny_</p>
        </motion.div>

        {/* Book Now CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-8"
        >
          <button
            onClick={() => openBooking()}
            className="w-full font-bold text-lg py-5 rounded-xl transition-all duration-300"
            style={{ background: goldGradient, color: '#000', boxShadow: `0 0 30px rgba(212,175,55,0.35)` }}
          >
            BOOK YOUR APPOINTMENT NOW
          </button>
        </motion.div>

        <footer className="text-center text-white/30 text-[10px] py-4 tracking-wide">
          <p>© 2025 SlayedByNy. All rights reserved.</p>
        </footer>
      </div>
    </div>
  )
}
