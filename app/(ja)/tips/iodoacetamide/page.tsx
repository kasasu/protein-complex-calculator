import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/tips/iodoacetamide");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "why", label: "還元だけでは足りない理由" },
  { id: "reaction", label: "何が起きているのか" },
  { id: "conditions", label: "よく使われる条件" },
  { id: "dark", label: "遮光と用時調製が必要な理由" },
  { id: "quench", label: "余ったヨードアセトアミドはどうなるか" },
  { id: "over", label: "過剰アルキル化:システイン以外が修飾される" },
  { id: "caa", label: "他のアルキル化試薬との比較" },
  { id: "safety", label: "取り扱い上の注意" },
];

const faqs: Faq[] = [
  { q: "DTTの後にヨードアセトアミドを入れるのはなぜですか？",
    a: "還元で生じた遊離のSH基は、そのままでは再び酸化してジスルフィド結合に戻ります。ヨードアセトアミドはSH基に共有結合してカルバミドメチル基を付け、再酸化できない形に固定します。還元の前に入れても、まだ開いていないジスルフィド結合には作用しません。" },
  { q: "ヨードアセトアミドはなぜ遮光するのですか？",
    a: "ヨードアセトアミドは光に不安定なためです。試薬メーカーは遮光保存と用時調製を指示しており、ストック溶液を作り置きしないよう案内しています。反応中もアルミホイルで覆うか暗所に置くのが一般的です。" },
  { q: "ヨードアセトアミド溶液は作り置きできますか？",
    a: "推奨されません。粉末は−20℃や4℃で遮光保存できますが、溶液は使用直前に調製するよう複数のメーカーが指示しています。前日に溶かしたものを使うと、アルキル化が不完全になることがあります。" },
  { q: "アルキル化で分子量はいくつ増えますか？",
    a: "システイン1残基あたりカルバミドメチル基が付加します。Thermo Scientificはこの付加を57.07 Daと記載しています。質量分析では、この増加分を固定修飾として検索条件に入れます。検索ソフトに入力する値としては、モノアイソトピック質量57.0215(平均質量57.0520)を使います。" },
  { q: "余ったヨードアセトアミドは消化の前に止める必要がありますか？",
    a: "アルキル化の後に加えた還元剤は、残っているヨードアセトアミドと反応します。この性質を利用して、DTTを追い足すことで過剰分を消費させる手順が広く使われています。止めずに進めると、酵素やペプチドが意図せず修飾される可能性があります。" },
  { q: "ヨードアセトアミドと他のアルキル化試薬はどちらがよいですか？",
    a: "系統的に比較した研究で結論が割れています。ヨウ素系試薬は目的外のアルキル化が3〜10倍多いとしてアクリルアミドを推奨する報告がある一方、ヨードアセトアミドはシステインのアルキル化が最も完全で副反応も少なかったとする報告もあります。後者はクロロアセトアミドを比較対象に含んでいません。測定対象や下流の解析に合わせて判断してください。" },
  { q: "メチオニンがアルキル化されると何が困るのですか？",
    a: "アルキル化されたメチオニンは質量分析の過程で中性脱離を起こし、該当ペプチドが同定できなくなることがあります。ある比較研究では、メチオニンを含むペプチドの同定数がヨウ素系と非ヨウ素系の試薬で9倍以上違ったと報告されています。" },
  { q: "システインを含まないタンパク質でもアルキル化は必要ですか？",
    a: "ジスルフィド結合も遊離システインも無いのであれば、アルキル化で得られるものはありません。副反応のリスクだけが残るため、配列が分かっている場合は省略を検討できます。" },
];

