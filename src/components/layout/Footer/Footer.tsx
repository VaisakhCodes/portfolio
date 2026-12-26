import { profile } from '@/data/profile'

export function Footer() {
  return (
    <footer className="wrap py-8 text-center text-text-muted text-body-s">
      <p>© 2026 {profile.name}</p>
    </footer>
  )
}
