"use client"

import { motion } from "framer-motion"

interface AnimatedProgressBarProps {
  progress: number
  label?: string
  showPercentage?: boolean
  color?: string
}

export function AnimatedProgressBar({
  progress,
  label,
  showPercentage = true,
  color = "bg-primary",
}: AnimatedProgressBarProps) {
  return (
    <div className="space-y-2">
      {label && <p className="text-sm text-muted-foreground">{label}</p>}
      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
        <motion.div
          className={`${color} h-full`}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{ originX: 0 }}
        >
          <div style={{ width: `${progress}%` }} />
        </motion.div>
      </div>
      {showPercentage && (
        <motion.p
          className="text-xs text-muted-foreground"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          {Math.round(progress)}% Complete
        </motion.p>
      )}
    </div>
  )
}
