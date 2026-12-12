// English paragraphs for the fitting selection pages and their catalogue cards.
export const fittingSelectionParagraphsEn: Partial<Record<string, string[]>> = {
  "fittings": [
    "Start by identifying what connects at each end and how the line is routed. To join, turn, or branch flexible tubing, choose a fitting style and match each end to the tubing inside diameter (ID). For rigid tubing, check the tubing outside diameter (OD) and the port sealing surface. To connect flexible tubing to a threaded pump or valve port, confirm the thread and sealing location, then match the hose barb to the tubing ID. For lines that pass through a housing or partition, choose a bulkhead fitting based on the panel cutout, panel thickness, and tubing sizes on both sides.",
    "For lines that require frequent reagent bottle, wash-fluid reservoir, or waste container changes, choose a detachable fitting based on its locking mechanism and whether flow must stop on disconnection. Use an inline filter to trap particles, a check valve to limit backflow, or a membrane degasser to remove dissolved gas and reduce the bubbles that form as gas comes out of solution.",
  ],
  "barbed-fittings": [
    "Hose barb fittings, also known as hose barbs or barbed hose connectors, join flexible tubing. Use a straight union to keep the line running in the same direction, a 90° elbow to turn a corner, a tee to add a side branch, a Y fitting to split or combine flow at an angle, or a hose barb plug to close an open end. Select by tubing inside diameter (ID). Straight unions, elbows, tees, and Y fittings together cover tubing IDs from 1.6 to 12.7 mm. Bodies are typically PP or PA, with PVDF available for select reducing straight unions.",
  ],
  "thread-to-barbed-fittings": [
    "When connecting a threaded port on a pump, valve, or manifold to flexible tubing, first identify where the port seals. SA straight fittings and SAL 90° elbows seal at the mating threads. SB, SBS, and SBR fittings seal against the flat bottom of the port. Use a straight fitting when there is room in front of the port, a 90° elbow when the tubing must exit to the side, or an SBR fitting when the tubing end needs to be adjusted during assembly. Use an SC female thread-to-barb adapter when the mating connection has a male thread.",
    "Thread options vary by fitting design and include M5×0.8, M6×1, 1/4-28 UNF, 10-32 UNF, and a dedicated tapered thread. Hose barbs fit tubing with IDs from 1.6 to 4.8 mm. Body materials include PP, PA, and POM, depending on the model.",
  ],
  "luer-fittings": [
    "Pair an LP integral male Luer with an LS female Luer to join two lengths of flexible tubing in line. When the tubing is already secured, choose an LPR male Luer with a locking collar that can be tightened independently. For a panel-mounted connection, pair a PMLS female Luer with a male Luer that has a rotating or fixed locking collar. Seal an unused LS female Luer port with an LPBL male Luer plug.",
    "Select each side separately for a tubing ID of 1.6, 2.4, or 3.2 mm. The PMLS panel-mount female Luer has a 1/4-28 UNF mounting thread and fits panels up to 3.5 mm thick. Fitting bodies are available in PP or PA, depending on the model. Male fittings are available in natural, white, black, red, green, blue, orange, and yellow.",
  ],
  "quick-connect-fittings": [
    "Use these couplings on reagent bottles, wash-fluid reservoirs, waste containers, and removable fluid modules. During maintenance, separate the mating halves while leaving the tubing or equipment port attached to its coupling half.",
    "Hose barb ends fit tubing with IDs of 1.6, 3.2, 4.8, 6.4, 7.9, 9.5, 12.7, or 19.0 mm. Male NPT ends are available in 1/8-27 NPT, 1/4-18 NPT, 3/8-18 NPT, and 1/2-14 NPT.",
    "Q20 and Q40 are available with white POM housings and NBR O-rings or ivory PP housings and EPDM O-rings. Q60 uses gray PP housings and EPDM O-rings.",
    "Choose a hose barb for flexible tubing or a matching NPT end for a threaded equipment port. Select a straight, elbow, or panel-mount fitting to suit the routing and mounting point, then pair compatible male and female halves within the same series. Use a valved half on any side that must shut off upon disconnection. For shutoff on both sides, select a valved male half and a valved female half.",
  ],
  "female-thread-adapters": [
    "To extend a fluid line without changing direction, choose a standard U straight union or a square-body US union. Use a UT tee to add a side branch to a straight main line, or a UY fitting to split or combine flow through two angled branches. Choose a PMU bulkhead union to secure a straight-through connection to a panel.",
    "All fluid ports on a given model have the same female thread, either M6×1 or 1/4-28 UNF. Bore sizes are 0.5, 1.0, 1.5, or 2.0 mm, depending on the fitting style. Body materials include natural PP, black POM, and black PPS, depending on the model. PMU has two 1/4-28 UNF female ports and a 2.0 mm bore. Its M12×1.5 mounting thread and nut secure it to a panel up to 12.5 mm thick.",
  ],
  "bulkhead-barbed-fittings": [
    "The PMB fitting uses a body shoulder and matching nut to mount to an instrument housing or partition, forming a straight connection between the tubing on either side. Supply, wash, or drain tubing can be installed and removed separately on each side of the panel.",
    "Both ends fit tubing of the same ID, with 1.6, 2.4, or 3.2 mm options. The body is available in natural PP or white PA. The center mounting thread is 1/4-28 UNF and the maximum panel thickness is 3.5 mm. Check the drawing for the cutout size and shape, and leave room to tighten the nut and install the tubing.",
  ],
  "filters": [
    "Use an F-PE inline filter to trap particles in a supply line and check the pressure drop at the target flow rate. If a difference in liquid levels can cause backflow through a branch after the pump stops, install a CV-BE diaphragm check valve in the indicated flow direction. Check that the startup pressure differential can open the valve and that the valve seals against reverse flow after shutdown.",
    "Both product types fit 3.2 mm ID tubing. F-PE filters use HDPE filter media in a PP housing and are available with 40–60 μm or 80–100 μm filtration ratings. CV-BE check valves use a PP housing and an EPDM diaphragm.",
  ],
  "degassing-modules": [
    "Install the EF-AG3-B inline in the ink supply line of an industrial inkjet system. Ink flows over the outside of the PMP hollow fibers. Dissolved gas passes through the fiber walls and is drawn out through a separate vacuum port, reducing bubbles formed as gas comes out of solution.",
    "The liquid inlet, liquid outlet, and vacuum port all have female 1/8 NPT threads. The maximum liquid-side pressure is 200 kPa gauge. Check degassing performance and liquid-side pressure drop at the actual ink flow rate, ink temperature, and vacuum-side absolute pressure. Confirm that the ink and cleaning fluid are compatible with the wetted materials.",
  ],
};

