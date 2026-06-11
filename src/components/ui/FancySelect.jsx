import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'

function FancySelect({ value, onChange, options, placeholder, className = '' }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const selected = options.find((option) => option.value === value)

  return (
    <div ref={rootRef} className={`fancy-select ${className}`}>
      <button type="button" className={`fancy-select-trigger ${open ? 'open' : ''}`} onClick={() => setOpen((prev) => !prev)}>
        <span>{selected?.label || placeholder}</span>
        <ChevronDown size={20} className={`fancy-select-arrow transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="fancy-select-menu">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`fancy-select-option ${option.value === value ? 'active' : ''}`}
              onClick={() => {
                onChange(option.value)
                setOpen(false)
              }}
            >
              <span>{option.label}</span>
              {option.value === value && <span className="fancy-select-check">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default FancySelect
