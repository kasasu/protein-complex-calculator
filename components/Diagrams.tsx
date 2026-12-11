/**
 * 実験Tips用のオリジナル模式図(SVG)。実物の写真ではなく、操作の考え方を示す概念図。
 * 色はCSS変数(globals.css の .svg-* クラス)を使い、ライト/ダークの両方で読めるようにしている。
 * スマートフォンでも文字が読めるよう、横幅の小さい viewBox で描いている。
 */

/** SDS-PAGE:泳動槽にセットしたゲルカセットの、ゲルのない隙間に残った気泡を、重ねたチップで押し出すイメージ */
export function SdsBubbleDiagram() {
  return (
    <figure className="figure">
      <svg viewBox="0 0 420 400" role="img" aria-labelledby="sds-fig-title sds-fig-desc" style={{ maxWidth: 460 }}>
        <title id="sds-fig-title">ガラス板間の気泡を泳動バッファーで押し出す模式図</title>
        <desc id="sds-fig-desc">
          泳動バッファー中に立てたゲルカセットの断面。2枚のガラス板の間にゲルがあり、その下のゲルのない隙間に気泡が残っている。
          大きいチップに中サイズのチップを重ね、先端を曲げて隙間の開口部に向け、バッファーを穏やかに吐出して気泡を押し出す。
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
        <rect x="16" y="130" width="388" height="236" rx="6" className="svg-a-soft" />
        <text x="26" y="152" className="svg-small">泳動バッファー</text>
        {/* ガラス板(断面) */}
        <rect x="130" y="36" width="12" height="286" className="svg-paper svg-stroke" strokeWidth="1.5" />
        <rect x="182" y="66" width="12" height="256" className="svg-paper svg-stroke" strokeWidth="1.5" />
        {/* ゲル */}
        <rect x="142" y="76" width="40" height="176" className="svg-a" opacity="0.6" />
        <text x="162" y="170" textAnchor="middle" className="svg-text" style={{ fill: "#fff" }} writingMode="vertical-rl">ゲル</text>
        {/* ゲルのない隙間に残った気泡 */}
        <ellipse cx="162" cy="287" rx="15" ry="24" className="svg-card svg-stroke" strokeWidth="1.5" />
        <ellipse cx="157" cy="277" rx="3.5" ry="6" className="svg-line" fill="none" strokeWidth="1.5" />
        {/* 押し出された気泡の動き */}
        <path d="M152 328 Q 140 350 118 348" fill="none" className="svg-stroke" strokeWidth="1.2" strokeDasharray="4 3" />
        <circle cx="111" cy="347" r="7" className="svg-card svg-stroke" strokeWidth="1.2" strokeDasharray="3 2" />
        <path d="M104 340 Q 92 326 96 306" fill="none" className="svg-stroke" strokeWidth="1.2" strokeDasharray="4 3" markerEnd="url(#sds-arrow-ink)" />
        {/* 重ねたチップ:大きいチップ + 中サイズのチップ(先端を曲げる) */}
        <path d="M296 18 L330 18 L320 150 L306 150 Z" className="svg-card svg-stroke" strokeWidth="1.5" />
        <path d="M308 140 L318 140 L316 262 Q 314 318 236 346 L 232 338 Q 306 312 309 262 Z" className="svg-b-soft svg-stroke-b" strokeWidth="1.5" />
        {/* 吐出の流れ:隙間の開口部へ */}
        <path d="M226 346 Q 196 354 170 330" fill="none" className="svg-stroke-b" strokeWidth="2.2" markerEnd="url(#sds-arrow)" />
        {/* ラベル */}
        <line x1="74" y1="48" x2="130" y2="48" className="svg-line" strokeWidth="1" />
        <text x="18" y="53" className="svg-text">ガラス板</text>
        <line x1="70" y1="256" x2="147" y2="282" className="svg-line" strokeWidth="1" />
        <text x="18" y="212" className="svg-text">ゲルのない</text>
        <text x="18" y="231" className="svg-text">隙間に</text>
        <text x="18" y="250" className="svg-text">残った気泡</text>
        <text x="288" y="60" textAnchor="end" className="svg-text">大きいチップ</text>
        <text x="330" y="196" className="svg-text">中サイズの</text>
        <text x="330" y="216" className="svg-text">チップ</text>
        <text x="330" y="236" className="svg-small">重ねて</text>
        <text x="330" y="252" className="svg-small">先端を曲げる</text>
        <text x="176" y="388" className="svg-small">隙間に向けて穏やかに吐出</text>
      </svg>
      <figcaption>模式図(断面イメージ)。実際の装置の構造・寸法とは異なります。気泡ができる位置は装置やセットのしかたによって変わります。</figcaption>
    </figure>
  );
}

