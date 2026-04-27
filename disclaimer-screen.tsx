'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, CreditCard, CheckCircle } from 'lucide-react'
import { Calendar } from '@/components/ui/calendar'

const goldGradient = 'linear-gradient(135deg, #F5D76E 0%, #D4AF37 40%, #B8962E 100%)'
const GOLD = '#D4AF37'
const goldGlow = '0 0 20px rgba(212,175,55,0.25)'

const TIME_SLOTS = [
  '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM',
  '4:00 PM', '5:00 PM', '6:00 PM',
]

const ALL_SERVICES = [
  { name: 'Large Knotless', price: 160, duration: '3h', category: 'Knotless Braids' },
  { name: 'Medium Knotless', price: 200, duration: '3h 30m', category: 'Knotless Braids' },
  { name: 'Small Knotless', price: 260, duration: '5h', category: 'Knotless Braids' },
  { name: 'Bora Bora Knotless', price: 340, duration: '6h 30m', category: 'Knotless Braids' },
  { name: 'Miracle Knotless', price: 240, duration: '3h 45m', category: 'Knotless Braids' },
  { name: 'Lemonade Braids', price: 180, duration: '3h', category: 'Braids' },
  { name: 'Fulani/Tribal Braids', price: 180, duration: '3h 30m', category: 'Braids' },
  { name: 'Braided Mohawk', price: 180, duration: '3h 30m', category: 'Braids' },
  { name: '2 Braids', price: 60, duration: '1h', category: 'Braids' },
  { name: 'Ponytails', price: 120, duration: '2h 30m', category: 'Braids' },
  { name: 'Loc Retwist', price: 100, duration: '1h 30m', category: 'Loc Services' },
  { name: '2 Strand Locs', price: 120, duration: '2h', category: 'Loc Services' },
  { name: 'Loc Retwist with Style', price: 120, duration: '1h 30m', category: 'Loc Services' },
  { name: 'Medium Faux/Butterfly/Soft Locs', price: 200, duration: '4h', category: 'Loc Services' },
  { name: 'Men Braided Styles', price: null, duration: '1h 30m', category: 'Protective Styles' },
  { name: 'Woman Protective Style', price: null, duration: '2h 30m', category: 'Protective Styles' },
  { name: 'Take Down Style', price: 60, duration: '30m', category: 'Add-Ons' },
]

type Step = 'service' | 'datetime' | 'deposit' | 'confirmed'

interface BookingModalProps {
  isOpen: boolean
  onClose: () => void
  preSelectedService?: { name: string; price: number; duration: string } | null
}

