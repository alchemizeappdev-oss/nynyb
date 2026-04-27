'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { Clock, MapPin, DollarSign, Sparkles, ChevronDown, ChevronUp, Calendar as CalendarIcon } from 'lucide-react'
import { format } from 'date-fns'

const SERVICES = [
  { name: 'Small Knotless Braids', duration: '4-5 hours', price: 250 },
  { name: 'Medium Knotless Braids', duration: '3-4 hours', price: 200 },
  { name: 'Large Knotless Braids', duration: '2-3 hours', price: 150 },
  { name: 'Jumbo Knotless Braids', duration: '2-3 hours', price: 140 },
  { name: 'Box Braids', duration: '3-4 hours', price: 180 },
  { name: 'Cornrows', duration: '2-3 hours', price: 120 },
]

const TIME_SLOTS = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM'
]

export function BookingTab() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedService, setSelectedService] = useState<string>('')
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [location, setLocation] = useState<string>('salon')
  const [tipAmount, setTipAmount] = useState<string>('0')
  const [showCalendar, setShowCalendar] = useState(false)

  const selectedServiceData = SERVICES.find(s => s.name === selectedService)

  const handleBooking = () => {
    alert('Booking confirmed!')
  }

  return (
    <div className="space-y-6">
      {/* Hero Section with Hairstyles Wall */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative h-64 md:h-96 rounded-2xl overflow-hidden shadow-2xl"
      >
        <Image
          src="/images/be731550-0d61-444d-bd08.jpeg"
          alt="Hairstyle Examples"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-lg">
            Book Your Experience
          </h2>
          <p className="text-base md:text-lg text-white/90 mt-2 drop-shadow">
            Premium knotless braiding service
          </p>
        </div>
      </motion.div>

      {/* Booking Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Card className="bg-white/70 backdrop-blur-lg border-primary/10 shadow-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-serif flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              Create Your Appointment
            </CardTitle>
            <CardDescription>Fill out the details below to schedule your session</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Date Picker - Collapsible */}
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-between h-auto p-4 hover:bg-primary/5 transition-all bg-transparent"
                onClick={() => setShowCalendar(!showCalendar)}
              >
                <div className="flex items-center gap-3">
                  <CalendarIcon className="h-5 w-5 text-primary" />
                  <div className="text-left">
                    <div className="font-semibold">Select Date</div>
                    {date && <div className="text-sm text-muted-foreground">{format(date, 'EEEE, MMMM d, yyyy')}</div>}
                  </div>
                </div>
                {showCalendar ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
              </Button>

              <AnimatePresence>
                {showCalendar && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="flex justify-center p-4 bg-white/50 rounded-lg">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={(newDate) => {
                          setDate(newDate)
                          setShowCalendar(false)
                        }}
                        disabled={(date) => date < new Date()}
                        className="rounded-lg border-0"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Time Slots */}
            {date && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <Label className="text-lg font-semibold flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  Choose Time
                </Label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? 'default' : 'outline'}
                      className={`${
                        selectedTime === time
                          ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                          : 'hover:bg-primary/10'
                      } transition-all duration-200`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </motion.div>
            )}

            <Separator />

            {/* Service Selection */}
            <div className="space-y-3">
              <Label className="text-lg font-semibold flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Select Service
              </Label>
              <Select value={selectedService} onValueChange={setSelectedService}>
                <SelectTrigger className="h-12 bg-white/70">
                  <SelectValue placeholder="Choose your style" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICES.map((service) => (
                    <SelectItem key={service.name} value={service.name}>
                      <div className="flex justify-between items-center w-full gap-8">
                        <span>{service.name}</span>
                        <span className="text-primary font-bold">${service.price}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {selectedServiceData && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-primary/5 rounded-lg space-y-2 border border-primary/20"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Duration</span>
                  <span className="font-semibold">{selectedServiceData.duration}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">Base Price</span>
                  <span className="font-bold text-primary text-xl">${selectedServiceData.price}</span>
                </div>
              </motion.div>
            )}

            {/* Location */}
            <div className="space-y-3">
              <Label className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="h-5 w-5 text-primary" />
                Location
              </Label>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="h-12 bg-white/70">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="salon">In-Salon Service - Sacramento</SelectItem>
                  <SelectItem value="mobile">Mobile Service (Additional Fee)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            {/* Tip Section */}
            <div className="space-y-3">
              <Label className="text-lg font-semibold flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-primary" />
                Add Tip (Optional)
              </Label>
              <div className="grid grid-cols-4 gap-2">
                {['0', '15', '20', '25'].map((tip) => (
                  <Button
                    key={tip}
                    variant={tipAmount === tip ? 'default' : 'outline'}
                    className={`${
                      tipAmount === tip
                        ? 'bg-primary text-primary-foreground'
                        : 'hover:bg-primary/10'
                    }`}
                    onClick={() => setTipAmount(tip)}
                  >
                    {tip}%
                  </Button>
                ))}
              </div>
              <Input
                type="number"
                placeholder="Custom tip amount ($)"
                value={tipAmount === '0' || tipAmount === '15' || tipAmount === '20' || tipAmount === '25' ? '' : tipAmount}
                onChange={(e) => setTipAmount(e.target.value)}
                className="bg-white/70"
              />
            </div>

            {/* Payment Summary */}
            {selectedService && date && selectedTime && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4 pt-4"
              >
                <Separator />
                <div className="flex justify-between items-center text-lg p-5 bg-primary/5 rounded-lg border border-primary/20">
                  <span className="font-semibold">Total Amount</span>
                  <span className="text-3xl font-bold text-primary">
                    ${selectedServiceData ? (selectedServiceData.price + (parseFloat(tipAmount) || 0)).toFixed(2) : '0.00'}
                  </span>
                </div>
                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground text-lg py-7 font-bold transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl hover:shadow-primary/40"
                  onClick={handleBooking}
                >
                  Confirm & Pay Now
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Secure payment • Cancel up to 24 hours before your appointment
                </p>
              </motion.div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
