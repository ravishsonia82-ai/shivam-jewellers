import { motion } from 'framer-motion'

/**
 * Shared scroll-reveal wrapper – a soft rise-and-fade used across sections.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 26,
  className = '',
  once = true,
  ...rest
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
