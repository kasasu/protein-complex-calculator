import Calculator from "@/components/Calculator";
import { AppJsonLd } from "@/components/RootShell";

export default function Page() {
  return (
    <>
      <AppJsonLd locale="en" />
      <Calculator locale="en" />
    </>
  );
}
