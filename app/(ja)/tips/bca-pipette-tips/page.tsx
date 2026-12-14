import type { Metadata } from "next";
import { ArticleLayout, Callout, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { CarryoverDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/tips/bca-pipette-tips");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "when", label: "サンプルごとのチップ交換が手間なとき" },
  { id: "idea", label: "なぜ低濃度から高濃度の順に扱うのか" },
  { id: "how", label: "実際の分注の進め方" },
  { id: "never", label: "順番にかかわらずチップを交換する場面" },
  { id: "cautions", label: "この方法を使ってはいけない場面" },
  { id: "summary", label: "まとめ：精度と効率の折り合い" },
];

const faqs: Faq[] = [
  { q: "チップ交換はいつでも省略してよいのですか？",
    a: "いいえ。同じ種類のサンプルを低濃度から高濃度の順に扱う場合に限った考え方です。高濃度から低濃度へ移る場合や、試薬・標準液をまたぐ場合は交換します。" },
  { q: "標準液(スタンダード)の希釈系列でも使えますか？",
    a: "標準液は検量線の基準になるため、持ち込みの影響が定量値に直接効きます。標準液の調製と分注では、サンプルごとに新しいチップを使う方が安全です。" },
  { q: "そもそも持ち込みはどのくらいの量ですか？",
    a: "チップの内壁に残る液量は、チップの種類、液の粘度、吸引・吐出の操作によって変わります。一定の値ではないため、許容できるかどうかは測定の精度要求に照らして判断してください。" },
  { q: "BCAアッセイで吸光度がばらつくのはなぜですか？",
    a: "分注量のばらつき、チップに残った前のサンプルの持ち込み、反応時間や温度の不均一、ウェル間の気泡など、複数の要因が重なります。この記事で扱っているチップの持ち込みは、そのうち低濃度側に影響が出やすい要因です。まず分注の手順を一定にすることが基本になります。" },
  { q: "ピペットのチップは毎回交換すべきですか？",
    a: "原則として交換します。この記事で紹介しているのは、低濃度から高濃度の順に扱えば持ち込みの影響が小さくなる場合がある、という考え方です。異なる試料間、標準液と未知試料の間、反応試薬を扱った後など、交換を省略してはいけない場面については本文で説明しています。" },
];

const references: Reference[] = [
  { title: "Pierce BCA Protein Assay Kit User Guide (MAN0011430)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011430_Pierce_BCA_Protein_Asy_UG.pdf",
    note: "BCAアッセイの標準手順。標準液の調製、試薬の添加量、インキュベーション条件が記載されています。" },
  { title: "How to Pipette Small Volumes with Handheld Manual Pipettes", publisher: "Eppendorf Lab Academy",
    url: "https://www.eppendorf.com/es-en/lab-academy/topics-methods-technology/pipetting-dispensing/how-to-pipette-small-volumes-with-handheld-manual-pipettes/",
    note: "チップの濡れ方や操作が分取量に与える影響についての解説。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="lab" />}
      lead={<>
        <p>BCAアッセイなど、濃度の異なる複数のタンパク質サンプルをピペットで分注するとき、サンプルごとにチップを交換するのは手間がかかります。</p>
        <p>このような操作では、低濃度のサンプルから高濃度のサンプルへ順番に扱うことで、条件によってはチップ交換の回数を減らせる場合があります。</p>
      </>}>

      <Callout kind="warn" title="はじめに:この小技が使える範囲">
        <p>これは<strong>同じ種類のサンプルどうし</strong>を分注するときの順番の話です。BCA試薬、標準液、サンプルなど、<strong>異なる試薬の間でチップを使い回すことはしません</strong>。</p>
      </Callout>

      <H2 id="when">サンプルごとのチップ交換が手間なとき</H2>
      <ul>
        <li>濃度の異なるサンプルを多数、同じ操作で分注するとき。</li>
        <li>チップの消費量や交換の手間を抑えたいとき。</li>
        <li>サンプル間の持ち込みが、求める精度に対して十分小さいと判断できるとき。</li>
      </ul>

      <H2 id="idea">なぜ低濃度から高濃度の順に扱うのか</H2>
      <p>高濃度サンプルを扱ったチップを低濃度サンプルに使い回すと、チップ内に残った高濃度サンプルが次のサンプルに混入し、濃度を変化させる可能性があります。</p>
      <p>一方、低濃度から高濃度の順に扱えば、前のサンプルが微量に残っていても、次の高濃度サンプルへの相対的な影響を小さくできる場合があります。</p>
      <CarryoverDiagram />

      <H2 id="how">実際の分注の進め方</H2>
      <Steps steps={[
        { title: "サンプルを低濃度から高濃度の順に並べる。" },
        { title: "同じ種類のサンプルを扱う操作であることを確認する。" },
        { title: "チップ内に前のサンプルが残りすぎないように注意する。" },
        { title: "次のサンプルへの持ち込みが測定精度に影響しない条件で実施する。" },
      ]} />

      <H2 id="never">順番にかかわらずチップを交換する場面</H2>
      <p>次の場合は、順番にかかわらずチップを交換します。</p>
      <ul>
        <li>高濃度から低濃度へ移るとき。</li>
        <li>BCA試薬、標準液、サンプルなど、異なる試薬や溶液に移るとき。</li>
        <li>高精度な定量を行うとき、または微量サンプルを扱うとき。</li>
        <li>サンプルの濃度の順番が分からないとき。</li>
        <li>使用するキットの説明書にチップ交換の指定があるとき。</li>
      </ul>

      <H2 id="cautions">この方法を使ってはいけない場面</H2>
      <Callout kind="warn">
        <ul>
          <li>この方法は、チップ交換を常に省略してよいという意味ではありません。</li>
          <li>高濃度から低濃度へ移る場合は、原則としてチップを交換します。</li>
          <li>BCA試薬、標準液、サンプルなど、異なる試薬間でチップを使い回さないでください。</li>
          <li>高精度な定量や微量サンプルの測定では、サンプルごとに新しいチップを使用する方が安全です。</li>
          <li>使用するBCAキットの説明書にチップ交換の指定がある場合は、メーカーの指示を優先してください。</li>
          <li>サンプル間でコンタミネーションが問題になる実験(核酸の増幅を伴う操作など)では、この方法は適しません。</li>
        </ul>
      </Callout>

      <H2 id="summary">まとめ：精度と効率の折り合い</H2>
      <p>低濃度から高濃度へ順番に扱うことは、サンプル間の持ち込みによる相対的な影響を抑えるための考え方の一つです。</p>
      <p>ただし、測定精度を優先する場合はチップを交換しましょう。作業効率と測定精度のバランスを考えて使い分けることが重要です。</p>
      <p className="hint">※本記事は実験操作上の工夫を紹介するものであり、すべてのBCAアッセイに適用できる標準操作ではありません。</p>
    </ArticleLayout>
  );
}
