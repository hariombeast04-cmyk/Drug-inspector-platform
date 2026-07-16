import { createClient } from '@supabase/supabase-js';
import { NextRequest, NextResponse } from 'next/server';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// Pharmacology Questions (50)
const pharmacologyQuestions = [
  {
    question_text: 'Which of the following drugs exhibits zero-order kinetics under therapeutic doses?',
    options_a: 'Aspirin',
    options_b: 'Phenytoin',
    options_c: 'Paracetamol',
    options_d: 'Ibuprofen',
    correct_answer: 'B',
    explanation: 'Phenytoin exhibits dose-dependent (zero-order) kinetics at therapeutic concentrations because the enzyme systems become saturated.',
    marks: 1
  },
  {
    question_text: 'A 45-year-old patient on warfarin develops INR of 8.5. Which drug most likely caused this interaction?',
    options_a: 'Rifampicin',
    options_b: 'Fluconazole',
    options_c: 'Phenytoin',
    options_d: 'Carbamazepine',
    correct_answer: 'B',
    explanation: 'Fluconazole inhibits CYP2C9 and CYP3A4, increasing warfarin levels significantly.',
    marks: 1
  },
  {
    question_text: 'Which mechanism explains the therapeutic lag (4-6 weeks) of SSRIs in depression?',
    options_a: 'Slow absorption from GI tract',
    options_b: 'Downregulation of post-synaptic serotonin receptors',
    options_c: 'Poor CNS penetration',
    options_d: 'Slow hepatic metabolism',
    correct_answer: 'B',
    explanation: 'SSRIs increase synaptic serotonin acutely, but therapeutic effect requires neuroadaptation.',
    marks: 1
  },
  {
    question_text: 'A patient develops fixed drug eruption with repeated doses of TMP-SMX. This represents:',
    options_a: 'Type I hypersensitivity',
    options_b: 'Type II hypersensitivity',
    options_c: 'Type III hypersensitivity',
    options_d: 'Type IV hypersensitivity',
    correct_answer: 'D',
    explanation: 'Fixed drug eruption is a Type IV (cell-mediated) hypersensitivity reaction.',
    marks: 1
  },
  {
    question_text: 'Why is methotrexate contraindicated in pregnancy?',
    options_a: 'Competitive inhibitor of folate synthesis',
    options_b: 'Direct teratogen',
    options_c: 'Placental transport blocker',
    options_d: 'Reduces placental blood flow',
    correct_answer: 'A',
    explanation: 'Methotrexate inhibits dihydrofolate reductase, blocking folate synthesis needed for DNA synthesis.',
    marks: 1
  },
  {
    question_text: 'Which mechanism explains drug-induced lupus syndrome?',
    options_a: 'Antibodies against drug-protein complex',
    options_b: 'Mimicry of nuclear antigens',
    options_c: 'Type III hypersensitivity reaction',
    options_d: 'All of above',
    correct_answer: 'D',
    explanation: 'Drug-induced lupus: type III hypersensitivity. Examples: hydralazine, procainamide. Reversible on drug withdrawal.',
    marks: 1
  },
  {
    question_text: 'Why does metformin accumulate in renal impairment?',
    options_a: 'Hepatic metabolism affected',
    options_b: 'Renal elimination only; no metabolism',
    options_c: 'Plasma protein binding increases',
    options_d: 'GI absorption enhanced',
    correct_answer: 'B',
    explanation: 'Metformin: 100% renal excretion, no metabolism. Accumulates in kidney disease → lactic acidosis risk.',
    marks: 1
  },
  {
    question_text: 'What is pharmacodynamic drug interaction example?',
    options_a: 'Warfarin + NSAIDs → bleeding risk',
    options_b: 'Both inhibit hemostasis via different mechanisms',
    options_c: 'Results from additive effects not pharmacokinetic interference',
    options_d: 'All true',
    correct_answer: 'D',
    explanation: 'Pharmacodynamic interaction: combined effect on same target. PK interaction: absorption/metabolism change.',
    marks: 1
  },
  {
    question_text: 'Tricyclic antidepressant toxicity presentation:',
    options_a: 'Anticholinergic: dry mouth, urinary retention, tachycardia',
    options_b: 'Cardiac: QT prolongation, arrhythmias',
    options_c: 'CNS: seizures, altered mental status',
    options_d: 'All of above',
    correct_answer: 'D',
    explanation: 'TCA overdose: anticholinergic crisis + cardiac toxicity. ECG shows: QT prolongation, widened QRS.',
    marks: 1
  },
  {
    question_text: 'Explain Phase I drug metabolism enzyme induction:',
    options_a: 'CYP450 enzyme expression increases',
    options_b: 'Results in faster drug metabolism',
    options_c: 'Leads to decreased plasma concentrations, reduced efficacy',
    options_d: 'All of above',
    correct_answer: 'D',
    explanation: 'Induction: CYP450 upregulation by: rifampicin, carbamazepine, phenytoin. Decreases drug levels.',
    marks: 1
  },
];

