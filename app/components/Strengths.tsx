import styles from './Strengths.module.css'
import { strengths } from '../config/siteConfig'

export default function Strengths() {
  return (
    <section className={styles.strengths}>
      <div className={styles.container}>
        <h2 className={styles.title}>選ばれる4つの理由</h2>
        <p className={styles.subtitle}>
          千葉県の中小企業経営者に選ばれる理由は、実務経験と伴走姿勢にあります
        </p>
        <div className={styles.strengthsList}>
          {strengths.map((strength) => (
            <div key={strength.id} className={styles.strengthCard}>
              <div className={styles.iconWrapper}>
                <span className={styles.icon}>{strength.icon}</span>
              </div>
              <h3 className={styles.strengthTitle}>{strength.title}</h3>
              <p className={styles.strengthDescription}>{strength.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
