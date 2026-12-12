import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, Eq, ExcelCta, H2, Steps, ToolCta, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/guide/molar-ratio");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "what", label: "1. モル比とは？" },
  { id: "units", label: "2. 分子量・質量・物質量の換算" },
  { id: "procedure", label: "3. モル比から必要量を計算する手順" },
  { id: "example-monomer", label: "4. 計算例①：モノマー同士を1：2で混合する場合" },
  { id: "example-particle", label: "5. 計算例②：60量体粒子とモノマーを混合する場合" },
  { id: "basis", label: "6. モノマー基準と粒子基準の違い" },
  { id: "mistakes", label: "7. よくある計算ミス" },
  { id: "tool", label: "8. 無料計算ツール" },
];

const faqs: Faq[] = [
  { q: "A：B＝1：1なら、同じ質量を混ぜればよいですか？",
    a: "いいえ。分子量が異なる場合、同じ質量でも物質量は異なります。モル比を1：1にするには、分子量に応じて必要質量を調整します。" },
  { q: "オリゴマーの分子量はどう入力すればよいですか？",
    a: "粒子1個を基準に計算する場合は、サブユニットの分子量にサブユニット数を掛けた値を使用します。" },
  { q: "計算した添加体積を混ぜれば、必ず複合体が形成されますか？",
    a: "必ずしもそうではありません。計算できるのは投入する物質量の比率です。結合親和性、反応時間、温度、バッファー組成、タンパク質の安定性などによって、実際の複合体形成率は変わります。" },
];

