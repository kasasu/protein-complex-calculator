"use client";
import { useMemo, useState } from "react";
import { calculate, type AmountUnit, type FieldKey, type Side } from "@/lib/calc";
import { analyzeForm, type RawForm } from "@/lib/form";
import { formatAdaptive } from "@/lib/format";
import type { MwUnit } from "@/lib/molecularWeight";
import { pipetteWarnings, WARN_BELOW_UL, STRONG_WARN_BELOW_UL } from "@/lib/warnings";

type Fields = Omit<RawForm, "base" | "unit" | "mwUnitA" | "mwUnitB">;
const EXAMPLE: Fields = { mwA: "50", concA: "2", mwB: "30", concB: "5", ratioA: "1", ratioB: "2", baseAmount: "100", targetVolume: "" };
const MISSING_LABEL: Partial<Record<FieldKey, string>> = {
  mwA: "Aの分子量", concA: "Aの濃度", mwB: "Bの分子量", concB: "Bの濃度",
  ratioA: "モル比(A)", ratioB: "モル比(B)", baseAmount: "基準の使用量",
};

function UnitSelect({ id, protein, value, onChange }: { id: string; protein: string; value: MwUnit; onChange: (u: MwUnit) => void }) {
  return (
    <select id={id} className="unit-select" aria-label={`タンパク質${protein}の分子量の単位`} value={value} onChange={(e) => onChange(e.target.value as MwUnit)}>
      <option value="kDa">kDa</option><option value="Da">Da</option>
    </select>
  );
}

const mwHint = (unit: MwUnit, da?: number) =>
  da === undefined ? (unit === "kDa" ? "例: 50(= 50,000 Da)" : "例: 50000(= 50 kDa)")
    : unit === "kDa" ? `= ${da.toLocaleString("ja-JP", { maximumFractionDigits: 3 })} Da`
    : `= ${(da / 1000).toLocaleString("ja-JP", { maximumFractionDigits: 6 })} kDa`;

function Field({ id, label, unit, value, onChange, error, hint, warning, unitNode }:
  { id: string; label: string; unit: string; value: string; onChange: (v: string) => void; error?: string; hint?: string; warning?: string; unitNode?: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      <div className={"field" + (error ? " bad" : "")}>
        <input id={id} inputMode="decimal" value={value} onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error} aria-describedby={error ? id + "-e" : undefined} />
        {unitNode ?? <span className="unit">{unit}</span>}
      </div>
      {error ? <p className="err" id={id + "-e"} role="alert">{error}</p>
        : <>{warning && <p className="warn-text" role="status">{warning}</p>}{hint && <p className="hint">{hint}</p>}</>}
    </div>
  );
}