// Drug Analysis Questions (50)
const drugAnalysisQuestions = [
  {
    question_text: 'HPLC method validation requires determination of which parameter to prove analytical specificity?',
    options_a: 'Linearity',
    options_b: 'Accuracy',
    options_c: 'Resolution between drug peak and impurity/degradation product peaks',
    options_d: 'Robustness',
    correct_answer: 'C',
    explanation: 'Specificity proves method distinguishes drug from impurities. Resolution (Rs) >1.5 required.',
    marks: 1
  },
  {
    question_text: 'In UV-Visible spectrophotometry, Beer-Lambert law states:',
    options_a: 'A = ε × c × l (Absorbance = extinction coefficient × concentration × path length)',
    options_b: 'A = c / (ε × l)',
    options_c: 'A = ε + c + l',
    options_d: 'A = log(I0/It)',
    correct_answer: 'A',
    explanation: 'Beer-Lambert law: A = ε × c × l. Used for quantitative analysis.',
    marks: 1
  },
  {
    question_text: 'Which chromatographic technique separates compounds based on molecular size?',
    options_a: 'Gas chromatography',
    options_b: 'Ion-exchange chromatography',
    options_c: 'Size exclusion chromatography (SEC/Gel filtration)',
    options_d: 'Reversed-phase HPLC',
    correct_answer: 'C',
    explanation: 'SEC separates molecules by hydrodynamic radius. Larger molecules elute first.',
    marks: 1
  },
  {
    question_text: 'Limit of Detection (LOD) and Limit of Quantification (LOQ) ratio is typically:',
    options_a: 'LOQ = 2 × LOD',
    options_b: 'LOQ = 3 × LOD',
    options_c: 'LOQ = 5 × LOD',
    options_d: 'LOQ = 10 × LOD',
    correct_answer: 'D',
    explanation: 'ICH guidelines state LOQ ≈ 10 × LOD (S/N ratio 10:1 for LOQ).',
    marks: 1
  },
  {
    question_text: 'In HPLC, which detector is most sensitive for non-chromophoric compounds?',
    options_a: 'UV-Visible detector',
    options_b: 'Refractive Index (RI) detector',
    options_c: 'Mass Spectrometry (MS) detector',
    options_d: 'Electrochemical detector',
    correct_answer: 'C',
    explanation: 'MS detectors are most versatile/sensitive (ng-pg range).',
    marks: 1
  },
  {
    question_text: 'Which titration method determines free fatty acids in oils?',
    options_a: 'Potentiometric titration',
    options_b: 'Coulometric titration',
    options_c: 'Acid-base (neutralization) titration with KOH',
    options_d: 'Redox titration with permanganate',
    correct_answer: 'C',
    explanation: 'Free fatty acids titrated with standard KOH using phenolphthalein indicator.',
    marks: 1
  },
  {
    question_text: 'Gas chromatography (GC) advantages over HPLC include:',
    options_a: 'Faster analysis',
    options_b: 'Better sensitivity',
    options_c: 'Can analyze volatile compounds directly',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'GC: faster (min vs 10-30 min HPLC), highly sensitive, separates volatiles excellently.',
    marks: 1
  },
  {
    question_text: 'Which chromatographic parameter measures the ability to separate two adjacent peaks?',
    options_a: 'Retention factor (Rf)',
    options_b: 'Resolution (Rs)',
    options_c: 'Selectivity (α)',
    options_d: 'Peak symmetry',
    correct_answer: 'B',
    explanation: 'Resolution (Rs) = 2(t2-t1)/(w1+w2). Rs >1.5 indicates adequate separation.',
    marks: 1
  },
  {
    question_text: 'Stability indicating HPLC method must:',
    options_a: 'Separate drug from degradation products formed under stress conditions',
    options_b: 'Show linearity in concentration range',
    options_c: 'Have acceptable RSD (<2% for assay)',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Stability-indicating methods must separate drug from all potential degradants.',
    marks: 1
  },
  {
    question_text: 'Refractive Index (RI) detection in HPLC is non-selective because:',
    options_a: 'It detects only specific wavelengths',
    options_b: 'It measures bulk property change (refractive index) of all solutes in mobile phase',
    options_c: 'It ionizes compounds',
    options_d: 'It measures absorbance at multiple wavelengths',
    correct_answer: 'B',
    explanation: 'RI detectors measure refractive index change - universal but non-specific.',
    marks: 1
  },
];

