import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, ExcelCta, H2, SourceBadge, ToolCta, type Reference, type TocItem } from "@/components/Article";
import { WavelengthScaleDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/guide/wavelength-table");
export const metadata: Metadata = articleMetadata(page);

const U = {
  bca: "https://www.thermofisher.com/order/catalog/product/23227/faqs",
  bcaUg: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011430_Pierce_BCA_Protein_Asy_UG.pdf",
  microBca: "https://documents.thermofisher.com/TFS-Assets%2FLSG%2Fmanuals%2FMAN0011237_Micro_BCA_Protein_Asy_UG.pdf",
  bradford: "https://www.thermofisher.com/jp/en/home/life-science/protein-biology/protein-assays-analysis/protein-assays/bradford-assays.html",
  bradfordUg: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0011203_CoomassiePlus_Bradford_Asy_UG.pdf",
  dc: "https://www.bio-rad.com/en-us/product/dc-protein-assay",
  rcdc: "https://www.bio-rad.com/webroot/web/pdf/lsr/literature/Bulletin_6838.pdf",
  lowry: "https://assets.thermofisher.com/TFS-Assets/CAD/Methods-&-Protocols/nanodrop-ultra-protein-lowry-protocol-s138.pdf",
  p660: "https://www.thermofisher.com/order/catalog/product/22662/faqs",
  a280: "https://assets.thermofisher.com/TFS-Assets/CAD/manuals/ts-nanodrop-a280-r2.pdf",
  handbook: "https://www.thermofisher.com/jp/en/home/references/molecular-probes-the-handbook/tables/a-comparison-of-reagents-for-detecting-and-quantitating-proteins-in-solution.html",
  qubitUg: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/Qubit_Protein_Assay_UG.pdf",
  substrates: "https://www.thermofisher.com/jp/en/home/life-science/antibodies/immunoassays/elisa-kits/elisa-enzyme-substrates.html",
  sb01: "https://www.thermofisher.com/order/catalog/product/SB01",
  n301: "https://www.thermofisher.com/order/catalog/product/N301",
  rnd: "https://resources.rndsystems.com/pdfs/brochures/rnd-systems-elisa-guide-br.pdf",
  spectra: "https://www.thermofisher.com/jp/en/home/references/molecular-probes-the-handbook/tables/spectral-characteristics-and-recommended-bandpass-filter-sets-for-molecular-probes-dyes.html",
  evos: "https://documents.thermofisher.com/TFS-Assets/BID/Reference-Materials/evos-light-cube-selection-guide.pdf",
  addgene: "https://www.addgene.org/fluorescent-proteins/plasmid-backbones/",
  fpbase: "https://www.fpbase.org/",
  fpbasePaper: "https://www.nature.com/articles/s41592-019-0352-8",
  funakoshi: "https://www.funakoshi.co.jp/",
};

const toc: TocItem[] = [
  { id: "why", label: "1. なぜ測定ごとに波長が違うのか" },
  { id: "abs", label: "2. 吸光によるタンパク質定量の波長" },
  { id: "fluor", label: "3. 蛍光によるタンパク質定量の波長" },
  { id: "elisa", label: "4. ELISA基質の波長" },
  { id: "dyes", label: "5. 蛍光色素の励起・蛍光波長" },
  { id: "fp", label: "6. 蛍光タンパク質（GFPなど）の測定" },
  { id: "vendor", label: "7. メーカー・出典・代理店で値が違う例" },
  { id: "practice", label: "8. 測定前に確認したいこと" },
  { id: "tool", label: "9. 濃度と添加量の計算を効率化する" },
];

const faqs: Faq[] = [
  { q: "BCAアッセイに562 nmのフィルターがない場合はどうすればよいですか？",
    a: "Thermo Fisher Scientificは、562 nmのフィルターがない場合に540〜590 nmの範囲で測定できると説明しています。ただしMicro BCAでは、この範囲の別の波長を使うと標準曲線の傾きと感度が下がるとされています。" },
  { q: "ELISAで450 nmのほかに別の波長も読むのはなぜですか？",
    a: "R&D Systemsのガイドでは、450 nmに加えて540 nmまたは570 nmで補正読みを行い、その値を差し引くよう案内されています。目的はプレートの光学的なムラの補正で、補正なしの450 nmの値は高めに出て精度が落ちる可能性があるとされています。" },
  { q: "TMBは450 nmで読むのではないのですか？",
    a: "停止液を加えて黄色にしてから読む場合が450 nmです。停止せずに青色のまま読む場合は波長が異なり、製品によって650 nm、492 nmと650 nmの2波長、605 nmなど記載が分かれます。使用する製品の説明書を確認してください。" },
  { q: "同じ蛍光色素なのに、資料によって励起波長が数nm違うのはなぜですか？",
    a: "蛍光スペクトルは溶媒や緩衝液、pH、標識した分子、測定機器によって変化し、資料がどの条件の値を載せているかも異なるためです。例えばFITCは、Molecular Probesの一覧表では494/518 nm、EVOSライトキューブ選択ガイドでは492/520 nmと記載されています。" },
  { q: "GFPの蛍光はどの波長で測ればよいですか？",
    a: "「GFP」とだけ書かれていてもバリアントによって波長が違います。AddgeneのFluorescent Protein GuideではEGFPが488/507 nm、superfolder GFPが485/507 nm、mNeonGreenが506/517 nmと、それぞれ別の値が示されています。まず使っているプラスミドがどのバリアントかを確認してください。" },
  { q: "フナコシなど代理店のページに載っている波長はそのまま使えますか？",
    a: "フナコシ株式会社は自社サイトで専門商社と説明しており、製品ページには取扱メーカーの略号が併記され、取扱いメーカー一覧も公開されています。日本語で素早く確認できる点は便利ですが、波長などの仕様値はもとのメーカーの資料に由来します。掲載内容が最新かどうかを含め、最終的には製品に付属する説明書か、製造元の原資料で確認してください。" },
  { q: "A280で測れば標準曲線は不要ですか？",
    a: "A280は吸光係数から直接計算できるため標準曲線は不要ですが、対象は精製されたタンパク質に限られます。280 nmに吸収を持つ物質はすべて値に加算されるため、夾雑物がある試料では比色法や蛍光法の方が適する場合があります。" },
];

const references: Reference[] = [
  { title: "Pierce BCA Protein Assay Kit よくある質問", publisher: "Thermo Fisher Scientific", url: U.bca,
    note: "BCA-Cu⁺複合体の吸収極大が562 nmであること、562 nmのフィルターがない場合に540〜590 nmで測定できることが示されています。" },
  { title: "Pierce BCA Protein Assay Kit User Guide (MAN0011430)", publisher: "Thermo Fisher Scientific", url: U.bcaUg,
    note: "マイクロプレート法の手順。37℃で30分インキュベート後、562 nm付近で測定すると記載されています。" },
  { title: "Micro BCA Protein Assay Kit User Guide (MAN0011237)", publisher: "Thermo Fisher Scientific", url: U.microBca,
    note: "562 nmで測定。540〜590 nmも使用できるが標準曲線の傾きと感度が下がるとされています。試験管法は60℃1時間、マイクロプレート法は37℃2時間。" },
  { title: "Bradford assays", publisher: "Thermo Fisher Scientific", url: U.bradford,
    note: "595 nmが最適で、575〜615 nmでも測定可能（両端では約10%低下）。Pierce Detergent Compatible Bradford(595 nm)とBio-Rad DC Protein Assay(750 nm)の比較表もあります。" },
  { title: "Pierce Bradford Plus Protein Assay Kit User Guide (MAN0011203)", publisher: "Thermo Fisher Scientific", url: U.bradfordUg,
    note: "酸性条件で色素がタンパク質に結合すると吸収極大が465 nmから595 nmへ移ること、595 nmで読むことが記載されています。" },
  { title: "DC Protein Assay", publisher: "Bio-Rad", url: U.dc,
    note: "Lowry法を短縮したアッセイで、650〜750 nmで測定すると記載されています。" },
  { title: "RC DC Protein Assay (Bulletin 6838)", publisher: "Bio-Rad", url: U.rcdc,
    note: "還元剤・界面活性剤に対応したLowry系アッセイ。750 nmで測定し、呈色は1時間安定とされています。" },
  { title: "NanoDrop Ultra: Lowry Protein Assay Protocol", publisher: "Thermo Fisher Scientific", url: U.lowry,
    note: "Pierce Modified Lowryの呈色は750 nmに極大を持ち、650〜750 nmで測定できると記載されています。" },
  { title: "Pierce 660nm Protein Assay Kit よくある質問", publisher: "Thermo Fisher Scientific", url: U.p660,
    note: "660 nmのフィルターがない場合は645〜670 nmでも測定できるが、25〜2,000 µg/mLの直線範囲が得られるのは660 nmのときのみとされています。" },
  { title: "NanoDrop Spectrophotometers: Protein A280", publisher: "Thermo Fisher Scientific", url: U.a280,
    note: "A280法はTrp・Tyr残基やCys-Cysジスルフィド結合を持つ精製タンパク質が対象で、280 nmに吸収を持つ分子はすべて測定値に寄与すると説明されています。" },
  { title: "A comparison of reagents for detecting and quantitating proteins in solution (Table 9.1)", publisher: "Thermo Fisher Scientific / Molecular Probes Handbook", url: U.handbook,
    note: "Quant-iT・Qubitタンパク質アッセイとNanoOrangeが470/570 nm、CBQCAが450/550 nm、EZQが280 nmと450/618 nm、UV吸収が280 nmと一覧化されています。" },
  { title: "Qubit Protein Assay Kits User Guide (MAN0002349)", publisher: "Thermo Fisher Scientific", url: U.qubitUg,
    note: "タンパク質間の差を示す図で、蛍光を485/590 nmで測定したと記載されています。" },
  { title: "ELISA enzyme substrates", publisher: "Thermo Fisher Scientific", url: U.substrates,
    note: "比色基質の波長一覧。括弧の外が停止後、括弧内が停止しない場合の波長という表記で、TMBが450(650)、ABTSが410(650)、OPDが490(450)、pNPPが405 nmと示されています。" },
  { title: "ELISA TMB Stabilized Chromogen (SB01)", publisher: "Invitrogen / Thermo Fisher Scientific", url: U.sb01,
    note: "停止しない場合は492 nmと650 nmの2波長で測定し、停止液を加えた後の黄色は450 nmで測定すると記載されています。" },
  { title: "TMB Substrate Solution (N301)", publisher: "Thermo Fisher Scientific", url: U.n301,
    note: "HRPによって生じる青色生成物の吸収極大が605 nm、硫酸で停止した後の黄色の極大が450 nmと記載されています。" },
  { title: "ELISA Guide", publisher: "R&D Systems (Bio-Techne)", url: U.rnd,
    note: "450 nmで測定し、補正機能があれば540 nmまたは570 nmを設定、なければ差し引く。プレートの光学的なムラを補正するためで、補正なしでは値が高く精度が落ちる可能性があるとされています。" },
  { title: "Spectral characteristics and recommended bandpass filter sets for Molecular Probes dyes", publisher: "Thermo Fisher Scientific / Molecular Probes Handbook", url: U.spectra,
    note: "FITC 494/518 nm、Alexa Fluor 488 495/519 nm、Alexa Fluor 647 650/668 nm、DAPI 358/461 nmなど、色素ごとの励起・蛍光極大の一覧。" },
  { title: "EVOS Light Cube Selection Guide", publisher: "Thermo Fisher Scientific", url: U.evos,
    note: "FITC 492/520 nm、Alexa Fluor 488 496/518 nm、GFP(EGFP) 488/507 nm、Cy5 648/666 nm、DAPI 345/455 nmなど、同じ色素でも上記の一覧表と数nm異なる値が示されています。" },
  { title: "Fluorescent Protein Guide: Empty Backbones", publisher: "Addgene", url: U.addgene,
    note: "蛍光タンパク質ごとの励起・蛍光波長の一覧。EGFP 488/507 nm、superfolder GFP 485/507 nm、mNeonGreen 506/517 nm、mVenus 515/528 nm、mCherry 587/610 nmなど。" },
  { title: "FPbase: a community-editable fluorescent protein database", publisher: "Nature Methods (Lambert, 2019)", url: U.fpbasePaper,
    note: "蛍光タンパク質のスペクトルを集めた公開データベースFPbaseの紹介論文。データはfpbase.orgで閲覧・ダウンロードできるとされています。" },
  { title: "フナコシ株式会社", publisher: "フナコシ株式会社", url: U.funakoshi,
    note: "ライフサイエンス研究用の試薬・機器を扱う専門商社。製品には取扱メーカーの略号が併記され、取扱いメーカー一覧も公開されています。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="standard" />}
      lead={<>
        <p>タンパク質の定量ひとつ取っても、A280は280 nm、BCAは562 nm、Bradfordは595 nmと、測定する波長が方法ごとに違います。</p>
        <p>さらにELISAでは停止液を入れる前と後で波長が変わり、蛍光測定では励起と蛍光の2つの波長を指定する必要があります。</p>
        <p>同じ名前の測定法でも、メーカーや製品によって指定波長が異なることもあります。</p>
        <p>この記事では、研究室でよく使う測定の波長を一覧にまとめ、どこが製品ごとに違うのかを出典つきで整理します。</p>
        <p>数値はいずれも各社の公開資料に基づくものです。実際の測定では、必ず使用する製品の説明書に従ってください。</p>
      </>}>

      <H2 id="why">1. なぜ測定ごとに波長が違うのか</H2>
      <p>吸光測定で読んでいるのは、タンパク質そのものではなく「何が光を吸収しているか」です。</p>
      <p>A280はタンパク質中のトリプトファンやチロシンによる吸収を直接見ています。</p>
      <p>一方、BCAやBradfordは、タンパク質と反応して生じた<strong>別の発色物質</strong>を見ています。発色物質が違えば、吸収極大の波長も違います。</p>
      <p>Bradford法では、Coomassie色素が酸性条件でタンパク質に結合すると、吸収極大が465 nmから595 nmへ移動します。測定波長の595 nmは、この色の変化がもっとも大きく出る波長として選ばれています。</p>
      <p>蛍光測定ではさらに2つの波長が必要です。色素に光を当てる<strong>励起波長</strong>と、色素から戻ってくる光を拾う<strong>蛍光波長</strong>で、蛍光波長は励起波長より長くなります。</p>

      <WavelengthScaleDiagram />

      <H2 id="abs">2. 吸光によるタンパク質定量の波長</H2>
      <p><SourceBadge kind="standard" /></p>
      <DataTable
        caption="吸光によるタンパク質定量法の測定波長"
        head={["方法", "測定波長", "代わりに使える波長", "補足"]}
        rows={[
          ["A280（直接吸光）", "280 nm", "—", "Trp・Tyr残基やCys-Cysを持つ精製タンパク質が対象。標準曲線は不要"],
          ["BCA", "562 nm", "540〜590 nm", "マイクロプレート法は37℃で30分"],
          ["Micro BCA", "562 nm", "540〜590 nm（感度低下）", "試験管法は60℃で1時間、プレート法は37℃で2時間"],
          ["Bradford（Coomassie）", "595 nm", "575〜615 nm", "575 nmと615 nmでは吸光度が約10%低下"],
          ["Pierce Modified Lowry", "750 nm", "650〜750 nm", "Folin試薬と銅による呈色"],
          ["Bio-Rad DC（Lowry系）", "650〜750 nm", "—", "製品ページの記載がそのまま範囲"],
          ["Bio-Rad RC DC（Lowry系）", "750 nm", "—", "呈色は1時間安定"],
          ["Pierce 660 nm", "660 nm", "645〜670 nm", "25〜2,000 µg/mLの直線範囲は660 nmのときのみ"],
        ]}
      />
      <Callout kind="note" title="「代わりに使える波長」の意味">
        <p>これはフィルター式のプレートリーダーなど、指定波長をそのまま選べない場合の代替です。</p>
        <p>多くの場合、代替波長では感度や直線範囲が狭くなります。Pierce 660 nm法のように、公称の直線範囲が指定波長でしか得られないものもあります。</p>
      </Callout>

      <H2 id="fluor">3. 蛍光によるタンパク質定量の波長</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>蛍光法は吸光法より感度が高く、少量の試料で測定できます。励起と蛍光の2波長を指定します。</p>
      <DataTable
        caption="蛍光によるタンパク質定量法の励起・蛍光波長"
        head={["方法", "励起 / 蛍光", "補足"]}
        rows={[
          ["Qubit・Quant-iT タンパク質アッセイ", "470 / 570 nm", "Molecular Probesのハンドブック表の値"],
          ["（同じアッセイ・ユーザーガイドの測定条件）", "485 / 590 nm", "ユーザーガイドの図では485/590 nmで測定"],
          ["NanoOrange", "470 / 570 nm", "Quant-iT試薬はNanoOrange試薬の改良版"],
          ["CBQCA", "450 / 550 nm", "タンパク質の一級アミンと反応"],
          ["EZQ", "280 nm と 450 / 618 nm", "吸光と蛍光の両方を使う"],
        ]}
      />
      <Callout kind="note" title="470/570と485/590は矛盾していません">
        <p>470/570 nmは色素の励起・蛍光の<strong>極大</strong>、485/590 nmはユーザーガイドが実際の測定に使った<strong>フィルターの設定</strong>です。</p>
        <p>プレートリーダーのフィルターは飛び飛びの波長しか選べないため、極大そのものではなく近い設定で測ることがよくあります。専用機であるQubitフルオロメーターでは、波長の設定自体が不要です。</p>
      </Callout>

      <H2 id="elisa">4. ELISA基質の波長</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>ELISAでは、停止液を加えるかどうかで色が変わり、読む波長も変わります。</p>
      <DataTable
        caption="比色ELISA基質の測定波長"
        head={["基質", "酵素", "停止後", "停止しない場合"]}
        rows={[
          ["TMB（1-Step Ultra TMB-ELISA）", "HRP", "450 nm（黄）", "650 nm（青）"],
          ["TMB（ELISA TMB Stabilized Chromogen, SB01/SB02）", "HRP", "450 nm", "492 nm と 650 nm の2波長"],
          ["TMB（TMB Substrate Solution, N301）", "HRP", "450 nm", "青色生成物の吸収極大は605 nm"],
          ["ABTS（1-Step ABTS）", "HRP", "410 nm（緑）", "650 nm"],
          ["OPD", "HRP", "490 nm", "450 nm（本文の注意を参照）"],
          ["pNPP", "ALP（アルカリホスファターゼ）", "405 nm（黄）", "停止前後の区別の記載なし"],
        ]}
      />
      <Callout kind="warn" title="OPDは出典によって記載が割れています">
        <p>Thermo Fisher Scientificの基質一覧表では「490 nm（450 nm）」と表記されています（括弧の外が停止後、括弧内が停止しない場合）。</p>
        <p>一方、同社の製品説明では反応生成物の吸収極大を492 nmとしています。</p>
        <p>OPDを使う場合は、一般的な早見表ではなく、使用する製品の説明書に記載された波長をそのまま採用してください。</p>
      </Callout>
      <h3>参照波長（補正読み）</h3>
      <p>多くのELISAでは、測定波長だけでなく「補正用の波長」でも読み、その値を差し引きます。</p>
      <p>R&amp;D Systemsのガイドでは、450 nmで測定したうえで、リーダーに補正機能があれば540 nmまたは570 nmを設定し、なければその波長の値を450 nmの値から引くよう案内されています。目的はプレートの光学的なムラの補正で、補正しない450 nmの値は高めに出て精度が下がる可能性があるとされています。</p>
      <p>Thermo Fisher Scientificの基質一覧表で停止しない場合の波長として示されている650 nmも、青色生成物そのものを読む波長であり、R&amp;D Systemsの540/570 nmとは役割が異なります。どちらを使うかはキットの指示に従ってください。</p>

      <H2 id="dyes">5. 蛍光色素の励起・蛍光波長</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>蛍光色素の値は、出典によって数nm異なります。下の表は、同じメーカーの2つの資料を並べたものです。</p>
      <DataTable
        caption="代表的な蛍光色素の励起/蛍光（出典による違い）"
        head={["色素", "Molecular Probes 一覧表", "EVOS ライトキューブ選択ガイド"]}
        rows={[
          ["FITC（フルオレセイン）", "494 / 518 nm", "492 / 520 nm"],
          ["Alexa Fluor 488", "495 / 519 nm", "496 / 518 nm"],
          ["GFP（EGFP）", "記載なし", "488 / 507 nm"],
          ["TRITC（テトラメチルローダミン）", "555 / 580 nm", "555 / 580 nm"],
          ["Alexa Fluor 555", "555 / 565 nm", "記載なし"],
          ["Texas Red", "595 / 615 nm", "592 / 615 nm"],
          ["Cy5", "記載なし", "648 / 666 nm"],
          ["Alexa Fluor 647", "650 / 668 nm", "記載なし"],
          ["DAPI", "358 / 461 nm", "345 / 455 nm"],
          ["Hoechst 33342", "352 / 461 nm", "記載なし"],
        ]}
      />
      <Callout kind="note" title="どちらが正しいというわけではありません">
        <p>蛍光スペクトルは、溶媒や緩衝液、pH、標識した相手の分子、測定条件によって変化します。資料がどの条件の値を示しているかも異なります。</p>
        <p>DAPIとHoechst 33342の値は、Molecular Probesの一覧表では色素と核酸が結合した状態のものと注記されています。</p>
        <p>フィルターやライトキューブを選ぶときは、1つの数値だけで判断せず、使用する機器のメーカーが推奨する組み合わせを確認してください。</p>
      </Callout>

      <H2 id="fp">6. 蛍光タンパク質（GFPなど）の測定</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>GFPのような蛍光タンパク質も、励起と蛍光の2波長で測る点は色素と同じです。表5のGFP（EGFP）488/507 nmがその例です。</p>
      <p>ただし、測るときに気をつける点は色素とかなり違います。</p>
      <DataTable
        caption="代表的な蛍光タンパク質の励起/蛍光（Addgene Fluorescent Protein Guide）"
        head={["蛍光タンパク質", "励起 / 蛍光", "色"]}
        rows={[
          ["mTagBFP2", "399 / 456 nm", "青"],
          ["mTurquoise2", "434 / 474 nm", "シアン"],
          ["sfGFP（superfolder GFP）", "485 / 507 nm", "緑"],
          ["EGFP", "488 / 507 nm", "緑"],
          ["mNeonGreen", "506 / 517 nm", "緑"],
          ["EYFP", "513 / 527 nm", "黄"],
          ["mVenus", "515 / 528 nm", "黄"],
          ["mCitrine", "516 / 529 nm", "黄"],
          ["tdTomato", "554 / 581 nm", "橙〜赤"],
          ["mScarlet", "569 / 594 nm", "赤"],
          ["mCherry", "587 / 610 nm", "赤"],
          ["mKate2", "588 / 635 nm", "遠赤"],
        ]}
      />
      <Callout kind="warn" title="「GFP」だけでは波長が決まりません">
        <p>同じ「GFP」でも、EGFPは488/507 nm、superfolder GFPは485/507 nm、mNeonGreenは506/517 nmと値が違います。</p>
        <p>プラスミドや細胞株がどのバリアントなのかを確認してから波長を決めてください。</p>
      </Callout>
      <h3>蛍光色素との違い</h3>
      <ul>
        <li><strong>pHの影響を受ける。</strong>蛍光タンパク質には固有のpKaがあり、酸性のオルガネラや酸性の緩衝液では蛍光が弱くなることがあります。色素より意識する必要がある点です。</li>
        <li><strong>発色団が成熟するまで光らない。</strong>蛍光タンパク質は翻訳後に発色団を自発的に形成します。成熟にかかる時間はバリアントによって異なるため、発現直後の測定では蛍光が立ち上がりきっていない場合があります。</li>
        <li><strong>自家蛍光の影響を受けやすい。</strong>細胞や培地そのものが蛍光を持ちます。プレートリーダーで測る場合は、蛍光タンパク質を発現していない細胞のウェルを必ず置き、その値を差し引いてください。</li>
        <li><strong>吸光（A280）では区別できない。</strong>A280は試料中のタンパク質全体を見るため、発現量の指標には使えません。蛍光として測る必要があります。</li>
      </ul>
      <h3>機器側の設定</h3>
      <p>モノクロメーター式のプレートリーダーであれば、上の表の値をそのまま設定できます。</p>
      <p>フィルター式の場合は、GFP用またはFITC用のフィルターを使うことが一般的です。表5のとおり、FITCは資料によって492/520 nmあるいは494/518 nm、EVOSのGFPキューブは488/507 nmで、EGFPと近い領域に収まります。</p>
      <p>バリアントを変えたとき（例：EGFPからmNeonGreenへ）は、フィルターが合っているかを確認してください。励起側が20 nmずれると、同じ発現量でも蛍光強度が変わります。</p>
      <Callout kind="note" title="値を調べるときの出典">
        <p>蛍光タンパク質はバリアントが非常に多く、一般的なカタログには載っていないものもあります。</p>
        <p>その場合は、公開データベースのFPbaseや、プラスミドの配布元（Addgeneなど）に記載された元論文を確認するのが確実です。</p>
      </Callout>

      <H2 id="vendor">7. メーカー・出典・代理店で値が違う例</H2>
      <p>「会社ごとに違う」が具体的にどう現れるかを、3つの例で見ておきます。</p>
      <h3>例1：名前が似ていても中身が違う</h3>
      <p>Thermo Fisher Scientificの比較表では、Pierce Detergent Compatible Bradford Assay Kitの測定波長が595 nm、Bio-Rad DC Protein Assay Kitが750 nmとされています。</p>
      <p>どちらも「界面活性剤に対応した定量キット」ですが、前者はCoomassie色素を使うBradford系、後者はLowry系で、そもそも原理が異なります。名前の略号が似ているだけで同じものではありません。</p>
      <h3>例2：同じTMBでも停止前の波長が違う</h3>
      <p>停止後の450 nmは各社で共通していますが、停止せずに読む場合の記載は分かれます。</p>
      <p>Thermo Fisher Scientificの基質一覧表では650 nm、Invitrogen ELISA TMB Stabilized Chromogenでは492 nmと650 nmの2波長、TMB Substrate Solution（N301）の説明では青色生成物の吸収極大として605 nmが挙げられています。</p>
      <h3>例3：補正波長の指定が違う</h3>
      <p>R&amp;D Systemsは450 nmに対する補正として540 nmまたは570 nmを指定しています。一方、Thermo Fisher Scientificの一覧表で停止しない場合の波長とされる650 nmは、補正用ではなく青色生成物を読むための波長です。</p>
      <p>いずれも「450 nm以外の波長も読む」点は同じですが、意味が違うため、キットをまたいで流用しないでください。</p>
      <h3>例4：代理店の資料を見るときは、元のメーカーを確認する</h3>
      <p>日本では、フナコシ株式会社のような代理店（商社）経由で試薬を購入することがよくあります。</p>
      <p>同社は自社サイトで専門商社と説明しており、製品ページには取扱メーカーの略号が併記され、取扱いメーカー一覧も公開されています。</p>
      <p>つまり、代理店のページに載っている波長は、代理店が決めた値ではなく、もとの製造元の資料に由来する値です。日本語ですぐ確認できるのは大きな利点ですが、記載が最新版かどうかまでは分かりません。</p>
      <p>波長が実験結果を左右する場面では、製品に付属する説明書か、製造元が公開している最新の資料まで戻って確認してください。<a href="/tips/ligation-high-transformation">Ligation highの記事</a>でも触れたとおり、同じ製品名でもバージョンが変われば推奨条件が変わることがあります。</p>
      <h3>例5：蛍光タンパク質も出典で値が割れる</h3>
      <p>mKate2の蛍光極大は、AddgeneのFluorescent Protein Guideでは635 nmとされています。一方、論文に基づく別の一覧表では630 nmや633 nmという値も使われています。</p>
      <p>数nmの違いは、フィルターの選択にはほぼ影響しません。ただし、複数の蛍光を分離して測るときや、スペクトルの重なりを見積もるときには効いてきます。</p>

      <H2 id="practice">8. 測定前に確認したいこと</H2>
      <ul>
        <li>使用するリーダーに必要なフィルターがあるか。ない場合は、そのキットが許容する代替波長の範囲（例：BCAは540〜590 nm、Bradfordは575〜615 nm）を確認する。</li>
        <li>代替波長を使うと、感度や直線範囲が狭くなる場合がある。Pierce 660 nm法のように、公称の直線範囲が指定波長でしか得られないものもある。</li>
        <li>補正用の波長を読むかどうか、読む場合はどの波長かをキットの説明書で確認する。</li>
        <li>停止液を加えたら、色・波長・測定の時間制限が変わる。停止後は指示された時間内に読む。</li>
        <li>A280は精製タンパク質向け。280 nmに吸収を持つ物質はすべて測定値に加算されるため、夾雑物がある試料では比色法や蛍光法を検討する。</li>
        <li>比色法・蛍光法では、標準曲線を測定のたびに作成する。標準品は可能であれば目的のタンパク質そのものを使う。</li>
        <li>蛍光タンパク質では、どのバリアントかを確認する。細胞で測る場合は、発現していない細胞のウェルを自家蛍光のブランクとして置く。</li>
        <li>代理店のページで仕様を確認したときは、元の製造元の資料でも裏を取る。</li>
      </ul>

      <H2 id="tool">9. 濃度と添加量の計算を効率化する</H2>
      <p>波長を決めて濃度が求まったら、次は「その濃度から何µL取ればよいか」の計算になります。</p>
      <ToolCta>分子量と濃度、目的のモル比を入力すると、必要な質量と添加体積を計算できます。A280から濃度を求める手順は<a href="/guide/a280-concentration">A280吸光度からタンパク質濃度を求める方法</a>で解説しています。</ToolCta>
      <ExcelCta>複数の条件をまとめて比較したい場合は、最大12条件を並べて計算できるExcel版もあります。</ExcelCta>
    </ArticleLayout>
  );
}
