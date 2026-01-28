import styles from './FAQ.module.css'
import { faqs } from '../config/siteConfig'

export default function FAQ() {
  return (
    <section className={styles.faq}>
      <div className={styles.container}>
        <h2 className={styles.title}>よくあるご質問</h2>
        <p className={styles.subtitle}>
          千葉県の中小企業経営者からよく寄せられるご質問にお答えします
        </p>
        <div className={styles.faqList}>
          {faqs.map((faq) => (
            <div key={faq.id} className={styles.faqItem}>
              <div className={styles.question}>
                <span className={styles.qLabel}>Q</span>
                <h3 className={styles.questionText}>{faq.question}</h3>
              </div>
              <div className={styles.answer}>
                <span className={styles.aLabel}>A</span>
                <p className={styles.answerText}>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