const references: Reference[] = [
  { title: "Pierce Iodoacetamide, Single-Use (MAN0011661)", publisher: "Thermo Fisher Scientific",
    url: "https://documents.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011661_Iodoacetamide_SgleUse_UG.pdf",
    note: "還元後のアルキル化でカルバミドメチル基(57.07 Da)が共有結合し、ジスルフィド結合の生成を防ぐこと、アルキル化後に加えた還元剤が過剰なヨードアセトアミドと反応することが記載されています。" },
  { title: "Protocols — In-gel digestion / In-solution digestion", publisher: "Proteome Exploration Laboratory, Caltech",
    url: "https://pel.caltech.edu/resources/protocols",
    note: "100 mM重炭酸アンモニウム中の55 mMヨードアセトアミドを用時調製し遮光、室温20分という条件。別の手順では250 mMを室温15分・遮光としています。" },
  { title: "Iodoacetamide, PTMScan Qualified #88931", publisher: "Cell Signaling Technology",
    url: "https://www.cellsignal.com/products/88931",
    note: "粉末は4℃で乾燥・遮光保存し、溶液は実験ごとに用時調製するよう指示されています。" },
  { title: "Iodoacetamide — Stability and storage", publisher: "Selleck Chemicals",
    url: "https://www.selleckchem.com/products/iodoacetamide/stability.html",
    note: "光に敏感であること、遮光保存と光への曝露を最小限にすること、ストック溶液の保存は推奨されないことが記載されています。" },
  { title: "Systematic Evaluation of Protein Reduction and Alkylation Reveals Massive Unspecific Side Effects by Iodine-containing Reagents", publisher: "Molecular & Cellular Proteomics (PMC5500753)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5500753/",
    note: "DTT・TCEP・BME × ヨードアセトアミド・ヨード酢酸・アクリルアミド・クロロアセトアミドの13条件を比較。ヨウ素系試薬を避けるよう結論しています。" },
  { title: "Evaluation and optimization of reduction and alkylation methods to maximize peptide identification with MS-based proteomics", publisher: "Molecular BioSystems (PMC5698164)",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5698164/",
    note: "4種のアルキル化試薬を比較し、ヨードアセトアミドがシステインのアルキル化率が最も高く、不完全アルキル化と副反応が最も少なかったと報告しています。上記の研究と結論が異なります。" },
  { title: "Protocol: In-Gel Digest", publisher: "Advanced Analysis Centre, University of Guelph",
    url: "https://www.uoguelph.ca/aac/system/files/Protocol_In-Gel%20Digest.pdf",
    note: "アルキル化によりS-カルボキシアミドメチルシステインが生成し、再酸化してジスルフィド結合を作れなくなるという説明。" },
  { title: "CAMCheck Kit Protocol", publisher: "JPT Peptide Technologies",
    url: "https://www.jpt.com/media/4c/ed/3b/1619087291/Protocol_CAMCheck_Kit.pdf",
    note: "終濃度10 mMのヨードアセトアミド、またはクロロアセトアミドなら50 mMという条件が示されています。" },
  { title: "Iodoacetamide — Material Safety Data Sheet (ACC# 50713)", publisher: "Fisher Scientific",
    url: "https://fscimage.fishersci.com/msds/50713.htm",
    note: "経口毒性、眼・皮膚への刺激性、実験での変異原性の報告など、取り扱い上の注意が記載されています。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<p>SDS-PAGEの試料調製やプロテオーム解析の手順書には、「DTTで還元したあとヨードアセトアミドを加え、遮光して室温20分」とだけ書かれていることがよくあります。なぜ還元の後なのか、なぜ遮光なのか、入れすぎると何が起きるのか。手順の背後にある理由を、メーカー資料と比較研究にあたって整理します。</p>}>

      <H2 id="why">還元だけでは足りない理由</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>DTTやTCEP、2-メルカプトエタノールはジスルフィド結合を切り、システインを遊離のSH基に変えます。しかしSH基は反応性が高く、還元剤が薄まったり空気に触れたりすると、再び酸化してジスルフィド結合に戻ります。</p>
      <p>このとき厄介なのは、元と同じ相手と結合するとは限らないことです。別のシステインと結びつく「かけ違い」が起きると、タンパク質の立体構造が元とは違う形で固定され、プロテアーゼが切断部位に近づけなくなります。</p>
      <p>ヨードアセトアミド(IAA、2-iodoacetamide)は、この遊離SH基を化学的にふさぐために加えます。<SourceBadge kind="standard" />University of Guelphのプロトコルでは、アルキル化によりS-カルボキシアミドメチルシステインが生成し、これは再酸化してジスルフィド結合を作ることができないと説明されています。同じ資料は、この工程を行わないと、システインを含むペプチドが同程度には同定できないと述べています。</p>

      <H2 id="reaction">何が起きているのか</H2>
      <p>ヨードアセトアミドのヨウ素は脱離基として働き、チオラート(S⁻)がα位の炭素を攻撃します。ヨウ化物イオンが外れ、硫黄に–CH₂–CONH₂(カルバミドメチル基)が共有結合します。</p>
      <p>反応はチオラート型のSHに対して進むため、pHが低すぎると進みません。多くのプロトコルがpH 8前後の重炭酸アンモニウムやTris緩衝液を使うのはこのためです。ただし後述のとおり、このpHは副反応も起こりやすくする条件でもあります。</p>
      <Callout kind="standard" title="質量変化">
        <p>Thermo Scientificは、システイン還元後のヨードアセトアミドによるアルキル化で<strong>カルバミドメチル基(57.07 Da)</strong>が共有結合すると記載しています。質量分析では、この増加分をシステインの固定修飾として検索条件に設定します。検索ソフトに入力する値は、モノアイソトピック質量<strong>57.0215</strong>(平均質量57.0520)です。57.07は平均質量を丸めた値なので、ppm単位の許容幅で検索する場合はそのまま入れないでください。</p>
      </Callout>
      <p>なお、ヨード酢酸(iodoacetic acid)を使うとカルボキシメチル基が付き、負電荷が導入されます。ヨードアセトアミドは中性のアミド基を導入するため電荷が変わりません。両者は別の試薬で、付加質量も異なります。</p>

      <H2 id="conditions">よく使われる条件</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>濃度と時間はプロトコルによって幅があります。代表的な記載を並べます。</p>
      <DataTable
        caption="各機関・メーカーが公開しているアルキル化条件"
        head={["出典", "濃度", "条件"]}
        rows={[
          ["Caltech PEL(ゲル内消化)", "55 mM(100 mM重炭酸アンモニウム中)", "室温20分・遮光・用時調製"],
          ["Caltech PEL(溶液内消化)", "250 mMを少量添加", "室温15分・遮光"],
          ["JPT CAMCheck", "終濃度10 mM", "25℃ 30分・遮光"],
          ["JPT CAMCheck(クロロアセトアミドの場合)", "終濃度50 mM", "25℃ 30分・遮光"],
        ]}
      />
      <p>濃度に幅があるのは、試料中のSH基の総量(タンパク質量と還元剤の残存量)に対して十分な過剰量が要るためです。還元剤が多く残っていれば、その分ヨードアセトアミドが消費されます。</p>
      <Steps steps={[
        { title: "還元する。", body: <p>DTT、TCEP、2-メルカプトエタノールなどでジスルフィド結合を切ります。</p> },
        { title: "ヨードアセトアミド溶液を用時調製する。", body: <p>粉末から溶かします。前に作った溶液は使いません。</p> },
        { title: "加えて遮光し、室温で静置する。", body: <p>15〜30分程度。アルミホイルで覆うか、引き出しなど暗所に置きます。</p> },
        { title: "過剰分を処理する。", body: <p>還元剤を追加して残ったヨードアセトアミドを消費させるか、脱塩・沈殿で除きます。</p> },
      ]} />

      <H2 id="dark">遮光と用時調製が必要な理由</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>ヨードアセトアミドは光に不安定です。Selleck Chemicalsは「光に敏感であり、遮光して保存し光への曝露を最小限にすること」「溶液は使用直前に調製し、ストック溶液の保存は推奨されない」と記載しています。Cell Signaling Technologyも、粉末は乾燥・遮光下で4℃保存、溶液は実験ごとに用時調製するよう指示しています。</p>
      <p>Caltechのプロトコルでも、濃度や時間の指定と並んで「用時調製し遮光する(make up FRESH and keep in the dark)」と明記されています。つまり遮光は、おまじないではなく試薬の安定性に基づく指示です。</p>
      <Callout kind="warn" title="よくある失敗">
        <p>前日に作った溶液を使う、作業台の照明の下に長時間置く、といった扱いでは分解が進み、アルキル化が不完全になります。不完全アルキル化は、質量分析ではシステインを含むペプチドの同定低下として、SDS-PAGEではバンドの不明瞭さとして現れることがあります。</p>
      </Callout>

      <H2 id="quench">余ったヨードアセトアミドはどうなるか</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>Thermo Scientificの資料には、<strong>アルキル化後に加えた還元剤は、残っているヨードアセトアミドと反応する</strong>と明記されています。これは注意事項であると同時に、反応を止める方法でもあります。</p>
      <p>アルキル化が終わったあとDTTを追い足すと、余ったヨードアセトアミドがそちらに消費されます。この操作を挟んでからトリプシンなどの酵素を加えるのが一般的な流れです。</p>
      <p>止めずに進めると何が起きるかは、次の節の副反応がそのまま当てはまります。酵素自体のシステインが修飾される可能性もあります。ヨードアセトアミドは、活性中心にシステインを持つ酵素(システインプロテアーゼなど)の不可逆阻害剤としても使われる試薬です。</p>

      <H2 id="over">過剰アルキル化:システイン以外が修飾される</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>ヨードアセトアミドはシステインに最もよく反応しますが、専一的ではありません。濃度、pH、反応時間の条件によっては、他の残基も修飾されます。</p>
      <p>報告されている部位は、リジン、ヒスチジン、メチオニン、チロシン、トレオニン、グルタミン酸、アスパラギン酸、そしてペプチドのN末端です(どの残基を数えるかは研究ごとに異なります)。系統的な比較研究では、7種のアミノ酸(Y、S、D、T、H、E、K)とN末端を対象に探索し、<strong>N末端が最も高頻度で修飾されていた</strong>と報告されています。</p>
      <Callout kind="warn" title="メチオニンの修飾が特にやっかいな理由">
        <p>アルキル化されたメチオニンは、質量分析の過程で中性脱離を起こします。その結果、メチオニンを含むペプチドが同定できなくなります。前掲の比較研究では、ゲル内消化において<strong>メチオニンを含むPSM数がヨウ素系と非ヨウ素系の試薬で9倍以上違った</strong>と報告されています。</p>
      </Callout>
      <p>過剰アルキル化が起きやすいのは、試薬濃度が高い、反応時間が長い、pHが高い、タンパク質量を過大評価して試薬を入れすぎた、といった場合です。pH 8前後はアルキル化の至適ですが、ここから上げるとリジンのアミノ基(pKa約10.5)への反応が増えていきます。</p>

      <H2 id="caa">他のアルキル化試薬との比較</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>ここは結論が割れている論点です。断定を避けて、両方の報告を並べます。</p>
      <p><em>Molecular &amp; Cellular Proteomics</em>に掲載された系統的評価では、還元剤3種(DTT、TCEP、BME)とアルキル化試薬4種(ヨードアセトアミド、ヨード酢酸、アクリルアミド、クロロアセトアミド)の13条件が比較されました。この研究では、ヨウ素系試薬は非ヨウ素系に比べて目的外のアルキル化がおよそ3〜10倍多く、クロロアセトアミドが最も少なかったと報告されています。ゲル内消化ではDTT/ヨードアセトアミドの3,193 PSMに対しDTT/クロロアセトアミドは7,365 PSMで、131%の増加でした。著者らはヨウ素系試薬の使用を避けるよう結論しています。ただし著者らが実際に推奨しているのはクロロアセトアミドではなく<strong>アクリルアミド</strong>で、溶液内消化にはDTT/アクリルアミド、ゲル内消化にはBME/アクリルアミドを挙げています。クロロアセトアミドは目的外アルキル化が最も少なかった試薬として評価されていますが、推奨の組み合わせには入っていません。</p>
      <p>一方、<em>Molecular BioSystems</em>の研究は異なる結論です。こちらが比較したのはヨードアセトアミド、アクリルアミド、N-エチルマレイミド、4-ビニルピリジンの4種で、<strong>クロロアセトアミドは比較対象に含まれていません</strong>。この4種では、ヨードアセトアミドがシステインのアルキル化されたペプチド数が最も多く、不完全アルキル化と副反応を示すペプチド数が最も少なかったとしています。著者らは、すべての結果を検討したうえでヨードアセトアミドが依然として最良の選択であると述べています。ただしアクリルアミドについては同程度の結果が得られたとして、代替になりうるとしています。</p>
      <Callout kind="note" title="どう読むか">
        <p>比較した試薬も条件も試料も違うため、どちらかが誤りというより、評価軸が違うと考えるのが妥当です。割れているのは「ヨードアセトアミドを使ってよいか」であって、クロロアセトアミドの是非ではありません。メチオニンを含むペプチドの網羅性が重要な実験では前者の指摘が効き、システインのアルキル化率そのものを重視する場合は後者の評価になります。なお<strong>両者がそろって代替として挙げているのはアクリルアミドです</strong>。自分の系で何を落としたくないかで選んでください。</p>
      </Callout>

      <H2 id="safety">取り扱い上の注意</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>Fisher ScientificのMSDSには、経口摂取で毒性があること、眼・皮膚への刺激性があること、実験で変異原性が認められたこと、動物実験で腫瘍の発生が報告されていることが記載されています。繰り返しまたは長期の曝露でアレルギー反応を起こす可能性にも触れられています。</p>
      <p>手袋と保護眼鏡を着用し、粉末の秤量は局所排気のある場所で行ってください。実際の取り扱いは、使用する製品のSDSと所属機関の規程に従ってください。</p>
      <Callout kind="note" title="この記事の位置づけ">
        <p>条件の数値はいずれも出典元の記載をそのまま引用しています。試料や目的によって適切な条件は変わるため、実際の実験では使用する試薬のプロトコルを優先してください。</p>
      </Callout>
    </ArticleLayout>
  );
}
