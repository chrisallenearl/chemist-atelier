const CHEM205 = [
 {
  "unit": 1,
  "title": "Digestion and precipitate purity",
  "questions": [
   {
    "type": "Concept",
    "stem": "A freshly formed precipitate is difficult to filter. How can aging it in its warm mother liquor improve the weighing form?",
    "choices": [
     "Warming fixes the hydration number of every precipitate.",
     "Small crystals dissolve and material redeposits on larger crystals.",
     "The balance becomes less sensitive to buoyancy.",
     "Warming converts all analyte to a gas.",
     "Dissolved impurities all precipitate quantitatively."
    ],
    "answer": 1,
    "steps": [
     "Smaller crystals have greater surface energy and can dissolve preferentially.",
     "Growth of larger particles reduces exposed area per unit mass and often reduces surface contamination."
    ]
   }
  ]
 },
 {
  "unit": 1,
  "title": "Coagulation and peptization",
  "questions": [
   {
    "type": "Concept",
    "stem": "A clear filtrate turns cloudy when the coagulated precipitate is rinsed repeatedly with pure water. Which change best protects recovery?",
    "choices": [
     "Break the coagulated particles by vigorous stirring.",
     "Use a compatible volatile electrolyte in the wash liquid.",
     "Use additional pure water at higher pressure.",
     "Collect the washings only after they turn clear.",
     "Dry the filter before completing the wash."
    ],
    "answer": 1,
    "steps": [
     "Removing electrolyte can let coagulated particles disperse into a colloid that passes through the filter.",
     "A compatible wash electrolyte helps keep particles coagulated. A volatile electrolyte can be removed during drying or ignition."
    ]
   }
  ]
 },
 {
  "unit": 1,
  "title": "Relative supersaturation",
  "questions": [
   {
    "type": "Concept",
    "stem": "At a fixed equilibrium solubility S, which precipitation condition favors growth on existing crystals?",
    "choices": [
     "Increasing the analyte concentration before addition",
     "Large local spikes in reagent concentration",
     "Slow addition with effective stirring",
     "Rapid addition at a single point",
     "Adding all reagent to a stagnant solution"
    ],
    "answer": 2,
    "steps": [
     "Local concentration Q rises where reagent enters.",
     "Gentle, well-mixed addition limits (Q − S)/S and favors growth over rapid nucleation."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Immediately after mixing, dissolved material has concentration Q = 0.0060 M while its equilibrium solubility is S = 0.0040 M. Calculate relative supersaturation (Q − S)/S.",
    "choices": [
     "1.5",
     "0.50",
     "0.67",
     "2.0",
     "0.0020"
    ],
    "answer": 1,
    "steps": [
     "Subtract S from Q to obtain 0.0020 M.",
     "Divide by 0.0040 M to obtain the dimensionless ratio 0.50."
    ]
   }
  ]
 },
 {
  "unit": 1,
  "title": "Weighing forms and gravimetric factors",
  "questions": [
   {
    "type": "Concept",
    "stem": "Magnesium is precipitated and then ignited to pure Mg₂P₂O₇. What determines the factor for converting the final mass to magnesium mass?",
    "choices": [
     "The mass of one mole of Mg per two moles of Mg₂P₂O₇",
     "The mass of two moles of Mg per mole of Mg₂P₂O₇",
     "The molar mass of the wet precipitate alone",
     "The initial magnesium concentration alone",
     "The ratio of precipitating reagent volume to sample volume"
    ],
    "answer": 1,
    "steps": [
     "Use the composition of the solid actually weighed.",
     "One mole of the final solid contains two moles of Mg, so the factor is 2M(Mg)/M(Mg₂P₂O₇)."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.6000 g mineral sample gives 0.2226 g of pure Mg₂P₂O₇ after ignition. Using molar masses 24.31 g/mol for Mg and 222.6 g/mol for Mg₂P₂O₇, find the magnesium mass percentage.",
    "choices": [
     "8.103%",
     "16.21%",
     "4.052%",
     "37.10%",
     "21.84%"
    ],
    "answer": 0,
    "steps": [
     "The recovered solid represents 0.2226/222.6 = 0.001000 mol Mg₂P₂O₇.",
     "Two Mg atoms per formula unit give 0.002000 mol Mg, or 0.04862 g.",
     "100 × 0.04862/0.6000 = 8.103%."
    ]
   }
  ]
 },
 {
  "unit": 1,
  "title": "Scaling an aliquot to the original sample",
  "questions": [
   {
    "type": "Concept",
    "stem": "A homogeneous digest is diluted to 200 mL. An analyst precipitates all analyte in a 20 mL portion. How should the analyte mass in that portion be scaled to the whole digest?",
    "choices": [
     "Multiply by 20/200.",
     "Multiply by the volume of precipitating reagent.",
     "Use the portion mass directly.",
     "Multiply by 200/20.",
     "Divide by the sample mass twice."
    ],
    "answer": 3,
    "steps": [
     "A representative portion has the same concentration as the digest.",
     "The full digest contains ten such portions."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 2.000 g sample is dissolved to 100.0 mL. A 20.00 mL aliquot yields 0.1000 g CaCO₃. Given M(Ca) = 40.08 and M(CaCO₃) = 100.09 g/mol, find the calcium percentage of the sample.",
    "choices": [
     "5.004%",
     "2.002%",
     "10.01%",
     "20.02%",
     "25.00%"
    ],
    "answer": 2,
    "steps": [
     "The aliquot contains 0.1000 × 40.08/100.09 = 0.04004 g Ca.",
     "The digest contains five aliquots, hence 0.2002 g Ca.",
     "Divide by 2.000 g and multiply by 100 to obtain 10.01%."
    ]
   }
  ]
 },
 {
  "unit": 1,
  "title": "Binary mixtures from a common precipitate",
  "questions": [
   {
    "type": "Concept",
    "stem": "A dry mixture contains only NaCl and KCl. Its total mass and the mass of pure AgCl formed from all its chloride are measured. Why do these two data determine the composition?",
    "choices": [
     "Silver chloride traps a fixed mass of sodium.",
     "Only KCl forms a silver precipitate.",
     "Both salts have identical molar masses.",
     "Each salt produces a different precipitate color.",
     "The salts give different amounts of chloride per gram."
    ],
    "answer": 4,
    "steps": [
     "Let the two salt masses sum to the measured mixture mass.",
     "The independent chloride balance counts one mole of chloride per mole of either salt, with different molar masses."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 1.3299 g mixture contains only NaCl and KCl. Quantitative precipitation gives 2.8664 g AgCl. Use molar masses of 58.44, 74.55, and 143.32 g/mol, respectively. What is the mass percentage of NaCl?",
    "choices": [
     "78.39%",
     "50.00%",
     "56.06%",
     "22.00%",
     "43.94%"
    ],
    "answer": 4,
    "steps": [
     "AgCl represents 0.020000 mol total chloride.",
     "For x grams of NaCl, x/58.44 + (1.3299 − x)/74.55 = 0.020000.",
     "Solving gives x = 0.5844 g. Its mass fraction is 0.5844/1.3299 = 0.4394."
    ]
   }
  ]
 },
 {
  "unit": 1,
  "title": "Reagent blank correction",
  "questions": [
   {
    "type": "Concept",
    "stem": "A sample-free reagent blank leaves a small residue of the weighing form. Assuming an additive background, how should it enter the calculation?",
    "choices": [
     "Add it to the gross residue.",
     "Use it only to correct solution volume.",
     "Divide the gross residue by the blank mass.",
     "Subtract its mass from the gross residue before applying the gravimetric factor.",
     "Subtract it from the mass of the original sample."
    ],
    "answer": 3,
    "steps": [
     "The blank estimates residue contributed by the procedure.",
     "Removing that contribution gives the mass attributable to the sample."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.8000 g sample gives 0.2414 g BaSO₄. An identical reagent blank gives 0.0080 g BaSO₄. Use M(S) = 32.06 and M(BaSO₄) = 233.40 g/mol. Find the sulfur mass percentage.",
    "choices": [
     "0.4008%",
     "29.18%",
     "3.870%",
     "4.145%",
     "4.008%"
    ],
    "answer": 4,
    "steps": [
     "Subtract the blank to obtain 0.2334 g BaSO₄.",
     "Convert to sulfur mass using 32.06/233.40, giving 0.03206 g.",
     "100 × 0.03206/0.8000 = 4.008%."
    ]
   }
  ]
 },
 {
  "unit": 1,
  "title": "Soluble complexes and gravimetric recovery",
  "questions": [
   {
    "type": "Concept",
    "stem": "At high chloride concentration, soluble silver–chloride complexes carry silver into the filtrate. How does this affect a silver determination based on weighed AgCl?",
    "choices": [
     "The calculated silver content is biased low.",
     "The calculated content is biased high.",
     "The silver activity equals total dissolved silver.",
     "The result is exact because the solid formula is fixed.",
     "The apparent mass of each mole of solid doubles."
    ],
    "answer": 0,
    "steps": [
     "Complexed silver remains dissolved and bypasses the filter.",
     "Weighing only solid AgCl undercounts the initial silver."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A sample contains 0.4000 mmol total silver. At filtration, 0.0120 mmol remains dissolved as silver complexes and all other silver is collected as pure AgCl. What percentage of the silver is recovered?",
    "choices": [
     "103.0%",
     "96.00%",
     "3.000%",
     "99.70%",
     "97.00%"
    ],
    "answer": 4,
    "steps": [
     "Recovered amount = 0.4000 − 0.0120 = 0.3880 mmol.",
     "Percent recovery = 100 × 0.3880/0.4000 = 97.00%."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Ionic strength and mixing",
  "questions": [
   {
    "type": "Concept",
    "stem": "Why does 1 mmol/L of dissolved Ca²⁺ contribute four times as much to the ionic-strength sum as 1 mmol/L of Na⁺?",
    "choices": [
     "The molar mass of calcium is four times larger.",
     "The coefficient equals the inverse of the charge.",
     "Each ion concentration is multiplied by its squared charge number.",
     "Ionic strength counts twice the number of anions.",
     "The calcium ion contains four solute particles."
    ],
    "answer": 2,
    "steps": [
     "For ionic strength, I = ½ Σcᵢzᵢ².",
     "At equal concentration, the ratio of the individual contributions is 2²/1² = 4."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Mix equal volumes of 0.0200 M CaCl₂ and 0.0400 M NaCl. Assume complete dissociation and additive volumes. Find the final ionic strength.",
    "choices": [
     "0.0300 M",
     "0.0500 M",
     "0.100 M",
     "0.0400 M",
     "0.0600 M"
    ],
    "answer": 1,
    "steps": [
     "Dilution gives [Ca²⁺] = 0.0100 M, [Na⁺] = 0.0200 M, and [Cl⁻] = 0.0400 M.",
     "I = ½(4 × 0.0100 + 0.0200 + 0.0400) = 0.0500 M."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Dimensionless activity and activity coefficients",
  "questions": [
   {
    "type": "Concept",
    "stem": "An electrode responds to the activity a of a particular ion. Which expression uses molar concentration c, standard concentration c° and activity coefficient γ?",
    "choices": [
     "a = γc°/c",
     "a = c°/(γc)",
     "a = γc/c°",
     "a = γ + c/c°",
     "a = c/(γc°)"
    ],
    "answer": 2,
    "steps": [
     "The ratio c/c° is dimensionless.",
     "Multiplication by γ corrects the concentration ratio for departure from ideal behavior."
    ]
   },
   {
    "type": "Calculation",
    "stem": "An ion has activity 0.0120 and γ = 0.800. Using c° = 1.00 mol/L and a = γc/c°, find its concentration.",
    "choices": [
     "0.150 M",
     "0.0667 M",
     "0.00960 M",
     "0.0120 M",
     "0.0150 M"
    ],
    "answer": 4,
    "steps": [
     "Rearrange to c = ac°/γ.",
     "0.0120 × 1.00/0.800 = 0.0150 mol/L."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Extended Debye–Hückel equation",
  "questions": [
   {
    "type": "Concept",
    "stem": "Two dilute-solution ions have the same hydrated size parameter at fixed nonzero ionic strength. Which model prediction follows from log₁₀γ being proportional to −z²?",
    "choices": [
     "A divalent ion has a more negative log₁₀γ than a monovalent ion.",
     "Neutral species have the largest electrostatic correction.",
     "Cations always have larger γ than anions of equal charge magnitude.",
     "The sign of charge reverses the sign of log₁₀γ.",
     "The two coefficients must be identical."
    ],
    "answer": 0,
    "steps": [
     "Squaring the charge removes its sign.",
     "Increasing its magnitude from one to two increases z² from one to four."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At 25 °C use log₁₀γ = −0.509z²√I/(1 + 3.3d√I), entering I in mol/L and d in nm. For z = −2, d = 0.500 nm and I = 0.0100 mol/L, calculate γ.",
    "choices": [
     "1.50",
     "0.669",
     "0.175",
     "0.625",
     "0.838"
    ],
    "answer": 1,
    "steps": [
     "√I = 0.100. The denominator is 1 + 3.3 × 0.500 × 0.100 = 1.165.",
     "log₁₀γ = −0.2036/1.165 = −0.1748. Taking the antilogarithm gives 0.669."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Thermodynamic and concentration-based equilibrium constants",
  "questions": [
   {
    "type": "Concept",
    "stem": "An inert salt changes the ionic strength of a saturated solution at constant temperature. Which quantity remains fixed for the same dissolution reaction and standard states?",
    "choices": [
     "The total solubility under all conditions",
     "The numerical concentration product in every medium",
     "The equilibrium constant written with activities",
     "Every activity coefficient",
     "Each dissolved ion concentration"
    ],
    "answer": 2,
    "steps": [
     "A thermodynamic equilibrium constant uses activities.",
     "Concentrations can shift as activity coefficients change while preserving the activity product."
    ]
   },
   {
    "type": "Calculation",
    "stem": "For MX(s) ⇌ M⁺ + X⁻, the thermodynamic Ksp is 4.00 × 10⁻⁸. Both activity coefficients are 0.800 and c° = 1 M. What concentration product [M⁺][X⁻] describes saturation?",
    "choices": [
     "3.20 × 10⁻⁸ M²",
     "5.00 × 10⁻⁸ M²",
     "4.00 × 10⁻⁸ M²",
     "6.25 × 10⁻⁸ M²",
     "2.56 × 10⁻⁸ M²"
    ],
    "answer": 3,
    "steps": [
     "Ksp = (0.800)²[M⁺][X⁻]/(c°)².",
     "Divide 4.00 × 10⁻⁸ by 0.640 to obtain 6.25 × 10⁻⁸ M²."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Molar solubility and dissolution stoichiometry",
  "questions": [
   {
    "type": "Concept",
    "stem": "A pure salt M₂X dissolves as 2 M⁺ + X²⁻ in pure water. What is the link between molar solubility s and equilibrium ion concentrations if no side reactions occur?",
    "choices": [
     "[M⁺] = s and [X²⁻] = 2s",
     "[M⁺] = 2s and [X²⁻] = s",
     "[M⁺] = 4s and [X²⁻] = s",
     "Both concentrations equal s.",
     "[M⁺] = s² and [X²⁻] = s"
    ],
    "answer": 1,
    "steps": [
     "Let s count the formula units dissolved per litre.",
     "Each formula unit supplies two cations and one anion."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A sparingly soluble salt MX splits into M⁺ and X⁻. In pure water Ksp = 6.25 × 10⁻¹⁰. Treat concentrations numerically as activities, with no side reactions. Find its molar solubility.",
    "choices": [
     "2.50 × 10⁻⁵ M",
     "7.91 × 10⁻⁵ M",
     "6.25 × 10⁻¹⁰ M",
     "5.00 × 10⁻⁵ M",
     "3.13 × 10⁻¹⁰ M"
    ],
    "answer": 0,
    "steps": [
     "If s mol/L dissolves then both ion concentrations equal s.",
     "Ksp = s², so s = √(6.25 × 10⁻¹⁰) = 2.50 × 10⁻⁵ M."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Common-ion solubility and activity error",
  "questions": [
   {
    "type": "Concept",
    "stem": "A background electrolyte supplies a large, known concentration of X⁻ to saturated MX. Under which condition can [X⁻] be replaced by its background concentration?",
    "choices": [
     "The stoichiometric coefficient of X⁻ is one.",
     "All ionic activity coefficients equal zero.",
     "MX dissolution is the only source of X⁻.",
     "MX dissolution adds negligible X⁻ compared with the background.",
     "There is excess solid of any composition."
    ],
    "answer": 3,
    "steps": [
     "Write [X⁻] as the background concentration plus the amount supplied by dissolution.",
     "Compare the latter term with the original concentration before omitting it."
    ]
   },
   {
    "type": "Calculation",
    "stem": "MX(s) ⇌ M⁺ + X⁻ has Ksp = 1.00 × 10⁻⁹ in a medium with fixed [X⁻] = 0.0200 M. The two activity coefficients are 0.900 each. Use c° = 1 M. What is the signed percent error 100(sideal − scorrected)/scorrected if both coefficients are set to one?",
    "choices": [
     "+19.0%",
     "−23.5%",
     "+23.5%",
     "−19.0%",
     "−10.0%"
    ],
    "answer": 3,
    "steps": [
     "Using the free common ion, sideal = Ksp/0.0200 = 5.00 × 10⁻⁸ M.",
     "The corrected solubility is sideal/(0.900)². Thus sideal/scorrected = 0.810.",
     "The signed error is 100(0.810 − 1) = −19.0%."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Protonation and conditional solubility",
  "questions": [
   {
    "type": "Concept",
    "stem": "A buffer protonates some F⁻ as HF during dissolution of CaF₂. At a given total dissolved fluoride concentration, what does αF⁻ represent?",
    "choices": [
     "The ratio of free fluoride to calcium activity",
     "The fraction of fluoride present as HF",
     "The fraction of calcium in HF",
     "The fraction of dissolved fluoride present as free F⁻",
     "The fraction of the solid that dissolved"
    ],
    "answer": 3,
    "steps": [
     "Total fluoride is [F⁻] + [HF] in this model.",
     "The fraction available to enter Ksp is [F⁻]/([F⁻] + [HF])."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A buffer maintains αF⁻ = 0.100 during dissolution of CaF₂. Use Ksp = 4.00 × 10⁻¹¹. There are no other calcium or fluoride sources. Neglect activities and calcium complexes. What molar solubility results?",
    "choices": [
     "1.00 × 10⁻³ M",
     "2.00 × 10⁻³ M",
     "4.00 × 10⁻⁹ M",
     "1.00 × 10⁻⁴ M",
     "2.15 × 10⁻⁴ M"
    ],
    "answer": 0,
    "steps": [
     "For solubility s, [Ca²⁺] = s and total fluoride = 2s. Thus [F⁻] = 0.200s.",
     "Ksp = s(0.200s)² = 0.0400s³.",
     "Taking the cube root of 1.00 × 10⁻⁹ gives s = 1.00 × 10⁻³ M."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Selective precipitation",
  "questions": [
   {
    "type": "Concept",
    "stem": "A reagent M⁺ can precipitate MX or MY, both 1:1 salts. Which comparison predicts the first solid when X⁻ and Y⁻ have unequal concentrations and activities are approximated by concentrations?",
    "choices": [
     "The solid with larger Ksp always forms first.",
     "Compare only the two anion molar masses.",
     "Compare Ksp(MX)/[X⁻] with Ksp(MY)/[Y⁻].",
     "Compare only the initial anion concentrations.",
     "Compare the sum of both Ksp values with [M⁺]."
    ],
    "answer": 2,
    "steps": [
     "Each phase first appears when its ion product reaches Ksp.",
     "The smaller required free [M⁺] is reached first."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Ag⁺ is added slowly to 0.0200 M Cl⁻ and 0.0100 M Br⁻. Use Ksp(AgCl) = 1.80 × 10⁻¹⁰ and Ksp(AgBr) = 5.00 × 10⁻¹³. Ignore dilution, complexation and activity corrections. When AgCl first saturates, what percentage of initial Br⁻ remains dissolved?",
    "choices": [
     "99.44%",
     "0.00556%",
     "0.556%",
     "5.56%",
     "0.278%"
    ],
    "answer": 2,
    "steps": [
     "AgCl reaches saturation at [Ag⁺] = 1.80 × 10⁻¹⁰/0.0200 = 9.00 × 10⁻⁹ M.",
     "AgBr has already precipitated, so [Br⁻] = 5.00 × 10⁻¹³/(9.00 × 10⁻⁹) = 5.56 × 10⁻⁵ M.",
     "Divide by the initial 0.0100 M and multiply by 100 to get 0.556%."
    ]
   }
  ]
 },
 {
  "unit": 2,
  "title": "Electroneutrality and water autoionization",
  "questions": [
   {
    "type": "Concept",
    "stem": "Only Na⁺, SO₄²⁻, H⁺ and OH⁻ carry charge in a solution. Which expression accounts for electroneutrality?",
    "choices": [
     "[Na⁺] = [SO₄²⁻]",
     "[Na⁺] + [OH⁻] = [H⁺] + [SO₄²⁻]",
     "[Na⁺] + [H⁺] = 2[SO₄²⁻] + [OH⁻]",
     "2[Na⁺] + [H⁺] = [SO₄²⁻] + [OH⁻]",
     "[H⁺][OH⁻] = [Na⁺][SO₄²⁻]"
    ],
    "answer": 2,
    "steps": [
     "Sum the positive charge concentrations on the left.",
     "Multiply each negative ion concentration by the magnitude of its charge on the right."
    ]
   },
   {
    "type": "Calculation",
    "stem": "In a pure solution of monoprotic HA, H⁺, OH⁻ and A⁻ are the only ions. At 25 °C, [H⁺] = 2.000 × 10⁻⁷ M and Kw = 1.000 × 10⁻¹⁴. Assume ideal behavior. Find [A⁻].",
    "choices": [
     "2.500 × 10⁻⁷ M",
     "1.500 × 10⁻⁷ M",
     "5.000 × 10⁻⁸ M",
     "2.000 × 10⁻⁷ M",
     "1.000 × 10⁻⁷ M"
    ],
    "answer": 1,
    "steps": [
     "[OH⁻] = Kw/[H⁺] = 5.000 × 10⁻⁸ M.",
     "Charge balance gives [A⁻] = [H⁺] − [OH⁻] = 1.500 × 10⁻⁷ M."
    ]
   }
  ]
 },
 {
  "unit": 3,
  "title": "Formal concentration and mass balance",
  "questions": [
   {
    "type": "Concept",
    "stem": "An acid H₂A occurs only as H₂A, HA⁻ and A²⁻. Which sum gives the formal acid concentration C?",
    "choices": [
     "[H₂A] + ½[HA⁻]",
     "[HA⁻] + 2[A²⁻]",
     "[H⁺] + [HA⁻] + [A²⁻]",
     "2[H₂A] + [HA⁻]",
     "[H₂A] + [HA⁻] + [A²⁻]"
    ],
    "answer": 4,
    "steps": [
     "Follow the acid component A through every protonation state.",
     "Each species contains one A unit, so each concentration enters once."
    ]
   },
   {
    "type": "Calculation",
    "stem": "The formal concentration of a diprotic acid is 0.02000 M. At equilibrium, [H₂A] = 0.01600 M and [HA⁻] = 0.00350 M. Assuming only these species and A²⁻ contain the acid component, calculate [A²⁻].",
    "choices": [
     "0.00400 M",
     "0.00025 M",
     "0.00050 M",
     "0.01950 M",
     "0.00100 M"
    ],
    "answer": 2,
    "steps": [
     "Use C = [H₂A] + [HA⁻] + [A²⁻].",
     "Subtract both known species from 0.02000 M to obtain 0.00050 M."
    ]
   }
  ]
 },
 {
  "unit": 3,
  "title": "Conjugate acid and base strengths",
  "questions": [
   {
    "type": "Concept",
    "stem": "Two monovalent bases are compared in water at the same temperature. Which conjugate acid corresponds to the stronger base?",
    "choices": [
     "The acid with the larger formal concentration",
     "The acid with the larger molar mass",
     "The acid with the smaller Kₐ",
     "The acid with the larger Kₐ",
     "The acid with the lower pKₐ"
    ],
    "answer": 2,
    "steps": [
     "For each conjugate pair, KₐKᵦ = Kw.",
     "At fixed Kw, larger Kᵦ corresponds to smaller Kₐ."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At 25 °C a base has Kᵦ = 4.00 × 10⁻⁶. Use Kw = 1.00 × 10⁻¹⁴. What is the pKₐ of its conjugate acid?",
    "choices": [
     "2.500",
     "5.398",
     "9.398",
     "6.000",
     "8.602"
    ],
    "answer": 4,
    "steps": [
     "Kₐ = Kw/Kᵦ = 2.50 × 10⁻⁹.",
     "pKₐ = −log₁₀(2.50 × 10⁻⁹) = 8.602."
    ]
   }
  ]
 },
 {
  "unit": 3,
  "title": "Square-root approximation and the 5% rule",
  "questions": [
   {
    "type": "Concept",
    "stem": "A preliminary calculation for weak acid HA gives x = [A⁻]. Which comparison tests the approximation that [HA] can be replaced by its formal concentration C?",
    "choices": [
     "Compare Kₐ alone with 0.05 M.",
     "Compare x/Kₐ with 0.05.",
     "Compare C/x with 0.05.",
     "Compare pH with 5.00.",
     "Compare x/C with 0.05."
    ],
    "answer": 4,
    "steps": [
     "The exact remaining acid concentration is C − x.",
     "The discarded term is x, so its size relative to C is x/C."
    ]
   },
   {
    "type": "Calculation",
    "stem": "For a 0.0400 M monoprotic acid with Kₐ = 1.00 × 10⁻⁶, assume ideality at 25 °C and negligible water ionization. Using h ≈ √(KₐC), find the approximate pH and the estimated percentage ionization.",
    "choices": [
     "6.000 and 0.00250%",
     "4.398 and 0.100%",
     "3.398 and 1.00%",
     "3.699 and 0.500%",
     "3.699 and 5.00%"
    ],
    "answer": 3,
    "steps": [
     "h ≈ √(4.00 × 10⁻⁸) = 2.00 × 10⁻⁴ M.",
     "pH = 3.699. Ionization is 100h/C = 0.500%, consistent with small depletion."
    ]
   }
  ]
 },
 {
  "unit": 3,
  "title": "Quadratic treatment and percent ionization",
  "questions": [
   {
    "type": "Concept",
    "stem": "For a pure weak acid, the square-root estimate gives 20% ionization and [H⁺] near 10⁻³ M at 25 °C. Which ideal-solution model accounts for the important correction?",
    "choices": [
     "Use h = √Kw because water controls the pH.",
     "Use Kₐ = h²/(C − h) and solve for the positive h.",
     "Keep h = √(KₐC) because the acid is weak.",
     "Use Kₐ = h/(C − h) and ignore [A⁻].",
     "Use h = C because all acid dissociates."
    ],
    "answer": 1,
    "steps": [
     "The estimated depletion is much greater than 5%, so [HA] must be written as C − h.",
     "At this acidity Kw/h is tiny compared with h. Charge balance gives [A⁻] ≈ h, leading to the quadratic."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.00400 M monoprotic acid has Kₐ = 0.00100. Ignore water ionization and activities. Find its pH and percentage ionization accounting for acid depletion.",
    "choices": [
     "3.000 and 25.0%",
     "2.806 and 39.0%",
     "2.699 and 50.0%",
     "2.398 and 100%",
     "2.806 and 3.90%"
    ],
    "answer": 1,
    "steps": [
     "Use h² + Kₐh − KₐC = 0.",
     "The positive root is (−0.00100 + √0.0000170)/2 = 0.001562 M.",
     "pH = 2.806 and 100h/C = 39.0%."
    ]
   }
  ]
 },
 {
  "unit": 3,
  "title": "Water autoionization and the monoprotic cubic",
  "questions": [
   {
    "type": "Concept",
    "stem": "An acid-only calculation for a dilute weak acid at 25 °C predicts [H⁺] = 4 × 10⁻⁸ M. Which observation justifies including water autoionization?",
    "choices": [
     "The prediction is below the 10⁻⁷ M hydrogen-ion concentration of neutral water.",
     "The predicted H⁺ concentration exceeds 0.1 M.",
     "The acid must be fully ionized.",
     "The formal acid concentration equals Kw.",
     "Acid depletion is always exactly 5%."
    ],
    "answer": 0,
    "steps": [
     "Dissolved acid supplies A⁻ and charge balance requires [H⁺] = [A⁻] + [OH⁻].",
     "The acid-only prediction would put an acid solution on the alkaline side of neutrality. Include Kw and solve the balances together."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At 25 °C, a pure acid has C = 2.00 × 10⁻⁷ M, Kₐ = 2.00 × 10⁻⁸ and Kw = 1.00 × 10⁻¹⁴. Assuming ideal behavior, use the positive root of h³ + Kₐh² − (KₐC + Kw)h − KₐKw = 0 for h = [H⁺]. What is the pH?",
    "choices": [
     "7.000",
     "7.199",
     "6.699",
     "6.936",
     "7.936"
    ],
    "answer": 3,
    "steps": [
     "Substitution gives h³ + (2.00 × 10⁻⁸)h² − (1.40 × 10⁻¹⁴)h − 2.00 × 10⁻²² = 0.",
     "The positive root is 1.15806 × 10⁻⁷ M. Negative roots cannot represent concentrations.",
     "pH = −log₁₀h = 6.936."
    ]
   }
  ]
 },
 {
  "unit": 3,
  "title": "Coupled dissociations of a diprotic acid",
  "questions": [
   {
    "type": "Concept",
    "stem": "For pure H₂A with appreciable dissociation in both stages, which charge balance applies when water autoionization can be neglected?",
    "choices": [
     "[H⁺] = 2[HA⁻] + [A²⁻]",
     "[H⁺] = [H₂A] + [HA⁻]",
     "[H⁺] = [HA⁻] + [A²⁻]",
     "[H⁺] = [HA⁻] + 2[A²⁻]",
     "[H⁺] = [H₂A] + [A²⁻]"
    ],
    "answer": 3,
    "steps": [
     "HA⁻ carries one negative charge and A²⁻ carries two.",
     "H⁺ balances both contributions. Undissociated H₂A carries no net charge."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A pure diprotic acid has C = 0.0150 M, K₁ = 2.00 × 10⁻³ and K₂ = 1.00 × 10⁻⁴. Ignore water ionization and activities. Using h³ + K₁h² + (K₁K₂ − CK₁)h − 2CK₁K₂ = 0 and [A²⁻] = CK₁K₂/(h² + K₁h + K₁K₂), find pH and [A²⁻].",
    "choices": [
     "2.331 and 9.59 × 10⁻⁵ M",
     "2.331 and 4.66 × 10⁻³ M",
     "2.331 and 1.50 × 10⁻² M",
     "4.018 and 4.66 × 10⁻³ M",
     "2.000 and 1.00 × 10⁻⁴ M"
    ],
    "answer": 0,
    "steps": [
     "Substitute the constants to obtain h³ + 0.00200h² − 2.98 × 10⁻⁵h − 6.00 × 10⁻⁹ = 0.",
     "The positive root is 0.00466448 M, giving pH 2.331.",
     "Use this h in the distribution equation to obtain [A²⁻] = 9.59 × 10⁻⁵ M."
    ]
   }
  ]
 },
 {
  "unit": 3,
  "title": "Recovering Kₐ from measured pH",
  "questions": [
   {
    "type": "Concept",
    "stem": "A pure monoprotic acid solution has known formal concentration C and measured pH, with ideal behavior and negligible water ionization. How can the measured pH be used to determine Kₐ?",
    "choices": [
     "Use C²/(C − h).",
     "Use h = 10⁻ᵖᴴ and calculate h²/(C − h).",
     "Use h²/C for every degree of ionization.",
     "Set Kₐ equal to 1/h.",
     "Set Kₐ equal to pH/C."
    ],
    "answer": 1,
    "steps": [
     "The pH determines h. The stated charge balance gives [A⁻] ≈ h.",
     "Mass balance gives [HA] = C − h. Substitute both equilibrium concentrations into Kₐ."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.01200 M solution of pure monoprotic HA has pH 3.000. Neglect water autoionization and activities, and retain acid depletion. Determine Kₐ.",
    "choices": [
     "8.33 × 10⁻⁵",
     "9.09 × 10⁻⁴",
     "1.10 × 10⁻⁵",
     "9.09 × 10⁻⁵",
     "1.00 × 10⁻³"
    ],
    "answer": 3,
    "steps": [
     "The pH gives h = 0.00100 M and [A⁻] ≈ h.",
     "[HA] = 0.01200 − 0.00100 = 0.01100 M.",
     "Kₐ = (0.00100)²/0.01100 = 9.09 × 10⁻⁵."
    ]
   }
  ]
 },
 {
  "unit": 4,
  "title": "Primary standards and titrant standardization",
  "questions": [
   {
    "type": "Concept",
    "stem": "A laboratory will weigh a solid directly to standardize an acid. Which property best supports an accurate mole count?",
    "choices": [
     "A stable, well-defined composition and high purity",
     "A high moisture uptake after drying",
     "An unknown fraction of crystal water",
     "A concentration that varies with storage",
     "Rapid reaction with air during weighing"
    ],
    "answer": 0,
    "steps": [
     "Calculate amount from measured mass divided by molar mass.",
     "This conversion requires a known chemical composition and purity that persists during weighing."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Pure Na₂CO₃ (105.99 g mol⁻¹, 0.1060 g) consumes 20.00 mL HCl at complete neutralization. Then 12.00 mL of this acid neutralizes 15.00 mL NaOH. Find the NaOH molarity.",
    "choices": [
     "0.08001 M",
     "0.04000 M",
     "0.1250 M",
     "0.1000 M",
     "0.1600 M"
    ],
    "answer": 0,
    "steps": [
     "The carbonate amount is 0.1060/105.99 = 1.00009 mmol. Each carbonate consumes two H⁺.",
     "HCl molarity = 2(1.00009 mmol)/20.00 mL = 0.100009 M.",
     "The 1:1 reaction with NaOH gives 0.100009 × 12.00/15.00 = 0.08001 M."
    ]
   }
  ]
 },
 {
  "unit": 4,
  "title": "Equivalence, observed endpoints and titrant amounts",
  "questions": [
   {
    "type": "Concept",
    "stem": "An indicator first changes color slightly after the calculated stoichiometric volume. What does the color change identify?",
    "choices": [
     "The exact equivalence volume by definition",
     "The observed endpoint",
     "The half-equivalence point",
     "The point at which titrant concentration doubles",
     "The initial buffer pH"
    ],
    "answer": 1,
    "steps": [
     "The reaction equation fixes the amounts required for equivalence.",
     "An indicator signals an endpoint. Its transition can occur slightly before or after equivalence."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.02500 M EDTA solution reaches its color endpoint at 12.10 mL. Independent measurements place equivalence at 12.00 mL. How many extra micromoles of EDTA were delivered?",
    "choices": [
     "2.5 µmol",
     "0.0025 µmol",
     "0.25 µmol",
     "302.5 µmol",
     "25 µmol"
    ],
    "answer": 0,
    "steps": [
     "Subtract volumes to find the 0.10 mL excess.",
     "Multiply 0.02500 mmol mL⁻¹ by 0.10 mL, then multiply by 1000 µmol mmol⁻¹."
    ]
   }
  ]
 },
 {
  "unit": 4,
  "title": "Back-titration and carbonate purity",
  "questions": [
   {
    "type": "Concept",
    "stem": "An impure chalk sample reacts with a measured excess of HCl. After heating to remove CO₂, the remaining acid is titrated with base. Which difference measures acid consumed by chalk?",
    "choices": [
     "Initial HCl concentration minus base concentration",
     "Initial HCl volume minus chalk mass",
     "Initial HCl moles minus residual HCl moles",
     "Base moles minus initial HCl moles",
     "Initial HCl moles plus base moles"
    ],
    "answer": 2,
    "steps": [
     "The added acid partitions between reaction with chalk and acid left in solution.",
     "The base quantifies the residual acid by 1:1 neutralization."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.2500 g chalk specimen receives 6.000 mmol HCl. After removing CO₂, residual acid consumes 20.00 mL of 0.1000 M NaOH. Only CaCO₃ consumes acid. Find mass percent CaCO₃ (100.09 g mol⁻¹).",
    "choices": [
     "96.09%",
     "60.05%",
     "40.04%",
     "20.02%",
     "80.07%"
    ],
    "answer": 4,
    "steps": [
     "Residual acid = 20.00 × 0.1000 = 2.000 mmol. Chalk consumed 4.000 mmol H⁺.",
     "CaCO₃ + 2H⁺ → Ca²⁺ + CO₂ + H₂O, giving 2.000 mmol CaCO₃.",
     "Mass = 0.20018 g. Divide by 0.2500 g and multiply by 100."
    ]
   }
  ]
 },
 {
  "unit": 4,
  "title": "Kjeldahl nitrogen and protein estimates",
  "questions": [
   {
    "type": "Concept",
    "stem": "In a Kjeldahl analysis, ammonia is distilled into a measured excess of acid. Which relationship connects trapped NH₃ to sample nitrogen?",
    "choices": [
     "Each mole of NH₃ consumes three moles of H⁺",
     "The acid remaining equals nitrogen recovered",
     "One mole of trapped NH₃ represents one mole of recovered N atoms",
     "Nitrogen mass equals NH₃ mass",
     "Two moles of NH₃ represent one mole of N atoms"
    ],
    "answer": 2,
    "steps": [
     "Each NH₃ molecule contains one N atom.",
     "Each NH₃ accepts one proton. The acid consumed therefore gives the amount of recovered nitrogen."
    ]
   },
   {
    "type": "Calculation",
    "stem": "NH₃ from 0.5000 g of a seed meal consumes 0.8000 mmol HCl after correction for residual acid. Assume quantitative recovery. Estimate protein by multiplying nitrogen mass by 6.25. Use M(N) = 14.01 g mol⁻¹.",
    "choices": [
     "17.0%",
     "1.40%",
     "2.24%",
     "28.0%",
     "14.0%"
    ],
    "answer": 4,
    "steps": [
     "Recovered N = 0.8000 mmol × 14.01 mg mmol⁻¹ = 11.208 mg.",
     "Estimated protein = 11.208 × 6.25 = 70.05 mg.",
     "Divide by 500.0 mg and multiply by 100 to obtain 14.0%."
    ]
   }
  ]
 },
 {
  "unit": 4,
  "title": "Carbonate mixtures and two endpoints",
  "questions": [
   {
    "type": "Concept",
    "stem": "A carbonate–bicarbonate mixture is titrated with strong acid. At the first endpoint, what change accounts for the acid consumed?",
    "choices": [
     "All inorganic carbon has become CO₂",
     "Initial carbonate has become bicarbonate",
     "Both anions have accepted two protons",
     "Carbonate has been reduced to elemental carbon",
     "Initial bicarbonate has become carbonate"
    ],
    "answer": 1,
    "steps": [
     "Each CO₃²⁻ accepts one H⁺ in the first stage.",
     "The second stage protonates bicarbonate present initially and bicarbonate generated in the first stage."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Separate 20.00 mL aliquots containing only Na₂CO₃ and NaHCO₃ need 6.00 mL of 0.1000 M HCl to the first endpoint and 17.00 mL from the start to complete neutralization. Find the initial NaHCO₃ concentration.",
    "choices": [
     "0.0550 M",
     "0.0850 M",
     "0.0425 M",
     "0.0300 M",
     "0.0250 M"
    ],
    "answer": 4,
    "steps": [
     "First endpoint measures 0.600 mmol initial carbonate.",
     "Total acid = 1.700 mmol = 2(0.600) + n(initial bicarbonate).",
     "Initial bicarbonate = 0.500 mmol in 20.00 mL, giving 0.0250 M."
    ]
   }
  ]
 },
 {
  "unit": 4,
  "title": "Carbonate contamination of alkali",
  "questions": [
   {
    "type": "Concept",
    "stem": "A stored alkaline titrant contains OH⁻ and CO₃²⁻. Why does its acid-neutralizing capacity depend on the selected endpoint?",
    "choices": [
     "Carbonate can accept one or two protons depending on final pH",
     "The acid changes its formal concentration between endpoints",
     "Hydroxide accepts two protons at low pH",
     "Carbonate is always unreactive",
     "Each hydroxide can release a proton"
    ],
    "answer": 0,
    "steps": [
     "Hydroxide consumes one H⁺ per ion.",
     "Carbonate consumes one H⁺ to reach bicarbonate and another to reach carbonic acid."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A base contains 0.0720 M OH⁻ and 0.00400 M CO₃²⁻. How many mmol of H⁺ can 10.00 mL consume if carbonate is converted completely to carbonic acid?",
    "choices": [
     "1.52 mmol",
     "0.680 mmol",
     "0.720 mmol",
     "0.760 mmol",
     "0.800 mmol"
    ],
    "answer": 4,
    "steps": [
     "Effective acid capacity = 0.0720 + 2(0.00400) = 0.0800 mol L⁻¹.",
     "Multiply by 10.00 mL to obtain 0.800 mmol."
    ]
   }
  ]
 },
 {
  "unit": 5,
  "title": "Strong acid–base titration regions",
  "questions": [
   {
    "type": "Concept",
    "stem": "For an ideal HCl–NaOH titration at 25 °C, which sequence controls pH before, at and after equivalence?",
    "choices": [
     "Salt hydrolysis at all three stages",
     "Excess OH⁻, water, excess H⁺",
     "Excess H⁺, water autoionization, excess OH⁻",
     "Buffer, salt hydrolysis, buffer",
     "Undissociated HCl, buffer, undissociated NaOH"
    ],
    "answer": 2,
    "steps": [
     "Compare moles of H⁺ and OH⁻ after each addition.",
     "At equal moles the neutral salt has negligible hydrolysis. Beyond equivalence, free OH⁻ controls pH."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At 25 °C, titrate 20.00 mL of 0.05000 M HCl with 0.1000 M NaOH. What are the pH values at 0.00, 9.90, 10.00 and 10.10 mL added? Assume ideal solutions, additive volumes and pK𝑤 = 14.000.",
    "choices": [
     "1.000, 3.476, 7.000, 10.521",
     "1.301, 10.524, 7.000, 3.479",
     "1.301, 3.476, 7.000, 10.521",
     "1.301, 3.000, 7.000, 11.000",
     "1.301, 3.476, 8.700, 10.521"
    ],
    "answer": 2,
    "steps": [
     "Initially pH = −log₁₀(0.05000) = 1.301.",
     "At 9.90 mL, 0.010 mmol acid remains in 29.90 mL. Its concentration gives pH 3.476.",
     "At 10.00 mL, acid and base amounts match, giving pH 7.000.",
     "At 10.10 mL, 0.010 mmol excess OH⁻ in 30.10 mL gives pOH 3.479 and pH 10.521."
    ]
   }
  ]
 },
 {
  "unit": 5,
  "title": "Buffer ratios and acid or base uptake",
  "questions": [
   {
    "type": "Concept",
    "stem": "A small addition of HCl reaches a buffer containing acetate and acetic acid. Which species directly removes most of the added H⁺?",
    "choices": [
     "Chloride, precipitating acetic acid",
     "Water, yielding only unbuffered hydronium",
     "Acetate, yielding acetic acid",
     "Acetic acid, yielding acetate",
     "Sodium ions, yielding sodium metal"
    ],
    "answer": 2,
    "steps": [
     "Acetate is the proton acceptor of the conjugate pair.",
     "Proton uptake increases the acetic acid amount and decreases the acetate amount."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A buffer initially has 12.0 mmol HA and 12.0 mmol A⁻. Add 4.00 mmol HCl. Given pKₐ = 4.500, estimate pH using the buffer approximation.",
    "choices": [
     "3.898",
     "4.801",
     "4.500",
     "4.324",
     "4.199"
    ],
    "answer": 4,
    "steps": [
     "The added acid converts 4.00 mmol A⁻ to HA, leaving 8.00 mmol A⁻ and 16.0 mmol HA.",
     "Use pH = pKₐ + log₁₀(n(A⁻)/n(HA)) = 4.500 + log₁₀(0.500)."
    ]
   }
  ]
 },
 {
  "unit": 5,
  "title": "Buffer exhaustion",
  "questions": [
   {
    "type": "Concept",
    "stem": "A buffer contains HA and A⁻. Addition of NaOH consumes all HA and leaves appreciable strong base in excess. Which calculation gives the dominant contribution to pH?",
    "choices": [
     "Use the original NaOH molarity without dilution",
     "Use half the sum of two pKₐ values",
     "Calculate residual hydroxide concentration using total volume",
     "Use the initial acid-to-base ratio",
     "Use pH = pKₐ"
    ],
    "answer": 2,
    "steps": [
     "Neutralize HA mole for mole with OH⁻.",
     "The remaining strong base sets [OH⁻] when hydrolysis of A⁻ makes a negligible contribution."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A buffer with 8.00 mmol HA and 5.00 mmol A⁻ receives 10.00 mmol NaOH. Final volume is 100.0 mL. At 25 °C use pK𝑤 = 14.000 and neglect A⁻ hydrolysis. What is the final pH?",
    "choices": [
     "11.699",
     "13.000",
     "12.301",
     "1.699",
     "7.000"
    ],
    "answer": 2,
    "steps": [
     "Remaining hydroxide = 10.00 − 8.00 = 2.00 mmol.",
     "[OH⁻] = 2.00/100.0 = 0.0200 M. Its pOH is 1.699, giving pH 12.301."
    ]
   }
  ]
 },
 {
  "unit": 5,
  "title": "Weak-acid equivalence and hydrolysis",
  "questions": [
   {
    "type": "Concept",
    "stem": "Which equilibrium determines pH at equivalence when NaOH titrates a weak monoprotic acid HA?",
    "choices": [
     "Na⁺ + H₂O ⇌ NaOH(s) + H⁺",
     "A⁻ + H₂O ⇌ HA + H⁺",
     "NaOH remains in stoichiometric excess",
     "A⁻ + H₂O ⇌ HA + OH⁻",
     "HA + OH⁻ ⇌ H₂A⁺"
    ],
    "answer": 3,
    "steps": [
     "At stoichiometric equivalence, essentially all HA has been converted into its conjugate base.",
     "A⁻ accepts a proton from water and produces OH⁻."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Titrate 30.00 mL of 0.04000 M HA with 30.00 mL of 0.04000 M NaOH. At 25 °C Kₐ = 2.00 × 10⁻⁵ and K𝑤 = 1.00 × 10⁻¹⁴. Use ideal concentrations and small hydrolysis. Find the pH.",
    "choices": [
     "7.000",
     "4.699",
     "8.500",
     "5.500",
     "8.651"
    ],
    "answer": 2,
    "steps": [
     "Equal moles leave 1.200 mmol A⁻ in 60.00 mL, or 0.02000 M.",
     "Kᵦ = K𝑤/Kₐ = 5.00 × 10⁻¹⁰. Thus [OH⁻] ≈ √(KᵦC) = 3.162 × 10⁻⁶ M.",
     "pOH = 5.500, so pH = 8.500."
    ]
   }
  ]
 },
 {
  "unit": 5,
  "title": "Weak-base titration before equivalence",
  "questions": [
   {
    "type": "Concept",
    "stem": "When HCl is added to excess NH₃, which ratio belongs in pH = pKₐ(NH₄⁺) + log₁₀(ratio)?",
    "choices": [
     "Remaining NH₃ / formed NH₄⁺",
     "Initial NH₃ / initial HCl",
     "Formed NH₄⁺ / remaining NH₃",
     "Remaining chloride / initial NH₃",
     "Added HCl / total solution volume"
    ],
    "answer": 0,
    "steps": [
     "First complete the strong-acid reaction NH₃ + H⁺ → NH₄⁺.",
     "In this buffer, NH₃ is the base and NH₄⁺ is its conjugate acid."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A sample with 3.00 mmol NH₃ receives 1.00 mmol HCl. Estimate the pH given pKₐ(NH₄⁺) = 9.250 and ideal buffer behavior.",
    "choices": [
     "8.949",
     "9.551",
     "4.449",
     "9.727",
     "9.250"
    ],
    "answer": 1,
    "steps": [
     "HCl converts 1.00 mmol NH₃ to NH₄⁺. The remaining NH₃ is 2.00 mmol.",
     "pH = 9.250 + log₁₀(2.00/1.00) = 9.551."
    ]
   }
  ]
 },
 {
  "unit": 5,
  "title": "Reading titration curves and choosing indicators",
  "questions": [
   {
    "type": "Concept",
    "stem": "A titration curve rises steeply from pH 5.3 to 7.3 around equivalence. Which indicator range lies fully inside that steep region?",
    "choices": [
     "7.4–8.8",
     "5.8–7.1",
     "8.2–9.8",
     "3.2–4.4",
     "4.1–5.7"
    ],
    "answer": 1,
    "steps": [
     "Identify the near-vertical interval that corresponds to a small volume change.",
     "Both ends of 5.8–7.1 fall inside 5.3–7.3, so the color transition occurs close to equivalence."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A weak monoprotic acid sample (20.00 mL) is titrated with 0.08000 M NaOH. The curve has its equivalence inflection at 25.00 mL and pH 5.100 at 12.50 mL. With ideal buffer behavior, find initial acid molarity and Kₐ.",
    "choices": [
     "0.1000 M and 1.26 × 10⁵",
     "0.05000 M and 3.97 × 10⁻⁶",
     "0.08000 M and 5.10 × 10⁻⁵",
     "0.1000 M and 7.94 × 10⁻⁶",
     "0.06400 M and 7.94 × 10⁻⁶"
    ],
    "answer": 3,
    "steps": [
     "At equivalence n(HA) = 0.08000 × 25.00 = 2.000 mmol.",
     "Initial molarity = 2.000/20.00 = 0.1000 M.",
     "At half-equivalence pH ≈ pKₐ, so Kₐ = 10⁻⁵·¹⁰⁰ = 7.94 × 10⁻⁶."
    ]
   }
  ]
 },
 {
  "unit": 6,
  "title": "Amphiprotic salts and first equivalence",
  "questions": [
   {
    "type": "Concept",
    "stem": "In a titration of H₂A by NaOH, HA⁻ predominates at the first equivalence point when the acid steps are well separated. Which pair of reactions explains its amphiprotic behavior?",
    "choices": [
     "It forms a strong acid upon dilution",
     "It can only gain H⁺",
     "It can gain two electrons or lose two electrons",
     "It can only lose H⁺",
     "It can gain H⁺ to form H₂A or lose H⁺ to form A²⁻"
    ],
    "answer": 4,
    "steps": [
     "HA⁻ lies between H₂A and A²⁻ in the protonation sequence.",
     "The first equilibrium allows proton uptake and the second allows proton donation. Under the usual midpoint approximation pH ≈ (pKₐ₁ + pKₐ₂)/2."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.00500 M solution of NaHA has Kₐ₁ = 1.00 × 10⁻³ and Kₐ₂ = 1.00 × 10⁻⁸. At 25 °C use K𝑤 = 1.00 × 10⁻¹⁴ and the refined amphiprotic approximation h² ≈ (Kₐ₂C + K𝑤)/(1 + C/Kₐ₁), with h = [H⁺]. Find pH.",
    "choices": [
     "5.500",
     "6.000",
     "5.540",
     "5.150",
     "4.960"
    ],
    "answer": 2,
    "steps": [
     "Numerator = (10⁻⁸)(0.00500) + 10⁻¹⁴ = 5.001 × 10⁻¹¹.",
     "Denominator = 1 + 0.00500/0.00100 = 6.00. Take the square root to obtain h ≈ 2.887 × 10⁻⁶ M.",
     "pH = −log₁₀ h = 5.540."
    ]
   }
  ]
 },
 {
  "unit": 6,
  "title": "Successive equivalence volumes and resolution",
  "questions": [
   {
    "type": "Concept",
    "stem": "Two proton losses from a diprotic acid occur over nearly the same pH range. How does this affect the titration curve?",
    "choices": [
     "Dilution automatically separates the inflections",
     "Each acid molecule consumes one OH⁻ in total",
     "The second equivalence volume becomes half the first",
     "The two neutralization regions overlap, obscuring separate inflections",
     "The second proton can never react"
    ],
    "answer": 3,
    "steps": [
     "Both equilibria contribute within the same volume region.",
     "The titration still consumes two equivalents per acid molecule on complete neutralization, even if separate steps are difficult to see."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Titrate 15.00 mL of 0.06000 M H₂A with 0.07500 M NaOH. What cumulative volumes correspond to first and second stoichiometric equivalence?",
    "choices": [
     "12.00 and 24.00 mL",
     "6.000 and 12.00 mL",
     "24.00 and 48.00 mL",
     "15.00 and 30.00 mL",
     "12.00 and 18.00 mL"
    ],
    "answer": 0,
    "steps": [
     "Initial acid = 0.9000 mmol.",
     "Removal of one proton requires 0.9000 mmol OH⁻, giving 12.00 mL.",
     "Removal of both requires 1.800 mmol OH⁻, giving 24.00 mL from the start."
    ]
   }
  ]
 },
 {
  "unit": 6,
  "title": "Species fractions and predominant forms",
  "questions": [
   {
    "type": "Concept",
    "stem": "For a diprotic acid with pKₐ₁ = 3.0 and pKₐ₂ = 8.0, which species predominates at pH 6.0?",
    "choices": [
     "HA⁻",
     "All charge states in equal amounts",
     "H₂A and A²⁻ in equal dominant amounts",
     "H₂A",
     "A²⁻"
    ],
    "answer": 0,
    "steps": [
     "Above pKₐ₁ the first proton is mostly lost.",
     "Below pKₐ₂ the second proton is mostly retained. HA⁻ therefore dominates."
    ]
   },
   {
    "type": "Calculation",
    "stem": "For a diprotic acid with pKₐ₁ = 3.00 and pKₐ₂ = 6.00, estimate the percentage present as A²⁻ at pH 5.00. Assume concentrations approximate activities.",
    "choices": [
     "90.1%",
     "10.0%",
     "9.01%",
     "0.901%",
     "50.0%"
    ],
    "answer": 2,
    "steps": [
     "Normalize [HA⁻] to 1. At pH 5.00, [H₂A]/[HA⁻] = 10⁻² and [A²⁻]/[HA⁻] = 10⁻¹.",
     "Total relative amount = 0.01 + 1 + 0.1 = 1.11.",
     "Fraction of A²⁻ = 0.1/1.11 = 0.09009, or 9.01%."
    ]
   }
  ]
 },
 {
  "unit": 6,
  "title": "Buffers between successive equivalence points",
  "questions": [
   {
    "type": "Concept",
    "stem": "During titration of a diprotic acid with well-separated steps, which pair buffers the solution between its first and second equivalence volumes?",
    "choices": [
     "H₂A and HA⁻",
     "HA⁻ and A²⁻",
     "H₂A and OH⁻",
     "A²⁻ and Na⁺",
     "H₃O⁺ and H₂A"
    ],
    "answer": 1,
    "steps": [
     "At the first equivalence point most acid is HA⁻.",
     "Further OH⁻ converts part of HA⁻ to A²⁻, producing the second conjugate pair."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Start with 2.00 mmol H₂A and add 3.50 mmol NaOH. Its well-separated pKₐ values are 2.50 and 7.50. Neglect activity effects. What is the buffer pH?",
    "choices": [
     "7.98",
     "7.02",
     "2.98",
     "5.00",
     "7.50"
    ],
    "answer": 0,
    "steps": [
     "The first 2.00 mmol OH⁻ convert H₂A to HA⁻.",
     "The remaining 1.50 mmol OH⁻ produce 1.50 mmol A²⁻, leaving 0.50 mmol HA⁻.",
     "pH = 7.50 + log₁₀(1.50/0.50) = 7.98."
    ]
   }
  ]
 },
 {
  "unit": 6,
  "title": "Glycine and the isoelectric point",
  "questions": [
   {
    "type": "Concept",
    "stem": "At the isoelectric pH of glycine, which statement describes its distribution among the cation, zwitterion and anion?",
    "choices": [
     "The zwitterion predominates and the cation and anion have equal concentrations",
     "All molecules are uncharged at every atom",
     "All three forms have equal concentrations",
     "The zwitterion carries two positive charges",
     "The cation is absent and the anion predominates"
    ],
    "answer": 0,
    "steps": [
     "The zwitterion has a protonated amino group and a negatively charged carboxylate, giving zero net charge.",
     "Zero average charge requires the smaller populations of singly charged cations and anions to balance."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A glycine solution in a specified medium has pKₐ₁ = 2.36 and pKₐ₂ = 9.64. Assuming ideal behavior, calculate its isoelectric pH.",
    "choices": [
     "7.28",
     "12.00",
     "4.82",
     "6.00",
     "3.64"
    ],
    "answer": 3,
    "steps": [
     "The two dissociations bracket the zwitterion. At the isoelectric point, [cation] = [anion].",
     "Multiplying the two equilibrium expressions then gives [H⁺]² = Kₐ₁Kₐ₂.",
     "pI = (2.36 + 9.64)/2 = 6.00."
    ]
   }
  ]
 },
 {
  "unit": 7,
  "title": "EDTA stoichiometry and water hardness",
  "questions": [
   {
    "type": "Concept",
    "stem": "A water sample contains Ca²⁺ and Mg²⁺. When an EDTA titration reports hardness as mg L⁻¹ CaCO₃, what does that figure represent?",
    "choices": [
     "The mass of actual suspended limestone only",
     "The mass of all carbonate ions",
     "The equivalent CaCO₃ mass corresponding to the combined metal amount per litre",
     "The concentration of calcium alone",
     "Twice the molar concentration of EDTA in the burette"
    ],
    "answer": 2,
    "steps": [
     "Ca²⁺ and Mg²⁺ each form a 1:1 complex with EDTA.",
     "Convert the measured metal amount to the mass of the same molar amount of CaCO₃ per litre."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 100.0 mL water sample uses 12.40 mL of 0.01500 M EDTA for its Ca²⁺ and Mg²⁺. Only those ions react. Find hardness as mg L⁻¹ CaCO₃ using M(CaCO₃) = 100.09 g mol⁻¹.",
    "choices": [
     "186.2 mg L⁻¹",
     "18.62 mg L⁻¹",
     "1.862 mg L⁻¹",
     "372.3 mg L⁻¹",
     "93.08 mg L⁻¹"
    ],
    "answer": 0,
    "steps": [
     "EDTA = 12.40 × 0.01500 = 0.1860 mmol, equal to the combined metal amount.",
     "Equivalent CaCO₃ mass = 0.1860 × 100.09 = 18.62 mg in 0.1000 L.",
     "Divide by sample volume in litres to obtain 186.2 mg L⁻¹."
    ]
   }
  ]
 },
 {
  "unit": 7,
  "title": "EDTA protonation and conditional formation",
  "questions": [
   {
    "type": "Concept",
    "stem": "Two buffers give different fractions α of free EDTA as Y⁴⁻. For a soluble metal with negligible competing reactions, which buffer favors sharper equivalence behavior?",
    "choices": [
     "The buffer giving the larger α, because K′ = αK increases",
     "The buffer with the smallest intrinsic formation constant",
     "The buffer giving the smaller α, because less free Y⁴⁻ is needed",
     "Whichever buffer has fewer metal ions per EDTA molecule",
     "Either buffer because every protonated form binds identically"
    ],
    "answer": 0,
    "steps": [
     "Only a fraction of uncomplexed EDTA is fully deprotonated.",
     "A larger fraction gives a larger conditional formation constant and more complete binding near equivalence."
    ]
   },
   {
    "type": "Calculation",
    "stem": "For M²⁺ + Y⁴⁻ ⇌ MY²⁻, K𝑓 = 4.00 × 10¹¹. At the chosen pH, 0.250% of total free EDTA is Y⁴⁻. With no competing metal reactions, find K𝑓′.",
    "choices": [
     "1.00 × 10⁹",
     "1.60 × 10¹⁴",
     "4.00 × 10⁹",
     "1.00 × 10¹¹",
     "1.00 × 10⁷"
    ],
    "answer": 0,
    "steps": [
     "Write α = 0.250/100 = 0.00250.",
     "K𝑓′ = αK𝑓 = 0.00250 × 4.00 × 10¹¹ = 1.00 × 10⁹."
    ]
   }
  ]
 },
 {
  "unit": 7,
  "title": "Free metal in excess EDTA",
  "questions": [
   {
    "type": "Concept",
    "stem": "After complexing a metal with excess EDTA at fixed pH, which denominator belongs in K𝑓′ = [MY]/(denominator)?",
    "choices": [
     "Total metal × total added EDTA",
     "[MY] × [Y⁴⁻]",
     "[Free metal] × [MY]",
     "Total added metal × [Y⁴⁻]",
     "[Free metal] × total concentration of uncomplexed EDTA"
    ],
    "answer": 4,
    "steps": [
     "The conditional constant incorporates the ligand protonation fractions at the selected pH.",
     "Use free metal and the sum of all uncomplexed EDTA protonation states."
    ]
   },
   {
    "type": "Calculation",
    "stem": "After mixing, formal concentrations are 0.00800 M M²⁺ and 0.01200 M EDTA. K𝑓′ = 5.00 × 10⁷ at the maintained pH. Assume nearly complete 1:1 binding. Estimate free [M²⁺].",
    "choices": [
     "0.00400 M",
     "1.60 × 10⁻¹⁰ M",
     "1.33 × 10⁻⁸ M",
     "4.00 × 10⁻⁸ M",
     "2.00 × 10⁻⁸ M"
    ],
    "answer": 3,
    "steps": [
     "Bound metal ≈ 0.00800 M. Excess unbound EDTA ≈ 0.01200 − 0.00800 = 0.00400 M.",
     "[M²⁺] ≈ 0.00800/(5.00 × 10⁷ × 0.00400) = 4.00 × 10⁻⁸ M."
    ]
   }
  ]
 },
 {
  "unit": 7,
  "title": "Masking and selective EDTA determinations",
  "questions": [
   {
    "type": "Concept",
    "stem": "A metal mixture contains analyte X and interferent Z. A selective masking agent binds Z strongly while leaving X available. What change should follow in the EDTA titration?",
    "choices": [
     "The EDTA concentration is halved",
     "EDTA primarily measures X",
     "The analyte concentration increases",
     "EDTA now reacts twice with each X",
     "The masked Z consumes all EDTA first"
    ],
    "answer": 1,
    "steps": [
     "The mask reduces free Z enough to suppress its reaction with EDTA.",
     "The endpoint then reflects titratable X under the selected pH and masking conditions."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Equal aliquots of a mixture of X and Z require 20.00 mL of 0.01000 M EDTA when both metals react, and 13.00 mL when Z is completely masked. Both metals complex EDTA 1:1. How much Z is in one aliquot?",
    "choices": [
     "0.0350 mmol",
     "0.0700 mmol",
     "0.3300 mmol",
     "0.2000 mmol",
     "0.1300 mmol"
    ],
    "answer": 1,
    "steps": [
     "The difference, 7.00 mL EDTA, corresponds to Z in one aliquot.",
     "7.00 mL × 0.01000 mmol mL⁻¹ = 0.0700 mmol."
    ]
   }
  ]
 },
 {
  "unit": 7,
  "title": "Ion products and the onset of precipitation",
  "questions": [
   {
    "type": "Concept",
    "stem": "Before solids form, an analyst compares Q = [Ag⁺][Cl⁻] with Kₛₚ for AgCl under ideal conditions. Which comparison predicts a thermodynamic drive toward precipitation?",
    "choices": [
     "[Ag⁺] < [Cl⁻] irrespective of Q",
     "Q = 0",
     "[Cl⁻] = 1 M irrespective of Q",
     "Q < Kₛₚ",
     "Q > Kₛₚ"
    ],
    "answer": 4,
    "steps": [
     "Dissolved ions are supersaturated when the ion product exceeds Kₛₚ.",
     "Formation of AgCl(s) lowers both free-ion concentrations and brings Q toward Kₛₚ."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Mix equal volumes of 4.00 × 10⁻⁵ M AgNO₃ and 8.00 × 10⁻⁵ M NaCl. Before precipitation, what are Q and the predicted outcome? Use Kₛₚ = 1.80 × 10⁻¹⁰ and ideal concentrations.",
    "choices": [
     "3.20 × 10⁻⁹, precipitation favored",
     "8.00 × 10⁻¹⁰, precipitation favored",
     "8.00 × 10⁻¹¹, undersaturated",
     "8.00 × 10⁻¹⁰, undersaturated",
     "1.80 × 10⁻¹⁰, already saturated"
    ],
    "answer": 1,
    "steps": [
     "Mixing equal volumes halves both concentrations.",
     "Q = (2.00 × 10⁻⁵)(4.00 × 10⁻⁵) = 8.00 × 10⁻¹⁰.",
     "Q exceeds Kₛₚ, so AgCl precipitation is favored."
    ]
   }
  ]
 },
 {
  "unit": 7,
  "title": "Silver activity and precipitation titration regions",
  "questions": [
   {
    "type": "Concept",
    "stem": "A chloride sample is titrated with AgNO₃ and solid AgCl is present near equivalence. Which approach gives pAg = −log₁₀(a of Ag⁺) on each side, assuming ideal behavior?",
    "choices": [
     "Set [Ag⁺] = √Kₛₚ for the entire titration.",
     "Before equivalence use excess Ag⁺. After equivalence use excess Cl⁻.",
     "Before equivalence use excess Cl⁻ and Kₛₚ. After equivalence use excess Ag⁺.",
     "Use the original Cl⁻ concentration on both sides.",
     "Use total Ag added on both sides."
    ],
    "answer": 2,
    "steps": [
     "Before equivalence, free Ag⁺ is constrained by the chloride left after precipitation.",
     "Beyond equivalence, stoichiometric excess Ag⁺ controls its activity when dissolution is negligible."
    ]
   },
   {
    "type": "Calculation",
    "stem": "Titrate 20.00 mL of 0.1000 M chloride with 0.1000 M AgNO₃. At 19.00 mL and 21.00 mL titrant added, find the respective pAg values. Use Kₛₚ = 1.80 × 10⁻¹⁰, ideal concentrations, additive volumes and negligible dissolution relative to the excess ion.",
    "choices": [
     "2.591 and 2.613",
     "4.872 and 4.872",
     "7.154 and 2.301",
     "7.154 and 2.613",
     "2.591 and 7.132"
    ],
    "answer": 3,
    "steps": [
     "Before equivalence, 0.100 mmol excess chloride remains in 39.00 mL. [Cl⁻] = 0.002564 M.",
     "[Ag⁺] = Kₛₚ/[Cl⁻] = 7.02 × 10⁻⁸ M, giving pAg = 7.154.",
     "After equivalence, excess Ag⁺ = 0.100 mmol in 41.00 mL, or 0.002439 M. This gives pAg = 2.613."
    ]
   }
  ]
 },
 {
  "unit": 8,
  "title": "Anode, cathode and electron balance",
  "questions": [
   {
    "type": "Concept",
    "stem": "A galvanic cell consumes zinc metal while copper plates onto a second electrode. Which description fits these changes?",
    "choices": [
     "Zinc is the cathode and receives electrons from copper.",
     "Copper is the anode and releases copper ions.",
     "Electrons pass through the salt bridge from zinc to copper.",
     "Zinc is the anode and sends electrons through the wire to copper.",
     "Both electrodes undergo oxidation as the cell discharges."
    ],
    "answer": 3,
    "steps": [
     "Zinc atoms lose electrons as Zn²⁺ enters solution. Oxidation identifies the anode.",
     "Copper ions gain electrons at the cathode. The wire carries electrons from zinc to copper."
    ]
   },
   {
    "type": "Calculation",
    "stem": "An anode undergoes Al(s) → Al³⁺ + 3e⁻. How many millimoles of electrons are delivered when 0.540 mmol of aluminum dissolves?",
    "choices": [
     "0.180 mmol",
     "0.540 mmol",
     "0.810 mmol",
     "3.24 mmol",
     "1.62 mmol"
    ],
    "answer": 4,
    "steps": [
     "Read the coefficient of the electron in the oxidation half-reaction.",
     "Multiply 0.540 mmol Al by 3 mmol electrons per mmol Al to obtain 1.62 mmol."
    ]
   }
  ]
 },
 {
  "unit": 8,
  "title": "Cell notation and standard potential",
  "questions": [
   {
    "type": "Concept",
    "stem": "For the cell as written, Sn(s) | Sn²⁺ || Ag⁺ | Ag(s), which operation gives its potential from tabulated reduction potentials?",
    "choices": [
     "Subtract the silver potential from the tin potential.",
     "Subtract the tin reduction potential from the silver reduction potential.",
     "Double the silver potential and add the tin potential.",
     "Take the arithmetic mean of both potentials.",
     "Multiply the potentials by their half-reaction electron counts."
    ],
    "answer": 1,
    "steps": [
     "The written cell assigns reduction to the right and oxidation to the left.",
     "Use Ecell = Eright − Eleft. Balancing electrons changes reaction coefficients but each electrode potential is intensive."
    ]
   },
   {
    "type": "Calculation",
    "stem": "For Sn(s) | Sn²⁺ || Ag⁺ | Ag(s) at standard activities, E°(Ag⁺/Ag) = +0.800 V and E°(Sn²⁺/Sn) = −0.140 V. What is E°cell for the written direction?",
    "choices": [
     "+0.660 V",
     "−0.660 V",
     "+0.940 V",
     "−0.940 V",
     "+1.740 V"
    ],
    "answer": 2,
    "steps": [
     "Identify silver as the right electrode and tin as the left electrode.",
     "E°cell = 0.800 − (−0.140) = +0.940 V."
    ]
   }
  ]
 },
 {
  "unit": 8,
  "title": "Nernst response and pure-phase activities",
  "questions": [
   {
    "type": "Concept",
    "stem": "A nickel electrode equilibrates with Ni²⁺ in solution. Why does the mass of its pure nickel strip drop out of the Nernst equation while some solid remains?",
    "choices": [
     "The nickel concentration is zero.",
     "The metal has zero standard potential.",
     "Nickel atoms cannot exchange electrons.",
     "Its activity equals the Ni²⁺ concentration.",
     "Pure nickel has unit activity in its standard state."
    ],
    "answer": 4,
    "steps": [
     "Write the reduction Ni²⁺ + 2e⁻ ⇌ Ni(s). The quotient contains a(Ni)/a(Ni²⁺).",
     "For the pure solid a(Ni) = 1, so dissolved nickel-ion activity governs the concentration dependence."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At 25 °C, a cell operates by Zn(s) + Cu²⁺ ⇌ Zn²⁺ + Cu(s), with E° = 1.100 V. Given a(Zn²⁺) = 0.0200 and a(Cu²⁺) = 0.200, use E = E° − (0.05916 V/n) log₁₀Q. What is E?",
    "choices": [
     "1.130 V",
     "1.070 V",
     "1.159 V",
     "1.041 V",
     "0.970 V"
    ],
    "answer": 0,
    "steps": [
     "With pure metals at unit activity, Q = a(Zn²⁺)/a(Cu²⁺) = 0.100.",
     "Two electrons transfer. E = 1.100 − (0.05916/2)log₁₀(0.100) = 1.12958 V."
    ]
   }
  ]
 },
 {
  "unit": 8,
  "title": "Potential, spontaneity and equilibrium",
  "questions": [
   {
    "type": "Concept",
    "stem": "A cell reaction has a positive standard cell potential. What follows for that written reaction at the same temperature?",
    "choices": [
     "ΔG° is positive and K exceeds one.",
     "ΔG° is negative and K is less than one.",
     "ΔG° is negative and K is greater than one.",
     "ΔG° and K must both equal zero.",
     "ΔG° is zero and K equals one."
    ],
    "answer": 2,
    "steps": [
     "Use ΔG° = −nFE°. Because n and F are positive, positive E° gives negative ΔG°.",
     "From ΔG° = −RT ln K, a negative standard Gibbs energy implies K > 1."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A two-electron reaction has E° = +0.17748 V at 25 °C. Use F = 96485 C mol⁻¹, ΔG° = −nFE°, and log₁₀K = nE°/0.05916 V. Which pair fits one mole of reaction?",
    "choices": [
     "+34.25 kJ mol⁻¹ and 1.00 × 10⁶",
     "−17.12 kJ mol⁻¹ and 1.00 × 10³",
     "−34.25 kJ mol⁻¹ and 1.00 × 10⁻⁶",
     "−34.25 kJ mol⁻¹ and 1.00 × 10⁶",
     "−34.25 J mol⁻¹ and 1.00 × 10³"
    ],
    "answer": 3,
    "steps": [
     "Calculate −2(96485)(0.17748)/1000 = −34.25 kJ mol⁻¹.",
     "Calculate log₁₀K = 2(0.17748)/0.05916 = 6, hence K = 10⁶."
    ]
   }
  ]
 },
 {
  "unit": 8,
  "title": "Solubility-controlled electrode potentials",
  "questions": [
   {
    "type": "Concept",
    "stem": "A silver wire contacts excess AgCl(s) in NaCl solution. As chloride activity rises, what happens to the silver reduction potential at fixed temperature?",
    "choices": [
     "It falls because free Ag⁺ activity decreases.",
     "It rises because silver chloride dissolves more extensively at equilibrium.",
     "It stays constant because AgCl is a pure solid.",
     "It rises because chloride appears as a reactant in Ag⁺ reduction.",
     "It falls because the standard potential changes with chloride."
    ],
    "answer": 0,
    "steps": [
     "Ksp = a(Ag⁺)a(Cl⁻), so raising chloride activity lowers the free silver-ion activity.",
     "E = E° + (RT/F) ln a(Ag⁺). Lower silver-ion activity lowers the reduction potential."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A silver wire is equilibrated with excess AgCl(s). Given a(Cl⁻) = 0.0200, Ksp = 1.80 × 10⁻¹⁰, and E = 0.8000 V + (0.05916 V) log₁₀a(Ag⁺), what is E versus SHE?",
    "choices": [
     "0.2240 V",
     "0.3240 V",
     "0.6995 V",
     "0.2759 V",
     "1.276 V"
    ],
    "answer": 1,
    "steps": [
     "a(Ag⁺) = Ksp/a(Cl⁻) = 9.00 × 10⁻⁹.",
     "E = 0.8000 + 0.05916 log₁₀(9.00 × 10⁻⁹) = 0.3240 V."
    ]
   }
  ]
 },
 {
  "unit": 8,
  "title": "Standard hydrogen electrode and pressure",
  "questions": [
   {
    "type": "Concept",
    "stem": "Which condition defines the standard hydrogen electrode for the reduction 2H⁺ + 2e⁻ ⇌ H₂?",
    "choices": [
     "pH 7 and hydrogen at standard fugacity.",
     "Unit OH⁻ activity and zero hydrogen pressure.",
     "Any pH with a platinum electrode held at 0 V.",
     "Unit H⁺ activity and hydrogen at standard fugacity, with E° assigned 0 V.",
     "Unit H⁺ activity and a fixed potential of +1.000 V."
    ],
    "answer": 3,
    "steps": [
     "Standard states give a(H⁺) = 1 and a(H₂) = 1, so Q = 1.",
     "The hydrogen electrode under these conditions defines the conventional zero of the reduction-potential scale."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At 25 °C, use E = −(0.05916 V/2) log₁₀[(p(H₂)/p°)/a(H⁺)²]. Assume ideal hydrogen gas, p(H₂)/p° = 0.100 and pH = 2.000. What is E versus SHE?",
    "choices": [
     "−0.1479 V",
     "−0.1183 V",
     "+0.08874 V",
     "−0.02958 V",
     "−0.08874 V"
    ],
    "answer": 4,
    "steps": [
     "Use a(H⁺) = 10⁻² and Q = 0.100/(10⁻²)² = 1000.",
     "E = −(0.05916/2)log₁₀(1000) = −0.08874 V."
    ]
   }
  ]
 },
 {
  "unit": 8,
  "title": "Reaction quotient of an acidic redox couple",
  "questions": [
   {
    "type": "Concept",
    "stem": "For MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O, how does raising pH affect the reduction potential at fixed manganese-species activities?",
    "choices": [
     "It increases because hydroxide supplies electrons.",
     "The potential decreases as the reaction quotient increases.",
     "It stays constant because H₂O is a pure liquid.",
     "It decreases because fewer electrons transfer per Mn atom.",
     "It increases because the manganese oxidation states change."
    ],
    "answer": 1,
    "steps": [
     "Q = a(Mn²⁺)/[a(MnO₄⁻)a(H⁺)⁸] for water at unit activity.",
     "Raising pH lowers a(H⁺), which raises Q and lowers E in E = E° − (RT/nF) ln Q."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At 25 °C a permanganate half-cell has a(MnO₄⁻) = a(Mn²⁺), pH = 1.500, and E° = 1.510 V. For MnO₄⁻ + 8H⁺ + 5e⁻ ⇌ Mn²⁺ + 4H₂O, use E = E° − (0.05916 V/n) log₁₀Q and a(H₂O) = 1. What is E?",
    "choices": [
     "1.492 V",
     "1.421 V",
     "1.368 V",
     "1.652 V",
     "0.800 V"
    ],
    "answer": 2,
    "steps": [
     "Equal manganese activities cancel. Q = 1/a(H⁺)⁸, so log₁₀Q = 8(1.500) = 12.00.",
     "E = 1.510 − (0.05916/5)(12.00) = 1.368 V."
    ]
   }
  ]
 },
 {
  "unit": 9,
  "title": "Permanganate stoichiometry and iron assay",
  "questions": [
   {
    "type": "Concept",
    "stem": "In an acidic iron assay, permanganate is reduced to Mn²⁺ and Fe²⁺ is oxidized to Fe³⁺. How many Fe²⁺ ions react with each MnO₄⁻ ion?",
    "choices": [
     "One",
     "Two",
     "Three",
     "Eight",
     "Five"
    ],
    "answer": 4,
    "steps": [
     "Manganese changes from +7 to +2, gaining five electrons per manganese atom.",
     "Each Fe²⁺ loses one electron. Five Fe²⁺ ions supply the five electrons."
    ]
   },
   {
    "type": "Calculation",
    "stem": "All iron in a 0.4000 g sample is converted to Fe²⁺. It consumes 12.00 mL of 0.02000 M MnO₄⁻ in acid. One mole of MnO₄⁻ oxidizes five moles of Fe²⁺. Using M(Fe) = 55.85 g mol⁻¹, what is the iron mass percentage?",
    "choices": [
     "16.76%",
     "3.351%",
     "8.378%",
     "33.51%",
     "83.78%"
    ],
    "answer": 0,
    "steps": [
     "n(MnO₄⁻) = (0.01200 L)(0.02000 mol L⁻¹) = 0.0002400 mol.",
     "n(Fe) = 5(0.0002400) = 0.001200 mol. The mass of iron is 0.06702 g.",
     "The percentage is 100(0.06702/0.4000) = 16.76%."
    ]
   }
  ]
 },
 {
  "unit": 9,
  "title": "Iodometry and starch endpoint",
  "questions": [
   {
    "type": "Concept",
    "stem": "Copper(II) liberates iodine from excess iodide. Starch is added near the end of the thiosulfate titration. What does disappearance of the blue color indicate?",
    "choices": [
     "All copper(I) iodide has dissolved.",
     "Iodide has been completely oxidized to oxygen.",
     "The iodine/polyiodide responsible for the starch complex has been consumed.",
     "Starch has precipitated every copper ion.",
     "Thiosulfate has formed a blue copper complex."
    ],
    "answer": 2,
    "steps": [
     "In the presence of iodide, liberated iodine forms polyiodide species that produce a blue starch complex.",
     "Thiosulfate reduces iodine to iodide. Consumption of the last detectable iodine removes the blue color."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A copper sample liberates iodine by 2Cu²⁺ + 4I⁻ → 2CuI(s) + I₂. The iodine consumes 18.00 mL of 0.08000 M thiosulfate by I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻. What mass of copper was present? Use M(Cu) = 63.55 g mol⁻¹.",
    "choices": [
     "45.76 mg",
     "183.0 mg",
     "22.88 mg",
     "91.51 mg",
     "1.440 mg"
    ],
    "answer": 3,
    "steps": [
     "n(S₂O₃²⁻) = (18.00 mL)(0.08000 mmol mL⁻¹) = 1.440 mmol.",
     "Two thiosulfates correspond to one iodine and hence two copper ions. Therefore n(Cu) = 1.440 mmol.",
     "m(Cu) = (1.440 mmol)(63.55 mg mmol⁻¹) = 91.51 mg."
    ]
   }
  ]
 },
 {
  "unit": 9,
  "title": "Karl Fischer water determination",
  "questions": [
   {
    "type": "Concept",
    "stem": "A laboratory uses a volumetric Karl Fischer reagent with a certified water equivalent. What component of a compatible sample is measured?",
    "choices": [
     "Water consumed by the Karl Fischer reaction",
     "Total reducing sugar",
     "Dissolved oxygen",
     "Free iodide at equilibrium",
     "Total volatile organic matter"
    ],
    "answer": 0,
    "steps": [
     "The reagent reacts stoichiometrically with water in the sample.",
     "Its water equivalent converts the delivered reagent volume into the mass of water."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 0.7500 g sample requires 3.35 mL of Karl Fischer reagent. The solvent blank requires 0.15 mL, and the reagent titer is 4.50 mg H₂O mL⁻¹. What is the water mass percentage?",
    "choices": [
     "2.01%",
     "1.92%",
     "1.44%",
     "0.192%",
     "1.98%"
    ],
    "answer": 1,
    "steps": [
     "Subtract the solvent blank to obtain 3.20 mL for the sample.",
     "Water mass = 3.20 × 4.50 = 14.4 mg.",
     "Divide by 750.0 mg of sample and multiply by 100 to obtain 1.92%."
    ]
   }
  ]
 },
 {
  "unit": 9,
  "title": "Redox titration before equivalence",
  "questions": [
   {
    "type": "Concept",
    "stem": "Fe²⁺ is titrated with Ce⁴⁺. After some titrant has been added but before equivalence, which concentrations can be obtained directly from reaction stoichiometry and used in a Nernst calculation?",
    "choices": [
     "Ce⁴⁺ excess and Ce³⁺ produced",
     "Initial Fe²⁺ and initial Ce⁴⁺ in their stock bottles",
     "Only the dissolved hydrogen and oxygen concentrations",
     "Fe³⁺ produced and Fe²⁺ remaining",
     "Unreacted Fe²⁺ and excess Ce⁴⁺ from the same quantitative reaction"
    ],
    "answer": 3,
    "steps": [
     "Ce⁴⁺ oxidizes one Fe²⁺ to Fe³⁺ and is consumed before equivalence.",
     "The remaining Fe²⁺ and produced Fe³⁺ share the same final volume. Their concentration ratio equals their mole ratio."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 20.00 mL aliquot of 0.1000 M Fe²⁺ receives 5.00 mL of 0.1000 M Ce⁴⁺. Assume quantitative 1:1 oxidation to Fe³⁺. The indicator potential in this medium follows E = 0.7000 V + (0.05916 V)log₁₀([Fe³⁺]/[Fe²⁺]). What is E?",
    "choices": [
     "0.7282 V",
     "0.6644 V",
     "0.7000 V",
     "0.6408 V",
     "0.6718 V"
    ],
    "answer": 4,
    "steps": [
     "Start with 2.000 mmol Fe²⁺ and add 0.500 mmol Ce⁴⁺.",
     "After reaction there are 0.500 mmol Fe³⁺ and 1.500 mmol Fe²⁺. Their ratio is 1/3.",
     "E = 0.7000 + 0.05916 log₁₀(1/3) = 0.6718 V."
    ]
   }
  ]
 },
 {
  "unit": 9,
  "title": "Redox potential at equivalence",
  "questions": [
   {
    "type": "Concept",
    "stem": "At equivalence in a 1:1 titration Fe²⁺ + Ce⁴⁺ ⇌ Fe³⁺ + Ce³⁺, both couples exchange one electron. With only these redox species initially supplied as Fe²⁺ and Ce⁴⁺, why is the formal-potential mean applicable?",
    "choices": [
     "Both redox couples have equal formal potentials.",
     "The concentration ratios in the two Nernst equations are reciprocal.",
     "Every species has the same concentration at equivalence.",
     "Ce⁴⁺ completely disappears even at equilibrium.",
     "The potential of each electrode is zero."
    ],
    "answer": 1,
    "steps": [
     "At stoichiometric equivalence, [Fe³⁺] = [Ce³⁺] and [Fe²⁺] = [Ce⁴⁺] by the balances.",
     "Add the one-electron Nernst equations for the common E. The log terms cancel, giving twice E equal to the sum of the formal potentials."
    ]
   },
   {
    "type": "Calculation",
    "stem": "For Ce⁴⁺ + Fe²⁺ ⇌ Ce³⁺ + Fe³⁺ in a fixed medium, E°′(Ce⁴⁺/Ce³⁺) = 1.460 V and E°′(Fe³⁺/Fe²⁺) = 0.720 V. Both couples exchange one electron. Only Fe²⁺ analyte and Ce⁴⁺ titrant were initially supplied. What is the equilibrium potential at stoichiometric equivalence?",
    "choices": [
     "0.740 V",
     "0.370 V",
     "1.090 V",
     "1.460 V",
     "2.180 V"
    ],
    "answer": 2,
    "steps": [
     "The reciprocal ratios at equivalence cancel on adding the two one-electron Nernst equations.",
     "2E = 1.460 + 0.720 = 2.180 V. Divide by two to obtain 1.090 V."
    ]
   }
  ]
 },
 {
  "unit": 9,
  "title": "Redox titration after equivalence",
  "questions": [
   {
    "type": "Concept",
    "stem": "Ce⁴⁺ is added beyond equivalence in the titration of Fe²⁺. Which ratio gives the most direct calculation using concentrations from stoichiometry?",
    "choices": [
     "Total Ce⁴⁺ delivered divided by initial Fe²⁺",
     "Initial Fe²⁺ divided by excess Ce⁴⁺",
     "Ce³⁺ formed divided by total cerium added, used in the oxidation-state reduction equation",
     "Excess Fe²⁺ divided by Fe³⁺ formed",
     "Excess Ce⁴⁺ divided by Ce³⁺ formed"
    ],
    "answer": 4,
    "steps": [
     "Once the equivalence volume is exceeded, the added titrant leaves excess Ce⁴⁺ alongside the Ce³⁺ product.",
     "The reduction Nernst expression for Ce⁴⁺/Ce³⁺ uses oxidized over reduced species."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A 20.00 mL portion of 0.1000 M Fe²⁺ receives 25.00 mL of 0.1000 M Ce⁴⁺. Assume quantitative 1:1 oxidation. For the titrant couple, E = 1.420 V + (0.05916 V)log₁₀([Ce⁴⁺]/[Ce³⁺]). What is E?",
    "choices": [
     "1.384 V",
     "1.456 V",
     "1.420 V",
     "1.426 V",
     "1.361 V"
    ],
    "answer": 0,
    "steps": [
     "2.000 mmol Fe²⁺ consumes 2.000 of the 2.500 mmol Ce⁴⁺ delivered.",
     "The excess Ce⁴⁺ is 0.500 mmol and Ce³⁺ formed is 2.000 mmol.",
     "Use the common-volume ratio. E = 1.420 + 0.05916 log₁₀(0.500/2.000) = 1.384 V."
    ]
   }
  ]
 },
 {
  "unit": 10,
  "title": "Indicator and reference electrodes",
  "questions": [
   {
    "type": "Concept",
    "stem": "In a potentiometric measurement using a high-input-resistance meter, which electrode provides the comparison potential while the analyte activity changes?",
    "choices": [
     "The reference electrode",
     "The analyte-responsive membrane alone",
     "A sacrificial anode in the sample",
     "A counter electrode driven at constant current",
     "A platinum electrode undergoing electrolysis"
    ],
    "answer": 0,
    "steps": [
     "The meter measures a potential difference while drawing negligible current.",
     "The indicator potential follows sample composition. A stable reference supplies the comparison potential."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A voltmeter reports Eindicator − Ereference = +0.135 V. The reference potential is +0.210 V versus SHE, and junction corrections are negligible. What is the indicator potential versus SHE?",
    "choices": [
     "−0.345 V",
     "+0.345 V",
     "−0.075 V",
     "+0.075 V",
     "+0.135 V"
    ],
    "answer": 1,
    "steps": [
     "Write Eindicator = Emeasured + Ereference using the stated lead polarity.",
     "Add +0.135 V and +0.210 V to obtain +0.345 V versus SHE."
    ]
   }
  ]
 },
 {
  "unit": 10,
  "title": "Salt bridges and liquid-junction potential",
  "questions": [
   {
    "type": "Concept",
    "stem": "Why is concentrated KCl a common salt-bridge filling solution when chemically compatible with the sample?",
    "choices": [
     "K⁺ and Cl⁻ move in exactly the same direction under all conditions.",
     "KCl fixes the sample pH at 7.",
     "KCl makes every junction potential exactly 0 V.",
     "K⁺ and Cl⁻ have similar mobilities, limiting charge separation across the junction.",
     "KCl binds all dissolved metal ions."
    ],
    "answer": 3,
    "steps": [
     "A concentration gradient drives diffusion across the liquid–liquid interface. Unequal transport of positive and negative charge creates a potential difference.",
     "Similar ionic mobilities reduce the separation of charge, and concentrated KCl helps its ions dominate transport."
    ]
   },
   {
    "type": "Calculation",
    "stem": "The measurement convention is Emeas = Eind − Eref + Ej. A meter reads +0.143 V, the reference is +0.205 V versus SHE, and the liquid-junction contribution is +0.004 V. What is Eind versus SHE?",
    "choices": [
     "+0.352 V",
     "+0.348 V",
     "−0.066 V",
     "+0.062 V",
     "+0.344 V"
    ],
    "answer": 4,
    "steps": [
     "Rearrange the signed relationship to Eind = Emeas + Eref − Ej.",
     "Insert the stated potentials, 0.143 + 0.205 − 0.004 = 0.344 V."
    ]
   }
  ]
 },
 {
  "unit": 10,
  "title": "Ion-selective response to free-ion activity",
  "questions": [
   {
    "type": "Concept",
    "stem": "A calcium-selective electrode is immersed in a solution containing free Ca²⁺ and calcium bound to a ligand. Neglect interference. Which quantity determines its ideal response?",
    "choices": [
     "Sum of free and bound calcium concentrations",
     "Activity of free Ca²⁺",
     "Activity of the ligand only",
     "Total concentration of all divalent ions",
     "Mass of calcium originally weighed"
    ],
    "answer": 1,
    "steps": [
     "The membrane equilibrates with free target ions in contact with its surface.",
     "Use the free calcium activity a = γc/c° in the Nernst equation. Binding changes the free concentration."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A Ca²⁺ electrode has a positive slope of 29.58 mV per decade of activity. A standard contains 1.50 mmol L⁻¹ free calcium. The sample potential is 29.58 mV higher. Both activity coefficients are equal. What is the sample free calcium concentration?",
    "choices": [
     "3.00 mmol L⁻¹",
     "0.150 mmol L⁻¹",
     "15.0 mmol L⁻¹",
     "7.50 mmol L⁻¹",
     "1.50 mmol L⁻¹"
    ],
    "answer": 2,
    "steps": [
     "The potential shift divided by the slope is 1.000 decade. The activity ratio is 10¹ = 10.",
     "Equal γ values make the free-concentration ratio equal to the activity ratio. Multiply 1.50 by 10."
    ]
   }
  ]
 },
 {
  "unit": 10,
  "title": "Activity correction in electrode calibration",
  "questions": [
   {
    "type": "Concept",
    "stem": "Two matrices contain the same free-ion concentration but have different activity coefficients. For an ideal cation-selective electrode with unchanged reference conditions, which sample has the higher potential?",
    "choices": [
     "The sample with the smaller activity coefficient",
     "Both necessarily give the same potential.",
     "The one containing less free ion",
     "The one having the lower formal analyte concentration in every case",
     "The sample with the larger activity coefficient"
    ],
    "answer": 4,
    "steps": [
     "At fixed c, activity a = γc/c° increases with γ.",
     "A positive response slope means a larger log₁₀a gives a higher potential."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A Ca²⁺ electrode has slope +29.58 mV per decade. A 2.00 mmol L⁻¹ free Ca²⁺ standard has γ = 0.750. A sample with γ = 0.500 gives a potential 29.58 mV higher. Assuming constant reference potential, what is its free Ca²⁺ concentration?",
    "choices": [
     "30.0 mmol L⁻¹",
     "20.0 mmol L⁻¹",
     "13.3 mmol L⁻¹",
     "3.00 mmol L⁻¹",
     "0.300 mmol L⁻¹"
    ],
    "answer": 0,
    "steps": [
     "One positive decade makes sample activity ten times standard activity.",
     "Solve γsample csample = 10γstandard cstandard.",
     "csample = 10(0.750)(2.00)/0.500 = 30.0 mmol L⁻¹."
    ]
   }
  ]
 },
 {
  "unit": 10,
  "title": "Two-point glass electrode calibration",
  "questions": [
   {
    "type": "Concept",
    "stem": "A glass pH electrode is calibrated with two buffers bracketing an unknown at the same temperature. What is obtained by fitting a straight line through both potential readings?",
    "choices": [
     "The molar concentration of sodium in every sample",
     "Only the membrane area",
     "The measured slope and intercept for converting potential to pH",
     "A new thermodynamic value of Kw",
     "A direct measurement of buffer capacity"
    ],
    "answer": 2,
    "steps": [
     "A linear calibration takes the form E = b + m(pH). Two different buffers give two equations.",
     "Their potential difference supplies the slope. Either buffer reading supplies the intercept."
    ]
   },
   {
    "type": "Calculation",
    "stem": "At one temperature, a glass electrode reads +170.0 mV in a pH 4.00 buffer and −10.0 mV in a pH 7.00 buffer. An unknown reads +50.0 mV. Assuming linear response, what is its pH?",
    "choices": [
     "5.00",
     "5.50",
     "6.50",
     "6.00",
     "7.50"
    ],
    "answer": 3,
    "steps": [
     "The slope is (−10.0 − 170.0)/(7.00 − 4.00) = −60.0 mV per pH unit.",
     "From the pH 4.00 buffer the potential drops 120.0 mV, corresponding to +2.00 pH units. The unknown is pH 6.00."
    ]
   }
  ]
 },
 {
  "unit": 10,
  "title": "Glass electrode alkaline error and selectivity",
  "questions": [
   {
    "type": "Concept",
    "stem": "A glass electrode responds partly to Na⁺ in a strongly alkaline solution. How does this affect the pH reported from its hydrogen-ion calibration?",
    "choices": [
     "Reported pH is too low because apparent H⁺ activity is too high.",
     "Reported pH is too high because apparent H⁺ activity is too low.",
     "Reported pH is fixed at the neutral value.",
     "The sodium response lowers the actual sample pH by exactly one unit.",
     "Only the response time changes."
    ],
    "answer": 0,
    "steps": [
     "A positive sodium contribution adds to the apparent hydrogen-ion activity inferred from the potential.",
     "The negative logarithm decreases as apparent activity increases. The reading therefore underestimates the true pH."
    ]
   },
   {
    "type": "Calculation",
    "stem": "A glass electrode follows a(H⁺, apparent) = a(H⁺, true) + K(H,Na)a(Na⁺). An alkaline sample has true pH 10.000, a(Na⁺) = 0.0200, and K(H,Na) = 1.00 × 10⁻⁸. What pH will it report?",
    "choices": [
     "10.477",
     "9.523",
     "9.699",
     "10.000",
     "8.523"
    ],
    "answer": 1,
    "steps": [
     "Convert pH to true a(H⁺) = 10⁻¹⁰. The sodium contribution is (1.00 × 10⁻⁸)(0.0200) = 2.00 × 10⁻¹⁰.",
     "Add the two activities to give 3.00 × 10⁻¹⁰. Report −log₁₀(3.00 × 10⁻¹⁰) = 9.523."
    ]
   }
  ]
 },
 {
  "unit": 10,
  "title": "Derivative endpoints and titration stoichiometry",
  "questions": [
   {
    "type": "Concept",
    "stem": "An increasing potential-versus-volume titration curve has one smooth inflection near equivalence. What derivative behavior locates the endpoint?",
    "choices": [
     "The first derivative changes sign while the second remains positive.",
     "The first derivative is zero across the steepest interval.",
     "The second derivative is maximal at the point of maximum slope.",
     "The first derivative reaches a maximum and the second derivative changes sign.",
     "The potential itself must pass through zero."
    ],
    "answer": 3,
    "steps": [
     "During the steep rise the first derivative dE/dV reaches its maximum.",
     "The curvature d²E/dV² switches from positive to negative at the inflection."
    ]
   },
   {
    "type": "Calculation",
    "stem": "An analyst titrates 20.00 mL chloride with 0.08000 M AgNO₃ (1:1). Potentials at 14.0, 14.4, 14.8, and 15.2 mL titrant are 95, 119, 191, and 227 mV, respectively. Estimate the endpoint from the midpoint of the interval with largest ΔE/ΔV. What is the original chloride concentration?",
    "choices": [
     "0.0576 M",
     "0.0592 M",
     "0.0608 M",
     "0.1168 M",
     "0.0584 M"
    ],
    "answer": 4,
    "steps": [
     "Divide each potential change by 0.4 mL. The slopes are 60, 180 and 90 mV mL⁻¹.",
     "The steepest interval is 14.4–14.8 mL. Its midpoint is 14.6 mL.",
     "At equivalence moles of chloride equal moles of Ag⁺. c(Cl⁻) = 0.08000 × 14.6/20.00 = 0.0584 M."
    ]
   }
  ]
 }
];
