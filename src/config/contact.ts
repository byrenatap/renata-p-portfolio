/**
 * Contact channels, read from VITE_* variables at build time (see .env.example).
 *
 * A channel only gets an `href` when its value is present and valid. Missing or
 * malformed values yield `href: null`, which the UI renders as plain text, so
 * the site never ships a placeholder or broken link.
 */
export type ChannelId = 'email' | 'linkedin' | 'fiverr' | 'upwork'

export type Channel = {
  id: ChannelId
  href: string | null
  /** Human-readable destination: the address, or the URL without protocol. */
  display: string | null
}

const unset = (id: ChannelId): Channel => ({ id, href: null, display: null })

function reject(variable: string, reason: string) {
  if (import.meta.env.DEV) console.warn(`[contact] ${variable} ignored: ${reason}`)
}

function emailChannel(variable: string, raw: string | undefined): Channel {
  const value = raw?.trim()
  if (!value) return unset('email')
  if (!/^[^\s@?&]+@[^\s@?&]+\.[^\s@?&]+$/.test(value)) {
    reject(variable, 'not a valid e-mail address')
    return unset('email')
  }
  return { id: 'email', href: `mailto:${value}`, display: value }
}

/** Accepts https URLs on the expected domain that point to a page, not the bare homepage. */
function profileChannel(id: ChannelId, variable: string, raw: string | undefined, domain: string): Channel {
  const value = raw?.trim()
  if (!value) return unset(id)

  let url: URL
  try {
    url = new URL(value)
  } catch {
    reject(variable, 'not a valid URL')
    return unset(id)
  }

  const onDomain = url.hostname === domain || url.hostname.endsWith(`.${domain}`)
  if (url.protocol !== 'https:' || !onDomain || url.pathname === '/') {
    reject(variable, `expected an https://${domain}/… profile URL`)
    return unset(id)
  }
  const display = `${url.hostname.replace(/^www\./, '')}${url.pathname.replace(/\/$/, '')}`
  return { id, href: url.href, display }
}

export const channels: Channel[] = [
  emailChannel('VITE_CONTACT_EMAIL', import.meta.env.VITE_CONTACT_EMAIL),
  profileChannel('linkedin', 'VITE_LINKEDIN_URL', import.meta.env.VITE_LINKEDIN_URL, 'linkedin.com'),
  profileChannel('fiverr', 'VITE_FIVERR_URL', import.meta.env.VITE_FIVERR_URL, 'fiverr.com'),
  profileChannel('upwork', 'VITE_UPWORK_URL', import.meta.env.VITE_UPWORK_URL, 'upwork.com'),
]

/** First configured channel, in the order above; drives the main call to action. */
export const primaryChannel = channels.find((c) => c.href !== null) ?? null
