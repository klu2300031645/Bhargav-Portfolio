import { Monitor, Moon, Sun } from 'lucide-react'

const options = [
  { value: 'system', label: 'System', Icon: Monitor },
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
]

function ThemeToggle({ theme, onThemeChange, compact = false }) {
  return (
    <div className={`theme-toggle${compact ? ' theme-toggle-compact' : ''}`} role="group" aria-label="Color theme">
      {options.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          className={theme === value ? 'theme-option is-selected' : 'theme-option'}
          aria-label={`${label} theme`}
          aria-pressed={theme === value}
          title={label}
          onClick={() => onThemeChange(value)}
        >
          <Icon size={15} />
          {!compact && <span>{label}</span>}
        </button>
      ))}
    </div>
  )
}

export default ThemeToggle
