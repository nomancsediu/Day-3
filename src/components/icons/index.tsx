import type { ReactElement, ReactNode, SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { size?: number }

function Base({ size = 28, children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      {children}
    </svg>
  )
}

export function PythonIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden {...props}>
      <path
        fill="#3776AB"
        d="M63.39 2c-4.22.02-8.25.38-11.8 1.01-10.45 1.85-12.35 5.71-12.35 12.84v9.41h24.69v3.14H29.98c-7.18 0-13.46 4.31-15.43 12.52-2.27 9.4-2.37 15.27 0 25.1 1.76 7.31 5.95 12.52 13.12 12.52h8.49V67.23c0-8.15 7.05-15.34 15.43-15.34h24.66c6.87 0 12.35-5.65 12.35-12.55V15.85c0-6.69-5.65-11.72-12.35-12.84C72.01 2.3 67.61 1.98 63.39 2zM50.04 9.57a4.66 4.66 0 1 1 0 9.32 4.66 4.66 0 0 1 0-9.32z"
      />
      <path
        fill="#FFD43B"
        d="M91.68 28.38v10.97c0 8.5-7.21 15.65-15.43 15.65H51.59c-6.76 0-12.35 5.78-12.35 12.55v23.51c0 6.69 5.82 10.63 12.35 12.55 7.82 2.3 15.31 2.71 24.66 0 6.22-1.8 12.35-5.42 12.35-12.55v-9.41H63.94v-3.14h37.01c7.18 0 9.85-5 12.35-12.52 2.58-7.73 2.47-15.17 0-25.1-1.77-7.14-5.16-12.52-12.35-12.52h-9.27zm-13.87 59.55a4.66 4.66 0 1 1 0 9.32 4.66 4.66 0 0 1 0-9.32z"
      />
    </svg>
  )
}

export function FastApiIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
      <path
        fill="#009688"
        d="M12 .0387C5.3729.0384.0003 5.3931 0 11.9988c-.001 6.6066 5.372 11.9628 12 11.9625 6.628.0003 12.001-5.3559 12-11.9625-.0003-6.6057-5.3729-11.9604-12-11.96m-.829 5.4153h7.55l-7.5805 5.3284h5.1828L5.279 18.5436q2.9466-6.5444 5.892-13.0896"
      />
    </svg>
  )
}

export function PandasIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden {...props}>
      <path fill="#130754" d="M46.236 7.567h13.99v29.047h-13.99Zm0 59.668h13.99V96.28h-13.99Z" />
      <path fill="#FFCA00" d="M46.236 45.092h13.99v13.705h-13.99Z" />
      <path fill="#130754" d="M23.763 31.446h13.989V128h-13.99ZM68.245 91.2h13.99v29.046h-13.99Zm0-59.72h13.99v29.047h-13.99Z" />
      <path fill="#E70488" d="M68.245 69.011h13.99v13.705h-13.99Z" />
      <path fill="#130754" d="M90.248 0h13.99v96.554h-13.99Z" />
    </svg>
  )
}

export function SklearnIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden {...props}>
      <path
        fill="#F89939"
        d="M98.18 88.13c15.63-15.62 18.23-38.36 5.8-50.78-12.43-12.42-35.17-9.82-50.8 5.8-15.63 15.62-11.11 45.48-5.8 50.78 4.29 4.29 35.17 9.82 50.8-5.8Z"
      />
      <path
        fill="#3499CD"
        d="M34.04 65.56c-9.07-9.06-22.27-10.57-29.48-3.37-7.21 7.21-5.7 20.4 3.37 29.46 9.07 9.07 26.4 6.44 29.48 3.37 2.49-2.49 5.71-20.4-3.37-29.46Z"
      />
      <circle cx="72" cy="58" r="10" fill="#fff" opacity="0.9" />
      <circle cx="72" cy="58" r="5.5" fill="#3499CD" />
    </svg>
  )
}

