import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { PrimerDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/tips/pcr-restriction-site");
export const metadata: Metadata = articleMetadata(page);

const NEB_CLEAVAGE = "https://www.neb.com/en-us/tools-and-resources/usage-guidelines/cleavage-close-to-the-end-of-dna-fragments";

const toc: TocItem[] = [
  { id: "when", label: "インサートに使える制限酵素サイトがないとき" },
  { id: "idea", label: "プライマーに認識配列を付けると何が起きるか" },
  { id: "structure", label: "プライマーの構成：付加塩基・認識配列・アニーリング領域" },
  { id: "flow", label: "設計から制限酵素処理までの流れ" },
  { id: "design", label: "切れない・入らない原因と設計上の対策" },
  { id: "seamless", label: "シームレスクローニングとの違い" },
  { id: "summary", label: "まとめ：制限酵素サイトを後から足す" },
];

const faqs: Faq[] = [
  { q: "付加塩基は何塩基にすればよいですか？",
    a: "NEBは目安として、認識配列の5′側に6塩基を加える設計を紹介しています。ただし必要な塩基数は制限酵素ごとに異なり、NEBは酵素別に実験的に調べた一覧表を公開しています。使用する制限酵素のメーカー資料を確認してください。" },
  { q: "付加塩基はどんな配列でもよいですか？",
    a: "いいえ。NEBは、加える塩基がパリンドローム(回文配列)にならないこと、プライマーダイマーを作らないことに注意するよう案内しています。" },
  { q: "インサートの内部に同じ認識配列があるとどうなりますか？",
    a: "制限酵素処理でインサートが分断される可能性があります。設計前に目的DNAの配列を確認し、内部に認識配列がない酵素を選びます。" },
  { q: "シームレスクローニングでも制限酵素サイトを入れる必要がありますか？",
    a: "通常は必要ありません。Gibson Assemblyなどは、DNA断片間の相同なオーバーラップ配列を利用して連結するため、原理が異なります。" },
];

const references: Reference[] = [
  { title: "Cleavage Close to the End of DNA Fragments", publisher: "New England Biolabs", url: NEB_CLEAVAGE,
    note: "制限酵素ごとに、DNA末端から何塩基離れていれば切断できるかを実験的に調べた一覧表。一覧にない酵素については、認識配列の両側に6塩基を加えることが一般的な目安として示されています。" },
  { title: "Restriction Enzyme Digest Protocol: Cutting Close to DNA End", publisher: "New England Biolabs",
    url: "https://www.neb.com/en-us/tools-and-resources/video-library/restriction-enzyme-digest-protocol-cutting-close-to-dna-end",
    note: "プライマーに制限酵素サイトを設計する際の、付加塩基の目安と選び方の解説。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="standard" />}
      lead={<>
        <p>制限酵素を使ってベクターとインサートを連結したいものの、目的のDNA断片に適切な制限酵素認識配列が存在しないことがあります。</p>
        <p>このような場合、PCRプライマーの5′末端側に制限酵素認識配列を追加することで、目的のDNA断片に新たな制限酵素サイトを導入できます。</p>
      </>}>

      <H2 id="when">インサートに使える制限酵素サイトがないとき</H2>
      <ul>
        <li>ベクターのクローニング部位に合う制限酵素サイトが、インサート側にないとき。</li>
        <li>方向性を決めてインサートを挿入したいとき。</li>
        <li>すでに手元にあるPCRのテンプレートから、制限酵素処理に使える断片を作りたいとき。</li>
      </ul>

      <H2 id="idea">プライマーに認識配列を付けると何が起きるか</H2>
      <p>PCRプライマーの5′側に制限酵素認識配列を付加しておくと、そのプライマーを用いて増幅したPCR産物にも、その配列が導入されます。</p>
      <p>その後、PCR産物を対応する制限酵素で処理することで、目的の制限酵素サイトを持つDNA断片を作製できます。</p>

      <H2 id="structure">プライマーの構成：付加塩基・認識配列・アニーリング領域</H2>
      <p>制限酵素サイトを追加する場合、プライマーは次の3つの領域から構成します。</p>
      <PrimerDiagram />
      <ol>
        <li><strong>5′末端の付加塩基</strong>：制限酵素がDNA末端付近を効率よく認識・切断するために追加する塩基。</li>
        <li><strong>制限酵素認識配列</strong>：使用する制限酵素に対応した配列。</li>
        <li><strong>目的DNAへのアニーリング領域</strong>：PCRで増幅したい配列に結合する部分。</li>
      </ol>

      <H2 id="flow">設計から制限酵素処理までの流れ</H2>
      <Steps steps={[
        { title: "ベクターのクローニング部位を確認し、使用する制限酵素を選択する。" },
        { title: "インサート内部に同じ制限酵素認識配列が存在しないことを確認する。" },
        { title: "PCRプライマーの5′側に制限酵素認識配列と必要な付加塩基を追加する。" },
        { title: "設計したプライマーを使用して目的DNAをPCR増幅する。" },
        { title: "PCR産物を適切に精製する。" },
        { title: "PCR産物とベクターを対応する制限酵素で処理する。" },
        { title: "必要に応じてDNA断片を精製し、ライゲーションを行う。" },
      ]} />

      <H2 id="design">切れない・入らない原因と設計上の対策</H2>
      <h3>1. 制限酵素サイトの前に付加塩基を入れる</h3>
      <p>制限酵素によっては、DNA断片の末端に認識配列があるだけでは効率よく切断できない場合があります。</p>
      <p>そのため、認識配列の5′側に追加の塩基を設けます。</p>
      <p>NEBでは、制限酵素認識配列の上流に6塩基を追加する設計例を推奨しています。ただし、必要な付加塩基数は酵素によって異なるため、使用する制限酵素のメーカー資料を確認してください。NEBは、酵素ごとに末端から何塩基必要かを調べた<a href={NEB_CLEAVAGE} target="_blank" rel="noopener noreferrer">一覧表</a>を公開しています。</p>
      <Callout kind="warn" title="付加塩基の配列にも注意">
        <p>NEBは、加える塩基がパリンドローム(回文配列)にならないこと、プライマーダイマーを作らないことにも注意するよう案内しています。</p>
      </Callout>
      <h3>2. インサート内部に認識配列がないことを確認する</h3>
      <p>追加する制限酵素サイトが目的DNAの内部にも存在すると、制限酵素処理によってインサートが分断される可能性があります。</p>
      <p>事前に配列を確認してください。</p>
      <h3>3. ベクター側の制限酵素サイトも確認する</h3>
      <p>ベクターの目的の挿入位置に適切な制限酵素サイトがあることを確認します。</p>
      <p>異なる2種類の制限酵素を使うと、方向性を持たせたクローニングが可能になります。</p>
      <h3>4. PCRプライマーの設計にも注意する</h3>
      <p>制限酵素サイトを追加するとプライマー全長が長くなります。</p>
      <p>アニーリング領域のTm、GC含量、二次構造、プライマーダイマーなども確認してください。</p>

      <H2 id="seamless">シームレスクローニングとの違い</H2>
      <p>この方法は、制限酵素とライゲーションを利用するクローニングのための準備方法です。</p>
      <p>Gibson Assemblyなどのシームレスクローニングとは原理が異なります。</p>
      <DataTable caption="DNA断片の連結原理の違い" head={["方法", "DNA断片の連結原理"]} rows={[
        ["制限酵素・ライゲーション", "制限酵素で作った相補的な末端を利用"],
        ["Gibson Assemblyなど", "DNA断片間の相同なオーバーラップ配列を利用"],
      ]} />
      <p>シームレスクローニングでは、通常、制限酵素認識配列を導入する必要はありません。</p>

      <H2 id="summary">まとめ：制限酵素サイトを後から足す</H2>
      <p>目的DNAに制限酵素認識配列が存在しない場合でも、PCRプライマーの5′側に認識配列を追加することで、制限酵素処理に利用できるDNA断片を作製できます。</p>
      <p>ベクターの構造やインサート配列を確認したうえでプライマーを設計すれば、クローニング方法の選択肢を広げることができます。</p>
      <p className="hint">※使用する制限酵素の認識配列、末端付加塩基数、反応条件は、各メーカーの最新資料に従ってください。</p>
    </ArticleLayout>
  );
}
