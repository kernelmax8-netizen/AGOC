import { useLayoutEffect, useRef } from 'react'

export default function useReveal() {
  const ref = useRef(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node) return

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (motion.matches) {
      node.classList.add('is-visible')
      return
    }

    const rect = node.getBoundingClientRect()
    const alreadyVisible = rect.top < window.innerHeight * 0.92 && rect.bottom > 0
    if (alreadyVisible) {
      node.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return ref
}