export function TensorFlowIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden {...props}>
      <path
        fill="#FF6F00"
        d="m61.55 128-21.84-12.68V40.55L6.81 59.56l.08-28.32L61.55 0zM66.46 0v128l21.84-12.68V79.31l16.49 9.53-.1-24.63-16.39-9.36v-14.3l32.89 19.01-.08-28.32z"
      />
    </svg>
  )
}

export function PytorchIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden {...props}>
      <path
        fill="#EE4C2C"
        d="M100.1 38.3l-9.2 9.2c15.1 15.1 15.1 39.4 0 54.3-15.1 15.1-39.4 15.1-54.3 0-15.1-15.1-15.1-39.4 0-54.3l24-24 3.4-3.4V2L27.8 38.2C7.7 58.3 7.7 90.8 27.8 111s52.6 20.1 72.4 0c20.1-20.2 20.1-52.5-.1-72.7z"
      />
      <circle fill="#EE4C2C" cx="82.1" cy="29.4" r="6.7" />
    </svg>
  )
}

export function VsCodeIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
      <path
        fill="#007ACC"
        d="M17.15 2.1 9.6 8.2 4.9 4.7 2.5 5.85v12.3l2.4 1.15 4.75-3.5 7.5 6.1L21.5 20V4zM5.7 14.85V9.15l3.05 2.85zm11.45 3.45-5.95-4.85 5.95-4.85z"
      />
    </svg>
  )
}

export function GitIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
      <path
        fill="#F05032"
        d="M23.15 10.6 13.4.85a2.9 2.9 0 0 0-4.1 0L7.47 2.68l2.6 2.6a2.17 2.17 0 0 1 2.74 2.77l2.5 2.5a2.17 2.17 0 1 1-1.3 1.2l-2.34-2.34v6.16a2.17 2.17 0 1 1-1.74-.07V9.3a2.18 2.18 0 0 1-1.18-2.86L4.9 3.85.85 7.9a2.9 2.9 0 0 0 0 4.1l9.75 9.75a2.9 2.9 0 0 0 4.1 0l9.45-9.45a2.9 2.9 0 0 0 0-4.1z"
      />
    </svg>
  )
}

export function GitHubIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...props}>
      <path
        fill="#e6edf3"
        d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.36 1.12 2.94.85.09-.67.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05A9.3 9.3 0 0 1 12 7.1c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.81-4.57 5.07.36.32.68.94.68 1.9v2.81c0 .26.18.59.69.48A10.27 10.27 0 0 0 22 12.26C22 6.58 17.52 2 12 2z"
      />
    </svg>
  )
}

export function GitHubComboIcon({ size = 32 }: IconProps) {
  const s = Math.round(size * 0.7)
  return (
    <span className="icon-combo" style={{ width: size, height: size }}>
      <GitIcon size={s} />
      <GitHubIcon size={s} />
    </span>
  )
}

export function JupyterIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 128 128" aria-hidden {...props}>
      {/* Official Jupyter mark — orbits + moons */}
      <path
        fill="#F37726"
        d="M65.75 25.883c20.098 0 37.652 7.367 46.766 18.265a49.95 49.95 0 00-18.102-24.253 49.27 49.27 0 00-28.672-9.22 49.27 49.27 0 00-28.672 9.22A49.909 49.909 0 0018.97 44.148C28.102 33.27 45.652 25.883 65.75 25.883zm.008 70.907c-20.098 0-37.649-7.364-46.766-18.267a49.95 49.95 0 0018.102 24.254 49.251 49.251 0 0028.676 9.215 49.279 49.279 0 0028.675-9.215 49.917 49.917 0 0018.094-24.254C103.406 89.426 85.855 96.79 65.758 96.79z"
      />
      <path
        fill="#767677"
        d="M109.766 7.281a7.691 7.691 0 01-1.09 4.282 7.583 7.583 0 01-3.262 2.949 7.49 7.49 0 01-4.34.62 7.525 7.525 0 01-3.953-1.913A7.642 7.642 0 0195.137 5a7.606 7.606 0 012.629-3.531 7.509 7.509 0 014.136-1.461 7.51 7.51 0 015.422 1.996 7.627 7.627 0 012.438 5.273z"
      />
      <path
        fill="#989798"
        d="M38.164 117.984a9.671 9.671 0 01-1.371 5.399 9.5 9.5 0 01-9.59 4.504 9.405 9.405 0 01-4.98-2.418 9.671 9.671 0 01-2.809-4.797 9.73 9.73 0 01.313-5.567 9.624 9.624 0 013.328-4.453 9.466 9.466 0 0112.043.688 9.63 9.63 0 013.066 6.648z"
      />
      <path
        fill="#6F7070"
        d="M21.285 23.418a5.53 5.53 0 01-3.14-.816 5.627 5.627 0 01-2.618-5.672 5.612 5.612 0 011.407-2.95 5.593 5.593 0 012.789-1.664 5.46 5.46 0 013.238.184 5.539 5.539 0 012.586 1.969 5.66 5.66 0 01-.399 7.129 5.557 5.557 0 01-3.867 1.82z"
      />
    </svg>
  )
}

