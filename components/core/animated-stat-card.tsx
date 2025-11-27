"use client"

import { motion } from "framer-motion"
import { cardVariants } from "@/lib/animations"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface AnimatedStatCardProps {
  label: string
  value: string
  icon: string
  color: string
  delay?: number
}

export function AnimatedStatCard({ label, value, icon, color, delay = 0 }: AnimatedStatCardProps) {
  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: delay * 0.1 }}
    >
      <Card className="border-border hover:shadow-lg transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between">
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
            <motion.span
              className="text-2xl"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            >
              {icon}
            </motion.span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
