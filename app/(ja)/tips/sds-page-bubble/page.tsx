import type { Metadata } from "next";
import { ArticleLayout, Callout, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { SdsBubbleDiagram, TipAssemblyDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/tips/sds-page-bubble");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "when", label: "こんなときに便利" },
  { id: "how", label: "チップを組み合わせて液体の吐出方向を調整する" },
  { id: "points", label: "この方法のポイント" },
  { id: "cautions", label: "注意点" },
  { id: "standard", label: "メーカー資料に基づく一般的な手順との関係" },
  { id: "summary", label: "まとめ" },
];

const faqs: Faq[] = [
  { q: "ゲルを作るとき(重合前)に入った気泡にも使えますか？",
    a: "この記事の方法は、重合済みのゲルを泳動装置にセットし、泳動バッファーを満たした後の場面を想定しています。ゲル作製時の気泡については、気泡が入らないように溶液を注ぐなど、ゲルや試薬のメーカーの手順に従ってください。" },
  { q: "この方法で気泡は必ず取れますか？",
    a: "必ず取り除けるとは限りません。気泡の位置や大きさ、装置の構造によって結果は変わります。強く吐出して無理に取ろうとせず、取れない場合は装置の取扱説明書に沿ってセットし直すことも検討してください。" },
  { q: "チップの組み合わせ方に決まりはありますか？",
    a: "決まった組み合わせはありません。研究室での実践例として紹介しているもので、使用する装置やチップに合わせて調整します。装置やガラス板を傷つけない形状にすることを優先してください。" },
];

const references: Reference[] = [
  { title: "Mini-PROTEAN Tetra Cell Instruction Manual", publisher: "Bio-Rad Laboratories", url: "https://www.bio-rad.com/webroot/web/pdf/lsr/literature/10007296.pdf",
    note: "ゲルカセットの組み立て・泳動槽へのセット方法など、装置の標準的な取り扱い。" },
  { title: "TGX and TGX Stain-Free FastCast Acrylamide Kit and Starter Kit Instruction Manual", publisher: "Bio-Rad Laboratories",
    url: "https://www.bio-rad.com/sites/default/files/webroot/web/pdf/lsr/literature/10033918.pdf", note: "ゲル溶液を注ぐ際に気泡を作らないようにする、ゲル作製時の手順。" },
  { title: "Precise Protein Gels User Guide", publisher: "Thermo Fisher Scientific", url: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011499_Precise_Protein_Gels_UG.pdf",
    note: "泳動前にピペットで泳動バッファーを流してウェル内の気泡を除く手順の記載があります(ウェル内の例)。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="lab" />}
      lead={<p>SDS-PAGE装置のガラス板間に残った気泡を、身近なピペットチップを組み合わせて取り除く小技です。専用器具を使わずに、泳動バッファーを吐出する方向を調整できます。</p>}>

      <H2 id="when">こんなときに便利</H2>
      <p>重合済みゲルをガラス板ごと泳動装置にセットし、泳動バッファーを満たした際、ゲルがない部分のガラス板間に気泡が残ることがあります。</p>
      <p>気泡が残ると、バッファーが十分に行き渡らず、泳動を始める前に取り除きたい場合があります。</p>
      <SdsBubbleDiagram />

      <H2 id="how">チップを組み合わせて液体の吐出方向を調整する</H2>
      <p>通常のピペットチップでは、ガラス板の間にある狭い部分へ液体を狙って吐出しにくい場合があります。</p>
      <p>そこで、チップを組み合わせて先端の形状を変え、液体が出ていく方向を調整します。</p>
      <p>ピペット本体に大きめのチップを装着し、<strong>その先端の開口部に中サイズのチップを差し込みます</strong>。チップが2本つながった状態になり、先端が細く長くなります。この中サイズのチップの先端を曲げて、液体が出ていく向きを決めます。</p>
      <TipAssemblyDiagram />
      <Steps steps={[
        { title: "ピペットに大きめのチップを装着する。" },
        { title: "大きめのチップの先端の開口部に、中サイズのチップを差し込む。" },
        { title: "中サイズのチップの先端を曲げ、液体を吐出する方向を調整する。" },
        { title: "気泡の近くに先端を向け、泳動バッファーを穏やかに吐出する。" },
        { title: "気泡をガラス板の間から押し出す。" },
      ]} />
      <p>この方法では、チップの先端形状を工夫することで、狙った方向に液体を流しやすくなります。</p>

      <H2 id="points">この方法のポイント</H2>
      <ul>
        <li>専用器具を使わず、一般的なピペットチップを活用できる。</li>
        <li>チップを組み合わせることで、狭いガラス板間にも先端を届かせやすくなる。</li>
        <li>先端を曲げることで、液体を吐出する方向を調整できる。</li>
        <li>強く液体を噴射せず、ガラス板やゲルを傷つけないようにする。</li>
      </ul>

      <H2 id="cautions">注意点</H2>
      <Callout kind="warn" title="この方法を使う前に">
        <ul>
          <li><strong>重合後</strong>のゲルを泳動装置にセットした後の操作です。ゲルを作製している段階(重合前)の気泡には使わず、ゲル作製はメーカーの手順に従ってください。</li>
          <li>ゲルそのものにチップを当てたり、ゲルを押したりしないでください。重合後のゲルを傷つけるような操作は避けます。</li>
          <li>強い圧力で液体を吐出せず、ゆっくり操作してください。</li>
          <li>気泡の位置を確認しながら操作してください。</li>
          <li>ガラス板やスペーサーをチップでこすったり、傷つけたりしないようにします。</li>
          <li>すべての気泡を除去できるとは限りません。</li>
          <li>未重合のアクリルアミド溶液を扱う場面(ゲル作製時など)では、手袋・保護めがねなど適切な保護具を使用してください。</li>
        </ul>
      </Callout>
      <Callout kind="lab">
        <p>※研究室での実践例です。チップの加工・組み合わせは使用する装置に合わせて行い、メーカーの取扱説明書に従ってください。</p>
      </Callout>

      <H2 id="standard">メーカー資料に基づく一般的な手順との関係</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>ゲルの作製や装置へのセットのしかたは、装置・ゲルのメーカーが手順を示しています。例えば、ゲル溶液をカセットに注ぐときは気泡ができないように注ぐこと、泳動前にピペットで泳動バッファーを流してウェル内の気泡を除くことなどが、メーカー資料に記載されています(参考資料を参照)。</p>
      <p>この記事の方法は、こうした標準的な手順を置き換えるものではありません。ゲルのない部分のガラス板間という届きにくい場所にバッファーを当てるための、研究室での工夫として紹介しています。</p>

      <H2 id="summary">まとめ</H2>
      <p>泳動装置にセットしたゲルのガラス板間に気泡が残った場合、大きめのチップと中サイズのチップを組み合わせ、先端を曲げて吐出方向を調整することで、気泡を取り除きやすくなる場合があります。</p>
      <p>特別な器具を追加せず、手元のピペットチップを活用できる工夫です。ただし、ゲルやガラス板を傷つけないこと、強く吐出しないことを優先してください。</p>
      <p className="hint">※本記事は研究室での実践例を紹介するものであり、すべての電気泳動装置・気泡の位置に適用できる標準操作ではありません。装置の構造や使用条件に応じて、安全に実施してください。</p>
    </ArticleLayout>
  );
}
