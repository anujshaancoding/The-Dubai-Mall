/**
 * SocialBar — social platform links, pinned bottom-centre on every non-video
 * page (deck sections + module slides). Sits between the nav dots (left) and the
 * prev/next controls (right). Swap the hrefs for the property's real handles.
 */
import type { ReactNode } from 'react'
import { z } from '@/design/tokens'

const socials: { name: string; href: string; icon: ReactNode }[] = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/thedubaimall/',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[18px] w-[18px]" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Pinterest',
    href: 'https://www.pinterest.com/thedubaimall/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden>
        <path d="M12 2a10 10 0 0 0-3.64 19.32c-.05-.8-.1-2.04.02-2.92l1.16-4.92s-.3-.6-.3-1.47c0-1.38.8-2.4 1.8-2.4.85 0 1.26.64 1.26 1.4 0 .85-.55 2.13-.83 3.32-.24.99.5 1.8 1.47 1.8 1.76 0 2.95-2.27 2.95-4.95 0-2.04-1.37-3.57-3.87-3.57a4.4 4.4 0 0 0-4.59 4.44c0 .82.25 1.4.62 1.84.18.21.2.3.14.54l-.2.8c-.07.25-.27.34-.5.25-1.4-.57-2.06-2.1-2.06-3.84 0-2.86 2.4-6.28 7.2-6.28 3.85 0 6.39 2.79 6.39 5.78 0 3.95-2.2 6.9-5.44 6.9-1.09 0-2.11-.59-2.46-1.26l-.67 2.64c-.24.9-.72 1.81-1.15 2.52A10 10 0 1 0 12 2Z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/emaar/',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]" aria-hidden>
        <path d="M4.98 3.5a2.5 2.5 0 1 1-.02 5 2.5 2.5 0 0 1 .02-5ZM3 9h4v12H3V9Zm6 0h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.3c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8V21H9V9Z" />
      </svg>
    ),
  },
]

export function SocialBar() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 flex justify-center py-5"
      style={{ zIndex: z.nav }}
    >
      <div className="pointer-events-auto flex items-center gap-5">
        {socials.map((s) => (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            className="text-muted transition-colors duration-300 hover:text-gold"
          >
            {s.icon}
          </a>
        ))}
      </div>
    </div>
  )
}
