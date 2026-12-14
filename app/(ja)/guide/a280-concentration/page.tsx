import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, Eq, ExcelCta, H2, Steps, ToolCta, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/guide/a280-concentration");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "what", label: "1. A280とは？" },
  { id: "beer-lambert", label: "2. ランベルト・ベールの法則" },
  { id: "mg-per-ml", label: "3. モル濃度をmg/mLに変換する" },
  { id: "example", label: "4. 計算例：A280からタンパク質濃度を求める" },
  { id: "epsilon", label: "5. モル吸光係数εはどのように調べる？" },
  { id: "cautions", label: "6. A280測定で注意したいポイント" },
  { id: "oligomer", label: "7. モノマーとオリゴマー・粒子のA280計算" },
  { id: "tool", label: "8. モル比計算に活用する" },
];

const faqs: Faq[] = [
  { q: "A280が0.5なら、タンパク質濃度は0.5 mg/mLですか？",
    a: "必ずしもそうではありません。タンパク質のモル吸光係数、光路長、希釈倍率によって濃度は変わります。" },
  { q: "εが分からない場合はどうすればよいですか？",
    a: "配列情報からProtParamなどで理論値を計算する方法があります。ただし、実際の試料の状態や不純物によって測定値が影響される場合があります。" },
  { q: "A280とBCA法で濃度が違う場合は？",
    a: "測定原理が異なるため、必ずしも同じ値になるとは限りません。核酸やバッファー成分、タンパク質の種類、標準物質との反応性などを確認しましょう。" },
  { q: "A280が1.0のとき、タンパク質濃度は何mg/mLですか？",
    a: "タンパク質によって変わるため、一つに決まりません。質量吸光係数(ProtParamでいうAbs 0.1%)で割ると求まります。Thermo ScientificのNanoDrop資料では、BSAはε1% 6.7(= Abs 0.1% 0.67)、IgGは13.7(= Abs 0.1% 1.37)が挙げられています。この値を使うとA280 = 1.0はBSAで約1.5 mg/mL、IgGで約0.7 mg/mLとなり、2倍以上違います。同資料は、多くのタンパク質のε1%が4.0〜24.0の範囲に入るとしています。1 mg/mLのA280に換算すると0.4〜2.4にあたり、「A280 = 1.0ならおよそ1 mg/mL」という思い込みは外れることがあります。" },
  { q: "吸光度からタンパク質濃度を計算する式を教えてください。",
    a: "モル濃度を求める場合は c = A ÷ (ε × l) です。εはモル吸光係数(M⁻¹cm⁻¹)、lは光路長(cm)。mg/mLで求める場合は、質量吸光係数Abs 0.1%を使って 濃度(mg/mL) = A280 ÷ Abs 0.1% が簡単です。希釈して測定した場合は希釈倍率を掛けてください。" },
  { q: "ProtParamにεが2つ表示されますが、どちらを使えばよいですか？",
    a: "ProtParamはシステインがすべてシスチン(ジスルフィド結合)を形成していると仮定した値と、すべて還元されていると仮定した値の2つを出力します。還元剤を含むバッファー中であれば還元型、ジスルフィド結合が保たれている条件なら酸化型が近くなります。差が小さい場合も多いので、どちらを使ったか記録しておくことが大切です。" },
];

