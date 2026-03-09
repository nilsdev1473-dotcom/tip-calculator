'use client'

import { motion } from 'framer-motion'

interface PresetButtonProps {
  label: string
  isSelected: boolean
  onClick: () => void
}

export function PresetButton({ label, isSelected, onClick }: PresetButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      className={`h-11 px-5 rounded-full text-sm font-semibold transition-colors duration-150 ${
        isSelected
          ? 'text-white'
          : 'text-[var(--text-secondary)] bg-[var(--surface-2)] hover:bg-[var(--border)]'
      }`}
      style={
        isSelected
          ? { background: 'var(--accent)' }
          : {}
      }
    >
      {label}
    </motion.button>
  )
}
