import { useState, useEffect } from 'react'

export function useFitScale(width: number, height: number, topOffset = 80, bottomOffset = 40) {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const compute = () => {
      const availH = window.innerHeight - topOffset - bottomOffset
      const availW = window.innerWidth - 80
      setScale(Math.min(1, availH / height, availW / width))
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [width, height, topOffset, bottomOffset])
  return scale
}
