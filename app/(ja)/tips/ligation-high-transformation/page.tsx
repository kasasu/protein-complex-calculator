import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/tips/ligation-high-transformation");
export const metadata: Metadata = articleMetadata(page);

const LGK101 = "https://www.cosmobiousa.com/content/document/toyobo/tyb-lgk-101_ligation-high_datasheet.pdf";

const toc: TocItem[] = [
  { id: "when", label: "ライゲーション後にコロニーが出るか不安なとき" },
  { id: "maker", label: "Ligation highのメーカー公開情報" },
  { id: "lab", label: "実際にコロニーが得られた条件" },
  { id: "concentration", label: "回復培養液は遠心濃縮すべきか" },
  { id: "cautions", label: "注意点：製品バージョンで条件が違う" },
  { id: "summary", label: "まとめ：条件設定の目安" },
];

const faqs: Faq[] = [
  { q: "ライゲーション反応液は、そのまま形質転換に使えますか？",
    a: "Ligation high(LGK-101)の取扱説明書では、反応終了後の反応液をそのまま形質転換に使用できるとされています。ただし、コンピテントセルに加える液量が多いと形質転換効率が下がるため、多量に加える必要がある場合はエタノール沈殿などでDNAを濃縮する方法が案内されています。" },
  { q: "回復培養液は必ず遠心濃縮してから塗布すべきですか？",
    a: "必ずしも必要ではありません。筆者の条件では濃縮せずにコロニーが得られました。ただし、十分なコロニー数が得られるかは、コンピテントセルの形質転換効率、DNA量、回復培養条件、塗布量などに左右されます。コロニー数が少ない場合に検討する工程と考えてください。" },
  { q: "ベクターとインサートのモル比はどう決めればよいですか？",
    a: "使用する製品の取扱説明書に示された実施例を基準にします。Ligation high(LGK-101)の突出末端の実施例では、インサート/ベクターのモル比が1.0以上で良好な結果が示されています。実際の最適比は断片の長さや末端の種類によって変わるため、条件を振って確認するのが確実です。" },
  { q: "エレクトロポレーションでも同じように使えますか？",
    a: "そのままでは適しません。ライゲーション反応液に含まれる塩がエレクトロポレーションに影響するため、メーカー指定の脱塩・精製条件を確認してください。" },
];

