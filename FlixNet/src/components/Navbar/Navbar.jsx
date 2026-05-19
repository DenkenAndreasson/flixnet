import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { to: '/',             label: 'Home' },
  { to: '/search',       label: 'Search' },
  { to: '/watchlist',    label: 'Watchlist' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.opaque : ''}`}>
      <Link to="/" className={styles.brand}>
        <img src={logo} alt="MovieHub" className={styles.logo} />
      </Link>
      <nav>
        <ul className={styles.navList}>
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.active : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
