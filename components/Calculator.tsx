"use client";
import { useMemo, useState } from "react";
import { calculate, type AmountUnit, type FieldKey, type Side } from "@/lib/calc";
import { analyzeForm, type RawForm } from "@/lib/form";
import { formatAdaptive } from "@/lib/format";
import type { MwUnit } from "@/lib/molecularWeight";
import { pipetteWarnings, WARN_BELOW_UL, STRONG_WARN_BELOW_UL } from "@/lib/warnings";
import { CALC, type Locale } from "@/lib/i18n";
import { MSG } from "@/lib/messages";

type Fields = Omit<RawForm, "base" | "unit" | "mwUnitA" | "mwUnitB">;
const EXAMPLE: Fields = { mwA: "50", concA: "2", mwB: "30", concB: "5", ratioA: "1", ratioB: "2", baseAmount: "100", targetVolume: "" };

function UnitSelect({ id, protein, value, onChange, t }: { id: string; protein: string; value: MwUnit; onChange: (u: MwUnit) => void; t: Dict }) {
  return (
    <span className="unit-wrap">
      <select id={id} className="unit-select" aria-label={t.mwUnitAria(protein)} value={value} onChange={(e) => onChange(e.target.value as MwUnit)}>
        <option value="kDa">kDa</option><option value="Da">Da</option>
      </select>
    </span>
  );
}

type Dict = (typeof CALC)[Locale];

const mwHint = (unit: MwUnit, t: Dict, da?: number) =>
  da === undefined ? t.mwHintEmpty(unit)
    : unit === "kDa" ? `= ${da.toLocaleString(t.numLocale, { maximumFractionDigits: 3 })} Da`
    : `= ${(da / 1000).toLocaleString(t.numLocale, { maximumFractionDigits: 6 })} kDa`;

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