export function TerminalIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="2" y="4" width="20" height="16" rx="2.5" stroke="#5eead4" strokeWidth="1.8" fill="#0f172a" />
      <path d="M6 9.5 9.5 12 6 14.5" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M11.5 14.5h5" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
    </Base>
  )
}

export function ExtensionsIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="3" y="3" width="8" height="8" rx="1.5" fill="#60a5fa" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" fill="#34d399" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" fill="#fbbf24" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" fill="#a78bfa" />
    </Base>
  )
}

export function VenvIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path
        d="M7 8.5V7a5 5 0 0 1 10 0v1.5"
        stroke="#a78bfa"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <rect x="4" y="8.5" width="16" height="11.5" rx="2.5" fill="#1e1b4b" stroke="#a78bfa" strokeWidth="1.8" />
      <circle cx="12" cy="14" r="2" fill="#c4b5fd" />
    </Base>
  )
}

export function ServerIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="3" y="4" width="18" height="5" rx="1.5" fill="#38bdf8" />
      <rect x="3" y="10.5" width="18" height="5" rx="1.5" fill="#0ea5e9" />
      <rect x="3" y="17" width="18" height="5" rx="1.5" fill="#0284c7" />
      <circle cx="6.5" cy="6.5" r="0.9" fill="#0f172a" />
      <circle cx="6.5" cy="13" r="0.9" fill="#0f172a" />
      <circle cx="6.5" cy="19.5" r="0.9" fill="#0f172a" />
    </Base>
  )
}

export function ChartIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M4 19V5" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M4 19h16" stroke="#94a3b8" strokeWidth="1.6" strokeLinecap="round" />
      <rect x="7" y="11" width="3" height="6" rx="0.6" fill="#34d399" />
      <rect x="12" y="8" width="3" height="9" rx="0.6" fill="#2dd4bf" />
      <rect x="17" y="5.5" width="3" height="11.5" rx="0.6" fill="#5eead4" />
    </Base>
  )
}

export function MlIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <circle cx="10" cy="14" r="3.4" fill="#f472b6" />
      <circle cx="10" cy="34" r="3.4" fill="#f472b6" />
      <circle cx="24" cy="10" r="3.2" fill="#a78bfa" />
      <circle cx="24" cy="24" r="3.8" fill="#5eead4" />
      <circle cx="24" cy="38" r="3.2" fill="#a78bfa" />
      <circle cx="38" cy="18" r="3.4" fill="#67e8f9" />
      <circle cx="38" cy="30" r="3.4" fill="#67e8f9" />
      <g stroke="#94a3b8" strokeWidth="1.5" opacity="0.7">
        <path d="M13 15.5 21 11.5M13 16.5 21 22.5M13 32.5 21 26M13 33.5 21 36.5" />
        <path d="M27.5 12 35 17M27.5 23 35 19.5M27.5 25 35 28.5M27.5 36.5 35 31.5" />
      </g>
    </svg>
  )
}

