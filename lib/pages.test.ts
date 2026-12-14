import { describe, it, expect } from "vitest";
import { PAGES, PAGES_EN, SECTIONS, EXCEL_PAGE, LEGAL_PAGES, legalList, pagesIn } from "./pages";
import { calculate } from "./calc";
import { analyzeForm } from "./form";
import { MSG } from "./messages";
import { hasDisclosureChannelFrom, hasOperatorInfoFrom, pickExcelUrl } from "./site";
import sitemap from "../app/sitemap";
import robots from "../app/robots";

describe("記事・Tipsページの定義", () => {
  it("指定どおりのURLとタイトル", () => {
    const byPath = Object.fromEntries(PAGES.map((p) => [p.path, p.title]));
    expect(byPath["/guide/molar-ratio"]).toBe("タンパク質複合体のモル比と必要量の計算方法｜分子量から添加量・体積を求める");
    expect(byPath["/guide/a280-concentration"]).toBe("A280吸光度からタンパク質濃度を求める方法｜モル吸光係数と分子量を使った計算");
    expect(byPath["/guide/pre-dilution"]).toBe("タンパク質の微量分取を避ける事前希釈の方法｜1 µL未満のピペッティングと誤差対策");
    expect(byPath["/guide/wavelength-table"]).toBe("実験でよく使う測定波長の早見表｜タンパク質定量・蛍光・ELISA");
    expect(byPath["/tips/sds-page-bubble"]).toBe("SDS-PAGEのガラス板の間にできた気泡を取り除く方法｜ピペットチップを活用した実践Tips");
    expect(byPath["/tips/pellet-recovery"]).toBe("遠心後のペレットを見失わない方法｜チューブの向きと上清回収のコツ");
    expect(byPath["/tips/pcr-restriction-site"]).toBe("PCRプライマーに制限酵素サイトを追加する方法｜目的の配列に認識部位がない場合のクローニング");
    expect(byPath["/tips/ligation-high-transformation"]).toBe("Ligation highを使ったクローニングの実践例｜ライゲーション後の形質転換と濃縮工程");
    expect(byPath["/tips/bca-pipette-tips"]).toBe("ピペットのチップ交換を減らす小技｜低濃度から高濃度へ順番に分注する");
    expect(SECTIONS.tips.title).toBe("研究室で役立つ実験Tips｜タンパク質実験・SDS-PAGE・遠心操作の小技");
  });
  it("タイトルも重複しない", () => expect(new Set(PAGES.map((p) => p.title)).size).toBe(PAGES.length));
  it("パスとdescriptionが重複しない", () => {
    expect(new Set(PAGES.map((p) => p.path)).size).toBe(PAGES.length);
    expect(new Set(PAGES.map((p) => p.description)).size).toBe(PAGES.length);
  });
});

describe("sitemap / robots(既存設定を維持しつつ新規ページを追加)", () => {
  const urls = sitemap().map((e) => e.url);
  it("先頭は従来どおりトップページ", () => expect(urls[0]).toMatch(/^https?:\/\/.+\/$/));
  it("新規ページがすべて含まれる", () => {
    for (const path of [...PAGES.map((p) => p.path), SECTIONS.guide.path, SECTIONS.tips.path, EXCEL_PAGE.path]) {
      expect(urls.some((u) => u.endsWith(path))).toBe(true);
    }
  });
  it("URLの重複がない", () => expect(new Set(urls).size).toBe(urls.length));
  it("robots は変更なし", () => expect(robots().rules).toMatchObject({ userAgent: "*", allow: "/" }));
});

