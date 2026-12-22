import { sections } from '@/config/paths'

export function Header() {
  return <header><div className="wrap row">
    <div className="brand">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#08776b"/>
        <path d="M6 17h5l3-9 4 16 3-9h5" stroke="white" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>Relay <span>Operations</span>
    </div>
    <a href={'#' + sections.quality}>Data quality <span aria-hidden="true">↘</span></a>
  </div></header>
}
