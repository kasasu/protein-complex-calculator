import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Article";
import { LEGAL_PAGES } from "@/lib/pages";
import { pageMetadata } from "@/lib/meta";
import { CONTACT_EMAIL, OPERATOR_NAME, SITE_NAME } from "@/lib/site";

const page = LEGAL_PAGES.ja.privacy;
export const metadata: Metadata = pageMetadata({
  title: page.title, description: page.description, path: page.path, locale: "ja", alt: page.alt,
});

export default function Page() {
  return (
    <main className="wrap">
      <Breadcrumbs crumbs={[{ name: "ホーム", path: "/" }, { name: page.shortTitle, path: page.path }]} />
      <h1>プライバシーポリシー</h1>
      <article className="card legal">
        <p className="legal-updated">最終更新日: 2026年12月12日</p>

        <h2>1. 基本方針</h2>
        <p>{SITE_NAME}（以下「本サイト」）は、利用者の個人情報の重要性を認識し、適切に取り扱います。本ポリシーは、本サイトにおける情報の取り扱いについて定めるものです。</p>

        <h2>2. 計算ツールに入力した値について</h2>
        <p>計算ツールに入力された分子量・濃度・モル比などの値は、<strong>すべて利用者のブラウザ内だけで処理されます</strong>。これらの値がサーバーに送信されたり、保存されたりすることはありません。</p>
        <p>本サイトには、入力内容を送信するためのフォームやAPIはなく、Cookieやブラウザのローカルストレージに入力内容を保存する仕組みもありません。ページを再読み込みすると入力内容は消えます。</p>

        <h2>3. 取得する情報</h2>
        <p>本サイトは、会員登録、問い合わせフォーム、その他利用者が氏名やメールアドレスを入力する仕組みを設けていません。したがって、本サイトが利用者から直接個人情報を取得することはありません。</p>
        <p>ただし、本サイトはホスティングサービス（Vercel）上で運用されており、同サービスのサーバーにおいて、一般的なウェブサーバーと同様にアクセス日時、アクセス元のIPアドレス、閲覧したURL、ブラウザの種類などのアクセスログが記録される場合があります。これらは本サイトの運営・障害対応のために利用され、個人を特定する目的では利用しません。</p>

        <h2>4. Cookie・アクセス解析について</h2>
        <p>本サイトは<strong>広告配信およびトラッキングのためのCookieを使用していません</strong>。</p>
        <p>本サイトは、閲覧状況（ページごとの閲覧数、参照元、国・地域・都市、ブラウザやデバイスの種類、Excel版の販売ページへの移動回数など）を把握するため、Vercel Inc.の「Vercel Web Analytics」を使用しています。Vercelによると、このサービスはサードパーティCookieを使用せず、リクエストから生成したハッシュで閲覧者を区別します。このセッション情報は24時間で自動的に破棄され、個人や特定のIPアドレスに結び付けられる形では保存されません。計算ツールに入力した値が送信されることはありません。</p>
        <p>本サイトは、検索結果での表示状況を確認するためにGoogle Search Consoleに登録しています。これはGoogleの検索結果に関する情報を確認するためのもので、本サイトを閲覧した利用者の行動を追跡するものではありません。</p>
        <p>本文で使用しているウェブフォントは、ビルド時に本サイト自身のサーバーへ取り込んで配信しています。フォント配信事業者へ利用者のアクセス情報が送信されることはありません。</p>
        <p>将来、他のアクセス解析ツールや広告の導入によりCookie等を使用する場合は、本ポリシーを改定し、使用する事業者名と内容、オプトアウトの方法を本ページに記載します。</p>

        <h2>5. 外部サイトへのリンク</h2>
        <p>本サイトは、各メーカーの技術資料や論文など、外部サイトへのリンクを掲載しています。リンク先での情報の取り扱いについては、各サイトのプライバシーポリシーをご確認ください。</p>

        <h2>6. 有料製品の購入について</h2>
        <p>Excel版の製品は外部の販売プラットフォーム上で提供されます。購入時の氏名、住所、決済情報などは当該プラットフォームが取得・管理するものであり、本サイトがこれらの情報を取得することはありません。詳細は当該プラットフォームのプライバシーポリシーをご確認ください。</p>

        <h2>7. 第三者への提供</h2>
        <p>本サイトは、法令に基づく場合を除き、取得した情報を第三者に提供しません。</p>

        <h2>8. ポリシーの変更</h2>
        <p>本ポリシーは、必要に応じて予告なく変更することがあります。変更後の内容は、本ページに掲載した時点から適用されます。</p>

        <h2>9. お問い合わせ</h2>
        {OPERATOR_NAME ? <p>運営者: {OPERATOR_NAME}</p> : null}
        {CONTACT_EMAIL
          ? <p>本ポリシーに関するお問い合わせ先: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          : null}
        <p>あわせて<Link href="/terms">利用規約・免責事項</Link>もご確認ください。</p>
      </article>
    </main>
  );
}
