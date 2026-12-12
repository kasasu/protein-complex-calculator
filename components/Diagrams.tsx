/**
 * 実験Tips・解説記事で使うオリジナルの模式図(SVG)。実物の写真ではなく、操作の考え方を示す概念図。
 * 色はCSS変数(globals.css の .svg-* クラス)を使い、ライト/ダークの両方で読めるようにしている。
 * 文字は日本語版・英語版で差し替える。
 */
import type { Locale } from "@/lib/i18n";

type Props = { locale?: Locale };
/** 日本語・英語の文字列を選ぶ小さなヘルパー */
const pick = (locale: Locale) => (ja: string, en: string) => (locale === "ja" ? ja : en);

/** SDS-PAGE:泳動槽にセットしたゲルカセットの、ゲルのない隙間に残った気泡を、重ねたチップで押し出すイメージ */
export function SdsBubbleDiagram({ locale = "ja" }: Props) {
  const t = pick(locale);
  // 英語はラベルが長いぶん右に余白を取る。日本語の寸法は変えない。
  const W = locale === "ja" ? 420 : 440;
  return (
    <figure className="figure">
      <svg viewBox={`0 0 ${W} 400`} role="img" aria-labelledby="sds-fig-title sds-fig-desc" style={{ maxWidth: W + 40 }}>
        <title id="sds-fig-title">{t("ガラス板間の気泡を泳動バッファーで押し出す模式図", "Pushing a trapped bubble out with running buffer")}</title>
        <desc id="sds-fig-desc">
          {t(
            "泳動バッファー中に立てたゲルカセットの断面。2枚のガラス板の間にゲルがあり、その下のゲルのない隙間に気泡が残っている。大きいチップに中サイズのチップを重ね、先端を曲げて隙間の開口部に向け、バッファーを穏やかに吐出して気泡を押し出す。",
            "Cross-section of a gel cassette standing in running buffer. The gel sits between two glass plates, and a bubble is trapped in the gap below it. A medium tip pushed into a large tip, with its end bent, directs a gentle stream of buffer at the opening to displace the bubble.",
          )}
        </desc>
        <defs>
          <marker id="sds-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="svg-b" />
          </marker>
          <marker id="sds-arrow-ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="svg-ink" />
          </marker>
        </defs>
        {/* 泳動バッファー */}
        <rect x="16" y="130" width={W - 32} height="236" rx="6" className="svg-a-soft" />
        <text x="26" y="152" className="svg-small">{t("泳動バッファー", "Running buffer")}</text>
        {/* ガラス板(断面) */}
        <rect x="130" y="36" width="12" height="286" className="svg-paper svg-stroke" strokeWidth="1.5" />
        <rect x="182" y="66" width="12" height="256" className="svg-paper svg-stroke" strokeWidth="1.5" />
        {/* ゲル */}
        <rect x="142" y="76" width="40" height="176" className="svg-a" opacity="0.6" />
        {/* 英語は横書き(縦書きは不自然なため) */}
        <text x="162" y="170" textAnchor="middle" className="svg-text" style={{ fill: "#fff" }}
          {...(locale === "ja" ? { writingMode: "vertical-rl" as const } : {})}>{t("ゲル", "Gel")}</text>
        {/* ゲルのない隙間に残った気泡 */}
        <ellipse cx="162" cy="287" rx="15" ry="24" className="svg-card svg-stroke" strokeWidth="1.5" />
        <ellipse cx="157" cy="277" rx="3.5" ry="6" className="svg-line" fill="none" strokeWidth="1.5" />
        {/* 押し出された気泡の動き */}
        <path d="M152 328 Q 140 350 118 348" fill="none" className="svg-stroke" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="111" cy="347" r="7" className="svg-card svg-stroke" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M104 340 Q 92 326 96 306" fill="none" className="svg-stroke" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#sds-arrow-ink)" />
        {/* 重ねたチップ */}
        <path d="M296 18 L330 18 L320 150 L306 150 Z" className="svg-card svg-stroke" strokeWidth="1.5" />
        <path d="M308 140 L318 140 L316 262 Q 314 318 236 346 L 232 338 Q 306 312 309 262 Z" className="svg-b-soft svg-stroke-b" strokeWidth="1.5" />
        {/* 吐出の流れ */}
        <path d="M226 346 Q 196 354 170 330" fill="none" className="svg-stroke-b" strokeWidth="2.2" markerEnd="url(#sds-arrow)" />
        {/* ラベル */}
        <line x1="74" y1="48" x2="130" y2="48" className="svg-line" strokeWidth="1" />
        <text x="18" y="53" className="svg-text">{t("ガラス板", "Glass plate")}</text>
        <line x1="70" y1="256" x2="147" y2="282" className="svg-line" strokeWidth="1" />
        <text x="18" y="212" className="svg-text">{t("ゲルのない", "Bubble in the")}</text>
        <text x="18" y="231" className="svg-text">{t("隙間に", "gap below")}</text>
        <text x="18" y="250" className="svg-text">{t("残った気泡", "the gel")}</text>
        <text x="288" y="60" textAnchor="end" className="svg-text">{t("大きいチップ", "Large tip")}</text>
        <text x="330" y="196" className="svg-text">{t("中サイズの", "Medium tip,")}</text>
        <text x="330" y="216" className="svg-text">{t("チップ", "stacked")}</text>
        <text x="330" y="236" className="svg-small">{t("重ねて", "with the end")}</text>
        <text x="330" y="252" className="svg-small">{t("先端を曲げる", "bent")}</text>
        <text x={locale === "ja" ? 176 : 150} y="388" className="svg-small">{t("隙間に向けて穏やかに吐出", "Dispense gently toward the gap")}</text>
      </svg>
      <figcaption>
        {t(
          "模式図(断面イメージ)。実際の装置の構造・寸法とは異なります。気泡ができる位置は装置やセットのしかたによって変わります。",
          "Schematic cross-section, not to scale. Where a bubble ends up depends on the tank and how the cassette is seated.",
        )}
      </figcaption>
    </figure>
  );
}