export function BrainIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <defs>
        <linearGradient id="dlGlow" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2dd4bf" />
          <stop offset="1" stopColor="#818cf8" />
        </linearGradient>
      </defs>
      <g stroke="url(#dlGlow)" strokeWidth="1.4" opacity="0.55">
        <path d="M10 12 L20 10 M10 12 L20 18 M10 12 L20 26 M10 24 L20 10 M10 24 L20 18 M10 24 L20 26 M10 24 L20 34 M10 36 L20 18 M10 36 L20 26 M10 36 L20 34" />
        <path d="M20 10 L30 14 M20 10 L30 24 M20 10 L30 34 M20 18 L30 14 M20 18 L30 24 M20 18 L30 34 M20 26 L30 14 M20 26 L30 24 M20 26 L30 34 M20 34 L30 14 M20 34 L30 24 M20 34 L30 34" />
        <path d="M30 14 L38 24 M30 24 L38 24 M30 34 L38 24" />
      </g>
      <circle cx="10" cy="12" r="3.2" fill="#2dd4bf" />
      <circle cx="10" cy="24" r="3.2" fill="#2dd4bf" />
      <circle cx="10" cy="36" r="3.2" fill="#2dd4bf" />
      <circle cx="20" cy="10" r="3" fill="#67e8f9" />
      <circle cx="20" cy="18" r="3" fill="#67e8f9" />
      <circle cx="20" cy="26" r="3" fill="#67e8f9" />
      <circle cx="20" cy="34" r="3" fill="#67e8f9" />
      <circle cx="30" cy="14" r="3.1" fill="#a78bfa" />
      <circle cx="30" cy="24" r="3.1" fill="#a78bfa" />
      <circle cx="30" cy="34" r="3.1" fill="#a78bfa" />
      <circle cx="38" cy="24" r="3.6" fill="#818cf8" stroke="#c4b5fd" strokeWidth="1.2" />
    </svg>
  )
}

export function GenAIIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <circle cx="24" cy="24" r="9" fill="#0f172a" stroke="#5eead4" strokeWidth="2.2" />
      <circle cx="24" cy="24" r="3.5" fill="#5eead4" />
      <path
        d="M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4.2 4.2M32.8 32.8 37 37M11 37l4.2-4.2M32.8 15.2 37 11"
        stroke="#a78bfa"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function AgentIcon({ size = 32, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden {...props}>
      <rect x="14" y="12" width="20" height="18" rx="4" fill="#0f172a" stroke="#5eead4" strokeWidth="2" />
      <circle cx="20" cy="20" r="2.2" fill="#5eead4" />
      <circle cx="28" cy="20" r="2.2" fill="#5eead4" />
      <path d="M20 26h8" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 8v4M18 34v4M30 34v4" stroke="#a78bfa" strokeWidth="2" strokeLinecap="round" />
      <circle cx="10" cy="22" r="3" fill="#818cf8" />
      <circle cx="38" cy="22" r="3" fill="#818cf8" />
      <path d="M13 22h1M34 22h1" stroke="#c4b5fd" strokeWidth="2" />
      <path d="M8 16 10 20M8 28 10 24M40 16 38 20M40 28 38 24" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function CalendarIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2.5" fill="#1e293b" stroke="#5eead4" strokeWidth="1.7" />
      <path d="M3 10h18" stroke="#5eead4" strokeWidth="1.7" />
      <path d="M8 3.5v4M16 3.5v4" stroke="#94a3b8" strokeWidth="1.7" strokeLinecap="round" />
      <rect x="7" y="13" width="3" height="3" rx="0.5" fill="#5eead4" />
    </Base>
  )
}

export function ClockIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="9" fill="#0f172a" stroke="#5eead4" strokeWidth="1.8" />
      <path d="M12 7v5.5l3.5 2" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  )
}

