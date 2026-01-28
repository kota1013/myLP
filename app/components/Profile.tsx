import styles from './Profile.module.css'
import { siteConfig } from '../config/siteConfig'

export default function Profile() {
  return (
    <section className={styles.profile} id="profile">
      <div className={styles.container}>
        <h2 className={styles.title}>プロフィール</h2>
        <div className={styles.profileCard}>
          <div className={styles.profileHeader}>
            <div className={styles.profileImagePlaceholder}>
              {/* 【差し替え可】画像を追加する場合はここに <img> タグを配置 */}
              <div className={styles.imagePlaceholder}>📊</div>
            </div>
            <div className={styles.profileBasic}>
              <h3 className={styles.name}>{siteConfig.consultant.name}</h3>
              <p className={styles.nameKana}>{siteConfig.consultant.nameKana}</p>
              <p className={styles.title2}>中小企業診断士</p>
              <p className={styles.org}>{siteConfig.consultant.organization} 所属</p>
            </div>
          </div>

          <div className={styles.profileContent}>
            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>専門領域</h4>
              <ul className={styles.list}>
                {siteConfig.expertise.map((item, index) => (
                  <li key={index} className={styles.listItem}>
                    <span className={styles.bullet}>●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>主な支援対象業種</h4>
              <div className={styles.industries}>
                {siteConfig.targetIndustries.map((industry, index) => (
                  <span key={index} className={styles.industryTag}>
                    {industry}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>経歴・背景</h4>
              <ul className={styles.list}>
                {siteConfig.background.map((item, index) => (
                  <li key={index} className={styles.listItem}>
                    <span className={styles.bullet}>●</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.section}>
              <h4 className={styles.sectionTitle}>支援スタンス</h4>
              <div className={styles.stance}>
                <p>💡 数字や制度を「分かりやすく、使える形」に落とし込む</p>
                <p>🤝 経営者に寄り添い、伴走しながら実行まで支援</p>
                <p>🎯 一時的なアドバイスではなく、仕組みとして残す支援</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
