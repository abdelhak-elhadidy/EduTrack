"use client"

import type React from "react"

import { motion } from "framer-motion"

interface AnimatedBadgeProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function AnimatedBadge({ children, className = "", delay = 0 }: AnimatedBadgeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      viewport={{ once: true }}
      transition={{ delay: delay * 0.05, duration: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
