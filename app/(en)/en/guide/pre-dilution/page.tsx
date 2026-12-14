import type { Metadata } from "next";
import { ArticleLayout, Callout, DataTable, Eq, ExcelCta, H2, Steps, ToolCta, type Reference, type TocItem } from "@/components/Article";
import { getPage } from "@/lib/pages";
import { articleMetadata, type Faq } from "@/lib/meta";

const page = getPage("/en/guide/pre-dilution");
export const metadata: Metadata = articleMetadata(page);

const EPPENDORF_SMALL_VOLUMES =
  "https://www.eppendorf.com/es-en/lab-academy/topics-methods-technology/pipetting-dispensing/how-to-pipette-small-volumes-with-handheld-manual-pipettes/";

const toc: TocItem[] = [
  { id: "why", label: "1. Why very small volumes are a problem" },
  { id: "basics", label: "2. The idea" },
  { id: "formula", label: "3. The arithmetic" },
  { id: "margin", label: "4. Make more than you need" },
  { id: "cautions", label: "5. What dilution does to the protein" },
  { id: "decide", label: "6. Deciding whether to dilute at all" },
  { id: "tool", label: "7. Calculator" },
];

const faqs: Faq[] = [
  { q: "Should I never pipette less than 1 µL?",
    a: "There is no universal cutoff. Small volumes are simply more sensitive to the pipette, the tip and the technique, so the acceptable minimum depends on your equipment, its calibration, the liquid and what the measurement is for. Check the specification for the pipette you are using." },
  { q: "How far should I dilute?",
    a: "Far enough that the volume you need falls comfortably within the pipette's recommended range. Going much further than that is counterproductive: dilute protein is more vulnerable to adsorption and instability." },
  { q: "Can I use any buffer to dilute?",
    a: "No. Choose one that keeps the protein stable and that your downstream assay tolerates. Diluting into a different salt, pH or detergent concentration can cause aggregation or loss of activity." },
  { q: "Does the diluent count toward my final reaction volume?",
    a: "Yes. The buffer you added during pre-dilution travels with the protein into the final mix. If you are controlling the final volume tightly, include it in the plan." },
  { q: "Can I pipette 0.5 µL accurately?",
    a: "Every pipette has a lower bound, and the error as a percentage grows towards the bottom of the range. Even with a P2 or P10, 0.5 µL sits where the error is noticeable. Diluting first so the volume you take is larger gives more reproducible results." },
  { q: "I diluted it, so why is the concentration off?",
    a: "Common causes: the volume taken was small enough to carry real error; protein adsorbed to tips or tubes; the concentration was never re-measured after dilution. Adsorption matters relatively more the more dilute you go, so consider low-retention plasticware and re-measuring after the dilution." },
];

const references: Reference[] = [
  { title: "How to Pipette Small Volumes with Handheld Manual Pipettes", publisher: "Eppendorf Lab Academy", url: EPPENDORF_SMALL_VOLUMES,
    note: "Choice of pipette and tip, and technique, for volumes in the 0.2–5 µL range. Also discusses diluting the sample so a larger volume can be taken." },
  { title: "Protein LoBind Tubes", publisher: "Eppendorf", url: "https://www.eppendorf.com/us-en/Products/Consumables/Lab-Tubes/Protein-LoBind-Tubes-p-PF-56251",
    note: "Low-binding consumables intended to reduce protein adsorption to the tube wall." },
];

