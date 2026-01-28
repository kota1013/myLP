import styles from './CTA.module.css'
import { siteConfig } from '../config/siteConfig'

export default function CTA() {
  return (
    <section className={styles.cta} id="cta">
      <div className={styles.container}>
        <div className={styles.ctaContent}>
          <h2 className={styles.title}>まずはお気軽にご相談ください</h2>
          <p className={styles.subtitle}>
            初回相談は無料です。千葉県の中小企業経営者の皆様、お悩みをお聞かせください。
          </p>

          {/* フォーム */}
          <form className={styles.form}>
            <div className={styles.formGrid}>
              <div className={styles.formGroup}>
                <label htmlFor="company" className={styles.label}>
                  会社名・屋号 <span className={styles.required}>必須</span>
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>
                  お名前 <span className={styles.required}>必須</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>
                  メールアドレス <span className={styles.required}>必須</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone" className={styles.label}>
                  電話番号 <span className={styles.optional}>任意</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  className={styles.input}
                />
              </div>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                ご相談内容 <span className={styles.required}>必須</span>
              </label>
              <textarea
                id="message"
                name="message"
                className={styles.textarea}
                rows={6}
                placeholder="現在のお悩みや相談したい内容をご記入ください"
                required
              />
            </div>

            <button type="submit" className={styles.submitBtn}>
              無料相談に申し込む
            </button>

            <p className={styles.privacyNote}>
              ※ ご入力いただいた情報は、お問い合わせ対応のみに使用し、第三者に提供することはございません。
            </p>
          </form>

          {/* 他の連絡手段 */}
          <div className={styles.otherContact}>
            <h3 className={styles.otherTitle}>その他の連絡方法</h3>
            <div className={styles.contactMethods}>
              <a href={`mailto:${siteConfig.consultant.email}`} className={styles.contactCard}>
                <div className={styles.contactIcon}>📧</div>
                <div className={styles.contactInfo}>
                  <div className={styles.contactLabel}>メール</div>
                  <div className={styles.contactValue}>{siteConfig.consultant.email}</div>
                </div>
              </a>

              <a href={`tel:${siteConfig.consultant.phone}`} className={styles.contactCard}>
                <div className={styles.contactIcon}>📞</div>
                <div className={styles.contactInfo}>
                  <div className={styles.contactLabel}>電話</div>
                  <div className={styles.contactValue}>{siteConfig.consultant.phone}</div>
                </div>
              </a>

              <a
                href={siteConfig.consultant.lineUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.contactCard}
              >
                <div className={styles.contactIcon}>💬</div>
                <div className={styles.contactInfo}>
                  <div className={styles.contactLabel}>LINE公式</div>
                  <div className={styles.contactValue}>友だち追加</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* フッター */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p className={styles.footerName}>{siteConfig.consultant.name}</p>
          <p className={styles.footerOrg}>{siteConfig.consultant.organization}</p>
          <p className={styles.copyright}>
            © 2026 {siteConfig.consultant.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </section>
  )
}
