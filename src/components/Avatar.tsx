import type { User } from '../features/users/types'

export function Avatar({ user, large = false }: { user: User; large?: boolean }) {
  const initials = user.name.split(' ').map((part) => part[0]).slice(0, 2).join('')
  return <span className={`avatar avatar--${user.color}${large ? ' avatar--large' : ''}`} aria-hidden="true">{initials}</span>
}
