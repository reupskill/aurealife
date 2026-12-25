/**
 * Aurea biomarker library. Written in our own words from standard clinical
 * references. Plain language, no test methods or lab details.
 */
export type Biomarker = {
  name: string;
  /** Other names people search for. */
  aka?: string;
  area: Area;
  /** What it measures. */
  what: string;
  /** Why it matters for a long, healthy life. */
  why: string;
};

export const AREAS = [
  "Heart & circulation",
  "Metabolism & blood sugar",
  "Kidneys",
  "Liver & digestion",
  "Blood & immunity",
  "Nutrients & minerals",
  "Thyroid",
  "Stress & hormones",
  "Men's health",
  "Women's health",
  "Infection screening",
  "Early cancer signals",
  "Muscle, joints & autoimmunity",
  "Environmental exposure",
  "Genes & DNA",
  "Body & strength",
] as const;
export type Area = (typeof AREAS)[number];

export const BIOMARKERS: Biomarker[] = [
  // Heart & circulation
  { name: "Total cholesterol", area: "Heart & circulation", what: "All the cholesterol carried in your blood, across every type of carrier particle.", why: "A broad starting point. On its own it says little, so we always read it alongside the particles that carry it." },
  { name: "LDL cholesterol", aka: "Low-density lipoprotein", area: "Heart & circulation", what: "Cholesterol carried by LDL particles, the main delivery route for cholesterol into artery walls.", why: "Over decades, higher LDL means more cholesterol building up in arteries. Keeping it low early is one of the strongest levers for heart health." },
  { name: "HDL cholesterol", aka: "High-density lipoprotein", area: "Heart & circulation", what: "Cholesterol carried by HDL particles, which help move excess cholesterol back to the liver.", why: "Very low levels often travel with insulin resistance and inflammation. Higher is not always better, so context matters." },
  { name: "Triglycerides", area: "Heart & circulation", what: "The main form of fat your body stores and moves around in the blood for energy.", why: "Raised levels are an early sign that diet, alcohol or blood sugar control is straining your metabolism, often years before diabetes." },
  { name: "Non-HDL cholesterol", area: "Heart & circulation", what: "Total cholesterol minus HDL: everything carried by the particles that can enter artery walls.", why: "A more complete picture of artery risk than LDL alone, especially when triglycerides are high." },
  { name: "Apolipoprotein B", aka: "ApoB", area: "Heart & circulation", what: "A protein found once on every particle that can lodge in artery walls, so it counts those particles directly.", why: "Many cardiologists now see ApoB as the clearest single measure of cholesterol-driven risk, because it counts particles rather than estimating them." },
  { name: "Lipoprotein(a)", aka: "Lp(a)", area: "Heart & circulation", what: "A cholesterol particle with an extra protein attached. Your level is mostly set by your genes.", why: "High Lp(a) raises heart attack and stroke risk even when everything else looks normal. Most people have never been tested, and one result usually lasts a lifetime." },
  { name: "hs-CRP", aka: "High-sensitivity C-reactive protein", area: "Heart & circulation", what: "A protein your liver releases when there is inflammation in the body, measured at very low levels.", why: "Quiet, long-running inflammation damages blood vessels and is linked to heart disease, diabetes and faster ageing." },
  { name: "Homocysteine", area: "Heart & circulation", what: "An amino acid made when your body processes protein. B vitamins help clear it.", why: "High levels are linked to blood vessel damage, stroke and memory decline, and often point to a B12 or folate shortfall that is easy to correct." },
  { name: "NT-proBNP", area: "Heart & circulation", what: "A fragment released when heart muscle is stretched or under strain.", why: "It can rise before any symptoms, giving an early signal that the heart is working harder than it should." },
  { name: "Fibrinogen", area: "Heart & circulation", what: "A clotting protein that also rises with inflammation.", why: "Persistently high levels are linked to a greater risk of clots, heart attack and stroke." },

  // Metabolism & blood sugar
  { name: "Fasting glucose", area: "Metabolism & blood sugar", what: "The sugar in your blood after an overnight fast.", why: "A snapshot of how well your body keeps blood sugar steady when it is not digesting food." },
  { name: "HbA1c", aka: "Glycated haemoglobin", area: "Metabolism & blood sugar", what: "The share of your haemoglobin with sugar attached, reflecting your average blood sugar over roughly three months.", why: "It shows the trend, not just one morning. Small rises within the normal range can flag risk years before diabetes." },
  { name: "Fasting insulin", area: "Metabolism & blood sugar", what: "The insulin in your blood after an overnight fast.", why: "Insulin often climbs long before glucose does. A high level means your body is working hard to keep blood sugar normal." },
  { name: "HOMA-IR", area: "Metabolism & blood sugar", what: "A score calculated from fasting glucose and fasting insulin.", why: "One of the simplest ways to estimate insulin resistance, the root of many chronic diseases." },
  { name: "C-peptide", area: "Metabolism & blood sugar", what: "A fragment released in equal amounts with insulin, so it tracks how much insulin your pancreas makes.", why: "It helps tell apart insulin resistance from a pancreas that is struggling to keep up." },
  { name: "Fructosamine", area: "Metabolism & blood sugar", what: "Sugar attached to proteins in your blood, reflecting average blood sugar over two to three weeks.", why: "Useful when HbA1c may be less reliable, such as with some haemoglobin variants or anaemia." },
  { name: "Uric acid", area: "Metabolism & blood sugar", what: "A waste product from breaking down purines, found in some foods, alcohol and your own cells.", why: "High levels can cause gout and kidney stones, and are linked to high blood pressure and metabolic strain." },

  // Kidneys
  { name: "Creatinine", area: "Kidneys", what: "A waste product from normal muscle activity that healthy kidneys clear steadily.", why: "The standard first check on how well your kidneys filter. Muscle mass also affects it, so we read it in context." },
  { name: "eGFR", aka: "Estimated glomerular filtration rate", area: "Kidneys", what: "An estimate of how much blood your kidneys filter each minute, calculated from creatinine, age and sex.", why: "Kidney function can fall by half with no symptoms. eGFR shows where you are and which way you are heading." },
  { name: "Cystatin C", area: "Kidneys", what: "A small protein that all cells make at a steady rate and the kidneys clear.", why: "Less affected by muscle mass than creatinine, so it sharpens the picture of kidney function, especially in very muscular or very slim people." },
  { name: "Urea", aka: "BUN", area: "Kidneys", what: "A waste product made when your body breaks down protein.", why: "Read with creatinine, it reflects kidney function, hydration and protein intake." },
  { name: "Urine albumin-to-creatinine ratio", aka: "uACR", area: "Kidneys", what: "Tiny amounts of the protein albumin leaking into urine.", why: "One of the earliest signs of kidney and blood vessel damage from high blood pressure or blood sugar, often years before eGFR changes." },
  { name: "Urinalysis", area: "Kidneys", what: "A check of your urine for protein, blood, sugar, white cells and signs of infection.", why: "A simple screen that can reveal kidney problems, infection or uncontrolled blood sugar." },
  { name: "24-hour urine sodium and potassium", area: "Kidneys", what: "How much salt and potassium your body passes over a full day.", why: "The most accurate way to see how much salt you really eat, a major driver of blood pressure." },
  { name: "Sodium", area: "Kidneys", what: "The main salt in your blood, central to fluid balance and nerve signals.", why: "Abnormal levels can point to hydration, hormone or kidney issues, or the effects of some medicines." },
  { name: "Potassium", area: "Kidneys", what: "A mineral essential for steady heart rhythm and muscle function.", why: "Levels that are too high or too low can affect the heart, so it is a key safety marker." },
  { name: "Chloride", area: "Kidneys", what: "An electrolyte that works with sodium to keep fluid and acid balance in check.", why: "Helps interpret hydration and acid-base balance alongside sodium and bicarbonate." },
  { name: "Bicarbonate", area: "Kidneys", what: "Your blood's main buffer against acidity.", why: "Low levels can signal that the kidneys are not clearing acid well." },

  // Liver & digestion
  { name: "ALT", aka: "Alanine aminotransferase", area: "Liver & digestion", what: "An enzyme found mostly inside liver cells.", why: "When liver cells are stressed, for example by fat build-up or alcohol, ALT leaks into the blood. Fatty liver is common and often silent." },
  { name: "AST", aka: "Aspartate aminotransferase", area: "Liver & digestion", what: "An enzyme found in the liver, heart and muscles.", why: "Read with ALT, it helps show whether a rise comes from the liver or from muscle, such as after hard exercise." },
  { name: "ALP", aka: "Alkaline phosphatase", area: "Liver & digestion", what: "An enzyme made mainly in the liver, bile ducts and bones.", why: "Raised levels can point to slowed bile flow or increased bone turnover." },
  { name: "GGT", aka: "Gamma-glutamyl transferase", area: "Liver & digestion", what: "An enzyme in the liver and bile ducts that is sensitive to alcohol and oxidative stress.", why: "Even mildly raised GGT is linked to higher long-term risk of heart and metabolic disease." },
  { name: "Bilirubin (total and direct)", area: "Liver & digestion", what: "A yellow pigment made when old red blood cells are broken down and then cleared by the liver.", why: "Shows how well the liver processes it. A harmless, common pattern called Gilbert's raises it slightly." },
  { name: "Albumin", area: "Liver & digestion", what: "The most abundant protein in your blood, made by the liver.", why: "Reflects liver function and nutrition, and helps keep fluid inside your blood vessels." },
  { name: "Total protein", area: "Liver & digestion", what: "All the albumin and globulin proteins in your blood combined.", why: "A broad check on nutrition, liver function and immune activity." },
  { name: "Globulin", area: "Liver & digestion", what: "A family of proteins that includes antibodies and carrier proteins.", why: "Raised levels can reflect long-running inflammation or immune activity." },
  { name: "Lipase", area: "Liver & digestion", what: "An enzyme your pancreas makes to digest fat.", why: "Raised levels can point to inflammation of the pancreas." },

  // Blood & immunity
  { name: "Haemoglobin", area: "Blood & immunity", what: "The iron-rich protein in red blood cells that carries oxygen.", why: "Low haemoglobin, or anaemia, causes tiredness and breathlessness and often points to a nutrient gap." },
  { name: "Haematocrit", aka: "PCV", area: "Blood & immunity", what: "The share of your blood made up of red blood cells.", why: "Shows whether your blood is too thin or too thick, which affects oxygen delivery and clotting." },
  { name: "Red blood cell count", aka: "RBC", area: "Blood & immunity", what: "The number of red blood cells in a set volume of blood.", why: "Together with haemoglobin, it shows how well your blood can carry oxygen." },
  { name: "MCV", aka: "Mean corpuscular volume", area: "Blood & immunity", what: "The average size of your red blood cells.", why: "Small cells often point to low iron. Large cells often point to low B12 or folate." },
  { name: "MCH", aka: "Mean corpuscular haemoglobin", area: "Blood & immunity", what: "The average amount of haemoglobin in each red blood cell.", why: "Helps pinpoint the cause of anaemia." },
  { name: "MCHC", aka: "Mean corpuscular haemoglobin concentration", area: "Blood & immunity", what: "How concentrated haemoglobin is inside your red blood cells.", why: "Adds detail when working out why red cells look unusual." },
  { name: "RDW", aka: "Red cell distribution width", area: "Blood & immunity", what: "How much your red blood cells vary in size.", why: "A wider spread can be an early clue to a nutrient shortfall, and is linked to overall health risk." },
  { name: "Reticulocytes", area: "Blood & immunity", what: "Young red blood cells, just released from the bone marrow.", why: "Shows whether your body is actively making new red cells." },
  { name: "White blood cell count", aka: "WBC", area: "Blood & immunity", what: "The total number of infection-fighting cells in your blood.", why: "Too high or too low can signal infection, inflammation or immune issues." },
  { name: "Neutrophils", area: "Blood & immunity", what: "The most common white cells, first responders to bacterial infection.", why: "Help show whether your body is fighting infection or under stress." },
  { name: "Lymphocytes", area: "Blood & immunity", what: "White cells that make antibodies and target viruses.", why: "Reflect the strength and balance of your adaptive immune system." },
  { name: "Monocytes", area: "Blood & immunity", what: "White cells that clean up debris and help control inflammation.", why: "Raised counts can point to long-running inflammation." },
  { name: "Eosinophils", area: "Blood & immunity", what: "White cells involved in allergy and in fighting parasites.", why: "Raised levels can point to allergy, asthma or a parasite infection." },
  { name: "Basophils", area: "Blood & immunity", what: "Rare white cells that release histamine in allergic reactions.", why: "Completes the white cell picture." },
  { name: "Platelets", area: "Blood & immunity", what: "Tiny cell fragments that help your blood clot.", why: "Too few raises bleeding risk. Too many can raise clotting risk." },
  { name: "Blood film", area: "Blood & immunity", what: "A close look at your blood cells under a microscope.", why: "Shows the shape and look of cells, which numbers alone can miss." },
  { name: "Haemoglobin genotype", aka: "Genotype (AA, AS, SS)", area: "Blood & immunity", what: "The type of haemoglobin you inherited, including sickle cell trait.", why: "Important for family planning and for reading other results, such as HbA1c, correctly." },
  { name: "Blood group", aka: "ABO and Rhesus", area: "Blood & immunity", what: "Your ABO group and Rhesus type.", why: "Good to know in an emergency and for pregnancy." },
  { name: "G6PD", area: "Blood & immunity", what: "An enzyme that protects red blood cells from damage.", why: "Low G6PD is common and usually silent, but some medicines and foods can trigger red cell damage if you have it." },
  { name: "Duffy type", aka: "Duffy phenotype", area: "Blood & immunity", what: "An inherited feature of your red blood cells.", why: "People without it often have naturally lower white cell counts. Knowing this stops a healthy result being read as a problem." },
  { name: "Alpha-thalassaemia", area: "Blood & immunity", what: "Inherited changes in the genes that build haemoglobin.", why: "A common, usually harmless reason for small red blood cells that can be mistaken for low iron. It also matters for family planning." },

  // Nutrients & minerals
  { name: "Ferritin", area: "Nutrients & minerals", what: "The protein that stores iron, reflecting your iron reserves.", why: "Low ferritin can cause fatigue long before anaemia shows. Very high levels can signal inflammation or iron overload." },
  { name: "Serum iron", area: "Nutrients & minerals", what: "The iron circulating in your blood at the moment of the test.", why: "Read with ferritin and transferrin, it completes your iron picture." },
  { name: "TIBC", aka: "Total iron-binding capacity", area: "Nutrients & minerals", what: "How much iron your blood could carry if every transport protein were full.", why: "Rises when iron is short, helping confirm deficiency." },
  { name: "Transferrin saturation", area: "Nutrients & minerals", what: "The percentage of your iron transport protein that is carrying iron.", why: "Low points to deficiency. High can be an early sign of iron overload." },
  { name: "Vitamin D", aka: "25-hydroxy vitamin D", area: "Nutrients & minerals", what: "The stored form of vitamin D in your blood.", why: "Supports bones, muscles and immunity. Low levels are common even in sunny climates, especially with darker skin or indoor lives." },
  { name: "Vitamin B12", area: "Nutrients & minerals", what: "A vitamin essential for nerves, energy and making red blood cells.", why: "Shortfalls can cause tiredness, low mood and nerve symptoms, and become more common with age and some medicines." },
  { name: "Active B12", aka: "Holotranscobalamin", area: "Nutrients & minerals", what: "The share of B12 that your cells can actually use.", why: "Catches early B12 shortfalls that a standard B12 result can miss." },
  { name: "Methylmalonic acid", aka: "MMA", area: "Nutrients & minerals", what: "A compound that builds up when cells do not have enough B12.", why: "Confirms whether low B12 is affecting your body at the cellular level." },
  { name: "Folate", aka: "Vitamin B9", area: "Nutrients & minerals", what: "A B vitamin needed to make DNA and red blood cells.", why: "Important for energy, heart health and pregnancy. Works with B12 to keep homocysteine low." },
  { name: "Magnesium", area: "Nutrients & minerals", what: "A mineral involved in hundreds of processes, from energy to heart rhythm.", why: "Low levels can affect sleep, muscles and blood pressure." },
  { name: "Calcium", aka: "Including albumin-adjusted calcium", area: "Nutrients & minerals", what: "The calcium circulating in your blood, adjusted for the protein that carries it.", why: "Kept in a tight range by hormones. Changes can point to parathyroid, vitamin D or bone issues." },
  { name: "Phosphate", area: "Nutrients & minerals", what: "A mineral that works with calcium to build bone and store energy.", why: "Helps interpret bone, kidney and parathyroid health." },
  { name: "Parathyroid hormone", aka: "PTH", area: "Nutrients & minerals", what: "The hormone that controls calcium levels in your blood.", why: "Read with calcium and vitamin D, it shows whether your bones are being protected." },
  { name: "Omega-3 index", area: "Nutrients & minerals", what: "The share of EPA and DHA omega-3 fats in your red blood cell membranes.", why: "Reflects your intake over months. Higher levels are linked to better heart and brain health." },

  // Thyroid
  { name: "TSH", aka: "Thyroid-stimulating hormone", area: "Thyroid", what: "The signal your brain sends to tell the thyroid how hard to work.", why: "The most sensitive first check on thyroid function, which shapes energy, weight, mood and heart rate." },
  { name: "Free T4", aka: "Free thyroxine", area: "Thyroid", what: "The main hormone your thyroid releases, in its active, unbound form.", why: "Shows how much thyroid hormone is available to your body." },
  { name: "Free T3", aka: "Free triiodothyronine", area: "Thyroid", what: "The most active thyroid hormone, mostly made from T4 in your tissues.", why: "Helps explain symptoms when TSH and T4 do not tell the whole story." },
  { name: "Anti-TPO antibodies", aka: "Thyroid peroxidase antibodies", area: "Thyroid", what: "Antibodies against an enzyme your thyroid uses to make hormones.", why: "The most common early sign of autoimmune thyroid disease, often years before function changes." },
  { name: "Anti-thyroglobulin antibodies", aka: "Anti-Tg", area: "Thyroid", what: "Antibodies against the protein your thyroid stores hormone in.", why: "Adds to the picture of autoimmune thyroid activity." },

  // Stress & hormones
  { name: "Cortisol", area: "Stress & hormones", what: "Your main stress hormone, measured in the morning when it naturally peaks.", why: "Shapes energy, blood sugar, blood pressure and sleep. Levels that are persistently off can wear the body down." },
  { name: "ACTH", area: "Stress & hormones", what: "The brain signal that tells the adrenal glands to make cortisol.", why: "Helps find where a cortisol problem starts." },
  { name: "Aldosterone and renin", area: "Stress & hormones", what: "Two hormones that control salt balance and blood pressure.", why: "An imbalance is a common and treatable cause of high blood pressure that often goes unrecognised." },
  { name: "Metanephrines", area: "Stress & hormones", what: "Breakdown products of adrenaline and noradrenaline.", why: "Used to rule out rare adrenal causes of high blood pressure and palpitations." },
  { name: "Prolactin", area: "Stress & hormones", what: "A pituitary hormone best known for milk production.", why: "Raised levels can affect fertility, periods and libido in both men and women." },

  // Men's health
  { name: "Testosterone", aka: "Total testosterone", area: "Men's health", what: "The main male sex hormone, measured in the morning.", why: "Affects energy, mood, muscle, bone and libido. Levels fall with age, weight gain and poor sleep." },
  { name: "Free testosterone", area: "Men's health", what: "The share of testosterone not bound to proteins and available to your tissues.", why: "Can be low even when total testosterone looks normal." },
  { name: "SHBG", aka: "Sex hormone-binding globulin", area: "Men's health", what: "A protein that binds sex hormones and controls how much is available.", why: "Needed to read testosterone correctly. Also linked to insulin and liver health." },
  { name: "Oestradiol", aka: "Estradiol", area: "Men's health", what: "The main form of oestrogen, important in men as well as women.", why: "Supports bone, brain and heart health in men. Balance with testosterone matters." },
  { name: "LH and FSH", aka: "Luteinising and follicle-stimulating hormones", area: "Men's health", what: "Pituitary signals that drive testosterone and sperm production.", why: "Show whether a hormone issue starts in the testes or the brain." },
  { name: "PSA", aka: "Prostate-specific antigen", area: "Men's health", what: "A protein made by the prostate.", why: "Tracked over time, it helps spot prostate changes early. A single result is read with care." },
  { name: "Free PSA", area: "Men's health", what: "The share of PSA not bound to proteins.", why: "Helps tell harmless prostate enlargement apart from changes that need a closer look." },

  // Women's health
  { name: "Oestradiol, LH and FSH", area: "Women's health", what: "The hormones that run the menstrual cycle and change through perimenopause.", why: "Show where you are in your reproductive life and help explain cycle and menopause symptoms." },
  { name: "Progesterone", area: "Women's health", what: "The hormone that rises after ovulation to prepare the womb.", why: "Measured in the second half of the cycle, it confirms ovulation." },
  { name: "AMH", aka: "Anti-Müllerian hormone", area: "Women's health", what: "A hormone made by developing egg follicles.", why: "An estimate of ovarian reserve, useful for family planning." },
  { name: "Testosterone and SHBG (women)", area: "Women's health", what: "Androgen levels and the protein that binds them.", why: "Help explain acne, hair growth or irregular cycles, and screen for PCOS." },
  { name: "17-OH progesterone", area: "Women's health", what: "A hormone made on the way to cortisol.", why: "Helps rule out an inherited adrenal condition that can mimic PCOS." },
  { name: "HPV", aka: "High-risk human papillomavirus", area: "Women's health", what: "The virus types that cause almost all cervical cancers.", why: "Finding high-risk HPV early allows changes to be watched or treated long before cancer can develop." },
  { name: "Rubella immunity", aka: "Rubella IgG", area: "Women's health", what: "Antibodies showing protection against rubella.", why: "Important to know before pregnancy." },

  // Infection screening
  { name: "Hepatitis B", aka: "HBsAg, anti-HBs, anti-HBc, HBeAg, HBV DNA", area: "Infection screening", what: "A set of markers that show current infection, past infection or vaccine protection, and how active the virus is.", why: "Hepatitis B is common and often silent. Found early, it can be monitored and treated to protect the liver." },
  { name: "Hepatitis C", aka: "Anti-HCV, HCV RNA", area: "Infection screening", what: "Antibodies to the virus, and the virus itself if it is still present.", why: "Hepatitis C can now be cured in most people, but only once it is found." },
  { name: "Hepatitis D", aka: "Anti-HDV", area: "Infection screening", what: "Antibodies to a virus that only affects people who have hepatitis B.", why: "Having both can strain the liver faster, so it is worth knowing for anyone living with hepatitis B." },
  { name: "HIV 1 and 2", area: "Infection screening", what: "Antibodies and a viral protein that show HIV infection.", why: "Early diagnosis and treatment allow a normal, healthy life span." },
  { name: "Syphilis", area: "Infection screening", what: "Antibodies that show current or past syphilis infection.", why: "Easily treated when found, but can cause serious harm if missed." },
  { name: "H. pylori", aka: "Helicobacter pylori", area: "Infection screening", what: "A bacterium that can live in the stomach lining.", why: "A leading cause of ulcers and a risk factor for stomach cancer. Clearing it lowers that risk." },
  { name: "Stool parasites", aka: "Ova and parasites", area: "Infection screening", what: "A check for parasites and their eggs in stool.", why: "Some parasites cause long-term gut symptoms, anaemia or poor absorption." },
  { name: "Schistosoma", area: "Infection screening", what: "A check for eggs of a parasite picked up from fresh water.", why: "Long-term infection can damage the bladder, kidneys and liver." },
  { name: "TB immune test", aka: "IGRA", area: "Infection screening", what: "Shows whether your immune system has met tuberculosis.", why: "Identifies latent TB, which can be treated before it ever becomes active." },
  { name: "Malaria", area: "Infection screening", what: "Signs of the malaria parasite.", why: "Looked at when you have symptoms, so a treatable illness is found quickly." },

  // Early cancer signals
  { name: "Faecal immunochemical test", aka: "FIT", area: "Early cancer signals", what: "Tiny traces of blood in stool, invisible to the eye.", why: "One of the best-studied ways to find bowel cancer and pre-cancerous polyps early." },
  { name: "Alpha-fetoprotein", aka: "AFP", area: "Early cancer signals", what: "A protein made in the liver that can rise with some liver conditions.", why: "Used to watch the liver in people at higher risk, such as those with hepatitis B." },

  // Muscle, joints & autoimmunity
  { name: "Creatine kinase", aka: "CK", area: "Muscle, joints & autoimmunity", what: "An enzyme released when muscle is strained or damaged.", why: "Rises after hard training. Helps check for muscle effects of some medicines, such as statins." },
  { name: "Antinuclear antibodies", aka: "ANA", area: "Muscle, joints & autoimmunity", what: "Antibodies that target parts of your own cells.", why: "A first screen for autoimmune conditions such as lupus." },
  { name: "Rheumatoid factor and anti-CCP", area: "Muscle, joints & autoimmunity", what: "Antibodies linked to rheumatoid arthritis.", why: "Anti-CCP can appear years before joint symptoms, allowing earlier care." },

  // Environmental exposure
  { name: "Lead", area: "Environmental exposure", what: "Lead in your blood from old paint, water pipes, cosmetics or industry.", why: "No level is safe. Lead affects blood pressure, kidneys and the brain." },
  { name: "Mercury", area: "Environmental exposure", what: "Mercury your body has taken in, often from large predatory fish or some skin products.", why: "Can affect the nervous system and kidneys at higher levels." },
  { name: "Arsenic", area: "Environmental exposure", what: "Arsenic passed in urine, from water, rice or the environment.", why: "Long-term exposure is linked to skin, heart and cancer risk." },

  // Genes & DNA
  { name: "Whole-genome sequencing", area: "Genes & DNA", what: "A reading of your entire genetic code.", why: "Your DNA does not change, so one reading can inform your care for life, from inherited risks to how you respond to medicines." },
  { name: "Inherited risk genes", aka: "Including BRCA1, BRCA2, Lynch syndrome genes", area: "Genes & DNA", what: "Genes where certain variants raise the risk of serious but preventable or treatable conditions.", why: "Knowing early lets you start screening or prevention years sooner." },
  { name: "Carrier status", area: "Genes & DNA", what: "Whether you carry one copy of a variant for an inherited condition, such as sickle cell.", why: "Useful for family planning and for understanding your family's health." },
  { name: "Medicine response genes", aka: "Pharmacogenomics: CYP2C19, CYP2D6, CYP2C9, SLCO1B1 and more", area: "Genes & DNA", what: "Genes that shape how your body processes common medicines.", why: "Helps your doctor choose the right medicine and dose the first time, for drugs such as statins, blood thinners and painkillers." },
  { name: "APOL1", area: "Genes & DNA", what: "A gene where two common variants raise the risk of kidney disease.", why: "Knowing your status helps you protect your kidneys early, through blood pressure and blood sugar care." },

  // Body & strength
  { name: "Blood pressure", area: "Body & strength", what: "The force of blood against your artery walls, as your heart beats and as it rests.", why: "High blood pressure rarely causes symptoms, so following it over time matters more than any single reading." },
  { name: "Resting heart rate", area: "Body & strength", what: "How many times your heart beats each minute when you are at rest.", why: "A simple sign of fitness and recovery. A steady rise can mean your body is under strain." },
  { name: "Body mass index", aka: "BMI", area: "Body & strength", what: "Your weight in relation to your height.", why: "A rough starting point. It cannot tell muscle from fat, so we never read it alone." },
  { name: "Waist-to-height ratio", area: "Body & strength", what: "Your waist measurement compared with your height.", why: "A better guide than weight to the fat stored around your organs. Keeping your waist under half your height is a good aim." },
  { name: "Body composition", area: "Body & strength", what: "How your weight divides into body fat, muscle and the deeper fat around your organs.", why: "Two people can weigh the same and have very different health. This shows what is changing underneath." },
  { name: "Grip strength", area: "Body & strength", what: "How hard you can squeeze with each hand.", why: "A surprisingly good guide to overall strength, and linked to staying independent as you get older." },
  { name: "Cardiorespiratory fitness", aka: "VO2 max estimate", area: "Body & strength", what: "How well your heart, lungs and muscles use oxygen when you move.", why: "One of the strongest signs of long-term health, and one of the most responsive to change." },
];