export default function Calculator({ locale }: { locale: Locale }) {
  const t = CALC[locale];
  const [f, setF] = useState<Fields>({ mwA: "", concA: "", mwB: "", concB: "", ratioA: "1", ratioB: "1", baseAmount: "", targetVolume: "" });
  const [base, setBase] = useState<Side>("A");
  const [unit, setUnit] = useState<AmountUnit>("ug");
  const [mwUnitA, setMwUnitA] = useState<MwUnit>("kDa");
  const [mwUnitB, setMwUnitB] = useState<MwUnit>("kDa");
  const set = (k: keyof Fields) => (v: string) => setF((p) => ({ ...p, [k]: v }));

  const m = MSG[locale];
  const analysis = useMemo(() => analyzeForm({ ...f, base, unit, mwUnitA, mwUnitB }, m), [f, base, unit, mwUnitA, mwUnitB, m]);
  const out = useMemo(() => (analysis.input ? calculate(analysis.input, m) : null), [analysis, m]);
  // 入力形式のエラー + 計算段階のエラー(目標液量が不足など)
  const e = { ...analysis.errors, ...(out && !out.ok ? out.errors : {}) };
  const hasError = Object.keys(e).length > 0;
  const r = out && out.ok ? out.result : null;
  const warnings = r ? pipetteWarnings(r) : [];
  const missingLabels = analysis.missing.map((k) => (t.missingLabel as Record<string, string>)[k]).filter(Boolean).join(locale === "ja" ? "、" : ", ");
  const anyTyped = [f.mwA, f.concA, f.mwB, f.concB, f.baseAmount, f.targetVolume].some((v) => v.trim() !== "");

  return (
    <main className="wrap">
      <h1>Protein Complex Calculator</h1>
      <p className="lead">{t.lead}</p>

      <div className="grid">
        <section aria-label={t.inputLabel}>
          <div className="card">
            <h2>{t.proteinInfo}</h2>
            <div className="note">
              <p>{t.mwNote}</p>
              <details>
                <summary>{t.basisSummary}</summary>
                <p>{t.basisP1}</p>
                <p>{t.basisP2a}<br />{t.basisP2b}</p>
                <p>{t.basisP3}</p>
              </details>
            </div>
            <div className="protein a"><h3>{t.proteinA}</h3>
              <div className="stack">
                <Field id="mwA" label={t.mw} unit="" value={f.mwA} onChange={set("mwA")} error={e.mwA}
                  warning={analysis.warnings.mwA} hint={mwHint(mwUnitA, t, analysis.mwDa.A)}
                  unitNode={<UnitSelect id="mwUnitA" protein="A" value={mwUnitA} onChange={setMwUnitA} t={t} />} />
                <Field id="concA" label={t.conc} unit="mg/mL" value={f.concA} onChange={set("concA")} error={e.concA} hint={t.exHint("2")} />
              </div></div>
            <div className="protein b"><h3>{t.proteinB}</h3>
              <div className="stack">
                <Field id="mwB" label={t.mw} unit="" value={f.mwB} onChange={set("mwB")} error={e.mwB}
                  warning={analysis.warnings.mwB} hint={mwHint(mwUnitB, t, analysis.mwDa.B)}
                  unitNode={<UnitSelect id="mwUnitB" protein="B" value={mwUnitB} onChange={setMwUnitB} t={t} />} />
                <Field id="concB" label={t.conc} unit="mg/mL" value={f.concB} onChange={set("concB")} error={e.concB} hint={t.exHint("5")} />
              </div></div>
            <button className="btn" onClick={() => { setF(EXAMPLE); setMwUnitA("kDa"); setMwUnitB("kDa"); }}>{t.fillExample}</button>
          </div>

          <div className="card">
            <h2>{t.mixing}</h2>
            <label>{t.molarRatio}</label>
            <div className="ratio">
              <Field id="ratioA" label="A" unit="" value={f.ratioA} onChange={set("ratioA")} error={e.ratioA} />
              <span className="colon">:</span>
              <Field id="ratioB" label="B" unit="" value={f.ratioB} onChange={set("ratioB")} error={e.ratioB} />
            </div>
            <p className="hint">{t.ratioHint}</p>

            <div className="row">
              <label>{t.baseProtein}</label>
              <div className="seg" role="group" aria-label={t.baseAria}>
                <button className="a" aria-pressed={base === "A"} onClick={() => setBase("A")}>{t.baseA}</button>
                <button className="b" aria-pressed={base === "B"} onClick={() => setBase("B")}>{t.baseB}</button>
              </div>
            </div>

            <div className="row pair">
              <Field id="baseAmount" label={t.amountOf(base)} unit={unit === "ug" ? "µg" : "pmol"} value={f.baseAmount}
                onChange={set("baseAmount")} error={e.baseAmount} hint={t.exHint("100")} />
              <div>
                <label htmlFor="unit">{t.amountUnit}</label>
                <div className="field">
                  <select id="unit" value={unit} onChange={(ev) => setUnit(ev.target.value as AmountUnit)}>
                    <option value="ug">{t.unitMass}</option><option value="pmol">{t.unitMol}</option>
                  </select>
                </div>
              </div>
            </div>

            <details open={!!e.targetVolume || undefined}>
              <summary>{t.advanced}</summary>
              <div className="row">
                <Field id="targetVolume" label={t.targetVolume} unit="µL" value={f.targetVolume} onChange={set("targetVolume")}
                  error={e.targetVolume} hint={t.targetVolumeHint} />
              </div>
            </details>
          </div>
        </section>

        <section className="results" aria-live="polite" aria-label={t.resultLabel}>
          <h2>{t.resultsHeading}</h2>
          {r ? (<>
            <div className="vol">
              <div className="vbox a"><div className="name">{t.addA}</div>
                <div className="big">{formatAdaptive(r.a.volumeUl)}<small>µL</small></div>
                <div className="sub">{formatAdaptive(r.a.massUg)} µg / {formatAdaptive(r.a.pmol, 1)} pmol</div></div>
              <div className="vbox b"><div className="name">{t.addB}</div>
                <div className="big">{formatAdaptive(r.b.volumeUl)}<small>µL</small></div>
                <div className="sub">{formatAdaptive(r.b.massUg)} µg / {formatAdaptive(r.b.pmol, 1)} pmol</div></div>
            </div>
            {r.bufferUl !== null && <div className="mini"><span>{t.buffer}</span><strong>{formatAdaptive(r.bufferUl)} µL</strong></div>}
            <div className="total"><span>{t.total}</span><span className="big">{formatAdaptive(r.totalVolumeUl)}<small>µL</small></span></div>
            {r.bufferUl === null && <p className="hint">{t.totalHint}</p>}
            {warnings.length > 0 && (
              <div className={"warn " + (warnings.some((w) => w.level === "strong") ? "strong" : "warn1")} role="status">
                {warnings.map((w) => (
                  <strong key={w.protein}>
                    {w.level === "strong" ? t.warnStrong : t.warnNormal}: {t.warnBody(w.protein, formatAdaptive(w.volumeUl), w.level === "strong" ? STRONG_WARN_BELOW_UL : WARN_BELOW_UL)}
                  </strong>
                ))}
                <p>{t.warnNote}</p>
              </div>
            )}
          </>) : (
            <div>
              {hasError && <p className="empty">{t.errSummary}</p>}
              {!hasError && !anyTyped && <p className="hint">{t.emptyHint}</p>}
              {missingLabels && anyTyped && <p className="missing">{t.missing}: {missingLabels}</p>}
            </div>
          )}
          <details>
            <summary>{t.formulaSummary}</summary>
            <ul className="formula">
              {t.formula.map((line) => <li key={line}>{line}</li>)}
              <li><code>1 Da = 1 g/mol</code>{t.formulaUnits}<code>1 kDa = 1000 Da</code>{t.formulaUnits}<code>1 mg/mL = 1 µg/µL</code></li>
              {t.formulaTail.map((line) => <li key={line}>{line}</li>)}
            </ul>
          </details>
        </section>
      </div>
    </main>
  );
}
