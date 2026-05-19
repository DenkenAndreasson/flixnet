import styles from './Footer.module.css'

const FOOTER_LINKS = ['About', 'Contact', 'Privacy', 'Terms']

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <ul className={styles.links}>
        {FOOTER_LINKS.map((label) => (
          <li key={label}>
            <a href="#" className={styles.link}>{label}</a>
          </li>
        ))}
      </ul>
      <p className={styles.copy}>
        &copy; {new Date().getFullYear()} MovieHub. All rights reserved.
      </p>
    </footer>
  )
}
