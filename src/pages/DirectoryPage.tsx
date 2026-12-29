import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Avatar } from '../components/Avatar'
import { Icon } from '../components/Icons'
import { useGetUsersQuery } from '../features/users/usersApi'
import type { User } from '../features/users/types'

function Status({ status }: { status: User['status'] }) {
  return <span className={`status status--${status.toLowerCase()}`}><span className="status-dot" />{status}</span>
}

function UserDetails({ user }: { user: User }) {
  const joined = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' }).format(new Date(user.joinedAt))
  return (
    <aside className="profile-card" aria-label="User details">
      <div className="profile-banner" aria-hidden="true"><span /><span /><span /></div>
      <div className="profile-content">
        <Avatar user={user} large />
        <div className="profile-heading">
          <h2>{user.name}</h2>
          <Status status={user.status} />
        </div>
        <p className="profile-role">{user.role}</p>
        <div className="detail-divider" />
        <h3 className="section-label">Contact &amp; details</h3>
        <dl className="detail-list">
          <div><dt><Icon name="mail" />Email</dt><dd><a href={`mailto:${user.email}`}>{user.email}</a></dd></div>
          <div><dt><Icon name="building" />Department</dt><dd>{user.department}</dd></div>
          <div><dt><Icon name="pin" />Location</dt><dd>{user.location}</dd></div>
          <div><dt><Icon name="calendar" />Joined</dt><dd>{joined}</dd></div>
        </dl>
        <Link className="mobile-back" to="/people" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to directory</Link>
      </div>
    </aside>
  )
}

export function DirectoryPage() {
  const { userId } = useParams()
  const { data: users = [], isLoading, isError, refetch } = useGetUsersQuery()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All statuses')
  const profileRef = useRef<HTMLDivElement>(null)
  const query = search.trim().toLowerCase()
  const filtered = users.filter((user) =>
    (status === 'All statuses' || user.status === status) &&
    [user.name, user.role, user.department, user.email].some((value) => value.toLowerCase().includes(query)),
  )
  const selected = userId ? users.find((user) => String(user.id) === userId) : filtered[0]

  useEffect(() => {
    if (userId && selected && window.matchMedia('(max-width: 720px)').matches) {
      profileRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [userId, selected])

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner">
          <Link className="brand" to="/people" aria-label="People Directory home">
            <span className="brand-mark"><Icon name="grid" /></span>
            <span>People<span className="brand-light">Hub</span></span>
          </Link>
          <div className="top-divider" />
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" /><strong>Directory</strong></div>
          <div className="workspace-badge"><Icon name="building" /><span>Demo workspace</span></div>
        </div>
      </header>
      <main className="main">
        <div className="page-intro">
          <div className="eyebrow"><span className="eyebrow-line" />WORKSPACE</div>
          <h1>People directory</h1>
          <p>Find teammates and explore their contact details.</p>
        </div>
        <div className="directory-layout">
          <section className="directory-card" aria-labelledby="directory-title">
            <div className="card-header">
              <div className="card-title"><span className="title-icon"><Icon name="people" /></span><h2 id="directory-title">Team members</h2></div>
              <span className="count">{users.length} people</span>
            </div>
            <div className="toolbar">
              <label className="search-field"><Icon name="search" /><span className="sr-only">Search people</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by name or role" /></label>
              <label className="filter-field"><Icon name="filter" /><span className="sr-only">Filter by status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option>All statuses</option><option>Active</option><option>Away</option></select></label>
            </div>
            {isLoading ? <p className="message" role="status">Loading team members…</p> :
              isError ? <div className="message" role="alert">Could not load team members. <button onClick={() => void refetch()}>Try again</button></div> :
                filtered.length === 0 ? <p className="message">No people match your search.</p> :
                  <ul className="people-list">
                    {filtered.map((user) => (
                      <li key={user.id}>
                        <Link to={`/people/${user.id}`} className={`person-row${selected?.id === user.id ? ' person-row--selected' : ''}`} aria-current={selected?.id === user.id ? 'page' : undefined}>
                          <Avatar user={user} />
                          <span className="person-text"><strong>{user.name}</strong><span>{user.role}</span></span>
                          <Status status={user.status} />
                          <Icon name="chevron" className="row-chevron" />
                        </Link>
                      </li>
                    ))}
                  </ul>}
            {!isLoading && !isError && <div className="list-footer">Showing {filtered.length} of {users.length} people</div>}
          </section>
          {selected && !isError ? <div className="profile-wrapper" ref={profileRef}><UserDetails user={selected} /></div> :
            userId && !isLoading && !isError ? <aside className="empty-profile">User not found. <Link to="/people">Back to directory</Link></aside> : null}
        </div>
        {!isLoading && !isError && <footer className="page-footer"><span className="source-dot" /> Connected to Vite mock API</footer>}
      </main>
    </div>
  )
}
