import styles from './Hero.module.css'
import { siteConfig } from '../config/siteConfig'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContainer}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            千葉の中小企業に、
            <br />
            数字で前に進む経営を。
          </h1>
          <p className={styles.heroSubtitle}>
            財務・会計・業務改善を軸に、経営者に伴走する中小企業診断士
          </p>
          <div className={styles.heroMeta}>
            <p className={styles.heroRegion}>
              📍 {siteConfig.consultant.region}
            </p>
            <p className={styles.heroOrg}>
              {siteConfig.consultant.organization} 所属
            </p>
          </div>
          <div className={styles.heroCta}>
            <a href="#cta" className={styles.primaryBtn}>
              初回相談（無料）に申し込む
            </a>
            <a href="#profile" className={styles.secondaryBtn}>
              プロフィールを見る
            </a>
          </div>
        </div>
      </div>
      {/* SEO強化：自然な形でキーワードを追加 */}
      <div className={styles.seoText}>
        <p>
          千葉県で中小企業の経営改善・財務改善をサポートする中小企業診断士です。千葉市・船橋市・柏市を中心に、製造業・物流業・食品製造業の経営相談を承っています。顧問税理士とは異なる視点で、経営判断に必要な管理会計導入や業務改善を伴走支援いたします。
        </p>
      </div>
    </section>
  )
}