/** 遠心:ヒンジを外側に向けて固定角ローターにセットし、ペレットの反対側から上清を吸う */
export function PelletDiagram({ locale = "ja" }: Props) {
  const t = pick(locale);
  return (
    <figure className="figure">
      <div className="figure-pair">
        <svg viewBox="0 0 280 300" role="img" aria-labelledby="rotor-fig-title rotor-fig-desc">
          <title id="rotor-fig-title">{t("ローターを上から見た模式図", "Rotor seen from above")}</title>
          <desc id="rotor-fig-desc">
            {t(
              "固定角ローターを上から見た図。すべてのチューブのヒンジを外側に向けてセットしている。",
              "A fixed-angle rotor from above, with every tube loaded so its hinge faces outward.",
            )}
          </desc>
          <text x="10" y="20" className="svg-text" fontWeight="700">{t("① ローターを上から見た図", "1. Rotor from above")}</text>
          <circle cx="140" cy="150" r="104" className="svg-paper svg-stroke" strokeWidth="1.5" />
          <circle cx="140" cy="150" r="7" className="svg-ink" />
          {Array.from({ length: 8 }).map((_, i) => {
            const ang = (i * Math.PI * 2) / 8;
            const x = 140 + Math.cos(ang) * 68;
            const y = 150 + Math.sin(ang) * 68;
            const hx = 140 + Math.cos(ang) * 90;
            const hy = 150 + Math.sin(ang) * 90;
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="14" className="svg-card svg-stroke" strokeWidth="1.5" />
                <rect x={hx - 5} y={hy - 5} width="10" height="10" rx="2" className="svg-b" transform={`rotate(${(ang * 180) / Math.PI} ${hx} ${hy})`} />
              </g>
            );
          })}
          <rect x="12" y="276" width="11" height="11" rx="2" className="svg-b" />
          <text x="29" y="286" className="svg-small">{t("= ヒンジ(すべて外側に向ける)", "= hinge (all facing outward)")}</text>
        </svg>
        <svg viewBox="0 0 280 300" role="img" aria-labelledby="tube-fig-title tube-fig-desc">
          <title id="tube-fig-title">{t("遠心後のチューブの断面の模式図", "Tube cross-section after the spin")}</title>
          <desc id="tube-fig-desc">
            {t(
              "遠心後のチューブの断面。多くの固定角ローターでは、ペレットは回転の外側にあたるヒンジ側の底付近にできる。上清は、ペレットと反対側の壁に沿ってチップを入れて吸引する。",
              "A tube in cross-section after centrifugation. In a fixed-angle rotor the pellet forms low on the outward-facing wall, on the hinge side. The supernatant is drawn off along the opposite wall.",
            )}
          </desc>
          <defs>
            <marker id="pel-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className="svg-muted" />
            </marker>
          </defs>
          <text x="10" y="20" className="svg-text" fontWeight="700">{t("② チューブの断面", "2. Tube in cross-section")}</text>
          <rect x="178" y="30" width="12" height="38" rx="3" className="svg-card svg-stroke" strokeWidth="1.5" />
          <rect x="168" y="63" width="14" height="14" rx="2" className="svg-b" />
          <text x="198" y="76" className="svg-small">{t("ヒンジ", "Hinge")}</text>
          <path d="M90 70 L170 70 L170 190 L142 272 Q 130 284 118 272 L90 190 Z" className="svg-card svg-stroke" strokeWidth="1.5" />
          <path d="M91 112 L169 112 L169 190 L142 270 Q 130 281 118 270 L91 190 Z" className="svg-a-soft" />
          <text x={locale === "ja" ? 112 : 95} y={locale === "ja" ? 140 : 206} className="svg-small">{t("上清", "Supernatant")}</text>
          <path d="M161 212 Q 165 228 151 250 Q 143 243 146 229 Q 151 217 161 212 Z" className="svg-b" />
          <line x1="163" y1="232" x2="186" y2="232" className="svg-line" strokeWidth="1" />
          <text x="190" y="236" className="svg-text">{t("ペレット", "Pellet")}</text>
          <text x="190" y="254" className="svg-small">{t("(ヒンジ側)", "(hinge side)")}</text>
          <path d="M88 26 L100 26 L106 186 L102 188 Z" className="svg-card svg-stroke" strokeWidth="1.3" />
          <line x1="84" y1="168" x2="99" y2="174" className="svg-line" strokeWidth="1" />
          <text x="4" y="160" className="svg-small">{t("反対側の壁に", "Draw off along")}</text>
          <text x="4" y="176" className="svg-small">{t("沿って吸引", "the far wall")}</text>
          <path d="M10 292 L100 292" className="svg-stroke" strokeWidth="1.2" markerEnd="url(#pel-arrow)" fill="none" />
          <text x="106" y="296" className="svg-small">{t("遠心力の向き(回転の外側)", "Direction of the g-force")}</text>
        </svg>
      </div>
      <figcaption>
        {t(
          "模式図。ペレットのでき方はローターの種類・角度、チューブ、遠心条件によって異なります。",
          "Schematic. Where the pellet forms depends on the rotor type and angle, the tube and the run conditions.",
        )}
      </figcaption>
    </figure>
  );
}

