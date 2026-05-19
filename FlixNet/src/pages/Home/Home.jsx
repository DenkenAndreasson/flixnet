import { Link } from 'react-router-dom'
import styles from './Home.module.css'

const HERO = {
  id: 1,
  title: 'Interstellar',
  description:
    'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
}

const SECTIONS = [
  { id: 'popular',    label: 'Popular' },
  { id: 'top-rated',  label: 'Top Rated' },
  { id: 'new-arrivals', label: 'New Arrivals' },
]

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>{HERO.title}</h1>
          <p className={styles.heroDesc}>{HERO.description}</p>
          <div className={styles.heroActions}>
            <Link to={`/movie/${HERO.id}`} className={`${styles.btn} ${styles.btnPrimary}`}>
              Details
            </Link>
            <button className={`${styles.btn} ${styles.btnSecondary}`}>
              + Add to List
            </button>
          </div>
        </div>
      </section>

      {/* Movie sections */}
      <div className={styles.sections}>
        {SECTIONS.map(({ id, label }) => (
          <section key={id} className={styles.section}>
            <h2 className={styles.sectionTitle}>{label}</h2>
            {/* Movie cards will go here */}
            <div className={styles.cardRow} />
          </section>
        ))}
      </div>
    </div>
  )
}
