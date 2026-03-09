'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'

interface StepperProps {
  value: number
  min?: number
  max?: number
  onChange: (v: number) => void
}

export function Stepper({ value, min = 1, max = 20, onChange }: StepperProps) {
  const decrement = () => { if (value > min) onChange(value - 1) }
  const increment = () => { if (value < max) onChange(value + 1) }

  return (
    <div className="flex items-center gap-4">
      <motion.button
        onClick={decrement}
        whileTap={{ scale: 0.88 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        disabled={value <= min}
        className="w-11 h-11 rounded-full flex items-center justify-center disabled:opacity-30 transition-opacity"
        style={{ background: 'var(--surface-2)' }}
      >
        <Minus size={18} color="var(--text-primary)" strokeWidth={2.5} />
      </motion.button>

      <div className="w-10 text-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={value}
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 16, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            className="block text-2xl font-bold"
            style={{ color: 'var(--text-primary)' }}
          >
            {value}
          </motion.span>
        </AnimatePresence>
      </div>

      <motion.button
        onClick={increment}
        whileTap={{ scale: 0.88 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        disabled={value >= max}
        className="w-11 h-11 rounded-full flex items-center justify-center disabled:opacity-30 transition-opacity"
        style={{ background: 'var(--accent-light)' }}
      >
        <Plus size={18} color="var(--accent)" strokeWidth={2.5} />
      </motion.button>
    </div>
  )
}