/** 制限酵素サイトを追加したPCRプライマーの構成(5′付加塩基 + 認識配列 + アニーリング領域) */
export function PrimerDiagram({ locale = "ja" }: Props) {
  const t = pick(locale);
  return (
    <figure className="figure">
      <svg viewBox="0 0 440 210" role="img" aria-labelledby="primer-fig-title primer-fig-desc">
        <title id="primer-fig-title">{t("制限酵素サイトを追加したPCRプライマーの構成の模式図", "Anatomy of a primer carrying a restriction site")}</title>
        <desc id="primer-fig-desc">
          {t(
            "プライマーを5′末端から3′末端に向かって3つの領域に分けた図。5′側から順に、付加塩基(およそ6塩基)、制限酵素認識配列、目的DNAへアニーリングする領域が並ぶ。付加塩基は、制限酵素が末端付近を効率よく切断できるようにするために置く。",
            "A primer divided into three regions from 5' to 3': extra bases (about six), the restriction site, and the region that anneals to the template. The extra bases give the enzyme something to bind so it can cut near the end.",
          )}
        </desc>
        <text x="4" y="34" className="svg-small">5′</text>
        <text x="424" y="34" className="svg-small">3′</text>
        <rect x="22" y="16" width="96" height="26" rx="4" className="svg-b-soft svg-stroke-b" strokeWidth="1.5" />
        <rect x="118" y="16" width="116" height="26" rx="4" className="svg-a-soft svg-stroke-a" strokeWidth="1.5" />
        <rect x="234" y="16" width="186" height="26" rx="4" className="svg-paper svg-stroke" strokeWidth="1.5" />
        <text x="70" y="34" textAnchor="middle" className="svg-small">NNNNNN</text>
        <text x="176" y="34" textAnchor="middle" className="svg-small">{t("認識配列", "Restriction site")}</text>
        <text x="327" y="34" textAnchor="middle" className="svg-small">{t("アニーリング領域", "Annealing region")}</text>
        <line x1="70" y1="46" x2="70" y2="66" className="svg-line" strokeWidth="1" />
        <line x1="176" y1="46" x2="176" y2="96" className="svg-line" strokeWidth="1" />
        <line x1="327" y1="46" x2="327" y2="126" className="svg-line" strokeWidth="1" />
        <text x="22" y="82" className="svg-text">{t("① 付加塩基(目安6塩基)", "1. Extra bases (about 6)")}</text>
        <text x="22" y="112" className="svg-text">{t("② 制限酵素認識配列", "2. Restriction recognition site")}</text>
        <text x="22" y="142" className="svg-text">{t("③ 目的DNAへのアニーリング領域", "3. Region that anneals to the template")}</text>
        <text x="22" y="176" className="svg-small">{t("①は、制限酵素が末端付近を切断できるようにするために置く。", "Region 1 gives the enzyme a grip so it can cut near the end.")}</text>
        <text x="22" y="194" className="svg-small">{t("必要な塩基数は酵素によって異なる。", "How many bases you need depends on the enzyme.")}</text>
      </svg>
      <figcaption>
        {t(
          "模式図。付加塩基の数と配列は、使用する制限酵素のメーカー資料で確認してください。",
          "Schematic. Check the number and sequence of the extra bases against the documentation for your enzyme.",
        )}
      </figcaption>
    </figure>
  );
}