const references: Reference[] = [
  { title: "Ligation high (LGK-101) Instruction Manual", publisher: "TOYOBO（Cosmo Bio 掲載）", url: LGK101,
    note: "反応液の混合比、16℃・30分の反応条件、実施例、反応液をそのまま形質転換に使用する場合の注意が記載されています。" },
  { title: "Ligation high Ver.2 (LGK-201) Instruction Manual", publisher: "TOYOBO（Cosmo Bio 掲載）",
    url: "https://www.cosmobiousa.com/content/document/toyobo/tyb-lgk-201_ligation-high-ver.2_datasheet.pdf",
    note: "後継製品Ver.2の取扱説明書。Ver.1とは推奨条件が異なる場合があります。" },
  { title: "DH5α Competent Cells User Guide (MAN0018520)", publisher: "Thermo Fisher Scientific",
    url: "https://assets.thermofisher.com/TFS-Assets/LSG/manuals/MAN0018520_DH5alpha_competent_cells_UG.pdf",
    note: "化学的形質転換の標準手順。ヒートショック後の回復にはS.O.C.培地の使用が推奨されています。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references} badge={<SourceBadge kind="lab" />}
      lead={<>
        <p>DNA断片をライゲーションした後、化学的形質転換、回復培養、プレートへの塗布を行う際、コロニー数が十分に得られるか不安になることがあります。</p>
        <p>ここでは、TOYOBOのLigation highを使用したクローニングについて、メーカーの公開情報と研究室での実践例を紹介します。</p>
      </>}>

      <H2 id="when">ライゲーション後にコロニーが出るか不安なとき</H2>
      <ul>
        <li>Ligation highでのライゲーション後、形質転換の条件をどう設定するか迷っているとき。</li>
        <li>回復培養液を遠心濃縮してから塗布すべきか判断したいとき。</li>
        <li>実際にクローニングが成立した条件の例を知りたいとき。</li>
      </ul>

      <H2 id="maker">Ligation highのメーカー公開情報</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>Ligation high(LGK-101)の取扱説明書では、DNA溶液に対してLigation highを2分の1量から等量加えて混合し、16℃で30分間反応させる手順が示されています。</p>
      <p>突出末端の実施例では、脱リン酸化したベクターDNA 50 ng(25 fmol)に対してインサートを加え、インサート/ベクターのモル比が1.0以上で良好な結果が示されています。</p>
      <p>また、反応終了後の反応液はそのまま形質転換に使用できるとされています。ただし、コンピテントセルに加える液量が多いと形質転換効率が低下するため、多量に加える必要がある場合はエタノール沈殿などでDNAを濃縮する方法が案内されています。</p>
      <Callout kind="warn">
        <p>Ligation highには後継のVer.2(LGK-201)があり、製品バージョンによって推奨条件が異なります。実際の反応条件や反応液の添加量は、使用する製品のバージョンと公式プロトコルを確認してください。</p>
      </Callout>

      <H2 id="lab">実際にコロニーが得られた条件</H2>
      <p><SourceBadge kind="lab" /></p>
      <p>筆者の実験では、以下の条件でクローニングに成功しました。</p>
      <DataTable caption="筆者が使用した条件" head={["項目", "条件"]} rows={[
        ["ライゲーション試薬", "TOYOBO Ligation high（Ver.1 / LGK-101）"],
        ["ベクターDNA量", "50 ng"],
        ["ベクター：インサートのモル比", "1：3"],
        ["ベクターとインサートの合計液量", "約15 µL"],
        ["コンピテントセル", "DH5α（化学的形質転換）"],
        ["ヒートショック", "42℃ 1分 → 氷上 2分"],
        ["回復培養", "コンピテントセル 100 µL に SOC培地 400 µL を添加（合計約500 µL）、37℃で1時間"],
        ["プレートへの塗布量", "50 µL（回復培養液の約1/10量）"],
        ["遠心濃縮", "行わなかった"],
        ["プレートの培養", "37℃で一晩"],
      ]} />
      <p className="hint">※上記は筆者が使用した条件の記録です。メーカーの標準反応条件と同一であることを意味するものではありません。</p>

      <H2 id="concentration">回復培養液は遠心濃縮すべきか</H2>
      <p>筆者の実験では、化学的形質転換後にSOC培地で37℃・1時間の回復培養を行い、その培養液を遠心濃縮せずに選択プレートへ塗布してもコロニーを得ることができました。</p>
      <p>塗布したのは、回復培養液 約500 µL のうち 50 µL です。つまり、回復培養液の約1/10量だけを塗布したことになります。塗布後は37℃で一晩培養しました。</p>
      <p>通常、プレート上のコロニー数が少ない場合には、回復培養液を遠心して菌体を集め、少量に再懸濁してから塗布する方法が検討されます。</p>
      <p>一方で、今回のように濃縮工程を省略できれば、遠心・再懸濁の手間を減らせる可能性があります。</p>
      <Steps steps={[
        { title: "まずは濃縮せずに塗布して、コロニー数を確認する。",
          body: <p>回復培養液の一部（筆者の場合は約1/10量）を塗布し、翌日のコロニー数を見ます。十分なコロニーが得られるなら、遠心・再懸濁の工程は省けます。</p> },
        { title: "コロニーが少なければ、塗布量を増やす。",
          body: <p>残りの回復培養液を使えば、同じ形質転換から追加で塗布できます。</p> },
        { title: "それでも足りなければ、遠心濃縮を検討する。",
          body: <p>回復培養液を遠心して菌体を集め、少量に再懸濁してから塗布します。</p> },
      ]} />

      <H2 id="cautions">注意点：製品バージョンで条件が違う</H2>
      <Callout kind="warn">
        <ul>
          <li>濃縮せずに十分なコロニーが得られるかは、コンピテントセルの形質転換効率、DNA量、回復培養条件、塗布量などに左右されます。</li>
          <li>コロニー数が少ない場合は、塗布量や濃縮の必要性を検討してください。</li>
          <li>選択抗生物質や培養条件は、使用するベクターと宿主に合わせて設定してください。</li>
          <li>エレクトロポレーションでは、ライゲーション反応液中の塩が形質転換に影響するため、メーカー指定の脱塩・精製条件を確認してください。</li>
          <li>Ligation highの製品バージョンによって推奨条件が異なるため、必ず該当製品の取扱説明書を参照してください。</li>
          <li>ヒートショックの温度・時間や回復培養の条件は、使用するコンピテントセルの製品ごとに指定があります。製品の手順を優先してください。</li>
        </ul>
      </Callout>

      <H2 id="summary">まとめ：条件設定の目安</H2>
      <p>Ligation highを用いたクローニングでは、ライゲーション反応だけでなく、その後の形質転換やプレートへの塗布条件も重要です。</p>
      <p>筆者の実践例では、化学的形質転換後の回復培養液を遠心濃縮せずに塗布してもコロニーを得られました。</p>
      <p>ただし、これはすべての条件で濃縮が不要になることを保証するものではありません。まずは使用するコンピテントセルやDNA量に応じて、コロニー数を確認しながら判断することが重要です。</p>
      <p className="hint">※メーカーの公式情報と筆者の実験経験を区別して紹介しています。</p>
    </ArticleLayout>
  );
}
