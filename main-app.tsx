'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Clock, MapPin, DollarSign, CreditCard, Sparkles } from 'lucide-react'

const timeSlots = [
  '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
]

const services = [
  { name: 'Small Knotless Braids', duration: '5-6 hrs', price: 280 },
  { name: 'Medium Knotless Braids', duration: '4-5 hrs', price: 250 },
  { name: 'Large Knotless Braids', duration: '3-4 hrs', price: 220 },
  { name: 'Jumbo Knotless Braids', duration: '2-3 hrs', price: 180 },
  { name: 'Bohemian Knotless', duration: '5-6 hrs', price: 320 },
  { name: 'Custom Styling', duration: 'Varies', price: 0 },
]

const locations = [
  'Sacramento Studio - Downtown',
  'Sacramento Studio - Midtown',
  'Florida Studio - Miami',
]

export function BookingSection() {
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState<string>('')
  const [selectedService, setSelectedService] = useState<string>('')
  const [selectedLocation, setSelectedLocation] = useState<string>('')
  const [tipAmount, setTipAmount] = useState<string>('0')

  const selectedServiceData = services.find(s => s.name === selectedService)
  const total = (selectedServiceData?.price || 0) + Number.parseFloat(tipAmount || '0')

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-primary tracking-tight">
          Book Your Experience
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
          Select your preferred date, time, and service for a luxury braiding experience
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <Sparkles className="w-4 h-4 mr-2 text-primary" />
            Personalized Service
          </Badge>
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <Clock className="w-4 h-4 mr-2 text-primary" />
            Flexible Hours
          </Badge>
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <CreditCard className="w-4 h-4 mr-2 text-primary" />
            Pay Early Option
          </Badge>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Calendar Section */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all duration-500">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Select Date</CardTitle>
              <CardDescription>Choose your preferred appointment date</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                className="rounded-md border border-border"
                disabled={(date) => date < new Date()}
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Booking Details Section */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-6"
        >
          {/* Service Selection */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all duration-500">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Select Service</CardTitle>
              <CardDescription>Choose your desired braiding style</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="service">Service</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger id="service" className="h-12">
                    <SelectValue placeholder="Choose a service..." />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.name} value={service.name}>
                        <div className="flex justify-between w-full gap-8">
                          <span>{service.name}</span>
                          <span className="text-primary font-semibold">
                            {service.price > 0 ? `$${service.price}` : 'Custom'}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedServiceData && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="flex justify-between items-center p-4 bg-secondary/30 rounded-lg border border-primary/20"
                >
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{selectedServiceData.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                    <DollarSign className="w-5 h-5" />
                    <span>{selectedServiceData.price > 0 ? selectedServiceData.price : 'TBD'}</span>
                  </div>
                </motion.div>
              )}
            </CardContent>
          </Card>

          {/* Time & Location */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all duration-500">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Time & Location</CardTitle>
              <CardDescription>Set your appointment details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Location
                </Label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger id="location" className="h-12">
                    <SelectValue placeholder="Select location..." />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map((location) => (
                      <SelectItem key={location} value={location}>
                        {location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  Time Slot
                </Label>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((time) => (
                    <button
                      type="button"
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`px-4 py-3 text-sm font-medium rounded-lg border transition-all duration-300 ${
                        selectedTime === time
                          ? 'bg-primary text-primary-foreground border-primary shadow-[0_0_15px_rgba(255,215,0,0.3)]'
                          : 'bg-secondary/50 border-border hover:border-primary/50 hover:bg-secondary'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Payment Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all duration-500">
          <CardHeader>
            <CardTitle className="text-2xl font-serif">Payment Details</CardTitle>
            <CardDescription>Add a tip and pay early to secure your spot</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="tip">Add Tip (Optional)</Label>
                <Input
                  id="tip"
                  type="number"
                  min="0"
                  step="5"
                  value={tipAmount}
                  onChange={(e) => setTipAmount(e.target.value)}
                  placeholder="0"
                  className="h-12"
                />
                <div className="flex gap-2 mt-2">
                  {[10, 15, 20, 25].map((percent) => (
                    <button
                      type="button"
                      key={percent}
                      onClick={() => setTipAmount(String((selectedServiceData?.price || 0) * (percent / 100)))}
                      className="flex-1 px-3 py-2 text-xs font-medium rounded-md bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors border border-border"
                    >
                      {percent}%
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-6 bg-secondary/30 rounded-lg border border-primary/20 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service</span>
                    <span className="font-semibold">${selectedServiceData?.price || 0}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tip</span>
                    <span className="font-semibold">${tipAmount || 0}</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="flex-1 text-lg py-6 font-semibold shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] hover:scale-[1.02] transition-all duration-300"
                disabled={!date || !selectedTime || !selectedService || !selectedLocation}
              >
                <CreditCard className="w-5 h-5 mr-2" />
                Pay Now & Book
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 text-lg py-6 font-semibold hover:bg-secondary hover:scale-[1.02] transition-all duration-300 bg-transparent"
                disabled={!date || !selectedTime || !selectedService || !selectedLocation}
              >
                Book & Pay Later
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
