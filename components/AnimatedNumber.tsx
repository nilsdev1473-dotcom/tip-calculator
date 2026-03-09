'use client'

import { useEffect } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'

interface AnimatedNumberProps {
  value: number
  prefix?: string
  decimals?: number
  className?: string
}

export function AnimatedNumber({ value, prefix = '$', decimals = 2, className }: AnimatedNumberProps) {
  const spring = useSpring(value, { stiffness: 200, damping: 25 })
  const display = useTransform(spring, (v) =>
    `${prefix}${v.toFixed(decimals)}`
  )

  useEffect(() => {
    spring.set(value)
  }, [spring, value])

  return (
    <motion.span className={className}>
      {display}
    </motion.span>
  )
}