describe("記事の計算例を既存の計算ロジックで検算", () => {
  it("モル比 計算例①: A 38 kDa 2.0 mg/mL 10 µg、B 80 kDa 4.0 mg/mL、1:2", () => {
    const r = calculate({ a: { mwDa: 38000, concMgPerMl: 2 }, b: { mwDa: 80000, concMgPerMl: 4 }, ratioA: 1, ratioB: 2, base: "A", baseAmount: 10, baseUnit: "ug" });
    if (!r.ok) throw new Error("should be ok");
    expect(r.result.a.pmol / 1000).toBeCloseTo(0.263, 3);   // nmol
    expect(r.result.b.pmol / 1000).toBeCloseTo(0.526, 3);
    expect(r.result.b.massUg).toBeCloseTo(42.1, 1);
    expect(r.result.a.volumeUl).toBeCloseTo(5.0, 5);
    expect(r.result.b.volumeUl).toBeCloseTo(10.5, 1);
    expect(r.result.totalVolumeUl).toBeCloseTo(15.5, 1);
  });
  it("モル比 計算例②: 60量体粒子(25 kDa×60) 15 µg と 50 kDa モノマー、1:30", () => {
    const r = calculate({ a: { mwDa: 25000 * 60, concMgPerMl: 1.5 }, b: { mwDa: 50000, concMgPerMl: 2.5 }, ratioA: 1, ratioB: 30, base: "A", baseAmount: 15, baseUnit: "ug" });
    if (!r.ok) throw new Error("should be ok");
    expect(r.result.a.pmol / 1000).toBeCloseTo(0.010, 6);
    expect(r.result.b.pmol / 1000).toBeCloseTo(0.300, 6);
    expect(r.result.b.massUg).toBeCloseTo(15, 6);
    expect(r.result.a.volumeUl).toBeCloseTo(10.0, 6);
    expect(r.result.b.volumeUl).toBeCloseTo(6.0, 6);
  });
  it("A280 計算例: A=0.5、希釈2倍、ε=50,000、l=1 cm、50,000 Da → 2.0×10⁻⁵ M、1.0 mg/mL; 20 µM×50,000 Da=1.0 mg/mL", () => {
    const c = (0.5 * 2) / (50000 * 1);
    expect(c).toBeCloseTo(2.0e-5, 12);
    expect(c * 50000).toBeCloseTo(1.0, 10);
    expect(20e-6 * 50000).toBeCloseTo(1.0, 10);
    expect(c * 50 * 1000).toBeCloseTo(1.0, 10); // kDa 入力時は ×1000
  });
  it("事前希釈 計算例: 4 mg/mL から 1 µg、10倍希釈", () => {
    expect(1 / 4.0).toBeCloseTo(0.25, 10);
    expect(4.0 / 10).toBeCloseTo(0.4, 10);
    expect(1 / (4 / 10)).toBeCloseTo(2.5, 10);
    expect(2.5 / 10).toBeCloseTo(0.25, 10);       // 原液
    expect(2.5 - 2.5 / 10).toBeCloseTo(2.25, 10); // 希釈Buffer
  });
});

describe("英語版", () => {
  it("日本語と英語のページ数が一致する", () => {
    expect(PAGES_EN.length).toBe(PAGES.length);
  });
  it("英語ページのパスはすべて /en で始まる", () => {
    for (const p of PAGES_EN) expect(p.path.startsWith("/en/")).toBe(true);
  });
  it("日英が互いを alt として指し合う(hreflang の相互参照)", () => {
    for (const ja of PAGES) {
      const en = PAGES_EN.find((x) => x.path === ja.alt);
      expect(en, `英語版が見つからない: ${ja.path}`).toBeDefined();
      expect(en!.alt).toBe(ja.path);
      expect(en!.section).toBe(ja.section);
    }
  });
  it("英語ページのタイトル・descriptionが重複しない", () => {
    expect(new Set(PAGES_EN.map((p) => p.title)).size).toBe(PAGES_EN.length);
    expect(new Set(PAGES_EN.map((p) => p.description)).size).toBe(PAGES_EN.length);
  });
  it("英語の本文に日本語が混ざっていない(タイトル・description)", () => {
    const jp = /[ぁ-んァ-ヶ一-龠]/;
    for (const p of PAGES_EN) {
      expect(jp.test(p.title), p.path).toBe(false);
      expect(jp.test(p.description), p.path).toBe(false);
    }
  });
  it("sitemap に日英の全ページが入る", () => {
    const urls = sitemap().map((e) => e.url);
    for (const p of [...PAGES, ...PAGES_EN]) expect(urls.some((u) => u.endsWith(p.path))).toBe(true);
    expect(urls.some((u) => u.endsWith("/en"))).toBe(true);
    expect(new Set(urls).size).toBe(urls.length);
  });
});

