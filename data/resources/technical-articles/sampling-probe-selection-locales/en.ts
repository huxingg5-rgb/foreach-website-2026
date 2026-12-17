import type { SamplingProbeTranslation } from "./shared";

export const en = {
  title: "How to Choose a Sampling Probe: Diameters, Working Length, Tip and Side Ports",
  description: "Select a sampling probe for a clinical chemistry analyzer or automated liquid handler. Check ID, OD, working length, side ports, surface finish and wash coverage.",
  coverAlt: "Three FOREACH sampling probes, two with wire harnesses and one with a black shaft",
  deck: "A sample probe can fit through the mouth of a tube and still draw air on the last transfer. At the lowest usable liquid level, the entire inlet must stay submerged while the tip clears the bottom. Start with these two limits when choosing a sampling probe.",
  lead: "Use the transfer volume and aspiration time to size the bore. Check the outer diameter, working length and tip geometry against the vessel dimensions and the available Z-axis travel. Also specify the inner-wall finish and check whether the wash station rinses the full wetted length of the probe.",
  application: [
    {
      type: "links",
      items: [{
        prefix: "On a ",
        label: "clinical chemistry analyzer",
        href: "/en/applications/ivd/guide-clinical/clinical-probes/",
        suffix: ", the sample probe may need to reach the tapered bottom of a narrow tube. The reagent probe may have to pass through the neck of a bottle to reach an off-center well. On a cross section of each vessel, draw the probe at its lowest operating position and allow for lateral runout.",
      }],
    },
    {
      type: "figure",
      src: "/images/resources/technical-articles/sampling-probe-selection-guide/probe-assembly-comparison-white.webp",
      width: 1440, height: 810,
      alt: "Four sampling probe assemblies with different shaft lengths, bends, mounting tabs and connections",
      caption: "Compare the distance from each mounting face to the tip. The bend and connector above the mount affect installation space, while the projection below it determines reach.",
    },
  ],
  sectionLabels: [
    ["How to Check Clearance for Sample and Reagent Probes", "Sample and reagent probes"],
    ["How to Size the Inner Diameter: Volume and Pressure Drop", "Inner diameter"],
    ["How to Size the Outer Diameter: Vessel Fit, Piercing and Stiffness", "Outer diameter"],
    ["How to Set Working Length from Minimum Liquid Level and Bottom Clearance", "Working length"],
    ["Sampling Probe Tips: Pointed, Flat and V-Notched", "Tip geometry"],
    ["Side Ports: Diameter, Position and Residual Liquid", "Side ports"],
  ],
  dimensions: [
    "Measure overall length from the mating face of the probe holder to the tip. Measure working length from the mounting datum, such as the underside of a flange or the end of a guide sleeve, to the tip. Two probes with the same overall length can reach different depths if their mounting points differ.",
    "Wall thickness may be omitted from the order but follows from the diameters: t = (OD − ID) ÷ 2. It affects bending stiffness and the strength margin for welding or bonding at the holder.",
  ],
  dimensionsFigure: [
    "Sampling probe cross-section showing the mounting datum, bore, wall thickness, working length, side port and bottom clearance",
    "Measure working length from the mounting datum to the tip. Allow for the change in liquid level (Δh), the inlet position (s) and bottom clearance (c). Schematic, not to scale.",
  ],
  dimensionHeaders: ["Dimension", "What it controls", "Typical symptoms when out of range"],
  dimensionRows: [
    ["Outer diameter OD", "Vessel fit, piercing force, bending stiffness and cLLD electrode diameter", "Cannot reach the bottom, rubs the wall or bends on contact with the bottom"],
    ["Inner diameter ID", "Bore volume, flow velocity, pressure drop and clogging margin", "Aspiration failure, bubble formation or excess residue"],
    ["Working length", "Liquid level coverage, bottom clearance and Z-axis travel", "Cannot aspirate at minimum level or strikes the bottom"],
    ["Tip and side ports", "Inlet position near the bottom, clogging risk and dead volume", "Sealed end face, blocked port or incomplete rinsing"],
  ],
  boreIntro: "For a 100 mm straight sampling probe, increasing the inner diameter from 0.50 to 0.60 mm raises the internal volume from about 19.6 to 28.3 µL. At the same flow rate, the wider bore reduces pressure drop but takes more liquid to fill. Check both values when choosing a bore size.",
  boreFormulas: ["Bore volume: V = π(ID/2)² × L", "Liquid velocity: v = Q/π(ID/2)²", "Laminar pressure drop: Δp = 128μLQ/(πID⁴)"],
  boreExplanation: "Here, L is the straight tube length, Q is the volumetric flow rate and μ is the dynamic viscosity. For fully developed laminar flow, halving the inner diameter increases the pressure drop across the tube by a factor of 16 at the same viscosity, length and flow rate.",
  boreHeaders: ["Inner diameter ID", "Liquid velocity", "Reynolds number Re", "Laminar pressure drop Δp (100 mm)"],
  boreExample: [
    "The table models water at 20 °C (μ ≈ 1 mPa·s) flowing through a 100 mm straight tube at 1 mL/s. These are calculated values.",
    "The two smaller bores approach or enter transitional flow. Treat the laminar values as estimates and allow for additional losses at the inlet and side ports. For an open vessel at sea level, the pressure available above the vapor pressure of water at 20 °C is about 99 kPa. The 0.4 mm bore alone would require 159 kPa in the calculation, so suction cannot sustain the target flow under these conditions.",
    "Allowing more aspiration time is also effective. For the same 0.5 mm bore and a 1 mL transfer, extending aspiration from 1 s to 3 s reduces Q to about 0.33 mL/s and reduces the calculated pressure drop in proportion, to about 22 kPa.",
  ],
  boreStepsLabel: "To select the inner diameter, work through these three checks.",
  boreSteps: [
    "Divide the target volume by the available aspiration time to get the required flow rate Q.",
    "Subtract pressure losses in the valves, fittings and tubing from the available pressure difference. Use the remaining pressure drop to size the probe bore.",
    "For viscous samples or samples containing fibers, clots or cells, check the bore and side ports for clogging with the intended sample.",
  ],
  outerDiameter: [
    "The vessel imposes the first limit on outer diameter. The opening of a microtube, conical tube or deep-well plate sets the upper limit, with extra clearance for lateral runout. In a conical vessel, the tip can touch the wall before reaching the intended depth.",
    "The second limit is stiffness. For a uniform cantilever, deflection scales with the cube of the length and inversely with the second moment of area: δ ∝ L³/(OD⁴ − ID⁴). Reducing OD from 1.0 to 0.8 mm with ID held at 0.5 mm reduces the second moment to about 37% and increases deflection to about 2.7 times at the same free length. Increasing ID from 0.5 to 0.6 mm at a fixed OD of 1.0 mm leaves about 93% of the second moment of area.",
    "Increasing OD improves stiffness. Increasing ID reduces bore resistance but thins the wall. If the vessel limits the OD, check whether a longer aspiration time will allow a smaller bore. Enlarging the ports can reduce inlet losses but leaves the pressure drop along the bore unchanged.",
    "For piercing a seal or cap, check the tip geometry, piercing force and shaft stiffness together. In capacitive liquid level detection (cLLD), the probe acts as an electrode. An insulating coating can change the detection threshold and reduce clearance. Specify the coated outer diameter on the drawing.",
  ],
  lengthIntro: "Use the following relationship for an initial check of working length. Verify the final projection against the holder position and the available Z-axis travel.",
  lengthTerms: "Δh is the change from the highest to the lowest liquid level, including the low-level alarm threshold. For the side-port design shown, s is the distance from the tip to the lowest port. State which edge or centerline the drawing uses. c is the safety clearance between the tip and vessel bottom, determined by the bottom geometry, lateral runout and Z-axis positioning repeatability. The overall length includes the mounting portion, such as the flange, bends and guide sleeve.",
  lengthSteps: [
    "Mark three heights on the drawing: maximum liquid level, minimum liquid level and vessel bottom.",
    "Set c for the bottom geometry and runout. Flat, conical and U-shaped bottoms differ. A conical bottom may allow a smaller c if lateral runout is also checked.",
    "Include Δh, s and c. If the port is dimensioned to its centerline, allow for its radius and the required immersion above its upper edge. Check that all open ports stay submerged.",
    "Add the mounting portion and bends for the overall length.",
    "Check the unsupported length. With the same material, cross section and lateral tip load, extending the unsupported length by 20% increases tip deflection by about 73% (1.2³ ≈ 1.73).",
  ],
  lengthExample: "Model a straight 316L probe as a cantilever with a 193 GPa elastic modulus and a lateral tip load of 0.05 N. At 0.8 mm OD, 0.5 mm ID and 20 mm free length, calculated deflection is about 41 µm. Increasing OD to 1.0 mm reduces it to about 15 µm. Keeping the original diameters and extending the free length to 24 mm raises it to about 70 µm.",
  bendHeading: "Bend radius",
  bend: [
    "For a bent probe, specify the centerline bend radius, angle and direction. Check the tip position from the mounting datum after forming. A small angular error at the bend can move the tip far enough to touch the tube wall.",
    "A tight bend can flatten a thin-walled tube. Confirm the minimum bore through the bend and check flow on the formed part. Select the bend radius with the tube material, wall thickness and forming method in mind.",
  ],
  tipIntro: "Tip geometry determines where liquid enters and where the force is applied when the probe tip contacts the vessel bottom.",
  tipFigure: [
    "Pointed, flat, V-notched and side-port sampling probe tips at a common vessel bottom reference",
    "Compare the four tips against the same bottom reference. A flat end can seal against the vessel floor. A V-notch or a side port provides another path for liquid to enter. Here h measures from the tip to the port centerline.",
  ],
  tips: [
    "Pointed: used for piercing film or caps. Stress concentrates at the point, which is vulnerable to bottom strikes. Evaluate piercing force, landing position and membrane thickness together.",
    "Flat: a planar end simplifies tool setting and drawing callouts. Contact with a flat bottom can form a sealing liquid film. A side port provides an inlet in this configuration.",
    "V-notched: the V-shaped cross-section is less prone to blockage at a single point and suits viscous or particle-bearing media. The tip is less stiff, so assess the risk of striking the bottom.",
  ],
  sideHoleIntro: [
    "Side ports keep an inlet open when the end face seals against the bottom, redirect intake laterally to reduce disturbance of sediment and cells, and provide a bypass if one opening clogs.",
    "For a closed tip with n equal circular ports, start by making their combined area at least as large as the bore area. The minimum diameter of each port is dₕ.",
  ],
  sideHoles: [
    "For a 0.50 mm bore, the calculated minimum diameter for each of two equal ports is about 0.354 mm. Two 0.35 mm ports fall just short. Check the smallest permitted port size against the largest permitted bore, then verify flow at the required aspiration rate.",
    "In the tip drawing, h is the distance from the tip to the center of the side port. With 0.30 mm of bottom clearance, h = 2.00 mm and a port diameter of 0.36 mm, the upper edge is 2.48 mm above the vessel bottom. Allow for positioning tolerances and keep the liquid level high enough to submerge the entire port.",
    "For a simple cylindrical bore, the volume below the port centerline is approximately π(ID/2)² × h. With ID = 0.50 mm and h = 2.0 mm, this gives 0.39 µL. The actual volume depends on the shape of the closed end.",
    "That 0.39 µL is a geometric estimate. The liquid left in the tube depends on the vessel shape and inlet height. The amount carried into the next transfer depends on how the probe drains and how well it is washed.",
  ],
  surfaceFinish: {
    title: "How to Specify Sampling Probe Surface Finish and Check Wash Coverage",
    tocLabel: "Surface finish and washing",
    blocks: [
      {
        type: "paragraph",
        text: "The animation shows the surface topography of a sampling probe’s inner wall. The colors indicate relative height in nanometers. Ra is the arithmetic mean of the absolute deviations of the roughness profile from its mean line over the evaluation length.",
      },
      {
        type: "figure",
        src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-surface-profile.gif",
        width: 966, height: 596,
        alt: "Three-dimensional surface map of a sampling probe’s inner wall with four successive profile traces below",
        caption: "Inner-wall surface profiles. The lower graph shows four traces in sequence. Check the vertical scale of each trace before comparing peak heights.",
      },
      {
        type: "subheading",
        title: "Specify inner and outer wall roughness separately",
      },
      {
        type: "notice",
        label: "Polished inner wall",
        text: "Ra 0.02 µm is a reference value for the polished inner wall of a FOREACH sampling probe. Confirm the measurement location and inspection method for the specified bore diameter and polished length.",
      },
      {
        type: "paragraph",
        text: "For the bore, identify the polished length and any tapered section that needs inspection. For the outer wall, mark the length that contacts liquid and specify whether the finish applies before or after coating.",
      },
      {
        type: "paragraph",
        text: "When comparing production lots of the same probe design, use the same measurement location, evaluation length and filter settings for each surface. Allow for process variation and measurement uncertainty when setting limits. Use the agreed drawing and inspection method for lot acceptance.",
      },
      {
        type: "subheading",
        title: "Inspect the tapered tip under magnification"
      },
      {
        type: "figure",
        src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-optical-inspection.webp",
        width: 1440, height: 810,
        alt: "A sampling probe held horizontally in a yellow fixture beneath a 20× optical objective",
        caption: "Probe setup for magnified viewing. The fixture holds the shaft horizontally with the tip beneath a 20× objective.",
      },
      {
        type: "paragraph",
        text: "Follow the shaft toward the tip. Look for raised edges along the taper and burrs at the opening. Measuring inner-wall roughness (Ra) requires a separate test."
      },
      {
        type: "figure",
        src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-tip-magnified.webp",
        width: 2798,
        height: 1433,
        alt: "Magnified view of a sampling probe with white circles marking the transition to the taper and the tip opening",
        caption: "The white circles mark the transition from the straight shaft to the taper at lower left and the tip opening at upper right."
      },
      {
        type: "subheading",
        title: "Compare the wetted length with the wash zone",
      },
      {
        type: "paragraph",
        text: "A drop on the outside of the tip and liquid trapped inside the bore call for different checks. Look at where the liquid remains before changing the polish or the wash cycle.",
      },
      {
        type: "paragraph",
        text: "Suppose the liquid wets 12 mm of the shaft from the tip, but the wash station rinses only the first 9 mm. That leaves a 3 mm band outside the wash zone. Check the insertion depth and the position of the rinse jets before specifying a finer finish.",
      },
      {
        type: "figure",
        src: "/images/resources/technical-articles/sampling-probe-selection-guide/sampling-probe-tip-above-fixture.webp",
        width: 1440, height: 810,
        alt: "A tapered sampling probe aligned above the circular opening of a test fixture",
        caption: "The probe is aligned over the fixture opening. At the working depth, check that the rinse reaches the full length of the wetted shaft. Check flow through the bore and side ports separately.",
      },
      {
        type: "paragraph",
        text: "If the shaft looks clean but the next transfer still shows carryover, check the internal rinse path and the pocket below the side port. Verify carryover on the instrument with the intended liquid and wash cycle. A surface roughness reading alone cannot predict it.",
      },
      {
        type: "links",
        items: [{
          prefix: "For a ",
          label: "custom sampling probe",
          href: "/en/products/probes/sampling-probes/",
          suffix: ", send the probe and vessel drawings together with the lowest liquid level, target volume, wash coverage and acceptance criteria.",
        }],
      },
    ],
  },
  faqTitle: "Frequently Asked Questions",
  faq: [
    ["Are standard sampling probe models available?", "FOREACH makes sampling probes to instrument drawings. Confirm the bore, outer diameter, working length, tip and mounting interface for the intended vessel."],
    ["Does a smaller bore reduce carryover?", "A smaller bore holds less liquid, but it also increases velocity, shear and pressure drop at the same flow rate. Check the space below the side ports, the inner surface finish and the wash cycle. Verify carryover with the intended sample."],
    ["Can I increase working length if the probe already hits the bottom?", "Check bottom clearance and Z-axis positioning repeatability first. A longer probe can reach farther into the vessel and may also deflect more under the same side load. Check both the tip position and the unsupported length before changing the drawing."],
    ["Are more side ports better?", "Use enough ports to meet the required flow rate and tolerate potential blockage. At the same total flow rate, adding more ports of the same diameter reduces the average inlet velocity and leaves more openings to clean."],
    ["Does a coated probe require recalibration of capacitive liquid level detection?", "Recheck the liquid level detection threshold after fitting the coated probe. Calibrate with the intended liquid and vessel, and check that the coated shaft still clears the opening."],
    ["What should the drawing specify?", "Show ID, OD, overall and working lengths, mounting datum, bends, tip geometry and port size and position. Mark the coated OD, bottom clearance and surfaces that need polishing. State the Ra limit and inspection method for each specified surface."],
  ],
  cta: ["Sampling Probe Selection and Drawing-Based Customization", "Sampling probes for reagents and samples, with liquid level detection compatibility", "Discuss a custom sampling probe", "Explore sampling probes for reagents and samples"],
  mentions: ["Sampling probes", "Piercing probes", "Reagent aspiration", "Sample dispensing"],
} satisfies SamplingProbeTranslation;
