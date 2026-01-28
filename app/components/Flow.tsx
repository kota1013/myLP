import styles from './Flow.module.css'
import { flowSteps } from '../config/siteConfig'

export default function Flow() {
  return (
    <section className={styles.flow}>
      <div className={styles.container}>
        <h2 className={styles.title}>支援の流れ</h2>
        <p className={styles.subtitle}>
          初回相談から実行支援まで、安心してご依頼いただけるステップです
        </p>
        <div className={styles.flowSteps}>
          {flowSteps.map((step, index) => (
            <div key={step.id} className={styles.stepWrapper}>
              <div className={styles.stepCard}>
                <div className={styles.stepNumber}>STEP {step.id}</div>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              {index < flowSteps.length - 1 && (
                <div className={styles.arrow}>→</div>
              )}
            </div>
          ))}
        </div>
        <div className={styles.ctaBox}>
          <p className={styles.ctaText}>
            まずは<strong>初回相談（無料）</strong>で、お悩みをお聞かせください。
          </p>
          <a href="#cta" className={styles.ctaButton}>
            無料相談に申し込む
          </a>
        </div>
      </div>
    </section>
  )
}