/** 遠心:ヒンジを外側に向けて固定角ローターにセットし、ペレットの反対側から上清を吸う */
export function PelletDiagram() {
  return (
    <figure className="figure">
      <div className="figure-pair">
        <svg viewBox="0 0 280 300" role="img" aria-labelledby="rotor-fig-title rotor-fig-desc">
          <title id="rotor-fig-title">ローターを上から見た模式図</title>
          <desc id="rotor-fig-desc">固定角ローターを上から見た図。すべてのチューブのヒンジを外側に向けてセットしている。</desc>
          <text x="10" y="20" className="svg-text" fontWeight="700">① ローターを上から見た図</text>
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
          <text x="29" y="286" className="svg-small">= ヒンジ(すべて外側に向ける)</text>
        </svg>
        <svg viewBox="0 0 280 300" role="img" aria-labelledby="tube-fig-title tube-fig-desc">
          <title id="tube-fig-title">遠心後のチューブの断面の模式図</title>
          <desc id="tube-fig-desc">
            遠心後のチューブの断面。多くの固定角ローターでは、ペレットは回転の外側にあたるヒンジ側の底付近にできる。
            上清は、ペレットと反対側の壁に沿ってチップを入れて吸引する。
          </desc>
          <defs>
            <marker id="pel-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className="svg-muted" />
            </marker>
          </defs>
          <text x="10" y="20" className="svg-text" fontWeight="700">② チューブの断面</text>
          {/* 開いたふた(ヒンジ側=右) */}
          <rect x="178" y="30" width="12" height="38" rx="3" className="svg-card svg-stroke" strokeWidth="1.5" />
          <rect x="168" y="63" width="14" height="14" rx="2" className="svg-b" />
          <text x="198" y="76" className="svg-small">ヒンジ</text>
          {/* チューブ本体 */}
          <path d="M90 70 L170 70 L170 190 L142 272 Q 130 284 118 272 L90 190 Z" className="svg-card svg-stroke" strokeWidth="1.5" />
          {/* 上清 */}
          <path d="M91 112 L169 112 L169 190 L142 270 Q 130 281 118 270 L91 190 Z" className="svg-a-soft" />
          <text x="112" y="140" className="svg-small">上清</text>
          {/* ペレット(外側=ヒンジ側の底付近) */}
          <path d="M161 212 Q 165 228 151 250 Q 143 243 146 229 Q 151 217 161 212 Z" className="svg-b" />
          <line x1="163" y1="232" x2="186" y2="232" className="svg-line" strokeWidth="1" />
          <text x="190" y="236" className="svg-text">ペレット</text>
          <text x="190" y="254" className="svg-small">(ヒンジ側)</text>
          {/* 吸引するチップ(反対側の壁沿い) */}
          <path d="M88 26 L100 26 L106 186 L102 188 Z" className="svg-card svg-stroke" strokeWidth="1.3" />
          <line x1="84" y1="168" x2="99" y2="174" className="svg-line" strokeWidth="1" />
          <text x="4" y="160" className="svg-small">反対側の壁に</text>
          <text x="4" y="176" className="svg-small">沿って吸引</text>
          {/* 遠心力の向き */}
          <path d="M10 292 L100 292" className="svg-stroke" strokeWidth="1.2" markerEnd="url(#pel-arrow)" fill="none" />
          <text x="106" y="296" className="svg-small">遠心力の向き(回転の外側)</text>
        </svg>
      </div>
      <figcaption>模式図。ペレットのでき方はローターの種類・角度、チューブ、遠心条件によって異なります。</figcaption>
    </figure>
  );
}
