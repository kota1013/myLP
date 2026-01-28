import styles from './Achievements.module.css'
import { achievements } from '../config/siteConfig'

export default function Achievements() {
  return (
    <section className={styles.achievements}>
      <div className={styles.container}>
        <h2 className={styles.title}>支援実績・成果</h2>
        <p className={styles.subtitle}>
          千葉県内外の中小企業で、具体的な成果を生み出してきました（守秘義務のため定性的に記載）
        </p>
        <div className={styles.achievementsList}>
          {achievements.map((achievement) => (
            <div key={achievement.id} className={styles.achievementCard}>
              <div className={styles.industry}>{achievement.industry}</div>
              <div className={styles.challengeSection}>
                <h4 className={styles.sectionLabel}>課題</h4>
                <p className={styles.challengeText}>{achievement.challenge}</p>
              </div>
              <div className={styles.solutionSection}>
                <h4 className={styles.sectionLabel}>支援内容・成果</h4>
                <p className={styles.solutionText}>{achievement.solution}</p>
              </div>
            </div>
          ))}
        </div>
        <div className={styles.note}>
          <p>
            ※ 守秘義務のため、企業名・詳細な数値は非公開としています。具体的な事例については、初回相談時にお話しいたします。
          </p>
        </div>
      </div>
    </section>
  )
}
