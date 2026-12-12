import type { Metadata } from "next";
import SectionIndex from "@/components/SectionIndex";
import { sectionMetadata } from "@/lib/meta";

export const metadata: Metadata = sectionMetadata("tips");

export default function Page() {
  return (
    <SectionIndex section="tips" locale="ja" intro={<>
      <p>実験中に遭遇する困りごとを、短く実践的に解決する小技を紹介します。</p>
      <p>各記事では、研究室での実践例と、メーカー資料などに基づく一般的な手順を区別して記載しています。結果は試料・装置・条件によって異なるため、使用する機器の取扱説明書もあわせて確認してください。</p>
    </>} />
  );
}