export function RocketIcon({ size = 32, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path
        d="M12 3c3.5 2 5.5 5.5 5.5 9.5 0 1.2-.2 2.3-.5 3.3l-5 5-5-5c-.3-1-.5-2.1-.5-3.3C6.5 8.5 8.5 5 12 3z"
        fill="#5eead4"
        stroke="#0f766e"
        strokeWidth="1.2"
      />
      <circle cx="12" cy="11" r="1.8" fill="#0f172a" />
      <path d="M7.5 15.5 5 19M16.5 15.5 19 19" stroke="#f97316" strokeWidth="1.6" strokeLinecap="round" />
    </Base>
  )
}

export function DownloadIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M12 4v10" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m8 10 4 4 4-4" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 18h14" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" />
    </Base>
  )
}

export function CheckIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="3" stroke="#5eead4" strokeWidth="1.7" fill="#0f172a" />
      <path d="m7.5 12 3 3 6-6.5" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  )
}

export function GlobeIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="9" stroke="#5eead4" strokeWidth="1.7" />
      <path d="M3 12h18M12 3c2.5 2.8 3.8 5.8 3.8 9S14.5 18.2 12 21C9.5 18.2 8.2 15.2 8.2 12S9.5 5.8 12 3z" stroke="#94a3b8" strokeWidth="1.4" />
    </Base>
  )
}

export function FolderIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v7A2.5 2.5 0 0 1 18.5 19h-13A2.5 2.5 0 0 1 3 16.5v-9z" fill="#1e293b" stroke="#60a5fa" strokeWidth="1.6" />
    </Base>
  )
}

export function UserIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="8" r="3.5" stroke="#a78bfa" strokeWidth="1.7" />
      <path d="M5 19c1.5-3.2 3.8-4.8 7-4.8s5.5 1.6 7 4.8" stroke="#a78bfa" strokeWidth="1.7" strokeLinecap="round" />
    </Base>
  )
}

export function SettingsIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="3" stroke="#fbbf24" strokeWidth="1.7" />
      <path
        d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6"
        stroke="#fbbf24"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Base>
  )
}

export function WarningIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M12 4 21 19H3L12 4z" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 10v4" stroke="#fecaca" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="16.2" r="0.9" fill="#fecaca" />
    </Base>
  )
}

export function SuccessIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="9" fill="#064e3b" stroke="#34d399" strokeWidth="1.7" />
      <path d="m8 12.5 2.8 2.8L16.5 9" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </Base>
  )
}

export function LockIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="5" y="10" width="14" height="10" rx="2" fill="#0f172a" stroke="#5eead4" strokeWidth="1.7" />
      <path d="M8 10V7.5a4 4 0 0 1 8 0V10" stroke="#5eead4" strokeWidth="1.7" strokeLinecap="round" />
    </Base>
  )
}

export function PlugIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M9 3v5M15 3v5" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M7 8h10v4.5a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5V8z" fill="#0f172a" stroke="#5eead4" strokeWidth="1.7" />
      <path d="M12 17.5V21" stroke="#5eead4" strokeWidth="1.8" strokeLinecap="round" />
    </Base>
  )
}

export function TargetIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="8.5" stroke="#fb923c" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="5" stroke="#fb923c" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.8" fill="#fb923c" />
    </Base>
  )
}

export function CrossIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="9" fill="#7f1d1d" stroke="#f87171" strokeWidth="1.5" />
      <path d="m8.5 8.5 7 7M15.5 8.5l-7 7" stroke="#fecaca" strokeWidth="1.8" strokeLinecap="round" />
    </Base>
  )
}

export function FileIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.5" />
      <path d="M14 3v5h5" stroke="#94a3b8" strokeWidth="1.5" />
    </Base>
  )
}

export function NavIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <circle cx="12" cy="12" r="9" stroke="#fbbf24" strokeWidth="1.6" />
      <path d="m12 5 2.5 7H9.5L12 5zM12 19V12" stroke="#fbbf24" strokeWidth="1.5" strokeLinejoin="round" />
    </Base>
  )
}