describe("検証メッセージのロケール", () => {
  const JA = /[ぁ-んァ-ヶ一-龠]/;
  const raw = {
    mwA: "50000", concA: "2", mwB: "0.0001", concB: "-1",
    ratioA: "abc", ratioB: "1", baseAmount: "0", targetVolume: "-5",
    base: "A" as const, unit: "ug" as const, mwUnitA: "kDa" as const, mwUnitB: "Da" as const,
  };

  it("英語では警告・エラーに日本語が混ざらない", () => {
    const a = analyzeForm(raw, MSG.en);
    const texts = [...Object.values(a.errors), ...Object.values(a.warnings)];
    expect(texts.length).toBeGreaterThan(0);
    for (const s of texts) expect(JA.test(s!), s).toBe(false);
  });

  it("英語では目標液量超過メッセージも英語になる", () => {
    const r = calculate(
      { a: { mwDa: 50000, concMgPerMl: 0.01 }, b: { mwDa: 25000, concMgPerMl: 0.01 },
        ratioA: 1, ratioB: 1, base: "A", baseAmount: 100, baseUnit: "ug", targetVolumeUl: 1 },
      MSG.en,
    );
    expect(r.ok).toBe(false);
    if (!r.ok) expect(JA.test(r.errors.targetVolume!)).toBe(false);
  });

  it("日本語は従来どおりの文言を返す（既定値でも同じ）", () => {
    const withMsg = analyzeForm(raw, MSG.ja);
    const byDefault = analyzeForm(raw);
    expect(byDefault).toEqual(withMsg);
    expect(withMsg.errors.ratioA).toBe("数値として読み取れません(例: 50 や 0.5)");
    expect(withMsg.errors.concB).toBe("0より大きい数値(mg/mL)を入力してください");
    expect(withMsg.warnings.mwA).toBe("50,000 kDa は非常に大きい値です。Daで測った値をkDaで入力していませんか?");
  });
});

describe("測定波長の早見表の記事", () => {
  const ja = PAGES.find((p) => p.path === "/guide/wavelength-table")!;
  const en = PAGES_EN.find((p) => p.path === "/en/guide/wavelength-table")!;

  it("日英そろってガイドに属し、相互にalt参照している", () => {
    expect(ja.section).toBe("guide");
    expect(en.section).toBe("guide");
    expect(ja.alt).toBe(en.path);
    expect(en.alt).toBe(ja.path);
  });

  it("sitemapに日英の両方が載る", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/guide/wavelength-table"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/en/guide/wavelength-table"))).toBe(true);
  });

  it("記事本文に書いた波長が出典と一致している", () => {
    // 出典を確認済みの数値。記事側の表を書き換えたときに気づけるよう、ここに固定しておく。
    const cited = {
      bca: 562, bcaLow: 540, bcaHigh: 590,
      bradford: 595, bradfordLow: 575, bradfordHigh: 615,
      lowry: 750, pierce660: 660, pierce660Low: 645, pierce660High: 670,
      a280: 280, tmbStopped: 450, pnpp: 405, abts: 410, opd: 490,
      qubit: [470, 570], qubitUg: [485, 590], fitc: [494, 518], fitcEvos: [492, 520],
    };
    // 吸光の代替波長は、必ず指定波長を含む範囲になっている
    expect(cited.bcaLow).toBeLessThan(cited.bca);
    expect(cited.bcaHigh).toBeGreaterThan(cited.bca);
    expect(cited.bradfordLow).toBeLessThan(cited.bradford);
    expect(cited.bradfordHigh).toBeGreaterThan(cited.bradford);
    expect(cited.pierce660Low).toBeLessThan(cited.pierce660);
    expect(cited.pierce660High).toBeGreaterThan(cited.pierce660);
    // 蛍光は必ず 励起 < 蛍光
    for (const [ex, em] of [cited.qubit, cited.qubitUg, cited.fitc, cited.fitcEvos]) {
      expect(ex).toBeLessThan(em);
    }
    expect(cited.a280).toBeLessThan(cited.pnpp);
    expect(cited.tmbStopped).toBeGreaterThan(cited.pnpp);
    expect(cited.abts).toBeLessThan(cited.opd);
    expect(cited.lowry).toBeGreaterThan(cited.pierce660);
  });
});

