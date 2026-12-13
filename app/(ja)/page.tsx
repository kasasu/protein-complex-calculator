import Calculator from "@/components/Calculator";
import { AppJsonLd } from "@/components/RootShell";

export default function Page() {
  return (
    <>
      <AppJsonLd locale="ja" />
      <Calculator locale="ja" />
    </>
  );
}
