'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface DisclaimerScreenProps {
  onEnter: () => void
  isTransitioning: boolean
}

export function DisclaimerScreen({ onEnter, isTransitioning }: DisclaimerScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isTransitioning ? 0 : 1, scale: isTransitioning ? 0.95 : 1 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background p-6"
    >
      {/* Background haircut session image */}
      <div className="absolute inset-0 opacity-30">
        <Image
          src="/images/41663c23-3550-47b1-ad60.jpeg"
          alt="Luxury salon service"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
      </div>

      <div className="relative max-w-2xl w-full z-10">

        {/* Content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="relative z-10 text-center space-y-8"
        >
          {/* Logo */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex justify-center"
          >
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-primary/40 shadow-[0_0_30px_rgba(166,120,60,0.3)]">
              <Image
                src="/images/logo-black-bg.jpeg"
                alt="SlayedbyNy Logo"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Disclaimer Text */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="space-y-6 bg-black/60 backdrop-blur-md border border-primary/20 rounded-2xl p-8"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary tracking-tight">
              IMPORTANT NOTICE
            </h1>
            
            <div className="space-y-4 text-foreground/90 text-base md:text-lg leading-relaxed">
              <p className="font-semibold text-primary text-xl">
                THIS IS A DEMO APPLICATION
              </p>
              
              <p className="text-pretty">
                All images used in this application are intellectual property rightfully owned by 
                <span className="font-semibold text-primary"> Internet Kartel</span>. We take copyright infringement 
                very seriously and will take action every time.
              </p>
              
              <p className="text-pretty">
                Everything is <span className="text-primary font-semibold">rebranded and tailored to you</span>. 
                This is just a quick layout demo showing what the app could look like. 
                Everything is <span className="text-primary">changeable, customizable, and will be tailored to your liking</span>.
              </p>
            </div>
          </motion.div>

          {/* Enter Button */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <Button
              onClick={onEnter}
              size="lg"
              className="text-lg px-12 py-6 font-semibold tracking-wider hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(255,215,0,0.3)] hover:shadow-[0_0_40px_rgba(255,215,0,0.5)]"
            >
              ENTER SITE NOW
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
