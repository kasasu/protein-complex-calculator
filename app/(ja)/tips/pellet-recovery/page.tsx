import type { Metadata } from "next";
import { ArticleLayout, Callout, H2, SourceBadge, Steps, type Reference, type TocItem } from "@/components/Article";
import { PelletDiagram } from "@/components/Diagrams";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/tips/pellet-recovery");
export const metadata: Metadata = articleMetadata(page);

const toc: TocItem[] = [
  { id: "when", label: "ペレットが見えない・上清と一緒に吸ってしまうとき" },
  { id: "why", label: "固定角ローターでのペレットの位置とヒンジの向き" },
  { id: "how", label: "ペレットを吸わずに上清を回収する手順" },
  { id: "cautions", label: "ペレットを見失わないための注意点" },
];

const faqs: Faq[] = [
  { q: "ヒンジは必ず外側に向けるべきですか？",
    a: "大切なのは、毎回同じ向きにそろえることです。研究室や装置で決まった向きがあればそれに従ってください。向きをそろえておけば、ペレットができる位置を予測しやすくなります。" },
  { q: "ペレットが見えないときはどうすればよいですか？",
    a: "ペレットが非常に小さい場合は目視できないことがあります。ヒンジの向きから位置を予測し、その反対側からゆっくり吸引して、最後の少量の上清は無理に吸い切らないようにします。" },
  { q: "スイングローターでも同じ考え方ですか？",
    a: "スイングローターではチューブが水平に振り出されるため、ペレットは主にチューブの底にできます。固定角ローターとはペレットの位置が異なるので、使用するローターの構造に合わせて考えてください。" },
];

const references: Reference[] = [
  { title: "Centrifugation Protocol", publisher: "Addgene", url: "https://addgene.org/protocols/centrifugation",
    note: "マイクロチューブのふたのタブを上または外側に向けてセットし、各サンプルのペレットがほぼ同じ位置にできるようにする方法が記載されています。" },
  { title: "When to Use a Fixed-angle Rotor or a Swing-bucket Rotor?", publisher: "Eppendorf Lab Academy",
    url: "https://www.eppendorf.com/sg-en/lab-academy/topics-methods-technology/centrifugation/when-to-use-a-fixed-angle-rotor-or-a-swing-bucket-rotor",
    note: "固定角ローターとスイングローターでペレットのできる位置が異なることの説明。" },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<p>遠心後、ペレットがどこにあるか分からず、上清を吸うときにペレットまで吸ってしまった経験はないでしょうか。遠心前にチューブの向きをそろえておくと、ペレットの位置を予測して、その反対側から上清を回収できます。</p>}>

      <H2 id="when">ペレットが見えない・上清と一緒に吸ってしまうとき</H2>
      <ul>
        <li>ペレットが小さく、目で見つけにくいとき。</li>
        <li>上清を回収する際に、ペレットを吸い込んだり崩したりしたくないとき。</li>
        <li>複数のサンプルを同じ手順で処理したいとき。</li>
      </ul>

      <H2 id="why">固定角ローターでのペレットの位置とヒンジの向き</H2>
      <p><SourceBadge kind="standard" /></p>
      <p>遠心後のペレットは、チューブの底や側面の一定位置に形成されることがあります。</p>
      <p>固定角ローターでは、チューブが一定の角度で傾いたまま回転するため、ペレットは回転の外側にあたるチューブの壁面の底付近にできやすくなります。スイングローターでは、チューブが水平に振り出されるため、ペレットは主にチューブの底にできます。</p>
      <p>マイクロチューブを使用する場合は、遠心前にヒンジ(ふたのつなぎ目)の向きを確認し、すべてのチューブで同じ向きにそろえてセットします。例えば固定角ローターでヒンジを外側に向けておけば、ペレットはヒンジ側の底付近にできると予測できます。</p>
      <PelletDiagram />

      <H2 id="how">ペレットを吸わずに上清を回収する手順</H2>
      <Steps steps={[
        { title: "遠心前にチューブのヒンジの向きを確認する。", body: <p>すべてのチューブで同じ向き(例:外側)にそろえてセットします。</p> },
        { title: "使用するローターの構造に合わせてペレットの形成位置を把握する。", body: <p>固定角ローターかスイングローターかによって、ペレットのできる位置は異なります。</p> },
        { title: "遠心後にチューブの向きを不用意に変えない。", body: <p>取り出すときもヒンジの位置を目印にして、ペレットがどちら側にあるかを見失わないようにします。</p> },
        { title: "ペレットの反対側から上清をゆっくり吸引する。", body: <p>チップをペレットと反対側の壁に沿わせて入れ、液面に合わせて少しずつ下げながら吸います。</p> },
        { title: "ペレットを残す必要がある場合は、最後の少量の上清を無理に吸い切らない。" },
      ]} />
      <Callout kind="lab" title="研究室での実践のコツ">
        <p><SourceBadge kind="lab" /></p>
        <p>手順4・5の「反対側の壁に沿わせて吸う」「最後の少量を無理に吸い切らない」は、研究室で行われている実践的な工夫です。必要な回収量やペレットの状態に合わせて調整してください。</p>
      </Callout>

      <H2 id="cautions">ペレットを見失わないための注意点</H2>
      <Callout kind="warn">
        <ul>
          <li>ペレットの位置はローターやチューブ、遠心条件によって異なります。</li>
          <li>すべての遠心で同じ位置にペレットができるとは限りません。</li>
          <li>ペレットが非常に小さい場合は目視できないことがあります。</li>
          <li>遠心後のチューブを急に動かさないでください。</li>
          <li>超遠心用チューブなどでは、メーカー指定の操作を優先してください。</li>
        </ul>
      </Callout>
    </ArticleLayout>
  );
}