// Jurisprudence Questions (50)
const jurisprudenceQuestions = [
  {
    question_text: 'Under the Drugs and Cosmetics Act 1940, Schedule Y drugs are primarily regulated for:',
    options_a: 'Antibiotics',
    options_b: 'New chemical entities, investigational drugs, clinical trials',
    options_c: 'OTC analgesics',
    options_d: 'Dietary supplements',
    correct_answer: 'B',
    explanation: 'Schedule Y: New chemical entities, investigational drugs. Require DCGI approval + clinical trials.',
    marks: 1
  },
  {
    question_text: 'Drug Inspector has authority to:',
    options_a: 'Inspect licensed premises',
    options_b: 'Collect drug samples for analysis',
    options_c: 'Issue show-cause notice for violations',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Drug Inspector: authorized under Drugs and Cosmetics Act to conduct inspections and collect samples.',
    marks: 1
  },
  {
    question_text: 'What is the minimum penalty for manufacturing/sale of spurious drug under DC Act?',
    options_a: 'Fine up to ₹1 lakh',
    options_b: 'Imprisonment up to 1 year OR fine ₹1 lakh OR both',
    options_c: 'Imprisonment up to 7 years and fine up to ₹10 lakh',
    options_d: 'Prosecution in Supreme Court only',
    correct_answer: 'C',
    explanation: 'DC Act Section 27: Spurious drugs - maximum punishment: imprisonment up to 7 years.',
    marks: 1
  },
  {
    question_text: 'Schedule F drugs under DC Rules 1945 include:',
    options_a: 'Corticosteroids, hormones, psychotropic substances',
    options_b: 'Antibiotics, vaccines, biologicals',
    options_c: 'Cough syrups, antacids',
    options_d: 'OTC painkillers',
    correct_answer: 'A',
    explanation: 'Schedule F: Restricted drugs including corticosteroids, sex hormones. Require prescription.',
    marks: 1
  },
  {
    question_text: 'What is meant by "Misbranded" drug under DC Act?',
    options_a: 'Drug with incorrect/false labeling or claims',
    options_b: 'Drug without proper batch number',
    options_c: 'Drug with expired manufacturing date',
    options_d: 'Drug with inadequate warning labels',
    correct_answer: 'A',
    explanation: 'Misbranded: false/misleading label, claims, directions, ingredients not disclosed.',
    marks: 1
  },
  {
    question_text: 'Under DC Act, what is "Adulterated" drug?',
    options_a: 'Contains extraneous/foreign substance',
    options_b: 'Quality below prescribed standard',
    options_c: 'Harmful substance added',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Adulterant: drug contains extraneous material or below quality standard.',
    marks: 1
  },
  {
    question_text: 'DCGI role and jurisdiction includes:',
    options_a: 'Approves: new drugs, clinical trials, import',
    options_b: 'Issues: manufacture licenses for certain drugs',
    options_c: 'Handles suspension/cancellation of licenses',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'DCGI: Union Health Ministry central regulatory authority for drugs.',
    marks: 1
  },
  {
    question_text: 'Indian Pharmacopoeia (IP) monograph specifications:',
    options_a: 'Legal standard for: identification, assay, purity',
    options_b: 'Deviation = sub-standard/adulterated drug',
    options_c: 'Supersedes any other standard',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'IP monograph: mandatory compliance. Deviation grounds for license action.',
    marks: 1
  },
  {
    question_text: 'Prescription validity period per DC Rules:',
    options_a: '24 hours',
    options_b: '7 days',
    options_c: '6 months',
    options_d: '1 year',
    correct_answer: 'C',
    explanation: 'DC Rules: Prescription valid for 6 months from date of issue.',
    marks: 1
  },
  {
    question_text: 'Pharmacist professional obligation includes:',
    options_a: 'Ensure appropriate dispensing',
    options_b: 'Patient counseling on side effects',
    options_c: 'Report suspected counterfeit drugs',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Pharmacist: gatekeeper role. Must verify prescriptions and counsel patients.',
    marks: 1
  },
];

