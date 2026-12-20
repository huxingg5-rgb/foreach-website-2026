import type { DiaphragmPumpEngineeringArticleCopy } from "../diaphragm-pump-engineering-article.types";
import { pumpDownCopy } from "./vacuum-pump-down-time-calculator.zh";

const product = "/en/products/pumps/miniature-diaphragm-pumps/dpgl800-bs/";
const lead = "Can your vacuum pump reach the target pressure within one machine cycle?";

export const pumpDownEnCopy = {
  metadata: {
    title: "Miniature Vacuum Pump Evacuation Time Calculator and Formula",
    seoTitle: "Miniature Vacuum Pump Sizing and Pump-Down Time Calculator | FOREACH",
    seoDescription: "Calculate how long it takes to evacuate a vacuum chamber or find the pumping speed your cycle requires. Compare your estimate with a 5 L DPGL800 test curve.",
    coverImage: pumpDownCopy.metadata.coverImage,
    coverAlt: "FOREACH DPGL800-BS diaphragm pump and 5 L vacuum chamber beside a laptop showing a pump-down time calculation",
  },
  deck: "Estimate how long a vacuum chamber takes to reach its target pressure, size a pump for a given cycle time and compare the result with a 5 L test.",
  leadBlocks: [
    {
      type: "paragraph",
      lead,
      text: `${lead} Use the calculator to estimate pump-down time from your chamber volume, pressure range and effective pumping speed. If you already know how much time you have, you can work backwards to find the pumping speed you need. A 5 L chamber test with the FOREACH DPGL800 miniature diaphragm vacuum pump shows why the last part of the cycle can take the longest and what to check before choosing a pump.`,
    },
  ],
  sections: [
    {
      title: "How do you calculate vacuum pump-down time?",
      tocLabel: "Pump-down formula",
      blocks: [
        { type: "paragraph", text: "Start with the initial and target absolute pressures. For the same chamber, reducing the pressure by half takes much less time than reducing it to one tenth of its starting value. If the effective pumping speed at the chamber stays nearly constant over that pressure range, use this formula." },
        { type: "formula", expression: "t ≈ (V / S) × ln(p₀ / p₁)", note: "V is the gas volume in liters, S is the effective pumping speed at the chamber in L/min and t is the pump-down time in minutes. Use the same units for the initial absolute pressure p₀ and the target absolute pressure p₁. The symbol ln denotes the natural logarithm." },
        { type: "paragraph", lead: "Why does dividing volume by flow give the wrong time?", text: "Why does dividing volume by flow give the wrong time? As pressure falls, the gas becomes less dense. Even if the pump draws in the same volume each minute, it removes fewer molecules. After one time constant, V / S, the chamber pressure is still about 37% of its initial value." },
        { type: "notice", label: "Check that the pump can reach the target pressure", text: "The estimate assumes a fixed gas volume, a nearly constant temperature and negligible leakage, evaporation and outgassing. The target absolute pressure should be well above the pump’s ultimate pressure. Near that limit, use a measured pump-down curve to check what the pump can achieve." },
      ],
    },
    {
      title: "Which volume, pressure and pumping speed should you enter?",
      tocLabel: "Calculator inputs",
      blocks: [
        { type: "subheading", title: "Add up the gas volume in the chamber and lines" },
        { type: "paragraph", text: "A rigid 5 L vessel containing 1 L of liquid has about 4 L of headspace. If the connected tubing and filter hold another 0.2 L of gas, enter 4.2 L. The liquid may release gas as pressure falls, so time a separate run with the liquid in place." },
        { type: "subheading", title: "Convert vacuum gauge readings to absolute pressure" },
        { type: "paragraph", lead: "Absolute pressure equals local atmospheric pressure plus gauge pressure.", text: "Absolute pressure equals local atmospheric pressure plus gauge pressure. At a local atmospheric pressure of 101.3 kPa, a change from 0 to −80 kPa gauge corresponds to a drop from 101.3 to 21.3 kPa absolute. Select Gauge in the calculator to convert the readings automatically. A negative gauge reading cannot go directly into the logarithm." },
        { type: "subheading", title: "Use the effective pumping speed at the chamber port" },
        { type: "paragraph", text: "Long hoses, small valve openings and filters restrict gas flow. Even with the same pumping speed at the pump inlet, a narrower hose can reduce the speed at the chamber. If you only know the no-load flow, calculate the speed your cycle requires first. Then check the pump curve near the target pressure and the connections used in the test." },
      ],
    },
    {
      title: "How long does it take to pump a 5 L chamber from 100 to 20 kPa?",
      tocLabel: "5 L worked example",
      blocks: [
        { type: "paragraph", text: "At a constant effective pumping speed of 2 L/min, the time constant is 5 ÷ 2 = 2.5 minutes. Multiply it by the natural logarithm of the ratio of initial to target absolute pressure." },
        { type: "formula", expression: "t ≈ 2.5 × ln(100 ÷ 20) ≈ 4.02 min ≈ 241.4 s" },
        { type: "paragraph", text: "Pump-down time by pressure interval at constant pumping speed" },
        { type: "table", headers: ["Absolute pressure", "Time in interval", "Elapsed time"], rows: [
          ["100 to 50 kPa", "1.73 min", "1.73 min"],
          ["50 to 25 kPa", "1.73 min", "3.47 min"],
          ["25 to 20 kPa", "0.56 min", "4.02 min"],
        ] },
        { type: "paragraph", text: "The first drop is 50 kPa and the second is only 25 kPa. Both take about 1.73 minutes because each halves the absolute pressure. At the same volume and pumping speed, equal pressure ratios take equal times. The table rounds interval and elapsed times separately after calculating them at full precision." },
      ],
    },
    {
      title: "Why does pump-down take longer than the calculation predicts?",
      tocLabel: "Troubleshooting slow pump-down",
      blocks: [
        { type: "paragraph", text: "Place the pressure sensor at the chamber and record the time from pump startup until the pressure first reaches the target. Keep the full pressure trace. Look for where the delay begins and change one condition at a time." },
        { type: "subheading", title: "Pressure falls slowly from the start" },
        { type: "paragraph", text: "Check the total connected gas volume, valve openings and tubing bore. Starting at the same pressure, compare an empty chamber connected by a short hose with the same chamber connected through the full system. If the curves differ substantially, check fittings, valves and filter elements for restrictions." },
        { type: "subheading", title: "Pressure falls slowly near the target or levels off" },
        { type: "paragraph", text: "Compare the target pressure with the pump’s ultimate pressure. If pumping speed varies considerably with pressure, split the range into intervals, use a representative effective speed for each and add the times. If pressure stabilizes above the target, also check for leaks and continuing gas release." },
        { type: "subheading", title: "The delay appears only with material in the chamber" },
        { type: "paragraph", text: "Record the amount of material and its temperature. Evaporation, dissolved gas coming out of solution and gas released by porous materials can offset the time saved by reducing the free gas volume. Compare the loaded and empty chamber curves to see how much time the material adds." },
      ],
    },
    {
      title: "Why did the DPGL800 take about 5.7 minutes for the last 10 kPa in a 5 L chamber?",
      tocLabel: "DPGL800 test curve",
      blocks: [
        { type: "links", items: [{
          prefix: "In a 5 L chamber test, the FOREACH ", label: "DPGL800-BS dual-head gas-liquid diaphragm pump", href: product,
          suffix: " took about 3.3 minutes to reach −80 kPa gauge from 0 kPa gauge. It took nearly 9 minutes in total to reach −90 kPa gauge. The final 10 kPa drop took about 5.7 minutes, or roughly 63% of the total time.",
        }] },
        { type: "figure", src: "/images/products/pumps/diaphragm-pumps/selection/dpgl800-5l-vacuum-build-up-time-curve-en.webp", width: 1740, height: 996,
          alt: "In a 5 L chamber the DPGL800 reached −60, −80 and −90 kPa gauge in about 1.1, 3.3 and 9 minutes respectively",
          caption: "DPGL800 pump-down time in a 5 L test chamber",
          captionDescription: "The horizontal axis shows gauge pressure and the vertical axis shows elapsed time. The last two points are 10 kPa apart. The earlier intervals are 20 kPa each." },
        { type: "paragraph", text: "For the same 10 kPa drop, the ratio of starting to ending absolute pressure increases as the starting pressure falls. The pump’s ability to move gas also changes with inlet pressure. The curve alone cannot tell us how much of the delay comes from the pump, the tubing or the gas load." },
        { type: "notice", label: "How do the two 5 L examples compare?", text: "The 4.02-minute estimate assumes constant pumping speed. The chart shows measured times for the DPGL800 in a 5 L chamber over a different pressure range. It does not identify how the two pump heads were connected. Repeat the test if you change the volume, reconnect the heads or add material." },
      ],
    },
    {
      title: "What pumping speed will evacuate the chamber in 90 seconds?",
      tocLabel: "Required pumping speed",
      blocks: [
        { type: "paragraph", text: "Suppose a machine has a 120-second cycle. Valve movements and waiting steps that cannot run during pump-down take 30 seconds. That leaves 90 seconds, or 1.5 minutes, for pumping. For the same 5 L chamber going from 100 to 20 kPa absolute, rearrange the formula to solve for S." },
        { type: "formula", expression: "S ≈ (V / t) × ln(p₀ / p₁)", note: "5 ÷ 1.5 × ln(100 ÷ 20) ≈ 5.36 L/min" },
        { type: "paragraph", text: "The chamber needs an effective pumping speed of 5.36 L/min under the constant-speed assumption. A no-load rating of 6 L/min alone cannot establish whether a pump will meet the 90-second limit. Check that the pump can reach the target pressure, review its pumping speed curve and account for line restrictions. Then time a cycle on the actual machine." },
        { type: "links", items: [{ prefix: "To check gas flow and operating pressure for the two pump heads, see the ", label: "flow and pressure curves in the DPGL800 selection guide", href: "/en/resources/technical-articles/dpgl800-gas-liquid-diaphragm-pump-selection-guide/", suffix: "." }] },
      ],
    },
  ],
  faqTitle: "Which pump ratings matter when sizing a vacuum pump for a cycle time?",
  faqTocLabel: "Pump selection FAQ",
  faqItems: [
    {
      question: "If one head delivers 6 L/min at no load, can I use 12 L/min for two heads?",
      answer: "The DPGL800 rating of 6 L/min is the no-load gas flow for one head. A combined estimate of 12 L/min applies only if both heads run in parallel and each delivers 6 L/min under the same no-load conditions. In the installed system, check the speed of each branch at operating pressure and the resistance of the shared line. With the heads in series, gas passes through both stages and the flows do not add. If each head serves a separate chamber, calculate each chamber independently.",
    },
    {
      question: "Can I estimate effective pumping speed from one measured pump-down curve?",
      answer: "Yes. If gas volume and temperature stay stable and the additional gas load is small, take the absolute pressures at both ends of an interval and the elapsed time between them. Use the formula for S to estimate the equivalent pumping speed over that interval. A continuing leak or gas release from the material affects the result. In that case the estimate reflects the entire system.",
    },
    {
      question: "Is resin degassing complete when the chamber reaches the target pressure?",
      answer: "The gauge only tells you when the chamber reaches the set pressure. Resin viscosity, temperature, fill depth and working time all affect how quickly bubbles escape. Follow the material supplier’s process instructions. Record pump-down time, the time for the foam to subside and the hold time separately, then inspect the cured part for trapped bubbles.",
    },
  ],
  cta: {
    title: "Check pump selection against your cycle time",
    description: "Share the gas volume, initial and target pressures, pressure reference, available pump-down time, medium, tubing and pump head connections so we can check the pumping speed at your operating pressure.",
    contactLabel: "Get selection support",
    productsLabel: "View DPGL800-BS",
    productsHref: product,
  },
} satisfies DiaphragmPumpEngineeringArticleCopy;