export default function Page() {
  const [f, setF] = useState<Fields>({ mwA: "", concA: "", mwB: "", concB: "", ratioA: "1", ratioB: "1", baseAmount: "", targetVolume: "" });
  const [base, setBase] = useState<Side>("A");
  const [unit, setUnit] = useState<AmountUnit>("ug");
  const [mwUnitA, setMwUnitA] = useState<MwUnit>("kDa");
  const [mwUnitB, setMwUnitB] = useState<MwUnit>("kDa");
  const set = (k: keyof Fields) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  const analysis = useMemo(() => analyzeForm({ ...f, base, unit, mwUnitA, mwUnitB }), [f, base, unit, mwUnitA, mwUnitB]);
  const out = useMemo(() => (analysis.input ? calculate(analysis.input) : null), [analysis]);
  // 入力形式のエラー + 計算段階のエラー(目標液量が不足など)
  const e = { ...analysis.errors, ...(out && !out.ok ? out.errors : {}) };
  const hasError = Object.keys(e).length > 0;
  const r = out && out.ok ? out.result : null;
  const warnings = r ? pipetteWarnings(r) : [];
  const missingLabels = analysis.missing.map((k) => MISSING_LABEL[k]).filter(Boolean).join("、");
  const anyTyped = [f.mwA, f.concA, f.mwB, f.concB, f.baseAmount, f.targetVolume].some((v) => v.trim() !== "");

  return (
    <main className="wrap">
      <h1>Protein Complex Calculator</h1>
      <p className="lead">タンパク質AとBを指定のモル比で混ぜるための、必要量と添加体積を計算します。</p>

      <div className="grid">
        <section aria-label="入力">
          <div className="card">
            <h2>タンパク質の情報</h2>
            <div className="note">
              <p>分子量は Da または kDa で入力できます(内部ではDaに統一して計算)。モル比の基準にする単位に合わせてください(モノマー1分子分か、複合体・オリゴマー1粒子分か)。</p>
              <details>
                <summary>モノマー基準と粒子基準の違い</summary>
                <p>例: 25 kDaのモノマーが二量体(50 kDa)として働くとします。</p>
                <p>・モノマー基準でモル比を決める場合 → 25 kDa(25,000 Da)を入力<br />・二量体1粒子を基準にする場合 → 50 kDa(50,000 Da)を入力</p>
                <p>同じ質量でもモル数が2倍違うため、必要量は変わります。この簡易版は入力した分子量をそのまま使い、オリゴマー数の自動換算は行いません。</p>
              </details>
            </div>
            <div className="protein a"><h3>タンパク質 A</h3>
              <div className="stack">
                <Field id="mwA" label="分子量(Molecular Weight)" unit="" value={f.mwA} onChange={set("mwA")} error={e.mwA}
                  warning={analysis.warnings.mwA} hint={mwHint(mwUnitA, analysis.mwDa.A)}
                  unitNode={<UnitSelect id="mwUnitA" protein="A" value={mwUnitA} onChange={setMwUnitA} />} />
                <Field id="concA" label="濃度" unit="mg/mL" value={f.concA} onChange={set("concA")} error={e.concA} hint="例: 2" />
              </div></div>
            <div className="protein b"><h3>タンパク質 B</h3>
              <div className="stack">
                <Field id="mwB" label="分子量(Molecular Weight)" unit="" value={f.mwB} onChange={set("mwB")} error={e.mwB}
                  warning={analysis.warnings.mwB} hint={mwHint(mwUnitB, analysis.mwDa.B)}
                  unitNode={<UnitSelect id="mwUnitB" protein="B" value={mwUnitB} onChange={setMwUnitB} />} />
                <Field id="concB" label="濃度" unit="mg/mL" value={f.concB} onChange={set("concB")} error={e.concB} hint="例: 5" />
              </div></div>
            <button className="btn" onClick={() => { setF(EXAMPLE); setMwUnitA("kDa"); setMwUnitB("kDa"); }}>入力例を入れる</button>
          </div>

          <div className="card">
            <h2>混合条件</h2>
            <label>モル比 (A : B)</label>
            <div className="ratio">
              <Field id="ratioA" label="A" unit="" value={f.ratioA} onChange={set("ratioA")} error={e.ratioA} />
              <span className="colon">:</span>
              <Field id="ratioB" label="B" unit="" value={f.ratioB} onChange={set("ratioB")} error={e.ratioB} />
            </div>
            <p className="hint">例: Aに対してBを2倍モル混ぜるなら 1 : 2</p>

            <div className="row">
              <label>基準にするタンパク質</label>
              <div className="seg" role="group" aria-label="基準タンパク質">
                <button className="a" aria-pressed={base === "A"} onClick={() => setBase("A")}>A基準</button>
                <button className="b" aria-pressed={base === "B"} onClick={() => setBase("B")}>B基準</button>
              </div>
            </div>

            <div className="row pair">
              <Field id="baseAmount" label={`${base} の使用量`} unit={unit === "ug" ? "µg" : "pmol"} value={f.baseAmount}
                onChange={set("baseAmount")} error={e.baseAmount} hint="例: 100" />
              <div>
                <label htmlFor="unit">使用量の単位</label>
                <div className="field">
                  <select id="unit" value={unit} onChange={(ev) => setUnit(ev.target.value as AmountUnit)}>
                    <option value="ug">µg(質量)</option><option value="pmol">pmol(物質量)</option>
                  </select>
                </div>
              </div>
            </div>

            <details open={!!e.targetVolume || undefined}>
              <summary>詳細設定</summary>
              <div className="row">
                <Field id="targetVolume" label="目標の最終液量(任意)" unit="µL" value={f.targetVolume} onChange={set("targetVolume")}
                  error={e.targetVolume} hint="入力すると、不足分のバッファー量も表示します" />
              </div>
            </details>
          </div>
        </section>

        <section className="results" aria-live="polite" aria-label="計算結果">
          <h2>必要な添加量</h2>
          {r ? (<>
            <div className="vol">
              <div className="vbox a"><div className="name">A を加える量</div>
                <div className="big">{formatAdaptive(r.a.volumeUl)}<small>µL</small></div>
                <div className="sub">{formatAdaptive(r.a.massUg)} µg / {formatAdaptive(r.a.pmol, 1)} pmol</div></div>
              <div className="vbox b"><div className="name">B を加える量</div>
                <div className="big">{formatAdaptive(r.b.volumeUl)}<small>µL</small></div>
                <div className="sub">{formatAdaptive(r.b.massUg)} µg / {formatAdaptive(r.b.pmol, 1)} pmol</div></div>
            </div>
            {r.bufferUl !== null && <div className="mini"><span>バッファー</span><strong>{formatAdaptive(r.bufferUl)} µL</strong></div>}
            <div className="total"><span>最終混合液量</span><span className="big">{formatAdaptive(r.totalVolumeUl)}<small>µL</small></span></div>
            {r.bufferUl === null && <p className="hint">A + B の合計です(バッファー別)。</p>}
            {warnings.length > 0 && (
              <div className={"warn " + (warnings.some((w) => w.level === "strong") ? "strong" : "warn1")} role="status">
                {warnings.map((w) => (
                  <strong key={w.protein}>
                    {w.level === "strong" ? "強い注意" : "注意"}: {w.protein} の添加体積が {formatAdaptive(w.volumeUl)} µL と微量です
                    {w.level === "strong" ? `(${STRONG_WARN_BELOW_UL} µL未満)` : `(${WARN_BELOW_UL} µL未満)`}
                  </strong>
                ))}
                <p>これは一般的な目安です。正確に分注できる最小量は使用するピペットの性能・校正状態に依存します。必要に応じて原液を希釈するか、使用量を増やしてください。</p>
              </div>
            )}
          </>) : (
            <div>
              {hasError && <p className="empty">入力に誤りがあります。赤字の項目を確認してください。</p>}
              {!hasError && !anyTyped && <p className="hint">左の項目を入力すると、ここに結果が表示されます。「入力例を入れる」で試せます。</p>}
              {missingLabels && anyTyped && <p className="missing">未入力: {missingLabels}</p>}
            </div>
          )}
          <details>
            <summary>計算式と単位</summary>
            <ul className="formula">
              <li>分子量 (Da) = 入力値(Daの場合)、または 入力値 × 1000(kDaの場合)</li>
              <li>物質量 (pmol) = 質量 (µg) ÷ 分子量 (Da) × 10⁶</li>
              <li>質量 (µg) = 物質量 (pmol) × 分子量 (Da) ÷ 10⁶</li>
              <li>添加体積 (µL) = 質量 (µg) ÷ 濃度 (mg/mL)</li>
              <li>基準側の物質量 ÷ 基準の比 × 相手の比 = 相手の物質量</li>
              <li>最終混合液量 = A の体積 + B の体積(+ バッファー)</li>
              <li><code>1 Da = 1 g/mol</code>、<code>1 kDa = 1000 Da</code>、<code>1 mg/mL = 1 µg/µL</code></li>
              <li>分子量は、モル比の基準(モノマー or 粒子)に合わせた値をそのまま使用します。</li>
              <li>表示は桁数を丸めますが、内部の計算は丸めずに行います。</li>
            </ul>
          </details>
        </section>
      </div>
    </main>
  );
}
