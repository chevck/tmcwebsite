import { Link } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'framer-motion'

// motion.a/motion.button/motion.create(Link) must all be created once at
// module scope, not per-render — react-hooks/static-components (and React
// itself) needs a JSX tag to be a stable reference. Creating one inside the
// component body, even memoized or cached, mints a new component identity
// on the relevant render and forces React to unmount/remount the element
// (losing the drag spring's state).
const MOTION_TAGS = {
  a: motion.a,
  button: motion.button,
  link: motion.create(Link),
}

function useMagneticPointer(strength) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 })

  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    const relX = event.clientX - rect.left - rect.width / 2
    const relY = event.clientY - rect.top - rect.height / 2
    x.set((relX / rect.width) * strength)
    y.set((relY / rect.height) * strength)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return { springX, springY, handleMove, handleLeave }
}

// Buttons pull slightly toward the cursor. Position is driven entirely by
// Framer Motion's motion values (never React state) so the pointer-move
// loop stays off the render cycle and stays smooth on mobile-class CPUs.
//
// `as` picks the rendered tag: 'a' (default) or 'button' for plain HTML,
// 'link' for a client-side React Router navigation.
export default function MagneticButton({
  as = 'a',
  className = '',
  children,
  strength = 12,
  ...rest
}) {
  const { springX, springY, handleMove, handleLeave } = useMagneticPointer(strength)
  const MotionTag = MOTION_TAGS[as] ?? MOTION_TAGS.a

  return (
    <MotionTag
      className={className}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={{ scale: 0.97 }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