const references: Reference[] = [
  { title: "dalton (IUPAC Compendium of Chemical Terminology, the Gold Book)", publisher: "IUPAC", url: "https://old.goldbook.iupac.org/html/D/D01514.html",
    note: "Da(ダルトン)の定義。統一原子質量単位と等しい非SI単位として説明されています。" },
  { title: "ProtParam documentation", publisher: "Expasy / SIB Swiss Institute of Bioinformatics", url: "https://web.expasy.org/protparam/protparam-doc.html",
    note: "配列から分子量などを計算するツールの解説。二量体・多量体を形成するかどうかはツール側では判断されない点に触れています。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<>
        <p>タンパク質Aとタンパク質Bを混合して複合体を調製するとき、「A：B＝1：1」や「1：2」といったモル比を指定することがあります。</p>
        <p>このとき、単純に同じ質量を混ぜればよいわけではありません。タンパク質ごとに分子量が異なるため、同じ質量でも含まれる分子数は異なります。</p>
        <p>この記事では、タンパク質の分子量と濃度から、目的のモル比に必要な質量・添加体積を計算する方法を解説します。モノマーだけでなく、オリゴマーや多量体粒子を扱う場合の考え方も紹介します。</p>
      </>}>

      <H2 id="what">1. モル比とは？</H2>
      <p>モル比とは、混合する物質の物質量（mol）の比率です。</p>
      <p>例えば、A：B＝1：2の場合、Aの分子数に対してBの分子数が2倍になるように混合します。</p>
      <p>ここで重要なのは、<strong>モル比は質量の比ではない</strong>ということです。</p>
      <p>分子量が異なるタンパク質を同じ質量ずつ混ぜても、モル比が1：1になるとは限りません。</p>

      <H2 id="units">2. 分子量・質量・物質量の換算</H2>
      <p>タンパク質の分子量はDaまたはkDaで表されます。</p>
      <ul>
        <li>1 kDa = 1,000 Da</li>
        <li>1 kDa = 1 µg/nmol</li>
      </ul>
      <p>この関係から、次の式が使えます。</p>
      <h3>物質量（nmol）</h3>
      <Eq>物質量 [nmol] = 質量 [µg] ÷ 分子量 [kDa]</Eq>
      <h3>必要な質量（µg）</h3>
      <Eq>質量 [µg] = 物質量 [nmol] × 分子量 [kDa]</Eq>
      <p>また、タンパク質溶液の濃度がmg/mLで分かっている場合、添加体積は次の式で求められます。</p>
      <h3>添加体積（µL）</h3>
      <Eq>添加体積 [µL] = 必要な質量 [µg] ÷ 濃度 [mg/mL]</Eq>
      <p>これは、1 mg/mL = 1 µg/µL という関係を利用しています。</p>

      <H2 id="procedure">3. モル比から必要量を計算する手順</H2>
      <p>A：B＝1：2で混合する場合を考えます。</p>
      <ol>
        <li>基準にするタンパク質（例えばA）の使用質量を決める。</li>
        <li>Aの分子量からAの物質量を求める。</li>
        <li>目的のモル比に従ってBの物質量を求める。</li>
        <li>Bの分子量を掛けて、Bに必要な質量を求める。</li>
        <li>それぞれのタンパク質濃度で割り、添加体積を求める。</li>
      </ol>

      <H2 id="example-monomer">4. 計算例①：モノマー同士を1：2で混合する場合</H2>
      <p>以下の条件で計算します。</p>
      <DataTable caption="計算例①の条件" head={["項目", "タンパク質A", "タンパク質B"]} rows={[
        ["分子量", "38,000 Da", "80,000 Da"],
        ["分子量（kDa）", "38 kDa", "80 kDa"],
        ["濃度", "2.0 mg/mL", "4.0 mg/mL"],
        ["使用質量", "10 µg", "計算する量"],
      ]} />
      <p>目標モル比はA：B＝1：2とします。</p>
      <Steps steps={[
        { title: "Aの物質量を求める", body: <p>Aの物質量は、</p>, eq: "10 ÷ 38 = 0.263 nmol", result: "となります。" },
        { title: "Bの物質量を求める", body: <p>A：B＝1：2なので、BはAの2倍の物質量が必要です。</p>, eq: "0.263 × 2 = 0.526 nmol" },
        { title: "Bの必要質量を求める", eq: "0.526 × 80 = 42.1 µg" },
        { title: "添加体積を求める", eq: <><span className="eq-line">A：10 ÷ 2.0 = 5.00 µL</span><span className="eq-line">B：42.1 ÷ 4.0 = 10.5 µL</span></> },
      ]} />
      <DataTable caption="計算例①の結果" head={["", "タンパク質A", "タンパク質B"]} rows={[
        ["物質量", "0.263 nmol", "0.526 nmol"],
        ["質量", "10 µg", "42.1 µg"],
        ["添加体積", "5.00 µL", "約10.5 µL"],
      ]} />
      <p>したがって、Aを5.00 µL、Bを約10.5 µL混合すると、目的のモル比A：B＝1：2になります。</p>
      <p>添加体積の合計は約15.5 µLです。</p>

      <H2 id="example-particle">5. 計算例②：60量体粒子とモノマーを混合する場合</H2>
      <p>オリゴマーや多量体粒子を扱う場合は、<strong>何を1分子として数えるか</strong>が重要になります。</p>
      <p>ここでは、60個のサブユニットから構成される粒子Aと、モノマーBを考えます。</p>
      <DataTable caption="計算例②の条件" head={["項目", "粒子A", "モノマーB"]} rows={[
        ["サブユニット分子量", "25,000 Da", "50,000 Da"],
        ["サブユニット数", "60", "1"],
        ["粒子・分子の分子量", "1,500,000 Da", "50,000 Da"],
        ["濃度", "1.5 mg/mL", "2.5 mg/mL"],
      ]} />
      <p>粒子Aを15 µg使用し、粒子A：モノマーB＝1：30（粒子数基準）で混合します。</p>
      <Steps steps={[
        { title: "粒子Aの分子量を求める", eq: "25,000 × 60 = 1,500,000 Da", result: "つまり、粒子Aの分子量は1,500 kDaです。" },
        { title: "粒子Aの物質量を求める", eq: "15 ÷ 1,500 = 0.010 nmol", body: <p>ここでは、1粒子を1分子として計算しています。</p> },
        { title: "Bの物質量を求める", body: <p>粒子A：B＝1：30なので、</p>, eq: "0.010 × 30 = 0.300 nmol" },
        { title: "Bの必要質量を求める", eq: "0.300 × 50 = 15 µg" },
        { title: "添加体積を求める", eq: <><span className="eq-line">A：15 ÷ 1.5 = 10.0 µL</span><span className="eq-line">B：15 ÷ 2.5 = 6.00 µL</span></> },
      ]} />
      <p>したがって、粒子Aを10.0 µL、モノマーBを6.00 µL混合します。</p>
      <p>この条件では、粒子数基準でA：B＝1：30となります。</p>

      <H2 id="basis">6. モノマー基準と粒子基準の違い</H2>
      <p>オリゴマーや多量体粒子を扱う場合は、モル比の基準を明確にする必要があります。</p>
      <p>例えば60量体の粒子AとモノマーBの場合、</p>
      <ul>
        <li><strong>粒子基準の1：1</strong>：粒子A 1個に対してB 1分子</li>
        <li><strong>サブユニット基準の1：1</strong>：粒子Aのサブユニット1個に対してB 1分子</li>
      </ul>
      <p>となります。</p>
      <p>60量体では、粒子基準のA：B＝1：1は、サブユニット数を基準にするとA：B＝60：1に相当します。</p>
      <p>計算前に、モノマー・サブユニット・粒子のどれを1分子として扱うのかを決めておきましょう。</p>
      <Callout kind="warn">
        <p>なお、計算上の粒子数と、実際の溶液中で形成されている粒子数が一致するとは限りません。粒子の解離、凝集、構成比のばらつきなどがある場合は、実際の試料状態も考慮する必要があります。</p>
      </Callout>

      <H2 id="mistakes">7. よくある計算ミス</H2>
      <h3>① DaとkDaを取り違える</h3>
      <p>38.2 kDaのタンパク質をDaで入力する場合は、38,200 Daとします。</p>
      <p>38.2をそのままDaとして入力すると、計算結果が1,000倍ずれてしまいます。</p>
      <h3>② 質量比とモル比を混同する</h3>
      <p>A：B＝1：1という指定が質量比なのか、モル比なのかを確認しましょう。</p>
      <p>通常、複合体調製で分子数を基準に混合する場合はモル比を使用します。</p>
      <h3>③ 粒子の分子量を考慮しない</h3>
      <p>60量体を粒子1個として扱う場合、サブユニット1個の分子量ではなく、粒子全体の分子量を使用します。</p>
      <h3>④ 添加体積だけで判断する</h3>
      <p>添加体積が同じでも、濃度や分子量が異なれば物質量は異なります。目的のモル比になっているかを確認しましょう。</p>

      <H2 id="tool">8. 無料計算ツール</H2>
      <ToolCta>分子量・濃度・目標モル比を入力するだけで、必要質量と添加体積を計算できます。</ToolCta>
      <ExcelCta>最大12条件を一度に比較したい場合、モノマー・オリゴマー・粒子基準を切り替えたい場合、A280からの濃度算出や事前希釈までまとめて管理したい場合は、Excel版Protein Complex Prep Calculatorをご利用ください。</ExcelCta>
      <p className="hint">※計算結果は投入量の理論値です。実際の調製では、試料の安定性や回収ロス、使用する器具の精度も考慮してください。</p>
    </ArticleLayout>
  );
}
