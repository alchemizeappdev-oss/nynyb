'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { MapPin, DollarSign, Navigation, Sparkles, User } from 'lucide-react'

const services = [
  { name: 'Small Knotless Braids', basePrice: 280, travelFee: 50 },
  { name: 'Medium Knotless Braids', basePrice: 250, travelFee: 50 },
  { name: 'Large Knotless Braids', basePrice: 220, travelFee: 50 },
  { name: 'Jumbo Knotless Braids', basePrice: 180, travelFee: 50 },
  { name: 'Bohemian Knotless', basePrice: 320, travelFee: 75 },
]

const distanceRates = [
  { range: '0-10 miles', fee: 50 },
  { range: '11-25 miles', fee: 75 },
  { range: '26-50 miles', fee: 125 },
  { range: '51-75 miles', fee: 175 },
  { range: '76-100 miles', fee: 250 },
]

export function MobileServiceSection() {
  const [selectedService, setSelectedService] = useState('')
  const [distance, setDistance] = useState('')
  const [showMap, setShowMap] = useState(false)
  const [location, setLocation] = useState('')

  const selectedServiceData = services.find(s => s.name === selectedService)
  const distanceRate = distanceRates.find(d => d.range === distance)
  const total = (selectedServiceData?.basePrice || 0) + (distanceRate?.fee || 0)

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
          Mobile Luxury Service
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
          Premium braiding services delivered to your location. Available for high-paying clients in California.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-4">
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <Sparkles className="w-4 h-4 mr-2 text-primary" />
            VIP Service
          </Badge>
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <MapPin className="w-4 h-4 mr-2 text-primary" />
            California Area
          </Badge>
          <Badge variant="outline" className="px-4 py-2 text-sm border-primary/50">
            <Navigation className="w-4 h-4 mr-2 text-primary" />
            100 Mile Radius
          </Badge>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Map Visualization */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Card className="overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm h-full">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Service Area</CardTitle>
              <CardDescription>Interactive map showing our mobile service coverage</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div
                className="relative w-full h-[400px] bg-gradient-to-br from-secondary/50 to-secondary rounded-lg overflow-hidden cursor-pointer group"
                onClick={() => setShowMap(!showMap)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* 3D Map Visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div
                    animate={{
                      rotateY: showMap ? 360 : 0,
                    }}
                    transition={{ duration: 2, ease: 'easeInOut' }}
                    className="relative"
                    style={{ perspective: 1000 }}
                  >
                    {/* California shape representation */}
                    <div className="relative w-64 h-64">
                      <svg
                        viewBox="0 0 200 200"
                        className="w-full h-full drop-shadow-[0_0_30px_rgba(255,215,0,0.3)]"
                      >
                        {/* Simplified California outline */}
                        <path
                          d="M 50,20 L 60,15 L 70,20 L 75,30 L 80,50 L 85,80 L 90,120 L 85,160 L 70,180 L 50,190 L 35,185 L 25,170 L 20,140 L 25,100 L 30,60 L 40,30 Z"
                          fill="none"
                          stroke="hsl(43, 100%, 50%)"
                          strokeWidth="3"
                          className="group-hover:stroke-[4] transition-all"
                        />
                        {/* Center point (Sacramento area) */}
                        <circle cx="55" cy="80" r="8" fill="hsl(43, 100%, 50%)" className="animate-pulse" />
                        {/* Radius circles */}
                        <circle
                          cx="55"
                          cy="80"
                          r="20"
                          fill="none"
                          stroke="hsl(43, 100%, 50%)"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                          opacity="0.5"
                        />
                        <circle
                          cx="55"
                          cy="80"
                          r="35"
                          fill="none"
                          stroke="hsl(43, 100%, 50%)"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                          opacity="0.3"
                        />
                        <circle
                          cx="55"
                          cy="80"
                          r="50"
                          fill="none"
                          stroke="hsl(43, 100%, 50%)"
                          strokeWidth="1"
                          strokeDasharray="4 4"
                          opacity="0.2"
                        />
                      </svg>
                    </div>
                  </motion.div>
                </div>

                {/* Overlay text */}
                <div className="absolute inset-0 flex items-end justify-center p-6 bg-gradient-to-t from-background/80 to-transparent">
                  <p className="text-sm text-center text-foreground/80 group-hover:text-primary transition-colors">
                    Click to explore service area
                  </p>
                </div>

                {/* Floating markers */}
                <AnimatePresence>
                  {showMap && (
                    <>
                      {[
                        { top: '30%', left: '40%', label: 'Sacramento' },
                        { top: '50%', left: '35%', label: 'Bay Area' },
                        { top: '70%', left: '45%', label: 'Fresno' },
                      ].map((marker, i) => (
                        <motion.div
                          key={marker.label}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="absolute"
                          style={{ top: marker.top, left: marker.left }}
                        >
                          <div className="relative group/marker">
                            <MapPin className="w-8 h-8 text-primary drop-shadow-[0_0_10px_rgba(255,215,0,0.5)]" />
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap bg-background/95 border border-primary/50 px-3 py-1 rounded-md text-xs font-semibold opacity-0 group-hover/marker:opacity-100 transition-opacity">
                              {marker.label}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Distance Rates */}
              <div className="mt-6 space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  Distance Rates
                </h3>
                <div className="space-y-2">
                  {distanceRates.map((rate) => (
                    <div
                      key={rate.range}
                      className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg border border-border/50"
                    >
                      <span className="text-sm text-foreground">{rate.range}</span>
                      <span className="text-sm font-semibold text-primary">+${rate.fee}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Booking Form */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="space-y-6"
        >
          {/* Account Section */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all duration-500">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Client Account</CardTitle>
              <CardDescription>Sign in or create an account for VIP mobile service</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" />
                  Username
                </Label>
                <Input
                  id="username"
                  placeholder="Enter your username"
                  className="h-12"
                />
              </div>
              <Button variant="outline" className="w-full h-12 bg-transparent">
                Sign In / Create Account
              </Button>
            </CardContent>
          </Card>

          {/* Service Selection */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm hover:shadow-[0_0_30px_rgba(255,215,0,0.1)] transition-all duration-500">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">Book Mobile Service</CardTitle>
              <CardDescription>Select your service and location details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="mobile-service">Service</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger id="mobile-service" className="h-12">
                    <SelectValue placeholder="Choose a service..." />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.name} value={service.name}>
                        <div className="flex justify-between w-full gap-8">
                          <span>{service.name}</span>
                          <span className="text-primary font-semibold">${service.basePrice}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="distance">Distance from Sacramento</Label>
                <Select value={distance} onValueChange={setDistance}>
                  <SelectTrigger id="distance" className="h-12">
                    <SelectValue placeholder="Select distance range..." />
                  </SelectTrigger>
                  <SelectContent>
                    {distanceRates.map((rate) => (
                      <SelectItem key={rate.range} value={rate.range}>
                        <div className="flex justify-between w-full gap-8">
                          <span>{rate.range}</span>
                          <span className="text-primary font-semibold">+${rate.fee}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="location" className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Your Location
                </Label>
                <Input
                  id="location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Enter your address..."
                  className="h-12"
                />
              </div>

              {selectedServiceData && distanceRate && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-6 bg-secondary/30 rounded-lg border border-primary/20 space-y-3 mt-4"
                >
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span className="font-semibold">${selectedServiceData.basePrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Travel Fee</span>
                    <span className="font-semibold">${distanceRate.fee}</span>
                  </div>
                  <div className="h-px bg-border" />
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold">Total</span>
                    <div className="flex items-center gap-2 text-2xl font-bold text-primary">
                      <DollarSign className="w-6 h-6" />
                      <span>{total}</span>
                    </div>
                  </div>
                </motion.div>
              )}

              <Button
                size="lg"
                className="w-full text-lg py-6 mt-4 font-semibold shadow-[0_0_20px_rgba(255,215,0,0.2)] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] hover:scale-[1.02] transition-all duration-300"
                disabled={!selectedService || !distance || !location}
              >
                <MapPin className="w-5 h-5 mr-2" />
                Book Mobile Service
              </Button>
            </CardContent>
          </Card>

          {/* VIP Benefits */}
          <Card className="border-primary/30 bg-gradient-to-br from-card/80 to-secondary/30 backdrop-blur-sm">
            <CardContent className="p-6 space-y-3">
              <h3 className="text-lg font-serif font-semibold text-primary">VIP Mobile Benefits</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {[
                  'Luxury service in the comfort of your home',
                  'Professional setup with all premium equipment',
                  'Flexible scheduling for your convenience',
                  'Priority booking for repeat clients',
                  'Complimentary refreshments during service',
                ].map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