export const fittingSelectionGroupParagraphsEn: Partial<Record<string, string[]>> = {
  "barbed-fittings/tee": [
    "BT tees have two straight-through run ports and a perpendicular branch port, so the main line can continue straight while a side branch is added. Choose an equal-size tee when all three tubing IDs match. Use a reducing tee when the branch or one of the run ports needs a different tubing ID. Equal-size tees fit tubing IDs from 1.6 to 12.7 mm. Reducing tees cover 1.6 to 9.5 mm at the run ports and 1.6 to 6.4 mm at the branch. Bodies are available in PP or PA.",
  ],
  "barbed-fittings/elbow": [
    "BL elbows route flexible tubing through a 90° turn at enclosure corners, beside partitions, or near walls. Choose an equal-size elbow for matching tubing IDs or a reducing elbow if the two IDs differ. Equal-size elbows fit tubing IDs from 1.6 to 12.7 mm. Reducing elbows come in 1.6 × 2.4 mm, 1.6 × 3.2 mm, and 2.4 × 3.2 mm combinations. Bodies are available in PP or PA. Leave room in both directions to install and remove the tubing.",
  ],
  "barbed-fittings/y": [
    "BY fittings have one common port and two angled branches. They can split one line into two or bring two lines together. Choose an equal-size Y fitting when all three tubing IDs match, or a reducing Y when the common line is larger and both branches use the same smaller tubing ID. Equal-size Y fittings cover tubing IDs from 1.6 to 12.7 mm. Reducing options connect a 2.4 or 3.2 mm common line to two 1.6 mm branches, or a 6.4 mm common line to two 3.2 mm branches. Bodies are available in PP or PA.",
  ],
  "barbed-fittings/straight": [
    "BA straight unions extend a line, replace a section, or connect two different tubing sizes without changing the routing direction. Use an equal-size union for matching tubing IDs or a reducing union for different IDs. Equal-size unions fit tubing IDs from 1.6 to 6.4 mm. Reducing unions cover 1.6 to 6.4 mm at the smaller end and 2.4 to 12.7 mm at the larger end. Bodies are typically PP or PA, with PVDF available in select reducing sizes.",
  ],
  "barbed-fittings/plugs": [
    "BBL plugs push into the end of flexible tubing to close a spare branch or a line that is temporarily out of use. PP and PA options are available for tubing IDs of 1.6, 2.4, or 3.2 mm.",
  ],
  "barbed-fittings/tee/equal": [
    "All three ends fit tubing of the same ID for a tee branch.",
  ],
  "barbed-fittings/tee/reducing": [
    "Provides a tee connection for tubing of different IDs. Check the tubing ID at each run port and at the side branch.",
  ],
  "barbed-fittings/elbow/equal": [
    "Both ends fit tubing of the same ID for a right-angle turn.",
  ],
  "barbed-fittings/elbow/reducing": [
    "Both ends fit different tubing IDs to change tubing size at a right-angle turn.",
  ],
  "barbed-fittings/y/equal": [
    "All three ends fit tubing of the same ID for a Y connection.",
  ],
  "barbed-fittings/y/reducing": [
    "Provides a Y connection for tubing of different IDs. Check the tubing ID at the common port and at both branches.",
  ],
  "barbed-fittings/straight/equal": [
    "Joins two lengths of flexible tubing of the same ID in a straight line.",
  ],
  "barbed-fittings/straight/reducing": [
    "Joins tubing of different IDs in a straight line. Select the fitting by the actual tubing ID at each end.",
  ],
  "thread-to-barbed-fittings/thread-seal": [
    "SA fittings connect a threaded port to flexible tubing in a straight line. Confirm that the port seals at the threads, then match the port thread and tubing ID.",
  ],
  "thread-to-barbed-fittings/bottom-seal": [
    "SB and SBS fittings are designed for instrument ports that seal against a flat bottom. Check the port bottom, thread, mating seal, and tubing ID.",
  ],
  "thread-to-barbed-fittings/elbow": [
    "SAL elbows change the direction in which tubing exits a threaded port. Select by port thread, tubing ID, and the clearance required to install the elbow.",
  ],
  "thread-to-barbed-fittings/swivel": [
    "SBR fittings allow the tubing outlet orientation to be adjusted during assembly. Check the mating port, tubing ID, and the clearance needed for the tubing after tightening.",
  ],
  "thread-to-barbed-fittings/female-thread": [
    "SC fittings connect a male-threaded equipment connection to flexible tubing. Check the mating specifications at both ends and the sealing method on the threaded side.",
  ],
  "luer-fittings/inline-integral": [
    "Pair an LP integral male Luer with an LS inline female Luer to join two lengths of flexible tubing. Check the tubing ID on each side and leave room to tighten the locking connection.",
  ],
  "luer-fittings/inline-rotating": [
    "Pair an LPR male Luer with an LS female Luer. Turn the locking collar independently during assembly to keep the tubing pointed in its intended direction.",
  ],
  "luer-fittings/panel-rotating": [
    "Mount a PMLS female Luer on the panel and mate it with an LPR male Luer with a rotating locking collar on the outside. Tighten the collar independently during assembly. Check the panel cutout, panel thickness, and both tubing IDs against the drawing.",
  ],
  "luer-fittings/panel-fixed": [
    "Mount a PMLS female Luer on the panel and mate it with an LPS male Luer with a fixed locking collar on the outside. Leave room for the male fitting and attached tubing to turn when tightening.",
  ],
  "luer-fittings/female-port-plug": [
    "Use an LPBL male Luer plug to seal a spare or temporarily unused female Luer port. Check the female port’s locking design for compatibility.",
  ],
  "female-thread-adapters/straight": [
    "Joins two instrument fluid lines in a straight run. Select a model with M6×1 at both ports or 1/4-28 UNF at both ports to match the mating fittings.",
  ],
  "female-thread-adapters/square": [
    "The square body is for straight connections where installation clearance needs to be checked. Both ports are M6×1, with 0.5, 1.0, or 1.5 mm bore options.",
  ],
  "female-thread-adapters/tee": [
    "Use a UT tee to add a side branch to a straight main line for splitting or combining flow inside an instrument. All three ports have 1/4-28 UNF female threads.",
  ],
  "female-thread-adapters/y": [
    "Use a UY fitting to split or combine flow through angled branches. All three ports have 1/4-28 UNF female threads. Choose the bore and check how adjacent lines are routed.",
  ],
  "female-thread-adapters/bulkhead": [
    "The PMU fitting mounts to a panel with an M12×1.5 male thread and nut. Both fluid ports have 1/4-28 UNF female threads and the bore is 2.0 mm. Check the drawing for the panel cutout and panel thickness before installation.",
  ],
  "bulkhead-barbed-fittings/pmb": [
    "The center mounting thread and nut secure the PMB fitting to the panel, while the barbs connect tubing on either side. Check the tubing IDs on both sides, the mounting hole, the maximum panel thickness, and the matching nut.",
  ],
  "filters/inline-filter": [
    "F-PE inline filters use HDPE filter media in a PP housing and fit 3.2 mm ID tubing. Choose a 40–60 μm or 80–100 μm rating based on the particle size to be retained, then check the pressure drop at the required flow rate.",
  ],
  "filters/diaphragm-check-valve": [
    "The CV-BE check valve uses a PP housing and an EPDM diaphragm. Both ends fit 3.2 mm ID tubing. Install it in the flow direction marked on the housing and check the cracking pressure, forward flow, and reverse sealing.",
  ],
  "quick-connect-fittings/elbow": [
    "A 90° elbow quick-disconnect coupling turns the tubing outlet through a right angle for routing along an equipment sidewall or where space in front of the connection is limited. The male half locks into a compatible female half from the same series. Press the female release button to disconnect them while leaving the tubing attached to each half.",
    "Match each hose barb to the actual tubing inside diameter on its side. Choose compatible male and female halves within the same Q20, Q40 or Q60 series, then select straight or elbow mating halves and panel-mount versions to suit the installation. Check clearance for the release button, insertion and withdrawal, tubing bends and mounting-nut tools. Select shutoff valves separately for each side and match wetted materials and seals to the fluid and operating conditions.",
  ],
  "quick-connect-fittings/hose-barb": [
    "FOREACH hose barb quick-disconnect couplings join flexible tubing in reagent, wash, and waste lines. Eight tubing IDs from 1.6 to 19.0 mm are available, with straight, elbow, and panel-mount configurations for instrument enclosures.",
    "Match each barb to the tubing ID on its side. Check the tubing material and fit, then choose compatible male and female halves. For a pump inlet or wash line, also check the pressure drop across the assembled coupling at the target liquid flow rate.",
  ],
  "quick-connect-fittings/npt": [
    "FOREACH NPT quick-disconnect couplings connect instrument ports with female NPT threads to detachable fluid lines. The equipment end has a male NPT thread. Choose a male or female coupling half to match the other half.",
    "Confirm the full thread designation when ordering. Options include 1/8-27 NPT, 1/4-18 NPT, 3/8-18 NPT, and 1/2-14 NPT. Check the port drawing and sealing method before installation, then select a valved or non-valved model as needed. All currently listed 1/2-14 NPT models have a male coupling end.",
  ],
  "quick-connect-fittings/bulkhead": [
    "FOREACH panel-mount quick-disconnect couplings provide a fixed connection point on an instrument enclosure or mounting panel. They allow reservoirs, waste lines, and fluid modules to be disconnected from outside the equipment. A shoulder on the coupling body and a mounting nut clamp it to the panel.",
    "Start with the tubing ID, then check the panel cutout and allowable panel thickness against the drawing for the selected male or female model. Leave room on the operating side to release and mate the coupling halves, and room behind the panel to tighten the nut and route the tubing. Choose a straight or elbow body to suit the tubing direction.",
  ],
  "quick-connect-fittings/valved": [
    "A valved FOREACH quick-disconnect coupling half shuts off flow on its own side when the halves are separated. Pair it with a compatible non-valved half for single-sided shutoff. To close both lines on disconnection, use compatible valved male and female halves. One example is a removable reservoir connection that needs to retain liquid on both sides.",
    "Decide which side needs shutoff, then compare hose barb and NPT ends. Check the paired coupling’s flow rate and pressure drop, the permitted conditions for disconnection, and the residual liquid released on separation to confirm that the pair meets the instrument’s maintenance requirements.",
  ],
  "quick-connect-fittings/1-4-inch-hose-barb": [
    "These FOREACH hose barb quick-disconnect couplings fit flexible tubing with a 1/4 in. (6.4 mm) ID. Straight, elbow, and panel-mount models are available for instrument reagent, wash, and waste lines. Choose the tubing direction, mounting style, and valve configuration for the installation on each side.",
    "Two coupling series fit this tubing ID. Choose compatible male and female halves within the same series. To compare the two series, check the flow and pressure drop curves for each configuration at the target flow rate.",
  ],
};

