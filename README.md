# MeSA（Medical SOAP Assistant）製品紹介・ガイドサイト

**Medical SOAP Assistant（`MeSA`）** の製品概要、仕組み、利用環境・料金、安全性・データ保護方針、および接続設定・操作ガイドをまとめた公式製品 Web サイトです。

- **公開 URL（GitHub Pages）**: `https://mesa-jp.github.io/`
- **現在の公開段階**: **Open Beta（`v2.4.0-beta.1`）**

> [!NOTE]
> このリポジトリは **製品紹介・ガイド用の静的 Web サイト専用** です。MeSA 本体のソースコードおよび配布 ZIP は [mesa-jp/mesa](https://github.com/mesa-jp/mesa)（入手案内は `download.html`）で管理しています。

---

## MeSA とは

MeSA は、録音した診察会話などの音声を PC 内に一時保存し、開発元の中継サーバーを介さず契約先の外部 AI サービスへ直接送信して SOAP 形式の診療記録下書き作成を支援する Windows 用デスクトップアプリケーションです。

- **非医療機器（事務補助ツール）**: 医薬品医療機器等法上の医療機器ではなく、承認・認証・届出や公的な非該当判断は取得していません。診断・治療方針・処方の決定や医学的判断の代替には使用できません。生成結果には誤りや欠落が含まれ得るため、必ず医師ご自身の確認・修正のうえご使用ください。
- **2 つの動作環境と 3 つの接続先**:
  - **本番環境（実診療向け）**:
    - **AmiVoice（ログ保存なし）＋ Amazon Bedrock（東京）〔本番推奨〕**: 音声認識は AmiVoice の日本国内処理・非保存プラン、SOAP 作成は Amazon Bedrock（東京リージョン・データ保持なし設定）を利用する推奨構成です。
    - **Google Cloud Vertex AI（東京／大阪）**: Google Cloud（または正規代理店）とのデータ非保存契約をお持ちの方向けの接続先です。
  - **テスト環境（試用・検証用・実患者データ厳禁）**:
    - **Google AI Studio（無料枠あり）** 等を利用し、100% 架空の模擬音声で操作感やプロンプト調整を手軽に検証できます。

---

## ページ構成（全 20 ページ）

### 製品紹介・仕組み・費用・安全性（6 ページ）

| 分類 | ファイル | 内容 |
|---|---|---|
| 製品紹介 | `index.html` | 製品概要・特徴・基本 3 ステップ・環境別導入導線・安全利用の要点 |
| 仕組み・費用 | `how-it-works.html` | 録音〜圧縮・直接送信〜表示・自動削除の流れ、設計思想、利用している外部サービス |
| 仕組み・費用 | `environments.html` | テスト環境と本番環境の機能差、3 つの接続先との組み合わせ・選び方 |
| 仕組み・費用 | `cost-billing.html` | アプリ無償性と 5 分・10 分・20 分の 1 回あたり料金目安・課金管理の注意点 |
| 安全性 | `safety-privacy.html` | 直接接続の責任分界、送信範囲、端末内保存、外部サービス保持条件、キー管理・削除限界 |
| 安全性 | `guidelines.html` | 3省2ガイドライン（厚労省 第7.0版／総務省・経産省 第2.0版）への対応状況 |

### 接続設定ガイド（8 ページ）

| 分類 | ファイル | 内容 |
|---|---|---|
| 接続設定（本番推奨） | `amivoice-guide.html` | Step 1：AmiVoice アカウント作成・ログ保存なし確認・API キー取得 |
| 接続設定（本番推奨） | `aws-account-guide.html` | Step 2：AWS アカウント作成手順（本番推奨の入口） |
| 接続設定（本番推奨） | `bedrock-guide.html` | Step 3：Amazon Bedrock 東京リージョン固定・データ保持なし保存・初回申請・API キー発行 |
| 接続設定（本番推奨・補足） | `aws-security-guide.html` | AWS 推奨安全設定（月次予算アラート・ルート MFA・長期キー定期更新） |
| 接続設定（テスト用） | `api-key.html` | Step 1：Google AI Studio での API キー取得手順（模擬音声専用） |
| 接続設定（Vertex AI） | `adc-guide.html` | Step 1：Google Cloud プロジェクト準備・API 有効化・予算アラート設定 |
| 接続設定（Vertex AI） | `adc-cli-guide.html` | Step 2：Google Cloud CLI 導入・MeSA での ADC 認証・再認証／解除方法 |
| 接続設定（MeSA 側共通） | `connection-settings.html` | 3 経路別の MeSA アプリ側設定手順・モデル選択・主なエラー対処一覧 |

### 使い方・案内・履歴（6 ページ）

| 分類 | ファイル | 内容 |
|---|---|---|
| 使い方・FAQ | `basic-guide.html` | 導入〜基本操作、マイク・AI 接続・プロンプト・補助辞書・その他設定（外観テーマ・miniGUI 等） |
| 使い方・FAQ | `open-beta.html` | Open Beta の安全利用 6 条件、利用時の注意点、初回規約同意、留保事項 |
| 使い方・FAQ | `faq.html` | よくある質問（4 カテゴリ・開閉式 Q&A 全 19 問） |
| 使い方・FAQ | `update.html` | アプリおよびサイトの更新履歴 |
| ダウンロード | `download.html` | Windows 64bit 版 ZIP ダウンロード、展開・初回起動・設定の流れ、SHA-256 / SBOM 検証情報 |
| 履歴アーカイブ | `closed-beta.html` | 募集・試験を終了した Closed Beta（`v2.0.0-beta.1`）の履歴記録（`noindex` 指定） |

### 共通アセット

- `assets/css/site.css`：サイト共通スタイルシート（トップページ・詳細ページ・レスポンシブ・ライトボックス等）
- `assets/js/nav.js`：共通ナビゲーション（ドロップダウン・モバイルメニュー）、接続設定ロードマップ、画像ライトボックス、アンカー付き `<details>` 自動展開
- `assets/images/`：画面スクリーンショット、図解 SVG、ファビコン・OGP 画像

---

## ライセンスと著作権について

### 本 Web サイトリポジトリ（製品紹介・ガイドサイト）

本リポジトリには、MIT License 等の一般的なオープンソースライセンスを設定していません。サイト独自の文章、図解、HTML、CSS、JavaScript 等の著作権その他の権利は、作成者に留保されます。

なお、公開リポジトリの閲覧・フォーク等については、GitHub 利用規約および GitHub のサービス機能に定められた条件が適用されます。

AmiVoice（株式会社アドバンスト・メディア）、Amazon Web Services / Amazon Bedrock（Amazon Web Services, Inc.）、Claude（Anthropic, PBC）、Google AI Studio / Google Cloud / Vertex AI（Google LLC）、Windows / Microsoft Defender（Microsoft Corporation）等の第三者サービスの画面画像、名称、商標等に関する権利は、それぞれの権利者に帰属します。これらの掲載は操作手順等の説明を目的としたものであり、各権利者による公式な提供、承認、推奨、提携を意味するものではありません。

### MeSA 本体アプリケーション（別成果物）

- MeSA アプリケーション本体（同梱される第三者製コンポーネントを除く）には **MIT License**（同梱 `LICENSE.txt`）を採用しています。
- 配布パッケージに同梱される第三者製ライブラリ・バイナリ（Python ランタイム・依存パッケージ・Opus 関連 DLL 等）のライセンスは、配布パッケージ内の `THIRD_PARTY_NOTICES.md` および `licenses/` にて区分して明示しています。本 Web サイトリポジトリの権利条件は、MeSA 本体ソフトウェアのライセンスとは別個に管理されます。

---

## お問い合わせ（患者情報・機密情報の記載不可）

- **連絡先（患者情報・機密情報の記載不可）**: `mzcmyk@gmail.com`
- ご連絡やログ・画面情報をご共有いただく際は、**患者さんの氏名・ID・録音音声・カルテ下書き本文・患者情報が映った画面画像・API キー・Google Cloud の認証ファイル（JSON）を絶対に含めないでください**。
- 本サイトおよび一次正本文書（配布同梱 `docs/USER_TERMS_AND_DISCLAIMER.md` 第17版・`docs/DATA_PRIVACY_AND_SECURITY_POLICY.md` 第20版）と記述に差異がある場合は、配布パッケージ同梱の一次文書を優先します。