export default function Page() {
  return (
    <ArticleLayout page={page} toc={toc} faqs={faqs} references={references}
      lead={<>
        <p>Work out how much of a protein you need, divide by the stock concentration, and every so often the answer comes out at a fraction of a microlitre.</p>
        <p>At 4 mg/mL, 1 µg is 0.25 µL. That is a volume where the pipette, the tip and your technique all start to matter more than you would like.</p>
        <p>The usual fix is to dilute the stock first so you can pipette a larger, more reliable volume. This guide covers the arithmetic and the things that go wrong when protein sits around at low concentration.</p>
      </>}>

      <H2 id="why">1. Why very small volumes are a problem</H2>
      <p>As the volume drops, the same absolute error becomes a larger fraction of what you intended to deliver. At 0.25 µL, a deviation you would never notice at 25 µL is a substantial error.</p>
      <p>Small volumes are also more sensitive to how the tip wets, to viscosity and surface tension, and to how quickly you aspirate and dispense.</p>
      <p><a href={EPPENDORF_SMALL_VOLUMES} target="_blank" rel="noopener noreferrer">Eppendorf</a> make the same point for volumes in the 0.2–5 µL range: the choice of pipette and tip, and technique, matter more there than at larger volumes.</p>
      <p>None of this means sub-microlitre pipetting is forbidden. What is acceptable depends on the pipette, its calibration, the liquid and the purpose of the experiment.</p>

      <H2 id="basics">2. The idea</H2>
      <p>Dilute the stock, and the same mass of protein now occupies a larger volume.</p>
      <p>Take a 4 mg/mL stock and 1 µg of protein.</p>
      <DataTable caption="Taking 1 µg from a 4 mg/mL stock" head={["", "Concentration", "Volume for 1 µg"]} rows={[
        ["Undiluted", "4.0 mg/mL", "0.25 µL"],
        ["Diluted 10-fold", "0.4 mg/mL", "2.5 µL"],
      ]} />
      <p>A ten-fold dilution turns 0.25 µL into 2.5 µL, which most pipettes handle comfortably.</p>

      <H2 id="formula">3. The arithmetic</H2>
      <Eq>diluted concentration = stock concentration ÷ dilution factor</Eq>
      <Eq>volume [µL] = mass needed [µg] ÷ diluted concentration [mg/mL]</Eq>
      <p>For the example above:</p>
      <Eq>1 ÷ (4 ÷ 10) = 2.5 µL</Eq>

      <H2 id="margin">4. Make more than you need</H2>
      <p>The step that catches people out is how much diluted solution to prepare.</p>
      <p>You need 2.5 µL. Prepared exactly:</p>
      <DataTable caption="Preparing exactly 2.5 µL of a 10-fold dilution" head={["Component", "Volume"]} rows={[
        ["Stock", "0.25 µL"],
        ["Diluent", "2.25 µL"],
        ["Total", "2.5 µL"],
      ]} />
      <p>Two problems. First, you are back to pipetting 0.25 µL of stock — the thing you were trying to avoid. Second, liquid left on the tube wall and in the tip means you will not recover the full 2.5 µL.</p>
      <p>Prepare a larger volume: it lets you pipette a sensible amount of stock, and leaves a margin for what stays behind.</p>
      <Callout kind="note">
        <p>Do not overshoot either. A large volume of dilute protein wastes material and gives adsorption and instability more opportunity to act. Scale the preparation to what the experiment needs and how stable the protein is.</p>
      </Callout>

      <H2 id="cautions">5. What dilution does to the protein</H2>
      <h3>Adsorption to tubes and tips</h3>
      <p>At low concentration, the protein lost to container surfaces stops being negligible — the same absolute loss is a larger fraction of a smaller total. With small, dilute samples this can measurably reduce what you recover.</p>
      <ul>
        <li>Use low-binding tubes and tips.</li>
        <li>Choose a container material suited to the sample.</li>
        <li>Transfer between vessels as few times as possible.</li>
        <li>Do not leave the diluted sample standing.</li>
      </ul>
      <h3>Choice of diluent</h3>
      <p>Dilution changes salt concentration, pH, detergent concentration and the level of any stabilising additive. For some proteins that is enough to cause aggregation or loss of activity.</p>
      <p>Carrier protein such as BSA, or a low concentration of detergent, can suppress adsorption — but both can interfere downstream. Binding assays, enzyme reactions and interaction measurements are the obvious cases. Check compatibility before adding anything.</p>
      <h3>Dilute shortly before use</h3>
      <p>Adsorption, aggregation and loss of activity all have more effect at low concentration. Dilute close to the point of use rather than in advance. If you must store the diluted sample, choose conditions that suit the protein.</p>
      <h3>Count the diluent in the final volume</h3>
      <p>The buffer you added during dilution ends up in the reaction. If you add A as a pre-diluted solution and plan the final volume as though you had added neat stock, the reaction comes out larger than intended.</p>

      <H2 id="decide">6. Deciding whether to dilute at all</H2>
      <ul>
        <li>Is the volume you need within the pipette&apos;s recommended range?</li>
        <li>Is a smaller-volume pipette available?</li>
        <li>Will the protein tolerate the dilution?</li>
        <li>Do you have a suitable diluent?</li>
        <li>Can you prepare enough diluted solution to recover what you need?</li>
      </ul>
      <p>Diluting is not automatically the right answer. Often the better move is simply to use a pipette sized for the volume, and leave the stock alone.</p>

      <H2 id="tool">7. Calculator</H2>
      <ToolCta locale="en">Enter the molecular weights, concentrations and the molar ratio, and the calculator returns the volume for each protein — with a warning when a volume gets small enough to be a problem. If you pre-dilute, enter the diluted concentration.</ToolCta>
      <ExcelCta locale="en">The Excel version tracks dilution factors alongside the ratio calculation: how much stock to take, how much diluent to add, and how much of the diluted solution goes into the final mix.</ExcelCta>
      <p className="hint">Acceptable volume ranges and accuracy vary by pipette model, volume setting and liquid. The manufacturer&apos;s specification for your own equipment takes precedence over any general guidance here.</p>
    </ArticleLayout>
  );
}