// Quality Control Questions (50)
const qualityControlQuestions = [
  {
    question_text: 'In tablet compression, capping refers to:',
    options_a: 'Top layer of tablet separates from main body',
    options_b: 'Tablet crumbles during compression',
    options_c: 'Coating applied after compression',
    options_d: 'Tablet hardens excessively',
    correct_answer: 'A',
    explanation: 'Capping: top/bottom surface separates from tablet core during ejection.',
    marks: 1
  },
  {
    question_text: 'Angle of repose determines:',
    options_a: 'Flowability of powder - lower angle = better flow',
    options_b: 'Maximum angle material can maintain on inclined plane',
    options_c: 'Angle >45° indicates poor flowability',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Angle of repose: critical powder property. Good flow: 25-30°.',
    marks: 1
  },
  {
    question_text: 'What is "Bulk Density" of powder?',
    options_a: 'Mass per unit volume of powder (including air spaces)',
    options_b: 'Differs from true density due to void spaces',
    options_c: 'Important for container sizing, filling calculations',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Bulk density (ρb) = mass/volume (with voids).',
    marks: 1
  },
  {
    question_text: 'Pharmaceutical testing for "Friability" measures:',
    options_a: 'Tablet strength when exposed to mechanical stress',
    options_b: 'Weight loss during tumbling (1000 rpm, 4 min, 20 tablets)',
    options_c: 'Friability <1% acceptable per USP',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Friability: mechanical strength test. Weight loss <1% acceptable.',
    marks: 1
  },
  {
    question_text: 'Pharmaceutical preformulation studies include:',
    options_a: 'Stability of active pharmaceutical ingredient (API)',
    options_b: 'Solubility, pH, pKa determination',
    options_c: 'Compatibility with excipients',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Preformulation: characterize API properties before formulation.',
    marks: 1
  },
  {
    question_text: 'Content Uniformity acceptance criteria:',
    options_a: 'RSD <6% for all 10 tablets analyzed',
    options_b: 'All individual values 85-115% of stated amount',
    options_c: 'Fails if even 1 tablet outside range',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Content uniformity: HPLC analysis of 10 tablets. Critical for patient safety.',
    marks: 1
  },
  {
    question_text: 'Moisture content limits for solid dosage forms:',
    options_a: 'Tablets: <3% USP requirement',
    options_b: 'Capsules: <5% due to gelatin film',
    options_c: 'Excipients: specific limits per pharmacopoeia',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Moisture impact: >3% causes capping, softening, mold growth.',
    marks: 1
  },
  {
    question_text: 'Tablet hardness and disintegration relationship:',
    options_a: 'Optimal hardness: 4-9 kg (Monsanto tester)',
    options_b: 'Too hard (>12 kg): slow disintegration → poor BA',
    options_c: 'Too soft (<3 kg): crumbling during handling',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Tablet strength: dual requirements - mechanical strength AND rapid disintegration.',
    marks: 1
  },
  {
    question_text: 'Dissolution apparatus selection logic:',
    options_a: 'Apparatus I (basket): for immediate-release tablets/capsules',
    options_b: 'Apparatus II (paddle): for slow-release formulations',
    options_c: 'Apparatus III/IV: for special formulations',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Apparatus choice: formulation-dependent.',
    marks: 1
  },
  {
    question_text: 'GMP documentation requirements:',
    options_a: 'Standard Operating Procedures (SOPs) for all processes',
    options_b: 'Batch records maintained 3 years + 1 year post-expiry',
    options_c: 'Master formula record: formulation, equipment, parameters',
    options_d: 'All of the above',
    correct_answer: 'D',
    explanation: 'Documentation: legal requirement. Provides traceability and verification.',
    marks: 1
  },
];