export const fittingSelectionCardDescriptionsEn: Partial<Record<string, string>> = {
  "barbed-fittings/tee":
    "BT tees add a perpendicular side branch to a straight main line. Equal-size tees fit matching tubing IDs from 1.6 to 12.7 mm at all three ports. Reducing tees cover tubing IDs from 1.6 to 9.5 mm at the run ports and 1.6 to 6.4 mm at the branch. Bodies are available in PP or PA, depending on size.",
  "barbed-fittings/elbow":
    "BL elbows turn flexible tubing through 90°. Equal-size elbows fit tubing IDs from 1.6 to 12.7 mm. Reducing elbows come in 1.6 × 2.4 mm, 1.6 × 3.2 mm, and 2.4 × 3.2 mm combinations. Bodies are available in PP or PA, depending on size.",
  "barbed-fittings/y":
    "BY fittings split or combine flow through two angled branches. Equal-size Y fittings fit matching tubing IDs from 1.6 to 12.7 mm at all three ports. Reducing versions cover tubing IDs from 2.4 to 6.4 mm at the common port, with matching 1.6 or 3.2 mm tubing at both branches. Bodies are available in PP or PA, depending on size.",
  "barbed-fittings/straight":
    "BA straight unions extend a line or join different tubing sizes without changing direction. Equal-size unions fit tubing IDs from 1.6 to 6.4 mm. Reducing unions cover tubing IDs from 1.6 to 6.4 mm at the smaller end and 2.4 to 12.7 mm at the larger end. Bodies are available in PP or PA, with PVDF available in select sizes.",
  "barbed-fittings/plugs":
    "BBL plugs push into the end of flexible tubing to close a spare branch or a drain line that is temporarily out of use. PP and PA options are available for tubing IDs of 1.6, 2.4, or 3.2 mm.",
  "barbed-fittings/tee/equal":
    "Adds a perpendicular branch with the same tubing ID as the main line. All three ports fit a tubing ID of 1.6, 2.4, 3.2, 4.0, 6.4, 9.5, or 12.7 mm. Bodies are available in PP or PA, with the 12.7 mm size in PP.",
  "barbed-fittings/tee/reducing":
    "Changes the tubing ID at the side branch or one of the run ports. The run ports cover tubing IDs from 1.6 to 9.5 mm, and the side branch covers 1.6 to 6.4 mm. There are 11 size combinations in PP or PA.",
  "barbed-fittings/elbow/equal":
    "Joins two lengths of flexible tubing of the same ID at a 90° angle. Both ports fit a tubing ID of 1.6, 2.4, 3.2, 4.0, 6.4, 9.5, or 12.7 mm. Bodies are available in PP or PA, with the 12.7 mm size in PP.",
  "barbed-fittings/elbow/reducing":
    "Joins flexible tubing of different IDs at a 90° angle. All three size combinations, 1.6 × 2.4 mm, 1.6 × 3.2 mm, and 2.4 × 3.2 mm, are available in PP and PA.",
  "barbed-fittings/y/equal":
    "Connects three lengths of tubing of the same ID to split or combine flow through two angled branches. Tubing IDs of 1.6, 2.4, 3.2, 4.0, 4.8, 6.4, 9.5, and 12.7 mm are available in PP or PA, with the 12.7 mm size in PP.",
  "barbed-fittings/y/reducing":
    "Connects a common line to two branches of the same smaller tubing ID. Options include a 2.4 or 3.2 mm common line to two 1.6 mm branches, or a 6.4 mm common line to two 3.2 mm branches. Bodies are available in PP or PA.",
  "barbed-fittings/straight/equal":
    "Joins two lengths of flexible tubing of the same ID in a straight line. Both ends fit a tubing ID of 1.6, 2.4, 3.2, 4.0, or 6.4 mm. Bodies are available in PP or PA.",
  "barbed-fittings/straight/reducing":
    "Joins flexible tubing of different IDs in a straight line. The smaller end covers tubing IDs from 1.6 to 6.4 mm, and the larger end covers 2.4 to 12.7 mm. There are 11 size combinations in PP or PA. The 1.6 × 2.4 mm combination is also available in PVDF.",
  "thread-to-barbed-fittings/thread-seal":
    "SA straight fittings connect a female-threaded equipment port to flexible tubing and seal at the mating threads. The 1/4-28 UNF version fits tubing IDs from 1.6 to 4.8 mm. The 10-32 UNF version fits 3.2 mm ID tubing, and the 3.4 tapered-thread version fits 2.4 or 3.2 mm ID tubing. Bodies are available in PP or PA, depending on the model.",
  "thread-to-barbed-fittings/bottom-seal":
    "SB and SBS straight fittings connect flat-bottom threaded ports to flexible tubing and seal by compression against the port bottom. Standard SB fittings come in M5×0.8, M6×1, or 1/4-28 UNF and cover tubing IDs from 1.6 to 4.0 mm. SB bodies are available in PP, PA, or POM, depending on the model. Short SBS fittings have an M6×1 thread and fit 2.4 or 3.2 mm ID tubing. SBS bodies are available in PP or PA.",
  "thread-to-barbed-fittings/elbow":
    "SAL elbows route flexible tubing out of a threaded port at 90° and seal at the mating threads. Both the 10-32 UNF and 1/4-28 UNF male-thread options fit 1.6 or 3.2 mm ID tubing and are available in PP or PA.",
  "thread-to-barbed-fittings/swivel":
    "SBR straight swivel fittings allow the position of the hose barb to be adjusted during assembly. The threaded end seals against the port bottom. The PP body has a 1/4-28 UNF male thread and fits 1.6, 2.4, or 3.2 mm ID tubing.",
  "thread-to-barbed-fittings/female-thread":
    "SC fittings adapt male-threaded rigid tubing fittings to flexible tubing. The 1/4-28 UNF female-thread version fits 1.6, 2.4, or 3.2 mm ID tubing, and the M6×1 female-thread version fits 1.6 or 3.2 mm ID tubing. The body is PP.",
  "luer-fittings/inline-integral":
    "An LP integral male Luer pairs with an LS female Luer to join two lengths of flexible tubing in line. Leave room for one side to turn when tightening. Choose a tubing ID of 1.6, 2.4, or 3.2 mm for each side. The LP male fitting is available in natural PP or in white, black, red, green, blue, orange, or yellow PA. The LS female fitting is available in natural PP or white PA.",
  "luer-fittings/inline-rotating":
    "An LPR male Luer pairs with an LS female Luer. Its locking collar tightens independently so the tubing can stay in its original orientation. Choose a tubing ID of 1.6, 2.4, or 3.2 mm for each side. The LPR male fitting comes in natural, white, black, red, green, blue, orange, or yellow, in PP or PA depending on the model. The LS female fitting is available in natural PP or white PA.",
  "luer-fittings/panel-rotating":
    "A panel-mounted PMLS female Luer pairs with an LPR male Luer where the outside tubing needs to stay in place while tightening. Choose a tubing ID of 1.6, 2.4, or 3.2 mm for each side. The female fitting mounts with a 1/4-28 UNF thread and nut and fits panels up to 3.5 mm thick. The LPR male fitting comes in natural, white, black, red, green, blue, orange, or yellow, in PP or PA depending on the model. The PMLS female fitting comes in natural PP or white PA, with the 3.2 mm version in white PA.",
  "luer-fittings/panel-fixed":
    "A panel-mounted PMLS female Luer pairs with an LPS male Luer. The male body and its fixed locking collar turn together when tightened. Choose a tubing ID of 1.6, 2.4, or 3.2 mm for each side. The female fitting mounts with a 1/4-28 UNF thread and nut and fits panels up to 3.5 mm thick. The LPS male fitting is made of PP and comes in natural, white, black, red, green, blue, orange, or yellow. The PMLS female fitting comes in natural PP or white PA, with the 3.2 mm version in white PA.",
  "luer-fittings/female-port-plug":
    "The LPBL male Luer plug seals a spare or temporarily unused LS female Luer port. A pull ring makes it easy to handle. The plug is 14.65 mm long with a 6.35 mm flange OD. It is available in natural PP or white PA.",
  "quick-connect-fittings/elbow":
    "Route tubing through 90° along an equipment sidewall or in a confined installation. Match each hose barb to its tubing ID and choose compatible male and female halves in the same series, with valves and panel mounting as required.",
  "quick-connect-fittings/overview":
    "Use these couplings on reagent bottles, wash-fluid reservoirs, waste containers, and removable fluid modules. When the male and female halves separate, the tubing or equipment port on each side stays attached to its fitting. Together, Q20, Q40, and Q60 cover tubing IDs from 1.6 to 19.0 mm with hose barb ends and also offer male NPT ends. Q20 and Q40 come with white POM housings and NBR O-rings or ivory PP housings and EPDM O-rings. Q60 uses gray PP housings and EPDM O-rings.",
  "quick-connect-fittings/hose-barb":
    "The hose barb on each half connects to flexible tubing, so routine disconnection takes place at the coupling. Choose from eight tubing IDs of 1.6, 3.2, 4.8, 6.4, 7.9, 9.5, 12.7, or 19.0 mm. Straight, elbow, and panel-mount versions are available, depending on the model. Q20 and Q40 come with white POM housings and NBR O-rings or ivory PP housings and EPDM O-rings. Q60 uses gray PP housings and EPDM O-rings.",
  "quick-connect-fittings/npt":
    "Connect an equipment port with a female NPT thread to a detachable fluid line. Male NPT ends are available in 1/8-27 NPT, 1/4-18 NPT, 3/8-18 NPT, or 1/2-14 NPT. All currently listed 1/2-14 NPT models have a male coupling end. Q20 and Q40 come with white POM housings and NBR O-rings or ivory PP housings and EPDM O-rings. Q60 uses gray PP housings and EPDM O-rings.",
  "quick-connect-fittings/bulkhead":
    "A shoulder and nut secure the coupling to a panel for disconnection from outside the equipment. Q20 uses a 13 mm diameter D-shaped cutout, with maximum panel thicknesses of 3.3 mm for the male half and 8.5 mm for the female half. Q40 uses an 18 mm diameter D-shaped cutout, with limits of 5.5 mm and 11.5 mm, respectively. The Q60 panel-mount female uses a 31 mm round hole and fits panels up to 7.5 mm thick. Q20 and Q40 come with white POM housings and NBR O-rings or ivory PP housings and EPDM O-rings. Q60 uses gray PP housings and EPDM O-rings.",
  "quick-connect-fittings/valved":
    "Each valved half automatically shuts off its own flow path when disconnected. For shutoff on both sides, choose compatible valved male and female halves in the same series. End options include hose barbs for tubing IDs from 1.6 to 19.0 mm and male NPT threads. Q20 and Q40 come with white POM housings and NBR O-rings or ivory PP housings and EPDM O-rings. Q60 uses gray PP housings and EPDM O-rings.",
  "quick-connect-fittings/1-4-inch-hose-barb":
    "Fits flexible tubing with a 1/4 in. (6.4 mm) ID. Both Q20 and Q40 offer this end size in straight, elbow, or panel-mount configurations. Pair male and female halves within the same series. Both series come with white POM housings and NBR O-rings or ivory PP housings and EPDM O-rings.",
  "female-thread-adapters/straight":
    "U series unions join two fluid lines in a straight run and have a 2.0 mm bore. Choose M6×1 at both ports or 1/4-28 UNF at both ports. M6×1 versions are available in natural PP or black POM. The 1/4-28 UNF version uses natural PP.",
  "female-thread-adapters/square":
    "US series unions use a square body to join two fluid lines in a straight run. Both ports have M6×1 female threads. The bore is available in 0.5, 1.0, or 1.5 mm, each in natural PP or black POM.",
  "female-thread-adapters/tee":
    "A UT series tee adds a side branch to a straight main line for splitting or combining flow. All three ports have 1/4-28 UNF female threads. Both the 1.5 and 2.0 mm bore sizes are available in natural PP or black PPS.",
  "female-thread-adapters/y":
    "UY series fittings split or combine flow through two angled branches. All three ports have 1/4-28 UNF female threads. Bore sizes are 1.0, 1.5, and 2.0 mm. The body is natural PP.",
  "female-thread-adapters/bulkhead":
    "A matching nut secures the PMU bulkhead union to a panel, joining the fluid lines on either side. Both ports have 1/4-28 UNF female threads and the bore is 2.0 mm. The panel mounting thread is M12×1.5 and the maximum panel thickness is 12.5 mm. The body is natural PP.",
  "bulkhead-barbed-fittings/pmb":
    "The PMB fitting routes a fluid line through a panel and is secured by its center mounting thread and nut. Check the tubing ID, panel cutout size, and maximum panel thickness for the selected model.",
  "filters/inline-filter":
    "F-PE filters use HDPE filter media in a PP housing and fit 3.2 mm ID tubing. Choose a 40–60 μm or 80–100 μm rating based on the particle size to be retained and the allowable pressure drop.",
  "filters/diaphragm-check-valve":
    "The CV-BE prevents backflow in fluid lines. It uses a PP housing and an EPDM diaphragm, and both hose barbs fit 3.2 mm ID tubing. Check the cracking pressure, forward flow, and reverse sealing under actual operating conditions.",
  "degassing-modules":
    "The EF-AG3-B uses hollow-fiber membranes to remove dissolved gas from ink as it flows through the supply line. The two liquid ports and the vacuum port all have female 1/8 NPT threads.",
};