/** 低濃度→高濃度の順に分注すると、持ち込みの相対的な影響が小さくなるという考え方 */
export function CarryoverDiagram({ locale = "ja" }: Props) {
  const t = pick(locale);
  // 英語はラベルが長いぶん横に余白を取る。日本語の寸法は変えない。
  const ja = locale === "ja";
  const W = ja ? 440 : 460;
  const X0 = ja ? 30 : 34;
  const PITCH = ja ? 100 : 104;
  return (
    <figure className="figure">
      <svg viewBox={`0 0 ${W} 250`} role="img" aria-labelledby="carry-fig-title carry-fig-desc">
        <title id="carry-fig-title">{t("分注の順番と持ち込みの影響の模式図", "Dispensing order and carryover")}</title>
        <desc id="carry-fig-desc">
          {t(
            "上段:低濃度から高濃度の順に分注した場合。前のサンプルが微量に残っても、次のより濃いサンプルに対する相対的な影響は小さい。下段:高濃度から低濃度の順に分注した場合。濃いサンプルの持ち込みが、次の薄いサンプルの濃度を大きく変えうる。",
            "Top: going from dilute to concentrated, anything carried over on the tip is small relative to the next, more concentrated sample. Bottom: going the other way, carryover from a concentrated sample can shift a dilute one appreciably.",
          )}
        </desc>
        <defs>
          <marker id="carry-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="svg-muted" />
          </marker>
        </defs>
        {[0, 1].map((row) => {
          const y = row === 0 ? 40 : 160;
          const ok = row === 0;
          const order = ok ? [0.18, 0.42, 0.7, 1] : [1, 0.7, 0.42, 0.18];
          return (
            <g key={row}>
              <text x="4" y={y - 18} className="svg-text" fontWeight="700">
                {ok
                  ? t("① 低濃度 → 高濃度（影響が小さい）", "1. Dilute → concentrated (carryover matters less)")
                  : t("② 高濃度 → 低濃度（原則チップを交換）", "2. Concentrated → dilute (change the tip)")}
              </text>
              {order.map((o, i) => (
                <g key={i}>
                  <rect x={X0 + i * PITCH} y={y} width="36" height="48" rx="4" className="svg-card svg-stroke" strokeWidth="1.3" />
                  <rect x={X0 + 1 + i * PITCH} y={y + 14} width="34" height="33" className={ok ? "svg-a" : "svg-b"} opacity={o} />
                  {i < 3 && (
                    <path d={`M${X0 + 42 + i * PITCH} ${y + 24} L${X0 + 92 + i * PITCH} ${y + 24}`} className="svg-stroke" strokeWidth="1.2"
                      markerEnd="url(#carry-arrow)" fill="none" strokeDasharray={ok ? "0" : "4 3"} />
                  )}
                </g>
              ))}
              <text x={X0} y={y + 66} className="svg-small">{ok ? t("薄い", "dilute") : t("濃い", "concentrated")}</text>
              <text x={X0 + 3 * PITCH} y={y + 66} className="svg-small">{ok ? t("濃い", "concentrated") : t("薄い", "dilute")}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        {t(
          "模式図。同じ種類のサンプルを分注する場合の考え方です。試薬や標準液をまたぐ場合はチップを交換します。",
          "Schematic. This applies to dispensing samples of the same kind. Change the tip when you move between reagents or standards.",
        )}
      </figcaption>
    </figure>
  );
}

/** チップを2本重ねた状態の拡大図(ピペット本体 → 大きめのチップ → 中サイズのチップ、先端を曲げる) */
export function TipAssemblyDiagram({ locale = "ja" }: Props) {
  const t = pick(locale);
  return (
    <figure className="figure">
      <svg viewBox="0 0 340 360" role="img" aria-labelledby="tipasm-title tipasm-desc" style={{ maxWidth: 340 }}>
        <title id="tipasm-title">{t("チップを2本重ねた状態の模式図", "Two tips stacked together")}</title>
        <desc id="tipasm-desc">
          {t(
            "ピペット本体の先に大きめのチップを装着し、その先端の開口部に中サイズのチップを差し込んだ状態の側面図。中サイズのチップの先端は横向きに曲げてあり、液体はその向きに吐出される。",
            "Side view of a large tip on the pipette with a medium tip pushed into the opening at its end. The end of the medium tip is bent sideways, so the liquid leaves in that direction.",
          )}
        </desc>
        <defs>
          <marker id="tip-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" className="svg-b" />
          </marker>
        </defs>
        <rect x="112" y="8" width="40" height="58" rx="5" className="svg-paper svg-stroke" strokeWidth="1.5" />
        <line x1="112" y1="56" x2="152" y2="56" className="svg-line" strokeWidth="1.2" />
        <path d="M106 66 L158 66 L143 186 L121 186 Z" className="svg-a-soft svg-stroke-a" strokeWidth="1.6" />
        <line x1="121" y1="186" x2="143" y2="186" className="svg-stroke" strokeWidth="1.6" strokeDasharray="3 2" />
        <path d="M123 178 L141 178 L139 268 Q 138 300 196 312 L 194 303 Q 147 292 148 268 Z" className="svg-b-soft svg-stroke-b" strokeWidth="1.6" />
        <path d="M204 310 L246 302" className="svg-stroke-b" strokeWidth="2.2" markerEnd="url(#tip-arrow)" fill="none" />
        <line x1="152" y1="36" x2="196" y2="36" className="svg-line" strokeWidth="1" />
        <text x="200" y="40" className="svg-text">{t("ピペット本体", "Pipette")}</text>
        <line x1="150" y1="120" x2="196" y2="120" className="svg-line" strokeWidth="1" />
        <text x="200" y="116" className="svg-text">{t("① 大きめの", "1. Large")}</text>
        <text x="200" y="134" className="svg-text">{t("　 チップ", "   tip")}</text>
        <line x1="132" y1="186" x2="76" y2="196" className="svg-line" strokeWidth="1" />
        <text x="4" y="192" className="svg-small">{t("ここに差し込む", "Push in here")}</text>
        <line x1="139" y1="240" x2="196" y2="214" className="svg-line" strokeWidth="1" />
        <text x="200" y="210" className="svg-text">{t("② 中サイズの", "2. Medium")}</text>
        <text x="200" y="228" className="svg-text">{t("　 チップ", "   tip")}</text>
        <text x="200" y="246" className="svg-small">{t("　 先端を曲げる", "   bend the end")}</text>
        <text x="130" y="344" className="svg-small">{t("液体はこの向きに出る", "Liquid leaves this way")}</text>
      </svg>
      <figcaption>
        {t(
          "模式図(側面イメージ)。実際のチップの形状や寸法とは異なります。組み合わせ方は、使用するピペットとチップに合わせて調整してください。",
          "Schematic side view, not to scale. Adapt the combination to the pipette and tips you use.",
        )}
      </figcaption>
    </figure>
  );
}

/**
 * 測定波長の早見図。250〜800 nm の数直線に、吸光測定の代表的な波長と、
 * 蛍光の励起→蛍光の移動(ストークスシフト)を重ねて示す概念図。
 */
export function WavelengthScaleDiagram({ locale = "ja" }: Props) {
  const t = pick(locale);
  const ja = locale === "ja";
  const W = ja ? 640 : 690;
  const AXIS = W - 80;
  const X = (nm: number) => 50 + ((nm - 250) * AXIS) / 550;
  const BAND_Y = 160;
  const BAND_H = 22;

  // 吸光: 上段と下段に振り分けてラベルの重なりを避ける
  const abs: { nm: number; label: string; tier: 1 | 2 }[] = [
    { nm: 280, label: t("A280", "A280"), tier: 1 },
    { nm: 408, label: t("pNPP・ABTS", "pNPP / ABTS"), tier: 2 },
    { nm: 450, label: t("TMB(停止後)", "TMB (stopped)"), tier: 1 },
    { nm: 492, label: t("OPD", "OPD"), tier: 2 },
    { nm: 562, label: t("BCA", "BCA"), tier: 1 },
    { nm: 595, label: t("Bradford", "Bradford"), tier: 2 },
    { nm: 660, label: t("660 nm法", "Pierce 660"), tier: 1 },
    { nm: 750, label: t("Lowry系", "Lowry-type"), tier: 2 },
  ];
  // 蛍光: 励起→蛍光。3段に分けて矢印とラベルの重なりを避ける
  const flu: { ex: number; em: number; label: string; row: 1 | 2 | 3 }[] = [
    { ex: 358, em: 461, label: "DAPI 358→461", row: 1 },
    { ex: 488, em: 507, label: "EGFP 488→507", row: 1 },
    { ex: 587, em: 610, label: "mCherry 587→610", row: 1 },
    { ex: 470, em: 570, label: t("Qubit/Quant-iT 470→570", "Qubit / Quant-iT 470→570"), row: 2 },
    { ex: 648, em: 666, label: "Cy5 648→666", row: 2 },
    { ex: 494, em: 518, label: "FITC 494→518", row: 3 },
    { ex: 650, em: 668, label: "AF647 650→668", row: 3 },
  ];
  const rowY = (r: 1 | 2 | 3) => (r === 1 ? 250 : r === 2 ? 286 : 322);

  return (
    <figure className="figure">
      <svg viewBox={`0 0 ${W} 356`} role="img" aria-labelledby="wl-fig-title wl-fig-desc" style={{ maxWidth: W + 40 }}>
        <title id="wl-fig-title">{t("測定波長の早見図", "Measurement wavelengths at a glance")}</title>
        <desc id="wl-fig-desc">
          {t(
            "250〜800 nm の数直線。上側に吸光測定の代表的な波長(A280は280 nm、pNPPとABTSは約405〜410 nm、停止後のTMBは450 nm、OPDは492 nm、BCAは562 nm、Bradfordは595 nm、Pierce 660 nm法は660 nm、Lowry系は750 nm)を並べ、下側に蛍光の励起波長から蛍光波長への移動(DAPIは358から461 nm、Qubit・Quant-iTのタンパク質アッセイは470から570 nm、EGFPは488から507 nm、mCherryは587から610 nm、FITCは494から518 nm、Cy5は648から666 nm、Alexa Fluor 647は650から668 nm)を矢印で示している。",
            "A number line from 250 to 800 nm. Above it are typical absorbance wavelengths: A280 at 280 nm, pNPP and ABTS near 405-410 nm, stopped TMB at 450 nm, OPD at 492 nm, BCA at 562 nm, Bradford at 595 nm, the Pierce 660 nm assay at 660 nm and Lowry-type assays at 750 nm. Below it, arrows run from excitation to emission: DAPI 358 to 461 nm, the Qubit and Quant-iT protein assays 470 to 570 nm, EGFP 488 to 507 nm, mCherry 587 to 610 nm, FITC 494 to 518 nm, Cy5 648 to 666 nm and Alexa Fluor 647 650 to 668 nm.",
          )}
        </desc>
        <defs>
          <linearGradient id="wl-vis" x1="0" x2="1">
            <stop offset="0" stopColor="#6a2fb5" /><stop offset="0.12" stopColor="#2b4cd8" />
            <stop offset="0.27" stopColor="#1aa5c8" /><stop offset="0.42" stopColor="#36b84a" />
            <stop offset="0.56" stopColor="#e3d21c" /><stop offset="0.66" stopColor="#ef8b1e" />
            <stop offset="0.78" stopColor="#d6262b" /><stop offset="1" stopColor="#5b1417" />
          </linearGradient>
          <marker id="wl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" className="svg-b" />
          </marker>
        </defs>

        <text x="16" y="30" className="svg-small">{t("吸光：測定する波長", "Absorbance: the wavelength you read")}</text>

        {/* 紫外部(目には見えない領域) */}
        <rect x={X(250)} y={BAND_Y} width={X(380) - X(250)} height={BAND_H} className="svg-card svg-stroke" strokeWidth="1" />
        <text x={(X(250) + X(380)) / 2} y={BAND_Y + 15} textAnchor="middle" className="svg-small">{t("紫外", "UV")}</text>
        {/* 可視部 */}
        <rect x={X(380)} y={BAND_Y} width={X(780) - X(380)} height={BAND_H} fill="url(#wl-vis)" />
        <rect x={X(780)} y={BAND_Y} width={X(800) - X(780)} height={BAND_H} className="svg-card svg-stroke" strokeWidth="1" />
        <rect x={X(250)} y={BAND_Y} width={X(800) - X(250)} height={BAND_H} fill="none" className="svg-stroke" strokeWidth="1" />

        {/* 目盛り */}
        {[300, 400, 500, 600, 700, 800].map((nm) => (
          <g key={nm}>
            <line x1={X(nm)} y1={BAND_Y + BAND_H} x2={X(nm)} y2={BAND_Y + BAND_H + 6} className="svg-stroke" strokeWidth="1" />
            <text x={X(nm)} y={BAND_Y + BAND_H + 20} textAnchor="middle" className="svg-small">{nm}</text>
          </g>
        ))}
        <text x="16" y={BAND_Y + BAND_H + 20} className="svg-small">nm</text>

        {/* 吸光の代表波長 */}
        {abs.map((m) => {
          const top = m.tier === 1 ? 70 : 112;
          return (
            <g key={m.label}>
              <line x1={X(m.nm)} y1={top} x2={X(m.nm)} y2={BAND_Y} className="svg-stroke" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx={X(m.nm)} cy={BAND_Y} r="3.5" className="svg-ink" />
              <text x={X(m.nm)} y={top - 16} textAnchor="middle" className="svg-text">{m.nm === 408 ? "405–410" : m.nm}</text>
              <text x={X(m.nm)} y={top - 2} textAnchor="middle" className="svg-small">{m.label}</text>
            </g>
          );
        })}

        <text x="16" y="232" className="svg-small">{t("蛍光：励起 → 蛍光", "Fluorescence: excitation → emission")}</text>

        {/* 蛍光の励起→蛍光 */}
        {flu.map((f) => {
          const y = rowY(f.row);
          return (
            <g key={f.label}>
              <line x1={X(f.ex)} y1={y} x2={X(f.em) - 3} y2={y} className="svg-stroke-b" strokeWidth="2" markerEnd="url(#wl-arrow)" />
              <circle cx={X(f.ex)} cy={y} r="2.8" className="svg-b" />
              <text x={X(f.ex)} y={y - 8} className="svg-small">{f.label}</text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        {t(
          "代表的な測定波長の位置関係。数値は本文の表と出典を参照してください。同じ色素でも、製品・緩衝液・出典によって数nm異なります。",
          "Where the common measurement wavelengths sit. See the tables and sources below for the numbers; the same dye can differ by a few nm between products, buffers and sources.",
        )}
      </figcaption>
    </figure>
  );
}
