export function localUrl(path: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path
}

export function crossSiteLink(destination: string) {
  if (import.meta.env.PUBLIC_ENABLE_CROSS_LINKS === 'true') return { href: destination }
  return { 'aria-disabled': 'true' as const, 'data-destination': destination }
}
