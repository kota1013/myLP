# 藤平航太朗 中小企業診断士 公式HP

千葉県の中小企業に、財務改善・管理会計・業務改善を軸に伴走する中小企業診断士の公式ホームページ。

## 🚀 デプロイ方法

このプロジェクトは**Vercelで即座にデプロイ可能**です。

### 1. GitHubにプッシュ

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Vercelでデプロイ

1. [Vercel](https://vercel.com/)にログイン
2. 「New Project」をクリック
3. GitHubリポジトリを選択
4. Framework Preset: **Next.js** を選択
5. 「Deploy」をクリック

数分でデプロイが完了し、本番URLが発行されます。

## 📁 プロジェクト構成

```
fujihira-consultant/
├── app/
│   ├── layout.tsx          # レイアウト・SEO設定
│   ├── page.tsx            # トップページ
│   ├── globals.css         # グローバルCSS
│   ├── config/
│   │   └── siteConfig.ts   # 【重要】個別情報の一元管理
│   └── components/
│       ├── Hero.tsx/module.css
│       ├── Problems.tsx/module.css
│       ├── Strengths.tsx/module.css
│       ├── Services.tsx/module.css
│       ├── Flow.tsx/module.css
│       ├── Profile.tsx/module.css
│       ├── Achievements.tsx/module.css
│       ├── FAQ.tsx/module.css
│       └── CTA.tsx/module.css
├── public/
│   └── favicon.ico
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## ✏️ カスタマイズ方法

### **個別情報の変更**

すべての個別情報は `app/config/siteConfig.ts` で一元管理しています。

```typescript
// app/config/siteConfig.ts

export const siteConfig = {
  siteName: '藤平航太朗 | 千葉の中小企業診断士',
  siteUrl: 'https://fujihira-consultant.vercel.app', // 【差し替え可】
  consultant: {
    name: '藤平 航太朗', // 【差し替え可】
    email: 'info@fujihira-consultant.jp', // 【差し替え可】
    phone: '043-xxx-xxxx', // 【差し替え可】
    lineUrl: 'https://lin.ee/xxxxx', // 【差し替え可】
  },
  // ...その他の設定
}
```

**変更すべき項目（【差し替え可】とマークされています）：**

- サイトURL（独自ドメイン使用時）
- 診断士名・連絡先（メール・電話・LINE）
- 法人名（決定次第）
- プロフィール画像（`app/components/Profile.tsx`内）

### **支援メニューの追加**

`app/config/siteConfig.ts` の `services` 配列にオブジェクトを追加するだけです。

```typescript
export const services = [
  {
    id: 7, // 新しいID
    title: '新しい支援メニュー',
    description: '説明文',
    icon: '🎯',
  },
  // ...既存のメニュー
]
```

## 🔍 SEO対策の実装内容

### 1. **メタデータ最適化**

- Next.js Metadata API による完全なSEO設定
- 構造化データ（JSON-LD）の実装
  - LocalBusiness（ローカルSEO強化）
  - Person（個人情報）
- Open Graph / Twitter Card 対応

### 2. **ロングテールキーワードの自然な配置**

以下のキーワードを文章内に自然に配置：

- 千葉 中小企業診断士
- 千葉 経営コンサル 中小企業
- 千葉 財務改善 コンサル
- 千葉 管理会計 導入 支援
- 千葉 製造業 経営改善
- 千葉 物流業 経営コンサル
- 中小企業 経営 伴走 支援

### 3. **地域SEO対策**

- 構造化データで千葉県内の主要都市を明記
- ヒーローセクションで活動地域を強調
- 地域名を含む自然な文章を配置

### 4. **パフォーマンス最適化**

- CSS Modules による最小限のCSS
- サーバーサイドレンダリング（SSR）
- 画像最適化の準備（Next.js Image コンポーネント利用可）

## 📞 お問い合わせフォーム

現在のフォームは**フロントエンドのみ**です。実際に動作させるには以下の選択肢があります：

### オプション1: Vercelのフォーム機能（推奨）

Vercel Formsを使用して簡単に実装可能。

### オプション2: 外部フォームサービス

- Formspree
- Google Forms
- Typeform

### オプション3: バックエンド実装

- Vercel Serverless Functions
- 外部API連携

## 🎨 デザインの特徴

- **カラースキーム**: ブルー系（信頼感・専門性）
- **フォント**: Noto Sans JP（読みやすさ重視）
- **レスポンシブ対応**: スマホ・タブレット・PC完全対応
- **アクセシビリティ**: セマンティックHTML、適切なコントラスト

## 📈 今後の拡張案

- [ ] ブログ機能の追加（`/blog`）
- [ ] 事例詳細ページの追加（`/cases/[id]`）
- [ ] お問い合わせフォームのバックエンド実装
- [ ] Google Analytics / Search Console 連携
- [ ] プロフィール画像の追加
- [ ] OG画像の作成・設定

## 🛠️ 開発環境

### ローカル開発

```bash
npm install
npm run dev
```

http://localhost:3000 でアクセス可能。

### ビルド

```bash
npm run build
npm start
```

## 📄 ライセンス

© 2026 藤平航太朗. All rights reserved.

---

**制作**: Next.js 14 + TypeScript + CSS Modules  
**デプロイ**: Vercel  
**SEO**: 構造化データ + ローカルSEO + ロングテールKW最適化
