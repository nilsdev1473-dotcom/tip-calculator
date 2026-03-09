'use client'

import { motion, HTMLMotionProps } from 'framer-motion'

interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode
  className?: string
}

export function Card({ children, className = '', ...props }: CardProps) {
  return (
    <motion.div
      className={`bg-white rounded-3xl shadow-sm p-6 ${className}`}
      style={{ boxShadow: 'var(--shadow)' }}
      {...props}
    >
      {children}
    </motion.div>
  )
}
