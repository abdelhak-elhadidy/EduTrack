"use client"

import { motion } from "framer-motion"
import { cardVariants } from "@/lib/animations"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { ReactNode } from "react"

interface AnimatedCardProps {
  title?: string
  children: ReactNode
  className?: string
  delay?: number
}

export function AnimatedCard({ title, children, className = "", delay = 0 }: AnimatedCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: delay * 0.1 }}
    >
      <Card className={`border-border ${className}`}>
        {title && (
          <CardHeader>
            <CardTitle className="text-foreground">{title}</CardTitle>
          </CardHeader>
        )}
        <CardContent>{children}</CardContent>
      </Card>
    </motion.div>
  )
}
