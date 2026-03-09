'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { Card } from '@/components/Card'
import { PresetButton } from '@/components/PresetButton'
import { Stepper } from '@/components/Stepper'
import { AnimatedNumber } from '@/components/AnimatedNumber'

const TIP_PRESETS = [
  { label: '15%', value: 15 },
  { label: '18%', value: 18 },
  { label: '20%', value: 20 },
  { label: 'Custom', value: -1 },
]

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
}

const staggerItem = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 300, damping: 28 } },
}

export default function Home() {
  const [bill, setBill] = useState('')
  const [tipPercent, setTipPercent] = useState(18)
  const [selectedPreset, setSelectedPreset] = useState(18)
  const [people, setPeople] = useState(2)
  const [customTip, setCustomTip] = useState('')
  const [isCustom, setIsCustom] = useState(false)
  const billInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    billInputRef.current?.focus()
  }, [])

  const billNum = parseFloat(bill) || 0
  const tipAmount = billNum * (tipPercent / 100)
  const total = billNum + tipAmount
  const perPerson = people > 0 ? total / people : 0

  const handlePresetClick = useCallback((value: number) => {
    if (value === -1) {
      setIsCustom(true)
      setSelectedPreset(-1)
    } else {
      setIsCustom(false)
      setSelectedPreset(value)
      setTipPercent(value)
      setCustomTip('')
    }
  }, [])

  const handleSlider = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value)
    setTipPercent(val)
    setIsCustom(true)
    setSelectedPreset(-1)
    setCustomTip(String(val))
  }, [])

  const handleCustomTip = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9.]/g, '')
    setCustomTip(raw)
    const num = parseFloat(raw)
    if (!isNaN(num) && num >= 0 && num <= 100) {
      setTipPercent(num)
    }
  }, [])

  const handleBill = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9.]/g, '')
    // prevent multiple dots
    const parts = raw.split('.')
    if (parts.length > 2) return
    setBill(raw)
  }, [])

  const reset = useCallback(() => {
    setBill('')
    setTipPercent(18)
    setSelectedPreset(18)
    setPeople(2)
    setCustomTip('')
    setIsCustom(false)
    setTimeout(() => billInputRef.current?.focus(), 100)
  }, [])

  // Slider fill percentage
  const sliderFill = `linear-gradient(to right, var(--accent) 0%, var(--accent) ${tipPercent * 2}%, var(--surface-2) ${tipPercent * 2}%, var(--surface-2) 100%)`

  return (
    <main className="min-h-screen pb-64" style={{ background: 'var(--bg)' }}>
      <div className="max-w-md mx-auto px-4 pt-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 28 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              TipCalc
            </h1>
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-tertiary)' }}>
              Split it perfectly
            </p>
          </div>
          <motion.button
            onClick={reset}
            whileTap={{ scale: 0.88, rotate: -45 }}
            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ background: 'var(--surface)' }}
          >
            <RotateCcw size={16} color="var(--text-secondary)" strokeWidth={2.2} />
          </motion.button>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="show"
          className="flex flex-col gap-4"
        >
          {/* Bill Input Card */}
          <motion.div variants={staggerItem}>
            <Card>
              <label className="text-xs font-semibold uppercase tracking-wider mb-3 block" style={{ color: 'var(--text-tertiary)' }}>
                Bill Amount
              </label>
              <div className="flex items-center gap-2">
                <span className="text-4xl font-extrabold" style={{ color: 'var(--text-tertiary)' }}>$</span>
                <input
                  ref={billInputRef}
                  type="text"
                  inputMode="decimal"
                  value={bill}
                  onChange={handleBill}
                  placeholder="0.00"
                  className="flex-1 text-4xl font-extrabold bg-transparent outline-none placeholder:text-[var(--border)]"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>
            </Card>
          </motion.div>

          {/* Tip Card */}
          <motion.div variants={staggerItem}>
            <Card>
              <label className="text-xs font-semibold uppercase tracking-wider mb-4 block" style={{ color: 'var(--text-tertiary)' }}>
                Tip
              </label>

              {/* Preset buttons */}
              <div className="flex gap-2 flex-wrap mb-5">
                {TIP_PRESETS.map((preset) => (
                  <PresetButton
                    key={preset.label}
                    label={preset.label}
                    isSelected={
                      preset.value === -1 ? isCustom : selectedPreset === preset.value && !isCustom
                    }
                    onClick={() => handlePresetClick(preset.value)}
                  />
                ))}
              </div>

              {/* Custom input */}
              <AnimatePresence>
                {isCustom && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="overflow-hidden mb-5"
                  >
                    <div className="flex items-center gap-2 rounded-2xl px-4 py-3" style={{ background: 'var(--accent-light)' }}>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={customTip}
                        onChange={handleCustomTip}
                        placeholder="0"
                        className="flex-1 text-xl font-bold bg-transparent outline-none placeholder:text-[var(--text-tertiary)]"
                        style={{ color: 'var(--accent)' }}
                      />
                      <span className="text-xl font-bold" style={{ color: 'var(--accent)' }}>%</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Slider */}
              <div className="relative">
                <input
                  type="range"
                  min={1}
                  max={50}
                  value={tipPercent}
                  onChange={handleSlider}
                  style={{ background: sliderFill }}
                />
              </div>
              <div className="flex justify-between mt-2">
                <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>1%</span>
                <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>{Math.round(tipPercent)}%</span>
                <span className="text-xs font-medium" style={{ color: 'var(--text-tertiary)' }}>50%</span>
              </div>
            </Card>
          </motion.div>

          {/* Split Card */}
          <motion.div variants={staggerItem}>
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider block" style={{ color: 'var(--text-tertiary)' }}>
                    Split Between
                  </label>
                  <p className="text-sm font-medium mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {people === 1 ? '1 person' : `${people} people`}
                  </p>
                </div>
                <Stepper value={people} onChange={setPeople} />
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>

      {/* Results sticky card */}
      <div className="fixed bottom-0 left-0 right-0 z-10">
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 280, damping: 30, delay: 0.35 }}
          className="max-w-md mx-auto"
        >
          <div
            className="rounded-t-3xl px-6 pt-6 pb-8"
            style={{
              background: 'var(--text-primary)',
              boxShadow: '0 -4px 40px rgba(26,26,46,0.18)',
            }}
          >
            {/* Per person — hero */}
            <div className="text-center mb-6">
              <p className="text-xs font-semibold uppercase tracking-wider mb-2 opacity-50 text-white">
                Per Person
              </p>
              <AnimatedNumber
                value={perPerson}
                prefix="$"
                decimals={2}
                className="text-5xl font-extrabold text-white"
              />
            </div>

            {/* Tip + Total row */}
            <div className="flex gap-4">
              <div className="flex-1 rounded-2xl px-4 py-3 text-center" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-50 text-white">Tip</p>
                <AnimatedNumber
                  value={tipAmount}
                  prefix="$"
                  decimals={2}
                  className="text-xl font-bold text-white"
                />
              </div>
              <div className="flex-1 rounded-2xl px-4 py-3 text-center" style={{ background: 'rgba(255,255,255,0.08)' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1 opacity-50 text-white">Total</p>
                <AnimatedNumber
                  value={total}
                  prefix="$"
                  decimals={2}
                  className="text-xl font-bold text-white"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  )
}
