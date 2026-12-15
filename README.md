# MeSA（Medical SOAP Assistant）製品紹介・ガイドサイト

**Medical SOAP Assistant（`MeSA`）** の製品概要、設計思想、環境・費用、安全利用条件・データ保護方針、および導入・認証ガイドをまとめた公式製品 Web サイトです。

- **公開 URL（GitHub Pages）**: `https://mesa-jp.github.io/`
- **現在の公開段階**: **Open Beta（`v2.1.1-beta.1`）**

> [!NOTE]
> このリポジトリは **製品紹介・ガイド用の静的 Web サイト専用** です。MeSA 本体のソースコードおよび配布 ZIP は [mesa-jp/mesa](https://github.com/mesa-jp/mesa)（入手案内は `download.html`）で管理しています。

---

## MeSA とは

MeSA は、録音した診察会話などの音声を PC 内に一時保存し、開発元の中継サーバーを介さず Google Gemini API（Google AI Studio / Google Cloud Vertex AI）へ直接送信して SOAP 形式の診療記録下書き作成を支援する、スタンドアローン型 Windows デスクトップアプリケーションです。

- **非医療機器（事務補助ツール）**: 診断・治療方針・処方の決定や医学的判断の代替には使用できません。薬機法上のプログラム医療機器（SaMD）の承認や公的な非該当判断、Google 社からの個別承認は取得していません。生成結果には誤りや欠落が含まれ得るため、必ず医師ご自身の認識・記憶・手元メモ等と照合し確認・修正のうえご使用ください。
- **2 つの動作環境**:
  - **テスト環境（試用・プロンプト検証用）**: Google AI Studio（API キー）または Vertex AI（ADC 認証）を利用可能。**100% 架空の模擬・合成音声専用**（実患者情報・要配慮個人情報は厳禁）。
  - **本番環境（国内 Vertex AI 限定／人手監視回避・ZDR 検証中）**: Google Cloud Vertex AI の国内リージョン（東京 `asia-northeast1`／大阪 `asia-northeast2`）にアプリ側で限定。標準オンライン契約では Abuse Monitoring により一時保管・海外含む人手確認の対象となり得るため、人手確認等を確実に回避できる新本番接続方式への刷新検証が完了するまで Open Beta 現版では原則模擬音声等による検証専用とします（※法人／正規代理店経由で個別に Abuse Monitoring オプトアウト〔ZDR〕契約を取得し利用規約 第16版・所属機関規程を満たす組織の運用を除く）。

---

## ページ構成（全 15 ページ）

### メイン・案内・安全性・ガイド（14 ページ）

| 分類 | ファイル | 内容 |
|---|---|---|
| 製品紹介 | `index.html` | 製品概要・特徴・段階的導入案内・安全利用の位置づけ |
| 仕組み | `how-it-works.html` | 二層プロンプト・中継サーバー非経由・元音声削除意図・モデル/エラー仕様 |
| 環境・費用 | `environments.html` | テスト環境と本番環境（東京・大阪限定）の機能・制約・バナー見分け方 |
| 環境・費用 | `cost-billing.html` | MIT License の無償性と Google 公式単価（2026-12 時点）に基づく料金試算 |
| 環境・費用 | `open-beta.html` | Open Beta（`v2.1.1-beta.1`）の対象範囲・ZDR 方針・安全利用 6 条件・初回同意・残余リスク |
| 安全性・責任 | `safety-privacy.html` | 直接接続の責任分界・端末内 4 領域・Google 保持・ZDR 条件（第19版準拠）・削除限界 |
| 安全性・責任 | `guidelines.html` | 3省2ガイドライン（厚労省 第7.0版／総務省・経産省 第2.0版）への対応状況 |
| ガイド | `basic-guide.html` | 導入ステップ・メイン画面の見方・マイク/AI接続/プロンプト/補助辞書設定 |
| ガイド | `api-key.html` | Google AI Studio での API キー取得手順（実画面ガイド・テスト環境用） |
| ガイド | `adc-guide.html` | Google Cloud 準備・予算アラート・Agent Platform API・gcloud CLI・ADC 認証ガイド |
| ガイド | `test-connection-settings.html` | AI 接続プロファイル設定・モデル選択・登録有効化・503/ADC 失効エラー対処 |
| ガイド | `update.html` | 更新履歴（`v2.1.1-beta.1` ZDR 方針見直し・安全 UX 改善等を含む） |
| ガイド | `faq.html` | よくある質問（初回同意・元音声削除後の照合・混雑/ADCエラー・連絡先等） |
| 参加・入手 | `download.html` | Open Beta（`v2.1.1-beta.1`）配布パッケージ構成・SHA-256 / SBOM 確認・導入手順 |

### 履歴アーカイブ（1 ページ）

| 分類 | ファイル | 内容 |
|---|---|---|
| 履歴アーカイブ | `closed-beta.html` | 募集・試験を終了した Closed Beta（`v2.0.0-beta.1`）の履歴記録（`noindex` 指定） |

---

## ライセンスと著作権について

### 本 Web サイトリポジトリ（製品紹介・ガイドサイト）

本リポジトリには、MIT License 等の一般的なオープンソースライセンスを設定していません。サイト独自の文章、図解、HTML、CSS、JavaScript 等の著作権その他の権利は、作成者に留保されます。

なお、公開リポジトリの閲覧・フォーク等については、GitHub 利用規約および GitHub のサービス機能に定められた条件が適用されます。

Google AI Studio、Google Cloud Console、Google Cloud CLI インストーラー、Google ログイン等の第三者サービスの画面画像（`assets/images/ai-studio-step-*.jpg`・`assets/images/adc-*.jpg` 等）、名称、商標等に関する権利は、それぞれの権利者に帰属します。これらの掲載は操作手順等の説明を目的としたものであり、各権利者による公式な提供、承認、推奨、提携を意味するものではありません。

### MeSA 本体アプリケーション（別成果物）

- MeSA アプリケーション本体（同梱される第三者製コンポーネントを除く）には **MIT License**（同梱 `LICENSE.txt`）を採用しています。
- 配布パッケージに同梱される第三者製ライブラリ・バイナリ（Python ランタイム・依存パッケージ・Opus 関連 DLL 等）のライセンスは、配布パッケージ内の `THIRD_PARTY_NOTICES.md` および `licenses/` にて区分して明示しています。本 Web サイトリポジトリの権利条件は、MeSA 本体ソフトウェアのライセンスとは別個に管理されます。

---

## お問い合わせ（非 PHI 限定）

- **連絡先（非 PHI 限定）**: `mzcmyk@gmail.com`
- ご連絡やログ・画面情報をご共有いただく際は、**実患者の氏名・ID・録音音声（WAV/OGG）・SOAP 本文・API キー・GCP 認証ファイル（JSON）・患者情報が映り込んだスクリーンショットを絶対に含めないでください**。
- 本サイトおよび一次正本文書（配布同梱 `docs/USER_TERMS_AND_DISCLAIMER.md` 第16版・`docs/DATA_PRIVACY_AND_SECURITY_POLICY.md` 第19版）と記述に差異がある場合は、配布パッケージ同梱の一次文書を優先します。
