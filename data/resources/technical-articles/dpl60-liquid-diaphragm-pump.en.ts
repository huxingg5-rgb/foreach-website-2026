import type { Dpl60GuideCopy } from "./dpl60-liquid-diaphragm-pump.types";

export const dpl60ArticleEnCopy: Dpl60GuideCopy = {
  metadata: {
    title: "Choosing a miniature liquid diaphragm pump: why DPL60 flow drops below 600 mL/min under load",
    seoTitle: "DPL60 liquid diaphragm pump selection and flow under load",
    seoDescription: "The DPL60 has a no-load flow rate of 600 mL/min and a rated pressure of 100 kPa. Read the curve at 40 kPa and check suction lift, wetted materials and motor options."
  },
  coverAlt: "FOREACH DPL60 miniature liquid diaphragm pumps with brushed and brushless motors, 600 mL/min at no load",
  introduction: "A wash station must dispense 100 mL of cleaning solution in 10 seconds. That takes an average flow of 600 mL/min, exactly the no-load flow rate on the DPL60 datasheet. Can it still finish in 10 seconds with the filter, tubing and nozzle connected?",
  summary: "The DPL60’s 600 mL/min rating is its no-load flow rate. To check whether the pump can meet your wash cycle time, read the flow at the required pressure and measure the volume delivered per cycle with the actual fluid circuit. The rated pressure of 100 kPa and the no-load flow rate refer to different operating conditions.",
  sections: [
    {
      anchor: "section-1",
      title: "When should you consider a 600 mL/min miniature liquid diaphragm pump?",
      tocLabel: "DPL60 applications",
      blocks: [
        {
          type: "paragraph",
          text: "Consider the FOREACH DPL60 for washing, flushing lines, recirculation, bulk liquid transfer and waste removal. In these applications the first question is how much liquid you can replace in the time available. If each dose must also be accurate, test the volume per dose and its repeatability separately."
        },
        {
          type: "paragraph",
          text: "The specified fluid is purified water at +5 °C to +80 °C. The DPL60 is available with a 12 V or 24 V DC supply, a brushed or brushless motor and two standard wetted material combinations, EP/PS and FF/PS."
        },
        {
          type: "links",
          items: [
            {
              prefix: "If your circuit only needs about 300 mL/min, use the ",
              label: "DPL30 liquid diaphragm pump selection guide",
              href: "/resources/technical-articles/dpl30-liquid-diaphragm-pump-selection-guide/",
              suffix: " to compare the two pumps under the same conditions."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-2",
      previousAnchor: "section-4",
      title: "What do the DPL60’s no-load flow rate, rated pressure and suction lift tell you?",
      tocLabel: "Three key specifications",
      blocks: [
        {
          type: "table",
          headers: [
            "DPL60 specification",
            "Definition",
            "What it tells you",
            "What to check"
          ],
          rows: [
            [
              "No-load flow rate of 600 mL/min",
              "Flow at nearly zero pressure difference across the pump",
              "Capacity with little flow resistance",
              "Flow at the required pressure with the circuit connected"
            ],
            [
              "Rated pressure of 100 kPa",
              "Rated operating pressure on the datasheet",
              "The pump’s pressure rating",
              "Read the flow at this pressure from the curve"
            ],
            [
              "Suction lift of 3 mH₂O",
              "Vertical lift under the specified conditions",
              "Ability to draw liquid up at startup",
              "Whether the pump can reprime at the lowest liquid level with the actual tubing length and bore"
            ]
          ]
        },
        {
          type: "paragraph",
          text: "Use each specification separately. Even if the pump can lift the liquid, check that enough cleaning solution reaches the outlet in time after passing through the entire circuit."
        }
      ]
    },
    {
      anchor: "section-3",
      title: "Why does the DPL60 deliver less than 600 mL/min in a wash circuit?",
      tocLabel: "Flow and operating point",
      blocks: [
        {
          type: "paragraph",
          text: "Tubing, valves, fittings, filters and nozzles resist flow. As flow increases, the pressure drop across these components usually rises. The DPL60 delivers less flow as discharge pressure or inlet vacuum increases. The operating point is where the pump and the circuit pass the same flow at the same pressure."
        },
        {
          type: "figure",
          src: "/images/resources/technical-articles/dpl60-liquid-diaphragm-pump/dpl60-operating-point-en.svg",
          width: 840,
          height: 554,
          alt: "DPL60 flow versus pressure. Flow is 600 mL/min near zero differential pressure. The pump and example system curves intersect at a discharge pressure of 40 kPa and a flow of about 480 mL/min.",
          caption: "The solid line shows the DPL60 pump curve. The dashed line represents a hypothetical wash circuit. Their intersection marks the example operating point. The actual point depends on the fluid, the plumbing and the liquid level."
        },
        {
          type: "paragraph",
          text: "Consider a wash circuit with a filter, 1.2 m of tubing with a 3.2 mm inside diameter and a nozzle. Assume the inlet is near atmospheric pressure and the outlet gauge pressure holds steady at 40 kPa. The datasheet curve gives about 480 mL/min, roughly one fifth below the no-load flow rate."
        },
        {
          type: "notice",
          label: "How much water reaches the outlet in 10 seconds?",
          text: "At a steady 480 mL/min, the pump delivers about 80 mL in 10 seconds. Delivering 100 mL takes about 12.5 seconds, excluding startup and air purging. If the cycle must finish in 10 seconds, reduce the pressure drop or select a pump that delivers more flow at the required pressure."
        },
        {
          type: "links",
          items: [
            {
              prefix: "Check the reading against the ",
              label: "flow–pressure curve on page 5 of the DPL60 datasheet",
              href: "/downloads/resources/datasheets/en/Pumps/PS-150B-2607-00001_A00_en_DPL60%20Diaphragm%20Pump%20Specification%20Sheet.pdf#page=5",
              suffix: ". The curve gives an estimate. Use measured results for acceptance testing.",
              hrefLang: "en"
            }
          ]
        }
      ]
    },
    {
      anchor: "section-5",
      title: "How do you read the DPL60 curve and allow for a flow margin?",
      tocLabel: "Reading the curve",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Convert the volume per cycle and the time available into a target flow rate. At that rate, add the pressure drops across the filter, tubing, fittings, valves and nozzle. Include the elevation difference and required outlet pressure. If you have a prototype, measure pressure at both pump ports.",
            "The horizontal axis shows inlet vacuum on the left and positive discharge pressure on the right. The vertical axis shows flow. With the inlet near atmospheric pressure, move up from the discharge pressure to the pump curve, then read left to the flow scale. If the inlet is under appreciable vacuum, nozzle pressure alone cannot locate the operating point.",
            "Compare the estimated flow with your target. If you need 470 mL/min and read about 480 mL/min at 40 kPa, the margin is only about 10 mL/min. Retest with a used filter element to see if the flow still meets the target."
          ]
        },
        {
          type: "subheading",
          title: "What can use up the flow margin?"
        },
        {
          type: "list",
          items: [
            "The filter element gradually clogs, increasing the pressure drop across it.",
            "The liquid is more viscous than water, contains particles or tends to form deposits.",
            "The reservoir level falls and the pump has to lift the liquid farther.",
            "Opening or closing parallel branches or changing their resistance redistributes flow among the nozzles.",
            "Long, narrow tubing with many bends, fittings and valves adds resistance."
          ]
        },
        {
          type: "paragraph",
          text: "The margin depends on the application and design requirements. For example, if a project calls for a margin of 20% to 30% above a target of 470 mL/min, check that the pump can supply 564 to 611 mL/min at the required pressure. These percentages are illustrative. Recalculate for the lowest liquid level and maximum allowable filter pressure drop, then test the installed pump."
        }
      ]
    },
    {
      anchor: "self-priming",
      title: "How do you verify the DPL60’s 3 mH₂O suction lift?",
      tocLabel: "Priming and restarting",
      blocks: [
        {
          type: "paragraph",
          text: "Suction lift describes how far below the pump the liquid can be under specified conditions. The rating of 3 mH₂O is expressed as a water column. Measure the vertical distance from the lowest liquid level to the pump inlet and record the total suction line length separately."
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Lower the reservoir to its minimum permitted level. Record the height difference between the liquid surface and the inlet.",
            "Measure the length and inside diameter of the suction line. Longer runs and smaller bores generally increase resistance.",
            "Check the fit between the tubing, fittings and hose barbs. Even a small air leak can prevent sufficient vacuum from developing.",
            "Test the relevant startup conditions separately. Time the first dry prime, a start with the line filled and a restart after the line drains during a long shutdown. Record the time to steady flow in each case.",
            "Repeat with the actual fluid. Dissolved or entrained gas, volatility and bubble formation can affect priming compared with purified water."
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "If the pump works when filled but fails to reprime after a stop, follow the ",
              label: "miniature liquid diaphragm pump priming guide",
              href: "/resources/technical-articles/self-priming-miniature-liquid-diaphragm-pump-selection/",
              suffix: " to check the suction side step by step."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-6",
      title: "Which DPL60 wetted materials should you choose? EPDM, PTFE and FFKM",
      tocLabel: "Wetted materials",
      blocks: [
        {
          type: "paragraph",
          text: "The pump head, diaphragm and valves all contact the liquid. Both standard configurations use a PPS pump head. The diaphragm and valve materials vary by model, as shown in the ordering table on page 6 of the datasheet."
        },
        {
          type: "table",
          headers: [
            "Material code",
            "Diaphragm, valves and pump head",
            "When to consider it"
          ],
          rows: [
            [
              "EP/PS",
              "EPDM diaphragm, EPDM valves, PPS head",
              "Start here for purified water. Check compatibility even for other common liquids."
            ],
            [
              "FF/PS",
              "PTFE diaphragm, FFKM valves, PPS head",
              "Consider this combination for more demanding chemical exposure. Verify each wetted component."
            ]
          ]
        },
        {
          type: "subheading",
          title: "What information do you need to assess a reagent or cleaning solution?"
        },
        {
          type: "links",
          items: [
            {
              prefix: "List the fluid, composition, concentration, operating temperature, viscosity, particles and duration of continuous exposure. Include the cleaning agent, cleaning temperature and cleaning frequency. Use the ",
              label: "material compatibility tool",
              href: "/resources/material-compatibility/",
              suffix: " for initial screening. Prolonged immersion, higher temperatures and concentration changes can affect performance. Test the entire circuit, including tubing, fittings and seals, with the actual fluid."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-7",
      title: "Should you choose a brushed or brushless DPL60?",
      tocLabel: "Motor options",
      blocks: [
        {
          type: "paragraph",
          text: "Start with daily run time and the number of starts and stops. Check whether the controller needs speed control or speed feedback. Compare service life under the same conditions."
        },
        {
          type: "table",
          headers: [
            "Feature",
            "Brushed version",
            "Brushless version"
          ],
          rows: [
            [
              "Specified service life",
              "3,000 h",
              "10,000 h"
            ],
            [
              "Test conditions",
              "Continuous operation at rated voltage",
              "Continuous operation at rated voltage"
            ],
            [
              "Typical use",
              "Cost-sensitive equipment with limited run time and simple on/off control",
              "Instruments with long run times, demanding service life requirements or feedback control"
            ],
            [
              "Control and feedback",
              "Power and on/off control",
              "PWM speed control, DIR direction control and FG speed feedback, depending on configuration"
            ],
            [
              "Weight",
              "About 170 g",
              "About 195 g"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "For speed control or feedback, verify the signal assignments for the actual wiring configuration. See ",
              label: "2-wire and 5-wire brushless diaphragm pumps compared",
              href: "/resources/technical-articles/brushless-diaphragm-pump-2-wire-vs-5-wire/",
              suffix: "."
            }
          ]
        },
        {
          type: "paragraph",
          text: "Backpressure, supply fluctuations, ambient temperature, cycling frequency, heat dissipation and fluid condition affect service life. For frequent cycling or high temperatures, run life tests using the actual duty cycle. Continuous running hours alone cannot predict years of service in the instrument."
        }
      ]
    },
    {
      anchor: "section-8",
      title: "How do you read the DPL60 model code? An example using DPL60-24DB-EP/PS",
      tocLabel: "Model codes and options",
      blocks: [
        {
          type: "paragraph",
          text: "The expanded code for DPL60-24DB-EP/PS is DPL60-24-D-2-B-C-EP/PS. This version has a 24 V brushed DC motor, 2 wires, upward-facing barbed ports, an EPDM diaphragm, EPDM valves and a PPS pump head. The standard model number omits the default codes 2 and C."
        },
        {
          type: "notice",
          label: "Full model code format",
          text: "DPL60-24-D-2-B-C-EP/PS-X"
        },
        {
          type: "table",
          headers: [
            "Field",
            "Code",
            "Meaning"
          ],
          rows: [
            [
              "Series",
              "DPL60",
              "600 mL/min liquid diaphragm pump"
            ],
            [
              "Supply voltage",
              "24 / 12",
              "24 V DC or 12 V DC"
            ],
            [
              "Motor",
              "D / B / C / BP",
              "D for brushed DC, B for brushless DC, C for coreless and BP for brushless DC with external PWM control"
            ],
            [
              "Wiring",
              "2 / 3 / 5",
              "2, 3 or 5 wires. The default 2-wire code is omitted."
            ],
            [
              "Port type",
              "B / S",
              "B for barbed ports, S for threaded ports"
            ],
            [
              "Port orientation",
              "3 / 6 / 9 / C",
              "3 right, 6 down, 9 left and C up. The default upward orientation is omitted."
            ],
            [
              "Wetted materials",
              "EP/PS or FF/PS",
              "Materials for the diaphragm, valves and pump head, in that order. See the material combinations above."
            ],
            [
              "Custom option",
              "X",
              "Custom code, omitted for standard configurations"
            ]
          ]
        },
        {
          type: "links",
          items: [
            {
              prefix: "In the ",
              label: "DPL60-DB brushed liquid diaphragm pump",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-db/",
              suffix: " code, D identifies the brushed motor and B the barbed ports."
            },
            {
              prefix: "In the ",
              label: "DPL60-BB brushless liquid diaphragm pump",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-bb/",
              suffix: " code, the first B identifies the brushless motor and the second B the barbed ports. The coding table lists available options. Check the ordering table for standard combinations."
            }
          ]
        }
      ]
    },
    {
      anchor: "section-9",
      title: "How do you select a pump for a 600 mL/min wash circuit?",
      tocLabel: "Selecting a model",
      blocks: [
        {
          type: "list",
          ordered: true,
          items: [
            "Define the volume per wash and the time allowed. The station in our example requires 100 mL in 10 seconds, an average of 600 mL/min in the installed circuit.",
            "At the target flow, calculate the pressure drops across the filter, tubing, fittings, valves, restrictions and nozzles. Include the liquid level difference and the pressure required at the outlet.",
            "Check the flow and margin on the datasheet curve. If the circuit delivers only about 480 mL/min at 40 kPa, it cannot meet the original cycle time. Modify the circuit or choose another pump.",
            "Check the fluid identity, composition, concentration, temperature, viscosity, particles and continuous contact time. Include cleaning conditions in the material assessment.",
            "Record the lowest liquid level, suction line length and bore, fitting leak tightness and initial startup conditions. Verify that the pump can reprime after the line drains during shutdown.",
            "Once the operating point meets the requirement, choose the voltage, motor and wetted materials. If the equipment supplies 24 V, simple brushed motor on/off control is sufficient and EP/PS has passed fluid compatibility testing, consider the DPL60-24DB-EP/PS. Check the drawing, port orientation, wiring harness and service clearance.",
            "Install a sample pump in the actual circuit. Measure the volume per cycle, priming time, noise and temperature rise. Check stability during continuous operation and repeated starts and stops."
          ]
        }
      ]
    },
    {
      anchor: "section-10",
      title: "How do you verify wash flow after installation?",
      tocLabel: "Installation tests",
      blocks: [
        {
          type: "paragraph",
          text: "Run the actual wash program. Start timing at the start command and collect the discharge at the outlet for one complete cycle. Measure several consecutive cycles. Repeat at the lowest liquid level, with a filter near its replacement limit and after a long shutdown. For multiple wash probes, collect each branch separately. Adequate total volume can mask low flow in one branch."
        },
        {
          type: "paragraph",
          text: "For a station that must deliver 100 mL in 10 seconds, check the volume collected in those 10 seconds. If steady flow is sufficient but the first cycle falls short, time startup, priming and air purging separately."
        }
      ]
    },
    {
      anchor: "section-11",
      title: "Where can you find DPL60 drawings and selection data?",
      tocLabel: "Drawings and data",
      blocks: [
        {
          type: "links",
          items: [
            {
              prefix: "The ",
              label: "DPL60 liquid diaphragm pump product page",
              href: "/products/pumps/miniature-diaphragm-pumps/dpl60-liquid-diaphragm-pump/",
              suffix: " includes full specifications, outline drawings and downloads. Check the overall length, mounting holes and tubing route for the selected motor version."
            },
            {
              prefix: "To compare other flow rates and pressure ratings, browse the ",
              label: "miniature diaphragm pump range",
              href: "/products/pumps/miniature-diaphragm-pumps/",
              suffix: "."
            }
          ]
        }
      ]
    }
  ],
  models: "View all 8 standard DPL60 models and product codes",
  modelHeaders: [
    "Standard model",
    "Product code"
  ],
  swipe: "Swipe to view the full table",
  faq: {
    title: "DPL60 selection FAQ",
    items: [
      {
        question: "Will the DPL60 deliver 600 mL/min in my system?",
        answer: "The 600 mL/min figure is the no-load flow rate. With the filter, valves, tubing and nozzle connected, check the curve using the pump inlet and outlet pressures. Collect the discharge at the end of the line for a full cycle to verify actual flow."
      },
      {
        question: "Can the DPL60 deliver 600 mL/min at 100 kPa?",
        answer: "Do not size the pump for 600 mL/min at that pressure. The rated pressure is 100 kPa. The positive pressure curve indicates about 420 mL/min at 100 kPa. Measure the actual flow in your circuit."
      },
      {
        question: "Does a suction lift of 3 mH₂O guarantee priming from 3 m below the pump?",
        answer: "The 3 mH₂O rating applies under specified conditions. Long, narrow suction lines, air leaks at fittings and drainback can slow or prevent priming. Test the initial prime and restart separately at the lowest liquid level."
      },
      {
        question: "What should I check first if wash flow gradually decreases?",
        answer: "Check the reservoir vent and look for air leaks at the suction fittings. Then measure the pressure drop across the filter. If total flow is normal but some wash probes deliver too little, check each branch for tubing length, kinks and clogged nozzles."
      },
      {
        question: "Can the DPL60 pump reagents or cleaning solutions?",
        answer: "The specified fluid is purified water. Before using a reagent or cleaning solution, check its composition, concentration, temperature and contact time against the pump head, diaphragm, valves and other wetted components. Test a prototype with the actual fluid. Checking the diaphragm alone is insufficient."
      }
    ]
  }
};