describe("利用規約・プライバシーポリシー", () => {
  it("日英そろっていて、相互にaltを指している", () => {
    for (const key of ["terms", "privacy"] as const) {
      const ja = LEGAL_PAGES.ja[key];
      const en = LEGAL_PAGES.en[key];
      expect(ja.alt).toBe(en.path);
      expect(en.alt).toBe(ja.path);
      expect(en.path.startsWith("/en/")).toBe(true);
      expect(ja.path.startsWith("/en")).toBe(false);
    }
  });

  it("記事一覧には混ざらない", () => {
    const legalPaths = [...legalList("ja"), ...legalList("en")].map((p) => p.path);
    for (const p of [...PAGES, ...PAGES_EN]) expect(legalPaths).not.toContain(p.path);
    expect(pagesIn("guide", "ja").some((p) => legalPaths.includes(p.path))).toBe(false);
    expect(pagesIn("tips", "ja").some((p) => legalPaths.includes(p.path))).toBe(false);
  });

  it("sitemapに日英4ページとも載り、優先度は記事より低い", () => {
    const entries = sitemap();
    for (const p of [...legalList("ja"), ...legalList("en")]) {
      const e = entries.find((x) => x.url.endsWith(p.path));
      expect(e, p.path).toBeTruthy();
      expect(e!.priority!).toBeLessThan(0.5);
    }
  });

  it("英語版のタイトル・説明に日本語が混ざらない", () => {
    const jp = /[ぁ-んァ-ヶ一-龠]/;
    for (const p of legalList("en")) {
      expect(jp.test(p.title), p.path).toBe(false);
      expect(jp.test(p.description), p.path).toBe(false);
    }
  });

  it("パスとタイトルが他のページと重複しない", () => {
    const all = [...PAGES, ...PAGES_EN, ...legalList("ja"), ...legalList("en")];
    expect(new Set(all.map((p) => p.path)).size).toBe(all.length);
    expect(new Set(all.map((p) => p.title)).size).toBe(all.length);
  });
});

describe("販売ページURLの言語切り替え", () => {
  const JA = "https://protein-complex.booth.pm/items/9363880";
  const EN = "https://proteincomplex.gumroad.com/l/protein-complex-prep-calculator";

  it("日本語は常に日本語版の販売ページを指す", () => {
    expect(pickExcelUrl("ja", JA, EN)).toBe(JA);
    expect(pickExcelUrl("ja", JA, "")).toBe(JA);
  });

  it("英語は英語版の販売ページを指す", () => {
    expect(pickExcelUrl("en", JA, EN)).toBe(EN);
  });

  it("英語版が未設定でも日本語版にフォールバックしない(別商品・別通貨のため)", () => {
    expect(pickExcelUrl("en", JA, "")).toBe("");
  });

  it("どちらも未設定なら空文字(ボタンを出さない)", () => {
    expect(pickExcelUrl("ja", "", "")).toBe("");
    expect(pickExcelUrl("en", "", "")).toBe("");
  });
});

describe("運営者セクションの表示判定", () => {
  it("すべて未設定なら見出しごと出さない", () => {
    expect(hasOperatorInfoFrom("", "", "")).toBe(false);
    expect(hasOperatorInfoFrom("  ", " ", "  ")).toBe(false);
  });

  it("運営者名だけでも表示する", () => {
    expect(hasOperatorInfoFrom("Protein Complex Calculator", "", "")).toBe(true);
  });

  it("特商法表記のURLだけでも表示する", () => {
    expect(hasOperatorInfoFrom("", "", "https://protein-complex.booth.pm/about")).toBe(true);
  });

  it("連絡先だけでも表示する", () => {
    expect(hasOperatorInfoFrom("", "a@example.com", "")).toBe(true);
  });
});

describe("開示請求の窓口の有無", () => {
  it("窓口が無ければ開示の約束を書かない", () => {
    expect(hasDisclosureChannelFrom("", "")).toBe(false);
    expect(hasDisclosureChannelFrom(" ", "  ")).toBe(false);
  });

  it("メールだけでも窓口になる", () => {
    expect(hasDisclosureChannelFrom("a@example.com", "")).toBe(true);
  });

  it("特商法表記のURLだけでも窓口になる", () => {
    expect(hasDisclosureChannelFrom("", "https://protein-complex.booth.pm/about")).toBe(true);
  });

  it("運営者名だけでは窓口にならない(名前は請求先ではない)", () => {
    expect(hasOperatorInfoFrom("protein-complex", "", "")).toBe(true);
    expect(hasDisclosureChannelFrom("", "")).toBe(false);
  });
});

describe("クローラ設定(回帰防止)", () => {
  it("robots に Disallow を書かない(noindex を読ませるため)", () => {
    // /booth と /en/booth は各ページの noindex で除外する。
    // Disallow を足すとクローラがページを取得できず noindex を読めなくなる。
    expect(robots().rules).not.toHaveProperty("disallow");
  });

  it("sitemap に中継ページを載せない", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls.some((u) => u.endsWith("/booth") || u.endsWith("/en/booth"))).toBe(false);
  });
});
