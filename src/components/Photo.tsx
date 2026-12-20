import { useState } from 'react'
import { asset } from '../lib/asset'

/** Real photo when the file exists in /public; otherwise a branded botanical tile. */
export function Photo({ src, alt, label, className = '', eager = false }: {
  src: string; alt: string; label?: string; className?: string; eager?: boolean
}) {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className={`photo photo--fallback ${className}`} role="img" aria-label={alt}>
        <svg viewBox="0 0 200 200" aria-hidden="true" className="photo__leaf">
          <path d="M30 170C30 80 90 30 180 30 180 120 120 175 40 175M30 170C60 120 95 90 140 70" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        {label && <span className="photo__label">{label}</span>}
      </div>
    )
  }
  return (
    <img className={`photo ${className}`} src={asset(src)} alt={alt} loading={eager ? 'eager' : 'lazy'}
      decoding="async" onError={() => setFailed(true)} />
  )
}