export function BookingModal({ isOpen, onClose, preSelectedService }: BookingModalProps) {
  const [step, setStep] = useState<Step>(preSelectedService ? 'datetime' : 'service')
  const [selectedService, setSelectedService] = useState(preSelectedService || null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>()
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [location, setLocation] = useState<'sacramento' | 'florida' | ''>('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const DEPOSIT = 40

  const handleClose = () => {
    setStep(preSelectedService ? 'datetime' : 'service')
    setSelectedService(preSelectedService || null)
    setSelectedDate(undefined)
    setSelectedTime(null)
    setName('')
    setPhone('')
    setLocation('')
    onClose()
  }

  const handleServiceSelect = (service: typeof ALL_SERVICES[0]) => {
    setSelectedService(service)
    setStep('datetime')
  }

  const handleDateTimeNext = () => {
    if (selectedDate && selectedTime && location) {
      setStep('deposit')
    }
  }

  const handleConfirmDeposit = async () => {
    if (!selectedService || !selectedDate || !selectedTime || !location || !name || !phone) return
    setSubmitting(true)
    setSubmitError('')

    const fullService = ALL_SERVICES.find(s => s.name === selectedService.name)
    const bookingData = {
      service: selectedService.name,
      category: fullService?.category || '',
      price: selectedService.price || 0,
      duration: selectedService.duration,
      date: selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
      time: selectedTime,
      location,
      name,
      phone,
      depositAmount: DEPOSIT,
    }

    try {
      const result = await createBooking(bookingData)
      if (result.success) {
        setStep('confirmed')
      } else {
        setSubmitError('Something went wrong. Please text (279) 220-5652 to book directly.')
      }
    } catch {
      setSubmitError('Something went wrong. Please text (279) 220-5652 to book directly.')
    } finally {
      setSubmitting(false)
    }
  }

  const stepLabels = ['Service', 'Date & Time', 'Deposit']
  const stepIndex = step === 'service' ? 0 : step === 'datetime' ? 1 : step === 'deposit' ? 2 : 3

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: '100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-50 max-h-[90vh] overflow-y-auto rounded-t-2xl md:top-1/2 md:bottom-auto md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-lg md:w-full md:rounded-2xl"
            style={{ background: '#0a0a0a', borderTop: `2px solid ${GOLD}`, boxShadow: `0 -4px 40px rgba(212,175,55,0.15)` }}
          >
            {/* Header */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-5 pt-5 pb-3"
              style={{ background: '#0a0a0a', borderBottom: `1px solid rgba(212,175,55,0.2)` }}
            >
              <div className="flex items-center gap-3">
                {step !== 'service' && step !== 'confirmed' && (
                  <button
                    onClick={() => setStep(step === 'datetime' ? 'service' : 'datetime')}
                    className="text-white/50 hover:text-white transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                )}
                <h2
                  className="font-serif text-xl font-bold text-transparent bg-clip-text"
                  style={{ backgroundImage: goldGradient }}
                >
                  {step === 'confirmed' ? 'Booking Confirmed' : 'Book Appointment'}
                </h2>
              </div>
              <button onClick={handleClose} className="text-white/50 hover:text-white transition-colors p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Indicators */}
            {step !== 'confirmed' && (
              <div className="flex items-center justify-center gap-2 px-5 py-3">
                {stepLabels.map((label, idx) => (
                  <div key={label} className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5" style={{ color: idx <= stepIndex ? GOLD : 'rgba(255,255,255,0.25)' }}>
                      <div
                        className="w-5 h-5 rounded-full text-xs flex items-center justify-center font-bold"
                        style={{
                          border: `1px solid ${idx <= stepIndex ? GOLD : 'rgba(255,255,255,0.2)'}`,
                          background: idx <= stepIndex ? 'rgba(212,175,55,0.15)' : 'transparent',
                          color: idx <= stepIndex ? GOLD : 'rgba(255,255,255,0.25)',
                          boxShadow: idx <= stepIndex ? goldGlow : 'none',
                        }}
                      >
                        {idx + 1}
                      </div>
                      <span className="text-xs font-medium hidden sm:block">{label}</span>
                    </div>
                    {idx < stepLabels.length - 1 && (
                      <div
                        className="w-6 h-px"
                        style={{ background: idx < stepIndex ? goldGradient : 'rgba(255,255,255,0.15)' }}
                      />
                    )}
                  </div>
                ))}
              </div>
            )}

            <div className="px-5 pb-8">

              {/* STEP 1: Select Service */}
              {step === 'service' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-3 mt-2">
                  <p className="text-white/50 text-sm mb-4">Choose the service you&apos;d like to book</p>
                  {ALL_SERVICES.map((service) => (
                    <motion.button
                      key={service.name}
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => handleServiceSelect(service)}
                      className="w-full flex justify-between items-center p-4 rounded-xl text-left transition-all"
                      style={{
                        background: 'rgba(255,255,255,0.03)',
                        border: `1px solid rgba(212,175,55,0.2)`,
                      }}
                    >
                      <div>
                        <p className="text-white font-semibold text-sm">{service.name}</p>
                        <p className="text-white/40 text-xs mt-0.5">{service.category} &bull; {service.duration}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className="font-bold text-sm text-transparent bg-clip-text"
                          style={{ backgroundImage: goldGradient }}
                        >
                          ${service.price}
                        </span>
                        <ChevronRight className="w-4 h-4" style={{ color: GOLD, opacity: 0.6 }} />
                      </div>
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {/* STEP 2: Date & Time */}
              {step === 'datetime' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 mt-2">

                  {selectedService && (
                    <div
                      className="flex justify-between items-center p-3 rounded-xl"
                      style={{ background: 'rgba(212,175,55,0.08)', border: `1px solid rgba(212,175,55,0.3)` }}
                    >
                      <div>
                        <p className="text-white font-semibold text-sm">{selectedService.name}</p>
                        <p className="text-white/45 text-xs">{selectedService.duration}</p>
                      </div>
                      <span
                        className="font-bold text-transparent bg-clip-text"
                        style={{ backgroundImage: goldGradient }}
                      >
                        ${selectedService.price}
                      </span>
                    </div>
                  )}

                  <div>
                    <p className="text-white/60 text-sm font-semibold mb-2">Select Location</p>
                    <div className="grid grid-cols-2 gap-3">
                      {(['sacramento', 'florida'] as const).map((loc) => (
                        <button
                          key={loc}
                          onClick={() => setLocation(loc)}
                          className="p-3 rounded-xl text-sm font-semibold capitalize transition-all"
                          style={{
                            border: `1px solid ${location === loc ? GOLD : 'rgba(255,255,255,0.15)'}`,
                            background: location === loc ? 'rgba(212,175,55,0.1)' : 'transparent',
                            color: location === loc ? GOLD : 'rgba(255,255,255,0.5)',
                            boxShadow: location === loc ? goldGlow : 'none',
                          }}
                        >
                          {loc === 'sacramento' ? 'California' : 'Florida'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-white/60 text-sm font-semibold mb-2">Select Date</p>
                    <div
                      className="flex justify-center rounded-xl p-2"
                      style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid rgba(212,175,55,0.2)` }}
                    >
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        disabled={(date) => date < new Date() || date.getDay() === 0}
                        className="text-white [&_.rdp-day_button:hover]:bg-[rgba(212,175,55,0.2)] [&_.rdp-day_button.rdp-day_selected]:bg-[#D4AF37] [&_.rdp-day_button.rdp-day_selected]:text-black [&_.rdp-nav_button]:text-[#D4AF37] [&_.rdp-caption]:text-white"
                      />
                    </div>
                  </div>

                  {selectedDate && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                      <p className="text-white/60 text-sm font-semibold mb-2">Select Time</p>
                      <div className="grid grid-cols-3 gap-2">
                        {TIME_SLOTS.map((time) => (
                          <button
                            key={time}
                            onClick={() => setSelectedTime(time)}
                            className="py-2 px-1 rounded-lg text-xs font-semibold transition-all"
                            style={{
                              border: `1px solid ${selectedTime === time ? GOLD : 'rgba(255,255,255,0.15)'}`,
                              background: selectedTime === time ? goldGradient : 'transparent',
                              color: selectedTime === time ? '#000' : 'rgba(255,255,255,0.6)',
                              boxShadow: selectedTime === time ? goldGlow : 'none',
                            }}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  <div className="space-y-3">
                    <p className="text-white/60 text-sm font-semibold">Your Info</p>
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none transition-colors"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: `1px solid rgba(255,255,255,0.15)`,
                      }}
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl px-4 py-3 text-white text-sm placeholder:text-white/25 focus:outline-none transition-colors"
                      style={{
                        background: 'rgba(255,255,255,0.04)',
                        border: `1px solid rgba(255,255,255,0.15)`,
                      }}
                    />
                  </div>

                  <button
                    onClick={handleDateTimeNext}
                    disabled={!selectedDate || !selectedTime || !location || !name || !phone}
                    className="w-full font-bold py-4 rounded-xl text-base transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                    style={{ background: goldGradient, color: '#000', boxShadow: goldGlow }}
                  >
                    Continue to Deposit
                  </button>
                </motion.div>
              )}

              {/* STEP 3: Deposit */}
              {step === 'deposit' && (
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5 mt-2">

                  <div
                    className="rounded-xl p-4 space-y-3"
                    style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid rgba(212,175,55,0.25)` }}
                  >
                    <h3
                      className="font-semibold text-sm uppercase tracking-wide text-transparent bg-clip-text"
                      style={{ backgroundImage: goldGradient }}
                    >
                      Booking Summary
                    </h3>
                    <div className="space-y-2 text-sm">
                      {[
                        ['Service', selectedService?.name],
                        ['Date', selectedDate?.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })],
                        ['Time', selectedTime],
                        ['Location', location === 'sacramento' ? 'California' : 'Florida'],
                        ['Name', name],
                      ].map(([label, val]) => (
                        <div key={label} className="flex justify-between">
                          <span className="text-white/50">{label}</span>
                          <span className="text-white font-medium">{val}</span>
                        </div>
                      ))}
                      <div
                        className="flex justify-between pt-2"
                        style={{ borderTop: `1px solid rgba(255,255,255,0.08)` }}
                      >
                        <span className="text-white/50">Service Total</span>
                        <span className="text-white font-medium">${selectedService?.price}</span>
                      </div>
                    </div>
                  </div>

                  <div
                    className="rounded-xl p-4 space-y-3"
                    style={{ background: 'rgba(212,175,55,0.06)', border: `1px solid rgba(212,175,55,0.4)`, boxShadow: goldGlow }}
                  >
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5" style={{ color: GOLD }} />
                      <h3
                        className="font-bold text-base text-transparent bg-clip-text"
                        style={{ backgroundImage: goldGradient }}
                      >
                        ${DEPOSIT} Deposit Required
                      </h3>
                    </div>
                    <p className="text-white/65 text-xs leading-relaxed">
                      A <span className="text-white font-semibold">non-refundable ${DEPOSIT} deposit</span> is required to hold your appointment. This deposit applies toward your total service cost. The remaining balance must be paid in{' '}
                      <span className="font-semibold" style={{ color: GOLD }}>CASH only</span>.
                    </p>
                  </div>

                  <div
                    className="rounded-xl p-4"
                    style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid rgba(255,255,255,0.08)` }}
                  >
                    <p className="text-white/60 text-xs leading-relaxed mb-3">
                      Send your ${DEPOSIT} deposit via <span className="font-semibold" style={{ color: GOLD }}>CashApp to $boyyymom2023</span>.
                    </p>
                    <p className="text-white/60 text-xs leading-relaxed">
                      After sending your deposit, <span className="text-white font-semibold">screenshot your payment</span> and send it to{' '}
                      <span className="font-semibold" style={{ color: GOLD }}>@_slayedbyny_</span> on Instagram or text{' '}
                      <span className="font-semibold" style={{ color: GOLD }}>(279) 220-5652</span>. Your appointment confirmation will be sent the day before.
                    </p>
                  </div>

                  {submitError && (
                    <p className="text-red-400 text-xs text-center px-2">{submitError}</p>
                  )}
                  <button
                    onClick={handleConfirmDeposit}
                    disabled={submitting}
                    className="w-full font-bold py-4 rounded-xl text-base transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                    style={{ background: goldGradient, color: '#000', boxShadow: `0 0 30px rgba(212,175,55,0.35)` }}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "I've Sent My Deposit — Confirm Booking"
                    )}
                  </button>
                </motion.div>
              )}

              {/* STEP 4: Confirmed */}
              {step === 'confirmed' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-5"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', delay: 0.2 }}
                  >
                    <CheckCircle className="w-20 h-20 mx-auto" style={{ color: GOLD, filter: `drop-shadow(0 0 12px rgba(212,175,55,0.5))` }} />
                  </motion.div>
                  <div>
                    <h3
                      className="text-2xl font-serif font-bold mb-2 text-transparent bg-clip-text"
                      style={{ backgroundImage: goldGradient }}
                    >
                      You&apos;re All Set!
                    </h3>
                    <p className="text-white/55 text-sm leading-relaxed max-w-xs mx-auto">
                      Your booking request has been submitted. Ny will confirm your appointment the day before via text or Instagram.
                    </p>
                  </div>
                  <div
                    className="rounded-xl p-4 text-sm space-y-1 text-left"
                    style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid rgba(212,175,55,0.2)` }}
                  >
                    <p
                      className="font-semibold mb-2 text-transparent bg-clip-text"
                      style={{ backgroundImage: goldGradient }}
                    >
                      Appointment Details
                    </p>
                    <p className="text-white/55">Service: <span className="text-white">{selectedService?.name}</span></p>
                    <p className="text-white/55">Date: <span className="text-white">{selectedDate?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span></p>
                    <p className="text-white/55">Time: <span className="text-white">{selectedTime}</span></p>
                    <p className="text-white/55">Location: <span className="text-white">{location === 'sacramento' ? 'California' : 'Florida'}</span></p>
                  </div>
                  <div className="space-y-3">
                    <p className="text-white/40 text-xs">Follow us on Instagram for updates</p>
                    <p
                      className="font-bold text-transparent bg-clip-text"
                      style={{ backgroundImage: goldGradient }}
                    >
                      @_slayedbyny_
                    </p>
                    <button
                      onClick={handleClose}
                      className="w-full font-bold py-4 rounded-xl transition-all"
                      style={{ background: goldGradient, color: '#000', boxShadow: goldGlow }}
                    >
                      Done
                    </button>
                  </div>
                </motion.div>
              )}

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