const references: Reference[] = [
  { title: "How to measure and predict the molar absorption coefficient of a protein (Protein Science, 1995, 4:2411–2423)", publisher: "Pace C.N. et al.",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2143013", note: "280 nm付近の吸収がTrp・Tyr・シスチンの含量に依存することと、εの測定・予測方法を扱った論文。" },
  { title: "ProtParam", publisher: "Expasy / SIB Swiss Institute of Bioinformatics", url: "https://web.expasy.org/protparam/",
    note: "アミノ酸配列から分子量や280 nmのモル吸光係数の理論値を計算できるツール。" },
  { title: "ProtParam documentation", publisher: "Expasy / SIB Swiss Institute of Bioinformatics", url: "https://web.expasy.org/protparam/protparam-doc.html",
    note: "εの計算方法と、多量体の扱いについての注意が記載されています。" },
  { title: "Thermo Scientific NanoDrop Spectrophotometers: Protein A280 (technical support bulletin)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/CAD/manuals/ts-nanodrop-a280-r2.pdf", note: "微量分光光度計でのA280測定の基礎とトラブルシューティング。" },
  { title: "Blanking with high absorbing buffers such as RIPA negatively affects Protein A280 measurements (T145)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/MSD/Technical-Notes/blanking-high-absorbing-buffers-T145.pdf", note: "紫外吸収の強いバッファーがA280測定に与える影響。" },
  { title: "Measuring Concentration", publisher: "Center for Macromolecular Interactions, Harvard Medical School", url: "https://cmi.hms.harvard.edu/measuring-concentration",
    note: "A280法とBCA法・Bradford法などの比較。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<>
        <p>タンパク質の濃度を測定する方法の一つに、280 nmの紫外吸光度（A280）を利用する方法があります。</p>
        <p>A280法は、タンパク質に含まれるトリプトファンやチロシンなどの芳香族アミノ酸による紫外吸収を利用します。</p>
        <p>モル吸光係数が分かっていれば、ランベルト・ベールの法則を用いてタンパク質濃度を計算できます。</p>
        <p>この記事では、A280からモル濃度・質量濃度を求める計算方法と、測定時に注意したいポイントを解説します。</p>
      </>}>

      <H2 id="what">1. A280とは？</H2>
      <p>A280とは、波長280 nmにおける吸光度です。</p>
      <p>タンパク質に含まれるトリプトファン（Trp）やチロシン（Tyr）などのアミノ酸は、280 nm付近の紫外光を吸収します。</p>
      <p>そのため、タンパク質の種類に応じたモル吸光係数（ε）が分かっていれば、吸光度から濃度を推定できます。</p>
      <p>ただし、A280法はすべての試料に適しているわけではありません。純度の高いタンパク質で利用しやすい一方、核酸など280 nm付近に吸収を持つ不純物が混入している場合は、測定値に影響することがあります。</p>

      <H2 id="beer-lambert">2. ランベルト・ベールの法則</H2>
      <p>A280による濃度計算には、ランベルト・ベールの法則を使用します。</p>
      <Eq label="A = ε × l × c"><var>A</var> = <var>ε</var> × <var>l</var> × <var>c</var></Eq>
      <DataTable caption="記号の意味" head={["記号", "意味", "単位"]} rows={[
        ["A", "吸光度", "（単位なし）"],
        ["ε", "モル吸光係数", "M⁻¹cm⁻¹"],
        ["l", "光路長", "cm"],
        ["c", "モル濃度", "mol/L"],
      ]} />
      <p>この式を濃度について整理すると、</p>
      <Eq><var>c</var> [mol/L] = A280 ÷ (<var>ε</var> × <var>l</var>)</Eq>
      <p>となります。</p>
      <p>測定前に試料を希釈している場合は、元の試料濃度に戻すために希釈倍率を掛けます。</p>
      <Eq>元の試料のモル濃度 [mol/L] = A280 × 希釈倍率 ÷ (<var>ε</var> × 光路長)</Eq>
      <p>希釈していない場合、希釈倍率は1です。</p>

      <H2 id="mg-per-ml">3. モル濃度をmg/mLに変換する</H2>
      <p>モル濃度から質量濃度に変換するには、タンパク質の分子量を使用します。</p>
      <p>分子量をDaで入力する場合、次の式が使えます。</p>
      <Eq>質量濃度 [mg/mL] = モル濃度 [mol/L] × 分子量 [Da]</Eq>
      <p>この式が成り立つのは、1 Daが数値上1 g/molに相当し、1 g/Lと1 mg/mLが同じ数値になるためです。</p>
      <p>例えば、分子量50,000 Daのタンパク質が20 µMであれば、</p>
      <Eq>20 × 10⁻⁶ × 50,000 = 1.0 mg/mL</Eq>
      <p>となります。</p>
      <Callout kind="warn" title="注意">
        <p>分子量をDaで使用する場合、1,000で割る必要はありません。</p>
      </Callout>
      <p>分子量をkDaで入力する場合は、</p>
      <Eq>質量濃度 [mg/mL] = モル濃度 [mol/L] × 分子量 [kDa] × 1,000</Eq>
      <p>となります。</p>
      <p>DaとkDaを混同すると、計算結果が1,000倍ずれるため注意してください。</p>

      <H2 id="example">4. 計算例：A280からタンパク質濃度を求める</H2>
      <p>以下の条件で計算します。</p>
      <DataTable caption="計算例の条件" head={["項目", "値"]} rows={[
        ["分子量", "50,000 Da"],
        ["モル吸光係数 ε", "50,000 M⁻¹cm⁻¹"],
        ["A280", "0.5"],
        ["希釈倍率", "2"],
        ["光路長", "1 cm"],
      ]} />
      <Steps steps={[
        { title: "モル濃度を求める",
          eq: <><span className="eq-line"><var>c</var> = (0.5 × 2) ÷ (50,000 × 1)</span><span className="eq-line"><var>c</var> = 0.00002 mol/L</span></>,
          result: <>つまり、<var>c</var> = 2.0 × 10⁻⁵ mol/L となります。</> },
        { title: "質量濃度に変換する",
          eq: <><span className="eq-line">質量濃度 = 2.0 × 10⁻⁵ × 50,000</span><span className="eq-line">= 1.0 mg/mL</span></> },
      ]} />
      <p>したがって、元のタンパク質溶液の濃度は<strong>1.0 mg/mL</strong>です。</p>

      <H2 id="epsilon">5. モル吸光係数εはどのように調べる？</H2>
      <p>モル吸光係数εは、タンパク質のアミノ酸配列に依存します。</p>
      <p>一般的には、配列情報をもとに計算した値や、メーカーが提供する値を利用します。</p>
      <p>例えば、ExPASy ProtParamでは、アミノ酸配列から理論的な分子量や280 nmにおけるモル吸光係数を計算できます。</p>
      <p><a href="https://web.expasy.org/protparam/" target="_blank" rel="noopener noreferrer">ExPASy ProtParam</a></p>
      <p>タグや融合タンパク質が付加されている場合は、原則として実際に測定するタンパク質に対応した配列を使用します。タグの有無や切断状態が異なる場合、理論値も変わる可能性があります。</p>

      <H2 id="cautions">6. A280測定で注意したいポイント</H2>
      <h3>① ブランク補正を行う</h3>
      <p>タンパク質を溶かしているバッファー自体が紫外吸収を持つ場合があります。</p>
      <p>試料と同じバッファーをブランクとして測定し、バックグラウンドの影響を補正しましょう。</p>
      <h3>② 核酸の混入に注意する</h3>
      <p>DNAやRNAが混入すると、A280によるタンパク質濃度の推定に影響することがあります。</p>
      <p>必要に応じてA260/A280比や他の定量法も確認します。ただし、A260/A280比だけで試料の純度や核酸混入量を完全に判断できるわけではありません。</p>
      <h3>③ 測定装置の光路長を確認する</h3>
      <p>キュベットと微量分光光度計では、光路長が異なる場合があります。</p>
      <p>計算には、使用装置が実際に採用している光路長を使用してください。装置側で光路長補正や濃度換算が行われている場合は、同じ補正を二重に適用しないようにします。</p>
      <h3>④ 吸光度が測定範囲に入っているか確認する</h3>
      <p>吸光度が高すぎる場合や、測定下限に近い場合は、濃度の推定精度が低下する可能性があります。</p>
      <p>適切な測定範囲は装置や測定条件によって異なるため、使用機器の仕様を確認してください。</p>
      <h3>⑤ タンパク質の種類によってはA280が適さない</h3>
      <p>トリプトファンやチロシンが少ないタンパク質、複数のタンパク質が混在する試料、紫外吸収を持つ成分が含まれる試料では、A280だけで正確に定量できない場合があります。</p>
      <p>その場合はBCA法やBradford法など、試料に適した別の定量法も検討しましょう。</p>

      <H2 id="oligomer">7. モノマーとオリゴマー・粒子のA280計算</H2>
      <p>オリゴマーや多量体粒子を扱う場合は、分子量とモル吸光係数の基準を一致させることが重要です。</p>
      <DataTable caption="分子量とεの組み合わせ" head={["計算の基準", "分子量", "モル吸光係数 ε"]} rows={[
        ["粒子1個を1分子とする", "粒子全体の分子量", "粒子全体のε"],
        ["サブユニット1個を1分子とする", "サブユニットの分子量", "サブユニットのε"],
      ]} />
      <p>例えば、60量体の粒子を1分子として濃度を計算する場合は、粒子全体の分子量と粒子全体のモル吸光係数を組み合わせます。</p>
      <p>一方、サブユニット1個を基準に計算する場合は、サブユニットの分子量とサブユニットのモル吸光係数を組み合わせます。</p>
      <Callout kind="warn">
        <p>分子量だけを粒子全体に換算し、εをサブユニットの値のままにするなど、基準が不一致にならないように注意してください。</p>
      </Callout>

      <H2 id="tool">8. モル比計算に活用する</H2>
      <p>タンパク質濃度が分かったら、次は目的のモル比に必要な質量と添加体積を計算できます。</p>
      <ToolCta />
      <ExcelCta>Excel版Protein Complex Prep Calculatorでは、A280の吸光度、モル吸光係数、希釈倍率、光路長を入力し、算出した濃度をモル比計算に利用できます。</ExcelCta>
      <p className="hint">※A280による濃度は、入力した分子量・モル吸光係数・光路長などを前提にした推定値です。重要な実験では、適切な定量法との比較や測定条件の確認を行ってください。</p>
    </ArticleLayout>
  );
}
