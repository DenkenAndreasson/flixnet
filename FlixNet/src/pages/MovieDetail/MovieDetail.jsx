import { useParams } from 'react-router-dom'
import styles from './MovieDetail.module.css'

export default function MovieDetail() {
  const { id } = useParams()

  return (
    <div className={styles.page}>
      <h1 className={styles.heading}>Movie Detail</h1>
      <p className={styles.sub}>Details for movie ID: {id}</p>
    </div>
  )
}