export function FireIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path
        d="M12 3c2 3 1 5 1 5s2-1 3.5 1.5S18 14 15.5 17 12 21 12 21s-1-.8-3.5-4S6 9.5 7.5 7 12 3 12 3z"
        fill="#f97316"
        stroke="#ea580c"
        strokeWidth="1.2"
      />
    </Base>
  )
}

export function CartIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path d="M3 5h2l2.2 10.5h10.3L20 8H7" stroke="#60a5fa" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="10" cy="19" r="1.4" fill="#60a5fa" />
      <circle cx="16.5" cy="19" r="1.4" fill="#60a5fa" />
    </Base>
  )
}

export function WindowsIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <path fill="#00A4EF" d="M3 5.5 11 4.4v7.1H3V5.5zm8.5-.1 9.5-1.4v8.5h-9.5V5.4zM3 13.5h8v7.1L3 19.5v-6zm8.5 0h9.5v8.5l-9.5-1.4v-7.1z" />
    </Base>
  )
}

export function SubscribeIcon({ size = 22, ...props }: IconProps) {
  return (
    <Base size={size} {...props}>
      <rect x="3" y="6" width="18" height="12" rx="3" fill="#fff" />
      <path d="M10 9.5v5l4.5-2.5L10 9.5z" fill="#ff0000" />
    </Base>
  )
}

export type IconKey =
  | 'python'
  | 'vscode'
  | 'git'
  | 'github'
  | 'gitcombo'
  | 'jupyter'
  | 'terminal'
  | 'extensions'
  | 'venv'
  | 'server'
  | 'fastapi'
  | 'chart'
  | 'pandas'
  | 'ml'
  | 'sklearn'
  | 'brain'
  | 'genai'
  | 'agent'
  | 'tensorflow'
  | 'pytorch'
  | 'calendar'
  | 'clock'
  | 'rocket'
  | 'download'
  | 'check'
  | 'globe'
  | 'folder'
  | 'user'
  | 'settings'
  | 'warning'
  | 'success'
  | 'lock'
  | 'plug'
  | 'target'
  | 'cross'
  | 'file'
  | 'nav'
  | 'fire'
  | 'cart'
  | 'windows'
  | 'subscribe'

const ICONS: Record<IconKey, (p: IconProps) => ReactElement> = {
  python: PythonIcon,
  vscode: VsCodeIcon,
  git: GitIcon,
  github: GitHubIcon,
  gitcombo: GitHubComboIcon,
  jupyter: JupyterIcon,
  terminal: TerminalIcon,
  extensions: ExtensionsIcon,
  venv: VenvIcon,
  server: ServerIcon,
  fastapi: FastApiIcon,
  chart: ChartIcon,
  pandas: PandasIcon,
  ml: MlIcon,
  sklearn: SklearnIcon,
  brain: BrainIcon,
  genai: GenAIIcon,
  agent: AgentIcon,
  tensorflow: TensorFlowIcon,
  pytorch: PytorchIcon,
  calendar: CalendarIcon,
  clock: ClockIcon,
  rocket: RocketIcon,
  download: DownloadIcon,
  check: CheckIcon,
  globe: GlobeIcon,
  folder: FolderIcon,
  user: UserIcon,
  settings: SettingsIcon,
  warning: WarningIcon,
  success: SuccessIcon,
  lock: LockIcon,
  plug: PlugIcon,
  target: TargetIcon,
  cross: CrossIcon,
  file: FileIcon,
  nav: NavIcon,
  fire: FireIcon,
  cart: CartIcon,
  windows: WindowsIcon,
  subscribe: SubscribeIcon,
}

export function Icon({ name, size = 28, className }: { name: IconKey; size?: number; className?: string }) {
  const Comp = ICONS[name]
  return (
    <span className={`svg-icon ${className ?? ''}`} style={{ width: size, height: size }}>
      <Comp size={size} />
    </span>
  )
}
