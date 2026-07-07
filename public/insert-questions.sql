-- ============================================
-- Insert 100 Real Drug Inspector Questions
-- Run this in Supabase SQL Editor
-- ============================================

-- Get or create admin user
WITH admin_user AS (
  INSERT INTO public.users (email, full_name, city, state)
  VALUES ('admin@druginspector26.com', 'Admin User', 'New Delhi', 'Delhi')
  ON CONFLICT (email) DO UPDATE SET email = 'admin@druginspector26.com'
  RETURNING id
)

-- Create exam
,exam_creation AS (
  INSERT INTO public.exams (title, description, duration_minutes, total_questions, passing_score, created_by, is_published)
  SELECT 
    'Drug Inspector Full Test Series 1',
    'Comprehensive mock test covering all topics from Drug Inspector 26 exam syllabus',
    120, 100, 60, 
    (SELECT id FROM admin_user),
    true
  RETURNING id
)

-- Insert 100 questions
INSERT INTO public.questions (exam_id, question_number, question_text, option_a, option_b, option_c, option_d, correct_answer, explanation, marks)
SELECT 
  (SELECT id FROM exam_creation),
  row_number() OVER () as question_number,
  question_text, option_a, option_b, option_c, option_d, correct_answer, explanation, 1
FROM (VALUES
  ('What is the main objective of preformulation studies?', 'To determine drug stability', 'To assess physical and chemical properties of drugs', 'To optimize drug dissolution', 'To reduce manufacturing cost', 'b', 'Preformulation studies assess physical, chemical, and biopharmaceutical properties'),
  ('Which is a non-aqueous solvent in formulations?', 'Distilled water', 'Propylene glycol', 'Normal saline', 'Dextrose solution', 'b', 'Propylene glycol is used as solvent and preservative enhancer'),
  ('What is the purpose of surfactants?', 'To increase drug toxicity', 'To reduce surface tension and improve solubility', 'To increase viscosity', 'To prevent absorption', 'b', 'Surfactants reduce surface tension and act as emulsifying agents'),
  ('Which dosage form is administered buccally?', 'Injection', 'Sublingual tablet', 'Buccal tablet', 'Suspension', 'c', 'Buccal tablets dissolve slowly between cheek and gum'),
  ('Ideal pH range for parenteral solutions?', 'pH 1-2', 'pH 3-8', 'pH 8-10', 'pH 10-12', 'b', 'Parenteral solutions maintain pH 3-8 for safety and stability'),
  ('Which is a hydrocolloid?', 'Starch', 'Sodium alginate', 'Acacia gum', 'All of the above', 'd', 'Hydrocolloids like starch and alginate are used as binders'),
  ('Purpose of colorants in formulations?', 'To improve stability', 'To identify and improve aesthetic appeal', 'To increase solubility', 'To reduce cost', 'b', 'Colorants aid identification and improve patient compliance'),
  ('Which incompatibility occurs at solid state?', 'Physical', 'Chemical', 'Therapeutic', 'Pharmaceutical', 'd', 'Pharmaceutical incompatibilities involve drug-excipient reactions'),
  ('Unit for particle size in micronization?', 'Micrometers', 'Millimeters', 'Nanometers', 'Angstroms', 'a', 'Micronization reduces size to 1-10 micrometer range'),
  ('NOT a function of preservatives?', 'Prevent microbial growth', 'Extend shelf life', 'Improve taste', 'Prevent oxidation', 'c', 'Preservatives prevent growth and oxidation, not taste'),
  ('Difference between potency and efficacy?', 'Potency is effectiveness', 'Potency is required dose, efficacy is max effect', 'No difference', 'Potency measures onset', 'b', 'Potency: dose for effect; Efficacy: maximum effect'),
  ('Competitive antagonism means?', 'Antagonist binds irreversibly', 'Cannot be overcome', 'Can be overcome by agonist', 'No binding', 'c', 'Competitive antagonism overcome by increasing agonist'),
  ('What is therapeutic index?', 'Min to max dose', 'Min therapeutic to min toxic', 'Max therapeutic to min toxic', 'Efficacy to potency', 'c', 'TI = TD50/ED50, larger TI = safer drug'),
  ('Which phase involves absorption?', 'Pharmacokinetic', 'Pharmacodynamic', 'Idiosyncratic', 'Hypersensitivity', 'a', 'Pharmacokinetics includes ADME processes'),
  ('What is bioavailability?', 'Rate of absorption', 'Fraction reaching circulation', 'Rate of metabolism', 'Protein binding %', 'b', 'Bioavailability is fraction reaching systemic circulation'),
  ('Primary organ for drug metabolism?', 'Kidney', 'Liver', 'Heart', 'Lungs', 'b', 'Liver metabolizes drugs via CYP450 enzymes'),
  ('What is elimination half-life?', 'Time for 50% absorption', 'Time for 50% elimination', 'Time to peak', 'Time for complete elimination', 'b', 'Half-life is time for concentration to reduce to 50%'),
  ('Side effect of beta-blockers?', 'Tachycardia', 'Hypertension', 'Bronchospasm', 'Hyperglycemia', 'c', 'Beta-blockers cause bronchospasm in asthmatic patients'),
  ('Mechanism of ACE inhibitors?', 'Block angiotensin II receptors', 'Inhibit converting enzyme', 'Block calcium', 'Inhibit renin', 'b', 'ACE inhibitors block angiotensin I to II conversion'),
  ('Natural source of cardiac glycosides?', 'Digitalis purpurea', 'Atropa belladonna', 'Cinchona officinalis', 'Glycyrrhiza glabra', 'a', 'Digitalis purpurea source of digoxin and digitoxin'),
  ('Antibiotic schedule under D&C?', 'Schedule F', 'Schedule E', 'Schedule X', 'Schedule G', 'a', 'Schedule F includes antibiotics requiring supervision'),
  ('Role of CDSCO?', 'Manufacture', 'Regulate drug approval', 'Distribute', 'Conduct trials', 'b', 'CDSCO regulates pharmaceutical manufacturing and import'),
  ('Penalty for unlicensed manufacturing?', 'Rs. 50,000', 'Rs. 1,00,000', 'Rs. 5,00,000 or 2 years', 'Life imprisonment', 'c', 'Unlicensed manufacturing: Rs. 5 lakhs fine or 2 years'),
  ('Schedule E drugs sold where?', 'Open counter', 'Behind counter', 'Prescription only', 'Not sold', 'b', 'Schedule E drugs require counter supervision'),
  ('Cosmetic definition per act?', 'Cures disease', 'Cleanse, beautify, alter appearance', 'Internal drug', 'Contains API', 'b', 'Cosmetics beautify without affecting body function'),
  ('Manufacturing license validity?', '1 year', '3 years', '5 years', '10 years', 'c', 'Manufacturing licenses valid for 5 years'),
  ('Section for drug seizure authority?', 'Section 25', 'Section 30', 'Section 35', 'Section 42', 'c', 'Section 35 empowers seizure of adulterated drugs'),
  ('Schedule N significance?', 'Banned drugs', 'Packaging standards', 'Labeling rules', 'New drugs for trials', 'd', 'Schedule N lists new drugs requiring clinical trials'),
  ('Small manufacturing premises size?', '500 sq ft', '1000 sq ft', '2000 sq ft', 'Any size', 'b', 'Small manufacturers need minimum 1000 sq ft'),
  ('Clinical trial approver in India?', 'WHO', 'DCGI', 'Medical Association', 'College Council', 'b', 'DCGI approves clinical trials for new drugs'),
  ('Purpose of melting point test?', 'Identify purity', 'Test stability', 'Assess solubility', 'Measure potency', 'a', 'Melting point identifies organic compound purity'),
  ('Technique for lipid compounds?', 'GC', 'HPLC', 'TLC', 'All above', 'd', 'All techniques separate lipid-soluble compounds'),
  ('UV-Visible principle?', 'Radioactivity', 'Light absorption', 'Light reflection', 'Magnetism', 'b', 'Measures absorption following Beer-Lambert law'),
  ('Limit of Detection is?', 'Min detectable', 'Max measurable', '50% response', 'Max response', 'a', 'LOD is lowest detectable, 3-5x baseline noise'),
  ('Official pharmacopoeia India?', 'USP', 'BP', 'IP', 'All official', 'd', 'Indian Pharmacopoeia (IP) official for India'),
  ('Purpose of forced degradation?', 'Increase shelf life', 'Develop stability methods', 'Reduce time', 'Improve solubility', 'b', 'Forced degradation develops stability-indicating methods'),
  ('Gas Chromatography principle?', 'Size separation', 'Polarity and volatility', 'Charge', 'Density', 'b', 'GC separates by partition and boiling points'),
  ('Accuracy assessment parameter?', 'Precision', 'Recovery', 'Linearity', 'Robustness', 'b', 'Recovery (95-105%) assesses accuracy'),
  ('Karl Fischer titration for?', 'Moisture', 'Acidity', 'Alkalinity', 'Purity', 'a', 'Determines moisture in pharmaceuticals'),
  ('Non-aqueous titration example?', 'Acid-base in water', 'EDTA', 'Glacial acetic acid', 'Redox in water', 'c', 'Uses solvents like glacial acetic acid'),
  ('Purpose of sterilization?', 'Reduce microbes', 'Eliminate all microbes', 'Preserve color', 'Improve taste', 'b', 'Sterilization eliminates all microorganisms'),
  ('Heat-sensitive drugs sterilization?', 'Dry heat', 'Moist heat', 'Filtration', 'Radiation', 'c', 'Filtration (0.22 μm) for heat-sensitive drugs'),
  ('Bacteriostatic vs bactericidal?', 'Static kills', 'Static inhibits, cidal kills', 'No difference', 'Same', 'b', 'Bactericidal kills; bacteriostatic inhibits'),
  ('Fastidious organisms media?', 'Simple', 'Enriched', 'Selective', 'Differential', 'b', 'Enriched media with extra nutrients'),
  ('What is endotoxin?', 'Cell wall component', 'Released toxin', 'Fungal metabolite', 'Viral protein', 'a', 'LPS on gram-negative bacteria outer membrane'),
  ('USP <71> test for?', 'Viable microbes', 'Water content', 'pH', 'Color', 'a', 'Detects viable microorganisms'),
  ('Sterilization validation organism?', 'E. coli', 'Bacillus atrophaeus', 'S. aureus', 'Candida', 'b', 'Bacillus atrophaeus spores validate sterilization'),
  ('Tween 80 in media for?', 'Osmotic pressure', 'Reduce surface tension', 'Increase pH', 'Preservative', 'b', 'Reduces surface tension for fastidious growth'),
  ('Mycoplasma detection methods?', 'PCR', 'Culture', 'ELISA', 'All methods', 'd', 'Uses culture, PCR, and ELISA'),
  ('Preservative efficacy test checks?', 'Stability', 'Effectiveness', 'Potency', 'Dissolution', 'b', 'Verifies preservative against microbes'),
  ('Primary enzyme function?', 'Provide energy', 'Catalyze reactions', 'Store info', 'Transport', 'b', 'Enzymes lower activation energy'),
  ('Vitamin B3 coenzyme?', 'CoA', 'NAD+', 'FAD', 'TPP', 'b', 'NAD+ derived from niacin'),
  ('Mitochondria primary function?', 'Protein synthesis', 'ATP production', 'Photosynthesis', 'Store DNA', 'b', 'Produces ATP via oxidative phosphorylation'),
  ('DNA replication enzyme?', 'RNA polymerase', 'DNA polymerase', 'Protease', 'Lipase', 'b', 'Synthesizes new DNA strands'),
  ('Normal fasting glucose?', '50-80', '70-100', '100-150', '150-200', 'b', 'Normal is 70-100 mg/dL'),
  ('Glucose elevation hormone?', 'Insulin', 'Glucagon', 'Cortisol', 'Glucagon/cortisol', 'd', 'Both increase glucose'),
  ('Albumin function?', 'Oxygen', 'Osmotic pressure', 'Immunity', 'Clotting', 'b', 'Maintains osmotic pressure'),
  ('Michaelis-Menten describes?', 'Enzyme kinetics', 'Absorption', 'Toxicity', 'Synthesis', 'a', 'Describes enzyme kinetics'),
  ('Maximum ATP from glucose?', 'Glycolysis', 'With Krebs', 'Complete oxidation', 'Lipids', 'c', 'Produces 30-32 ATP'),
  ('Lipoprotein function?', 'Enzymes', 'Transport lipids', 'Immunity', 'Oxygen', 'b', 'Transports lipids in blood'),
  ('What is toxicity?', 'Beneficial', 'Adverse from overdose', 'Absorption rate', 'Efficacy', 'b', 'Harmful effects from excess dose'),
  ('Acute vs chronic toxicity?', 'Acute reversible', 'Acute from single', 'Acute mild', 'No difference', 'b', 'Acute: single; chronic: repeated'),
  ('Teratogenicity causes?', 'Cancer', 'Mutations', 'Birth defects', 'Skin reactions', 'c', 'Causes birth defects'),
  ('Susceptible organ?', 'Skin', 'Kidney', 'Hair', 'Nails', 'b', 'Due to filtration concentration'),
  ('What is LD50?', '50% effect', 'Lethal to 50%', '50% adverse', '50% absorption', 'b', 'Lethal dose to 50%'),
  ('Mutagenicity means?', 'Alter DNA', 'Cause fever', 'Weight loss', 'Vision loss', 'a', 'Alters DNA sequence'),
  ('Mutagenicity test?', 'Ames', 'Draize', 'LD50', 'Bioavailability', 'a', 'Ames uses Salmonella'),
  ('Organ-specific toxicity?', 'Multiple organs', 'Specific organ', 'Nervous system', 'Skin', 'b', 'Affects particular organs'),
  ('NOAEL purpose?', 'Max safe dose', 'No adverse effects', 'Efficacy', 'Absorption', 'b', 'Highest dose with no effects'),
  ('Drug injury gene?', 'HLA', 'CYP450', 'TPMT', 'NAT', 'b', 'CYP450 affects metabolism'),
  ('Isomers vs homologs?', 'Different formulas', 'Same functional', 'Same formula', 'All above', 'd', 'Isomers: same formula; homologs: differ by CH2'),
  ('C6H5Cl IUPAC name?', 'Chlorobenzene', 'Phenyl chloride', 'Benzene chloride', 'Chloro-benzene', 'a', 'IUPAC: chlorobenzene'),
  ('Carboxylic acid group?', '-OH', '-CHO', '-COOH', '-C≡N', 'c', 'Has -COOH group'),
  ('Benzene bonds?', 'Single', 'Double', 'Alternating', 'Triple', 'c', 'Resonance-stabilized aromatic'),
  ('Carbon oxidation in CO2?', '+2', '+4', '-2', '-4', 'b', 'Oxidation state +4'),
  ('Which is nucleophile?', 'BF3', 'AlCl3', 'NH3', 'H+', 'c', 'NH3 is nucleophile'),
  ('Primary alcohol oxidation product?', 'Secondary', 'Aldehydes', 'Ketones', 'Carboxylic', 'b', 'Oxidizes to aldehydes'),
  ('Glucose vs fructose?', 'Different C', 'Different H', 'Different functional', 'Same', 'c', 'Aldose vs ketose'),
  ('Alkene to alcohol reaction?', 'Hydrogenation', 'Hydration', 'Oxidation', 'Esterification', 'b', 'Hydration adds H2O'),
  ('Tautomerism is?', 'Interconverting isomers', 'Same formula', 'Optical', 'Geometric', 'a', 'Keto-enol interconversion'),
  ('HPLC principle?', 'Boiling points', 'Partition', 'Radioactivity', 'Magnetism', 'b', 'Separates by partition'),
  ('Reference standard purpose?', 'Cost reduction', 'Serve as comparison', 'Improve stability', 'Reduce time', 'b', 'Comparison for identification'),
  ('Rf value in TLC?', 'Compound distance', 'Flow rate', 'Retention factor', 'Refractive index', 'a', 'Compound/solvent ratio'),
  ('Limit of Quantification?', 'Min detectable', 'Min quantifiable', 'Max measurable', '50% response', 'b', 'Minimum with accuracy'),
  ('Elemental composition technique?', 'GC-FID', 'Atomic Absorption', 'HPLC', 'NMR', 'b', 'Atomic Absorption'),
  ('Internal standards purpose?', 'Cost', 'Accuracy', 'Stability', 'Solubility', 'b', 'Compensates variations'),
  ('Mass spectrometry uses?', 'Weight', 'Structure', 'Quantification', 'All methods', 'd', 'Multiple applications'),
  ('Fluorimetry principle?', 'Emission', 'Absorption', 'Reflection', 'Radioactivity', 'a', 'Measures emission'),
  ('Derivatization purpose?', 'Solubility', 'Improve detection', 'Reduce toxicity', 'Taste', 'b', 'Improves detectability'),
  ('Retention time significance?', 'To detector', 'On column', 'For separation', 'Column travel', 'b', 'Indicates interaction'),
  ('GMP stands for?', 'Good Manufacturing', 'Great Medicine', 'General Medicinal', 'Government', 'a', 'Good Manufacturing Practice'),
  ('Batch record review objective?', 'Cost reduction', 'Verify procedures', 'Improve taste', 'Increase speed', 'b', 'Ensures compliance'),
  ('Environmental monitoring detects?', 'Pollution', 'Microbial contamination', 'Noise', 'Equipment', 'b', 'Airborne microbes'),
  ('Change control purpose?', 'Prevent changes', 'Increase time', 'Reduce employees', 'Appearance', 'a', 'Prevents quality issues'),
  ('Cleaning validation uses?', 'Visual', 'Analytical', 'No validation', 'Annual', 'b', 'Analytical verification'),
  ('CAPA stands for?', 'Corrective Preventive', 'Change Assessment', 'Comprehensive Analysis', 'Clinical Assessment', 'a', 'Corrective Preventive Action'),
  ('Deviation investigation identifies?', 'Root causes', 'Speed increase', 'Testing reduction', 'Documentation', 'a', 'Root causes and prevention'),
  ('Qualification establishes?', 'Cost', 'System suitability', 'Color', 'Training', 'b', 'System suitability'),
  ('Pharmaceutical waste disposal?', 'Trash', 'Proper treatment', 'No requirements', 'Underground', 'b', 'Proper segregation/treatment'),
  ('Quality Agreement purpose?', 'Cost reduction', 'Define requirements', 'Eliminate testing', 'No purpose', 'b', 'Defines quality standards')
) as q(question_text, option_a, option_b, option_c, option_d, correct_answer, explanation);
