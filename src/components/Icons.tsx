type IconProps = { className?: string; title?: string }

export function IconHome({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function IconWeek({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <rect x="3" y="5" width="18" height="16" rx="3" fill="currentColor" opacity="0.2" />
      <path
        d="M7 3v4M17 3v4M3 9h18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="8" cy="14" r="1.5" fill="currentColor" />
      <circle cx="12" cy="14" r="1.5" fill="currentColor" />
      <circle cx="16" cy="14" r="1.5" fill="currentColor" />
    </svg>
  )
}

export function IconProjects({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <path
        d="M12 3 14.4 8.6 20.5 9.3 15.9 13.4 17.2 19.4 12 16.4 6.8 19.4 8.1 13.4 3.5 9.3 9.6 8.6 12 3Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function IconProgress({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="2.5" opacity="0.25" />
      <path
        d="M12 4a8 8 0 0 1 8 8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3" fill="currentColor" />
    </svg>
  )
}

export function IconLibrary({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <path d="M5 4h5v16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z" fill="currentColor" />
      <path
        d="M11 4h8l-2 8 2 8h-8V4Z"
        fill="currentColor"
        opacity="0.55"
      />
    </svg>
  )
}

export function IconSettings({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <circle cx="12" cy="12" r="3.2" fill="currentColor" />
      <path
        d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function IconFocus({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <circle cx="12" cy="12" r="7" fill="currentColor" opacity="0.2" />
      <circle cx="12" cy="12" r="3.5" fill="currentColor" />
    </svg>
  )
}

export function IconPlay({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <circle cx="12" cy="12" r="9" fill="currentColor" opacity="0.18" />
      <path d="M10 8.5v7l6-3.5-6-3.5Z" fill="currentColor" />
    </svg>
  )
}

export function IconRoutine({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <path
        d="M7 8h10v11a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V8Z"
        fill="currentColor"
        opacity="0.25"
      />
      <path
        d="M9 8V6a3 3 0 0 1 6 0v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M7 12h10" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function IconMicro({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <path
        d="M12 5c.8 3 3 5.2 6 6-3 .8-5.2 3-6 6-.8-3-3-5.2-6-6 3-.8 5.2-3 6-6Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function IconSpark({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden fill="none">
      <path
        d="M12 2.5 13.8 9 20.5 10.5 13.8 12 12 18.5 10.2 12 3.5 10.5 10.2 9 12 2.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

export function IconMascot({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden fill="none">
      <circle cx="32" cy="32" r="30" fill="#FFE07A" />
      <circle cx="22" cy="28" r="4" fill="#1F2A44" />
      <circle cx="42" cy="28" r="4" fill="#1F2A44" />
      <path
        d="M22 40c3.5 4 8 6 10 6s6.5-2 10-6"
        stroke="#1F2A44"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="18" cy="34" r="3" fill="#FF8A5B" opacity="0.7" />
      <circle cx="46" cy="34" r="3" fill="#FF8A5B" opacity="0.7" />
    </svg>
  )
}
