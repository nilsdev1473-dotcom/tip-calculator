# Tip Calculator Design System

## Creative Vision
"Native iOS meets Arc browser — clean, spacious, playful."

## Typography
- Primary: Plus Jakarta Sans (Google Fonts)
- Weights: 400, 500, 600, 700, 800
- Scale: hero (4xl/5xl), title (2xl), body (base), caption (sm)

## Colors (CSS Variables)
- --bg: #F5F5F4 (warm off-white)
- --surface: #FFFFFF (card backgrounds)
- --surface-2: #F0F0EF (secondary surfaces)
- --accent: #3B5BDB (Arc-inspired blue-violet)
- --accent-light: #EEF2FF (tint)
- --text-primary: #1A1A2E (deep navy)
- --text-secondary: #6B7280
- --text-tertiary: #9CA3AF
- --border: #E5E7EB
- --shadow: 0 2px 16px rgba(0,0,0,0.06)

## Components
- Card: rounded-3xl, bg-white, shadow-sm, p-6
- Button preset: rounded-full, h-11, font-semibold
- Slider: custom thumb, accent-colored fill track
- Stepper: circular ± buttons, large count display
- Results card: sticky bottom, rounded-t-3xl, larger shadow

## Animations
- Spring: { type: "spring", stiffness: 400, damping: 30 }
- Page load stagger: 0.08s delay between cards
- Number change: spring scale 1→1.05→1 + color flash
- Button press: scale 0.95 on tap
- Slider: smooth transition on preset select
