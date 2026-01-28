import styles from './Services.module.css'
import { services } from '../config/siteConfig'

export default function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <h2 className={styles.title}>支援メニュー</h2>
        <p className={styles.subtitle}>
          経営課題に応じて、最適な支援プランをご提案します
        </p>
        <div className={styles.servicesList}>
          {services.map((service) => (
            <div key={service.id} className={styles.serviceCard}>
              <div className={styles.serviceIcon}>{service.icon}</div>
              <h3 className={styles.serviceTitle}>{service.title}</h3>
              <p className={styles.serviceDescription}>{service.description}</p>
            </div>
          ))}
        </div>
        <div className={styles.note}>
          <p>
            ※ 上記以外にも、経営課題に応じた柔軟な支援が可能です。まずはお気軽にご相談ください。
          </p>
        </div>
      </div>
    </section>
  )
}