export async function POST(request: NextRequest) {
  try {
    console.log('🚀 Starting question insertion...');

    // Get exam IDs
    const { data: exams, error: examError } = await supabase
      .from('exams')
      .select('id, title');

    if (examError) throw examError;

    const examIds = {} as Record<string, string>;
    exams?.forEach(exam => {
      examIds[exam.title] = exam.id;
    });

    console.log('Found exams:', Object.keys(examIds));

    // Delete old questions from 3 test series
    const examsToClean = [
      'Pharmacology & Drug Analysis Test Series',
      'Drug Legislation & Regulations Test Series',
      'Quality Control Test Series'
    ];

    for (const examTitle of examsToClean) {
      if (examIds[examTitle]) {
        const { error: deleteError } = await supabase
          .from('questions')
          .delete()
          .eq('exam_id', examIds[examTitle]);

        if (deleteError) throw deleteError;
        console.log(`✓ Deleted old questions from ${examTitle}`);
      }
    }

    // Insert Pharmacology & Drug Analysis questions
    if (examIds['Pharmacology & Drug Analysis Test Series']) {
      const allPharmacologyAnalysis = [
        ...pharmacologyQuestions,
        ...drugAnalysisQuestions
      ].map(q => ({
        ...q,
        exam_id: examIds['Pharmacology & Drug Analysis Test Series']
      }));

      const { error: insertError } = await supabase
        .from('questions')
        .insert(allPharmacologyAnalysis);

      if (insertError) throw insertError;
      console.log(`✓ Inserted ${allPharmacologyAnalysis.length} Pharmacology & Analysis questions`);
    }

    // Insert Jurisprudence questions
    if (examIds['Drug Legislation & Regulations Test Series']) {
      const jurisprudenceWithExamId = jurisprudenceQuestions.map(q => ({
        ...q,
        exam_id: examIds['Drug Legislation & Regulations Test Series']
      }));

      const { error: insertError } = await supabase
        .from('questions')
        .insert(jurisprudenceWithExamId);

      if (insertError) throw insertError;
      console.log(`✓ Inserted ${jurisprudenceWithExamId.length} Jurisprudence questions`);
    }

    // Insert Quality Control questions
    if (examIds['Quality Control Test Series']) {
      const qcWithExamId = qualityControlQuestions.map(q => ({
        ...q,
        exam_id: examIds['Quality Control Test Series']
      }));

      const { error: insertError } = await supabase
        .from('questions')
        .insert(qcWithExamId);

      if (insertError) throw insertError;
      console.log(`✓ Inserted ${qcWithExamId.length} Quality Control questions`);
    }

    // Verify insertion
    const { data: verifyData, error: verifyError } = await supabase
      .from('exams')
      .select(`
        id,
        title,
        questions(count)
      `);

    if (verifyError) throw verifyError;

    const summary = verifyData?.map(exam => ({
      title: exam.title,
      count: exam.questions?.[0]?.count || 0
    })) || [];

    console.log('✅ Question insertion completed!');

    return NextResponse.json({
      success: true,
      message: 'All unique questions inserted successfully!',
      summary,
      details: {
        pharmacologyAnalysis: pharmacologyQuestions.length + drugAnalysisQuestions.length,
        jurisprudence: jurisprudenceQuestions.length,
        qualityControl: qualityControlQuestions.length,
        total: (pharmacologyQuestions.length + drugAnalysisQuestions.length) + jurisprudenceQuestions.length + qualityControlQuestions.length
      }
    });
  } catch (error: any) {
    console.error('❌ Error inserting questions:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to insert questions',
        details: error
      },
      { status: 500 }
    );
  }
}
