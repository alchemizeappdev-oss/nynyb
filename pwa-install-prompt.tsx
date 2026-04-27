'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { MapPin, Navigation, DollarSign, Clock, Star, Sparkles } from 'lucide-react'

const DISTANCE_RATES = [
  { range: '0-10 miles', rate: 50, time: '15-20 min' },
  { range: '10-25 miles', rate: 100, time: '25-35 min' },
  { range: '25-50 miles', rate: 175, time: '40-60 min' },
  { range: '50-75 miles', rate: 250, time: '60-90 min' },
  { range: '75+ miles', rate: 350, time: '90+ min' },
]

export function MobileServiceTab() {
  const [location, setLocation] = useState('')
  const [showMap, setShowMap] = useState(false)
  const [selectedDistance, setSelectedDistance] = useState<number | null>(null)

  const handleBookMobile = () => {
    setShowMap(true)
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="border-primary/20 overflow-hidden relative">
        <div className="absolute inset-0">
          <Image
            src="/images/27c9543a-31c2-4bf5-b986.jpeg"
            alt="Salon interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/50 to-white/60" />
        </div>
        <CardHeader className="relative z-10">
          <CardTitle className="text-3xl md:text-4xl font-serif text-primary flex items-center gap-3">
            <Navigation className="h-8 w-8" />
            Mobile Service
          </CardTitle>
          <CardDescription className="text-base">
            Premium braiding service at your location - Perfect for high-paying clients who value convenience
          </CardDescription>
          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="secondary" className="text-sm">
              <Star className="h-3 w-3 mr-1 fill-primary text-primary" />
              VIP Service
            </Badge>
            <Badge variant="secondary" className="text-sm">
              <MapPin className="h-3 w-3 mr-1 text-primary" />
              California Only
            </Badge>
          </div>
        </CardHeader>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Location Input & Map */}
        <Card className="transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Your Location
            </CardTitle>
            <CardDescription>
              Enter your address to see availability and pricing
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="location">Address</Label>
              <div className="flex gap-2">
                <Input
                  id="location"
                  placeholder="Enter your California address"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="flex-1"
                />
                <Button 
                  onClick={handleBookMobile}
                  className="bg-primary hover:bg-primary/90"
                >
                  <Navigation className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Interactive Map Placeholder */}
            <div className={`relative h-64 rounded-lg border border-border bg-secondary/20 overflow-hidden transition-all duration-700 ${
              showMap ? 'animate-in zoom-in' : ''
            }`}>
              {showMap ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <div className="relative w-full h-full bg-gradient-to-br from-primary/20 to-transparent">
                      {/* Simulated 3D Map Effect */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-primary/30 rounded-full animate-ping"
                              style={{
                                width: `${(i + 1) * 60}px`,
                                height: `${(i + 1) * 60}px`,
                                animationDelay: `${i * 0.3}s`,
                                animationDuration: '3s',
                              }}
                            />
                          ))}
                          <MapPin className="h-12 w-12 text-primary drop-shadow-lg relative z-10" />
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-card/95 backdrop-blur px-4 py-2 rounded-full">
                        <p className="text-sm font-semibold text-primary flex items-center gap-2">
                          <Sparkles className="h-4 w-4" />
                          Location Confirmed
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <MapPin className="h-12 w-12 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      Enter your address to view map
                    </p>
                  </div>
                </div>
              )}
            </div>

            {showMap && (
              <div className="p-4 bg-primary/10 rounded-lg space-y-2 animate-in slide-in-from-bottom duration-500">
                <div className="flex items-center gap-2">
                  <Navigation className="h-4 w-4 text-primary" />
                  <span className="font-semibold">Service Area: California</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  We're currently serving clients throughout California. Select your distance range to see pricing.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pricing Tiers */}
        <Card className="transition-all duration-300 hover:shadow-xl hover:shadow-primary/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-primary" />
              Distance-Based Pricing
            </CardTitle>
            <CardDescription>
              Service fee based on travel distance (plus braiding service cost)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {DISTANCE_RATES.map((tier, index) => (
              <button
                key={tier.range}
                onClick={() => setSelectedDistance(index)}
                className={`w-full p-4 rounded-lg border-2 transition-all duration-300 text-left ${
                  selectedDistance === index
                    ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20 scale-105'
                    : 'border-border hover:border-primary/50 hover:bg-secondary/50'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="font-semibold text-lg">{tier.range}</div>
                    <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3" />
                      {tier.time}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      +${tier.rate}
                    </div>
                    <div className="text-xs text-muted-foreground">travel fee</div>
                  </div>
                </div>
                {selectedDistance === index && (
                  <Badge className="mt-2 bg-primary text-primary-foreground">
                    Selected
                  </Badge>
                )}
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* VIP Benefits */}
      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
        <CardHeader>
          <CardTitle className="text-2xl font-serif flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            VIP Mobile Service Benefits
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: Star, title: 'Priority Booking', desc: 'Skip the wait' },
              { icon: Sparkles, title: 'Premium Setup', desc: 'Professional mobile station' },
              { icon: Clock, title: 'Flexible Hours', desc: 'Evening & weekend available' },
              { icon: MapPin, title: 'Your Location', desc: 'Home, office, or hotel' },
            ].map((benefit, index) => (
              <div
                key={benefit.title}
                className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-in slide-in-from-bottom"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <benefit.icon className="h-8 w-8 text-primary mb-3" />
                <h4 className="font-semibold mb-1">{benefit.title}</h4>
                <p className="text-sm text-muted-foreground">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Book Now Section */}
      {selectedDistance !== null && showMap && (
        <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-transparent animate-in slide-in-from-bottom duration-700">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="text-xl font-semibold">Ready to Book Mobile Service?</h3>
                <p className="text-muted-foreground">
                  Travel fee: ${DISTANCE_RATES[selectedDistance].rate} + Service cost
                </p>
              </div>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-primary/30"
              >
                Book Mobile Service
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Sign In Prompt */}
      <Card className="border-border bg-card/50">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground mb-4">
            Sign in to save your preferences and view booking history
          </p>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
            Create Account / Sign In
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
