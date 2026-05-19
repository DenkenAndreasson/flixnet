import styles from './Watchlist.module.css'

export default function Watchlist() {
  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Watchlist</h1>
      <p className={styles.sub}>Your saved movies will appear here.</p>
    </div>
  )
}
