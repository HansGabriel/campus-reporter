import { MessageSquareWarning } from 'lucide-react'

type Props = {
  offline: boolean
  onOfflineChange: (offline: boolean) => void
}

export function TopBar({ offline, onOfflineChange }: Props) {
  return (
    <header className="topbar">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true">
          <MessageSquareWarning size={18} strokeWidth={2} />
        </span>
        <span className="brand-name">Campus Reporter</span>
        <span className="brand-meta">Central Philippine University</span>
      </div>

      <label className="switch">
        <input
          type="checkbox"
          role="switch"
          checked={offline}
          onChange={(event) => onOfflineChange(event.target.checked)}
        />
        <span className="switch-track" aria-hidden="true">
          <span className="switch-thumb" />
        </span>
        Pretend the AI is offline
      </label>
    </header>
  )
}
