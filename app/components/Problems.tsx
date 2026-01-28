import styles from './Problems.module.css'
import { problems } from '../config/siteConfig'

export default function Problems() {
  return (
    <section className={styles.problems}>
      <div className={styles.container}>
        <h2 className={styles.title}>こんなお悩みはありませんか？</h2>
        <p className={styles.subtitle}>
          千葉県の中小企業経営者から、よくご相談いただく経営課題です
        </p>
        <div className={styles.problemsList}>
          {problems.map((problem) => (
            <div key={problem.id} className={styles.problemItem}>
              <div className={styles.checkIcon}>✓</div>
              <p className={styles.problemText}>{problem.text}</p>
            </div>
          ))}
        </div>
        <div className={styles.ctaBox}>
          <p className={styles.ctaText}>
            このような経営の悩みを、<strong>数字と制度の両面から解決</strong>するのが私の役割です。
          </p>
        </div>
      </div>
    </section>
  )
}
