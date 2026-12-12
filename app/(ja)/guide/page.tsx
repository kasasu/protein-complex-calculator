import type { Metadata } from "next";
import SectionIndex from "@/components/SectionIndex";
import { sectionMetadata } from "@/lib/meta";

export const metadata: Metadata = sectionMetadata("guide");

export default function Page() {
  return (
    <SectionIndex section="guide" locale="ja" intro={<>
      <p>タンパク質複合体の調製で必要になる計算を、計算例つきで解説します。モル比から必要量を求める方法、A280吸光度から濃度を求める方法、微量分取を避ける事前希釈の方法を紹介しています。</p>
    </>} />
  );
}
