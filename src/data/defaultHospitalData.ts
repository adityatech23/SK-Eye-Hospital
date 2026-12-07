import type { HospitalContentState } from '../types/hospital.ts';

export const DEFAULT_HOSPITAL_DATA: HospitalContentState = {
  profile: {
    name: 'SK Eye Hospital',
    tagline: 'See the World Clearly. Experience Better Eye Care.',
    address: '[Placeholder Address — Update Street & Building Details]',
    cityStateZip: '[City, State, Postal Code — Pending Hospital Verification]',
    phoneDisplay: '+91 00000 00000 (Placeholder)',
    phoneHref: 'tel:+910000000000',
    whatsappNumber: '910000000000',
    email: 'appointments@skeyehospital-placeholder.example',
    timings: {
      weekdays: 'Monday – Friday: [Timings Pending Confirmation, e.g., 9:00 AM – 6:00 PM]',
      saturday: 'Saturday: [Timings Pending Confirmation, e.g., 9:00 AM – 2:00 PM]',
      sunday: 'Sunday: [Schedule Pending Confirmation]',
      emergencyNote: 'Urgent care availability and after-hours protocol to be confirmed by hospital administration.',
    },
    mapCoordinates: {
      lat: 19.076,
      lng: 72.8777,
      isPlaceholderLocation: true,
    },
    about: {
      introduction:
        'SK Eye Hospital is dedicated to structured, patient-centred ophthalmic evaluation and guidance. This institutional profile is structured for immediate review and customization with verified hospital details.',
      mission:
        'To provide attentive, accessible, and ethical eye care supported by clear patient communication and modern clinical assessment.',
      vision:
        'To serve the community as a trusted eye-care institution where every patient receives clear answers, respectful care, and personalized guidance.',
      philosophy:
        'We believe eye care begins with listening. Every consultation prioritizes thorough clinical evaluation, transparent discussion of findings, and unhurried guidance tailored to each individual.',
      patientApproach:
        'From reception check-in to diagnostic imaging and doctor consultation, our care journey is organized to minimize anxiety, keep wait times clear, and explain every step in plain language.',
      infrastructureOverview:
        '[Editable Infrastructure Placeholder — Update with verified clinic floors, consultation room count, diagnostic equipment specifications, and surgical theatre availability once confirmed by hospital leadership.]',
      isPlaceholderContent: true,
    },
  },
  services: [
    {
      id: 'srv-cataract',
      slug: 'cataract-care',
      title: 'Cataract Care',
      shortDescription:
        'Comprehensive lens clouding assessment, visual function evaluation, and individualized surgical or non-surgical counselling.',
      overview:
        'Cataract evaluation at SK Eye Hospital focuses on understanding how lens changes affect your everyday vision—such as reading, driving, or glare sensitivity—followed by a structured discussion of suitable care pathways.',
      evaluationSteps: [
        'Visual acuity and refraction assessment',
        'Slit-lamp biomicroscopy examination of the crystalline lens',
        'Dilated retinal evaluation to check overall ocular health',
        'Personalized discussion of lens options and lifestyle needs',
      ],
      whoShouldConsult:
        'Individuals experiencing progressive blurring, glare around lights at night, faded colour perception, or frequent spectacle prescription changes.',
      diagnosticNotes:
        'Final diagnostic equipment list and surgical scheduling availability to be verified by the clinical team.',
      iconKey: 'cataract',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm service availability & specialist schedule',
      faqs: [
        {
          question: 'What happens during an initial cataract evaluation?',
          answer:
            'Your ophthalmologist evaluates visual clarity, inspects the lens using a slit lamp, and checks eye pressure and retinal health before discussing whether monitoring or surgery is appropriate.',
        },
        {
          question: 'Do I need dilation drops for the check-up?',
          answer:
            'Dilated eye examinations are commonly performed to examine the lens and retina thoroughly. Bring sunglasses and arrange assistance for travel home if advised.',
        },
      ],
    },
    {
      id: 'srv-glaucoma',
      slug: 'glaucoma-management',
      title: 'Glaucoma Management',
      shortDescription:
        'Structured intraocular pressure screening, optic nerve monitoring, and long-term care guidance.',
      overview:
        'Because glaucoma often develops without early symptoms, systematic eye pressure checks and optic nerve assessment are essential for protecting peripheral and central vision over time.',
      evaluationSteps: [
        'Intraocular pressure (IOP) measurement',
        'Optic nerve head clinical examination',
        'Visual field and nerve fibre evaluation as clinically indicated',
        'Ongoing follow-up and drop-adherence guidance',
      ],
      whoShouldConsult:
        'Adults over 40, individuals with a family history of glaucoma, or patients referred for elevated eye pressure or optic nerve findings.',
      diagnosticNotes:
        'Specific diagnostic modalities available onsite to be confirmed by hospital administration.',
      iconKey: 'glaucoma',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm glaucoma clinic days & equipment',
      faqs: [
        {
          question: 'Is glaucoma screening painful?',
          answer:
            'Routine eye pressure measurement and optic nerve checks are quick and non-invasive; numbing drops are used if contact tonometry is performed.',
        },
      ],
    },
    {
      id: 'srv-retina',
      slug: 'retina-care',
      title: 'Retina Care',
      shortDescription:
        'Medical retina consultations for macular changes, floaters, flashes, and retinal vascular health.',
      overview:
        'Retina consultations evaluate the light-sensitive tissue at the back of the eye to assess floaters, sudden visual distortions, macular concerns, and systemic health effects on retinal vessels.',
      evaluationSteps: [
        'Dilated fundus and macular examination',
        'Detailed review of systemic medical history',
        'Retinal imaging review when clinically indicated',
        'Clear explanation of monitoring or treatment options',
      ],
      whoShouldConsult:
        'Patients noticing new floaters, light flashes, distorted straight lines, or those referred for retinal evaluation.',
      diagnosticNotes:
        'Retinal imaging availability and sub-specialist consultation timings pending hospital confirmation.',
      iconKey: 'retina',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm retina specialist availability',
      faqs: [
        {
          question: 'How long does a dilated retina check-up take?',
          answer:
            'Allow extra time during your visit for dilating drops to take effect before the ophthalmologist examines the back of the eye.',
        },
      ],
    },
    {
      id: 'srv-general',
      slug: 'general-ophthalmology',
      title: 'General Ophthalmology',
      shortDescription:
        'Routine comprehensive eye check-ups, refraction testing, eye infection care, and preventive vision screening.',
      overview:
        'General ophthalmology serves as the primary point of care for everyday eye concerns—including vision changes, redness, irritation, headaches related to eye strain, and routine preventive check-ups.',
      evaluationSteps: [
        'Visual acuity and spectacle prescription assessment',
        'Anterior segment slit-lamp check',
        'Eye pressure screening and external eyelid examination',
        'Guidance on eye hygiene, strain reduction, and follow-up care',
      ],
      whoShouldConsult:
        'Adults and seniors seeking a routine eye examination, updated glasses prescription, or evaluation of acute eye discomfort.',
      diagnosticNotes:
        'Standard outpatient consultation workflow; confirm daily OPD hours with reception.',
      iconKey: 'general',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm outpatient consultation timings',
      faqs: [
        {
          question: 'How often should an adult schedule a routine eye check-up?',
          answer:
            'Routine check-up intervals vary by age, spectacle use, and medical history. Your ophthalmologist will advise a personalized follow-up schedule.',
        },
      ],
    },
    {
      id: 'srv-pediatric',
      slug: 'pediatric-eye-care',
      title: 'Pediatric Eye Care',
      shortDescription:
        'Gentle, age-appropriate vision screening, squint evaluation, and refractive assessment for children.',
      overview:
        'Early visual development plays a vital role in learning and daily confidence. Pediatric eye consultations use calm, child-friendly examination methods tailored to each developmental stage.',
      evaluationSteps: [
        'Age-adapted visual acuity assessment',
        'Eye alignment and binocular vision screening',
        'Cycloplegic refraction check when needed',
        'Clear, supportive discussion with parents and caregivers',
      ],
      whoShouldConsult:
        'Children experiencing squinting, frequent eye rubbing, difficulty seeing the classroom board, or referred from school vision screenings.',
      diagnosticNotes:
        'Pediatric specialist availability and designated consultation hours pending administrator confirmation.',
      iconKey: 'pediatric',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm pediatric eye care schedule',
      faqs: [
        {
          question: 'How should parents prepare a child for an eye examination?',
          answer:
            'Bring existing glasses, school screening notes, and plan around times when your child is rested and comfortable.',
        },
      ],
    },
    {
      id: 'srv-lasik',
      slug: 'lasik-and-vision-correction',
      title: 'LASIK and Vision Correction',
      shortDescription:
        'Pre-procedure suitability screening and counselling for refractive vision correction options.',
      overview:
        'Refractive consultations assess corneal thickness, prescription stability, and tear film health to determine whether vision correction procedures are clinically suitable for your eyes.',
      evaluationSteps: [
        'Prescription stability review over recent visits',
        'Corneal curvature and surface evaluation',
        'Pupil and tear-film screening',
        'Balanced counselling on suitability, expectations, and alternatives',
      ],
      whoShouldConsult:
        'Adults with stable spectacle or contact lens prescriptions exploring refractive correction options.',
      diagnosticNotes:
        'Availability of onsite refractive laser suite or partner referral pathway pending hospital verification.',
      iconKey: 'lasik',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm refractive suite availability',
      faqs: [
        {
          question: 'Do I need to stop wearing contact lenses before a LASIK evaluation?',
          answer:
            'Clinicians often advise pausing contact lens wear prior to corneal measurements; confirm exact preparation instructions when booking.',
        },
      ],
    },
    {
      id: 'srv-cornea',
      slug: 'cornea-care',
      title: 'Cornea Care',
      shortDescription:
        'Assessment and medical management of corneal infections, allergies, injuries, and surface irregularities.',
      overview:
        'The cornea provides the eye’s clear front focusing window. Cornea care focuses on diagnosing surface inflammation, infections, keratoconus screening, and ocular allergies.',
      evaluationSteps: [
        'Detailed slit-lamp corneal surface examination',
        'Fluorescein staining assessment when indicated',
        'Corneal contour evaluation as clinically required',
        'Targeted medical therapy and protective care instructions',
      ],
      whoShouldConsult:
        'Individuals with persistent redness, light sensitivity, corneal abrasion symptoms, or changing astigmatism.',
      diagnosticNotes:
        'Corneal topography availability and sub-specialty hours pending hospital confirmation.',
      iconKey: 'cornea',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm cornea clinic details',
      faqs: [
        {
          question: 'When should corneal redness or pain be evaluated promptly?',
          answer:
            'Sudden eye pain, discharge, blurred vision, or discomfort in contact lens wearers should be evaluated promptly by an ophthalmologist.',
        },
      ],
    },
    {
      id: 'srv-diabetic',
      slug: 'diabetic-eye-screening',
      title: 'Diabetic Eye Screening',
      shortDescription:
        'Periodic dilated eye screening to monitor retinal blood vessels in patients living with diabetes.',
      overview:
        'Diabetes can affect delicate retinal blood vessels before noticeable vision symptoms arise. Regular dilated eye screening supports timely detection and coordinated care with your physician.',
      evaluationSteps: [
        'Visual acuity and eye pressure check',
        'Dilated retinal vessel examination',
        'Structured screening report for your primary physician',
        'Guidance on recommended follow-up intervals',
      ],
      whoShouldConsult:
        'Individuals diagnosed with Type 1 or Type 2 diabetes due for annual or physician-recommended retinal screening.',
      diagnosticNotes:
        'Confirm dilated screening slot timings and report turnaround with hospital staff.',
      iconKey: 'diabetic',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm screening protocol & timings',
      faqs: [
        {
          question: 'Why is diabetic eye screening important even if my vision feels normal?',
          answer:
            'Early diabetic retinal changes often produce no noticeable symptoms, making periodic dilated examinations key to timely monitoring.',
        },
      ],
    },
    {
      id: 'srv-dryeye',
      slug: 'dry-eye-management',
      title: 'Dry Eye Management',
      shortDescription:
        'Evaluation of tear film stability, eyelid margin health, and relief strategies for ocular dryness and screen strain.',
      overview:
        'Burning, gritty sensations, watery eyes, and fluctuating clarity during screen work often stem from tear film imbalance or eyelid gland dysfunction. We assess underlying triggers to tailor relief.',
      evaluationSteps: [
        'Symptom questionnaire and environmental trigger review',
        'Tear break-up and ocular surface examination',
        'Eyelid margin and meibomian gland inspection',
        'Structured lubricant, eyelid hygiene, and ergonomic plan',
      ],
      whoShouldConsult:
        'Patients experiencing persistent burning, dryness, redness, or eye fatigue after reading or digital screen use.',
      diagnosticNotes:
        'Confirm specialized dry-eye therapies available onsite with hospital administration.',
      iconKey: 'dryeye',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm dry-eye clinic modalities',
      faqs: [
        {
          question: 'Why do dry eyes sometimes water excessively?',
          answer:
            'Ocular surface irritation can trigger reflex tearing, which does not lubricate the eye effectively if the tear film oil layer is imbalanced.',
        },
      ],
    },
    {
      id: 'srv-contactlens',
      slug: 'contact-lens-consultation',
      title: 'Contact Lens Consultation',
      shortDescription:
        'Corneal measurements, lens fitting guidance, and safe wear-and-hygiene education.',
      overview:
        'Proper contact lens fitting protects corneal comfort and oxygen supply. Our consultations assess eye measurements, tear quality, and lifestyle needs before recommending lens types.',
      evaluationSteps: [
        'Refraction and corneal curvature measurements',
        'Ocular surface and tear compatibility check',
        'Trial fit evaluation when clinically suitable',
        'Hands-on insertion, removal, and hygiene counselling',
      ],
      whoShouldConsult:
        'First-time contact lens wearers, patients needing astigmatic or multifocal fittings, or current wearers experiencing discomfort.',
      diagnosticNotes:
        'Optical and specialty lens fitting inventory to be confirmed by hospital administration.',
      iconKey: 'contactlens',
      verificationStatus: 'pending_review',
      availabilityNote: 'Pending Administrator Review — Confirm optical & lens fitting availability',
      faqs: [
        {
          question: 'Can anyone wear contact lenses?',
          answer:
            'Suitability depends on corneal health, tear film quality, and ability to maintain lens hygiene; an eye examination helps determine the safest option.',
        },
      ],
    },
  ],
  doctors: [
    {
      id: 'doc-placeholder-1',
      name: 'Doctor Profile 01 (Placeholder — Name Pending)',
      qualifications: '[Editable Placeholder — e.g., MBBS, MS Ophthalmology]',
      specialization: '[Editable Placeholder — General Ophthalmology & Cataract Care]',
      experience: '[Editable Placeholder — Years of Experience Pending Verification]',
      availability: '[Editable Placeholder — Consultation Days & Timings Pending]',
      bio: 'Placeholder clinical profile ready to be updated with verified doctor credentials, medical registration details, and outpatient schedule.',
      photoUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'doc-placeholder-2',
      name: 'Doctor Profile 02 (Placeholder — Name Pending)',
      qualifications: '[Editable Placeholder — Medical Qualifications Pending]',
      specialization: '[Editable Placeholder — Glaucoma & Anterior Segment]',
      experience: '[Editable Placeholder — Years of Experience Pending Verification]',
      availability: '[Editable Placeholder — Consultation Days & Timings Pending]',
      bio: 'Placeholder clinical profile ready to be updated with verified doctor credentials, fellowship background, and consultation schedule.',
      photoUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'doc-placeholder-3',
      name: 'Doctor Profile 03 (Placeholder — Name Pending)',
      qualifications: '[Editable Placeholder — Medical Qualifications Pending]',
      specialization: '[Editable Placeholder — Medical Retina & Pediatric Eye Care]',
      experience: '[Editable Placeholder — Years of Experience Pending Verification]',
      availability: '[Editable Placeholder — Consultation Days & Timings Pending]',
      bio: 'Placeholder clinical profile ready to be updated with verified doctor credentials and specialty consultation availability.',
      photoUrl: null,
      isPlaceholder: true,
    },
  ],
  facilities: [
    {
      id: 'fac-reception',
      title: 'Reception & Patient Registration',
      category: 'Patient Spaces',
      description:
        'Welcoming front desk structured for smooth appointment check-in, clear guidance, and patient coordination. Replace with actual hospital reception photograph.',
      imageUrl: '/src/assets/images/facility_reception_area_1796645345866.jpg',
      altText: 'Sample representative interior of a modern eye hospital reception desk and check-in hall',
      isSampleImagery: true,
      availabilityNote: 'Sample Imagery — Replace with actual hospital photograph',
    },
    {
      id: 'fac-waiting',
      title: 'Patient Waiting Area',
      category: 'Patient Spaces',
      description:
        'Calm, spacious seating lounge designed for patient comfort prior to eye dilation and consultations. Replace with actual waiting room photograph.',
      imageUrl: '/src/assets/images/facility_waiting_lounge_1796645347361.jpg',
      altText: 'Sample representative interior of a sunlit hospital patient waiting lounge',
      isSampleImagery: true,
      availabilityNote: 'Sample Imagery — Replace with actual hospital photograph',
    },
    {
      id: 'fac-consultation',
      title: 'Consultation Rooms',
      category: 'Clinical Care',
      description:
        'Private ophthalmology consultation suites arranged for visual acuity evaluation and unhurried doctor-patient discussions.',
      imageUrl: '/src/assets/images/facility_consultation_room_1796645347357.jpg',
      altText: 'Sample representative ophthalmology consultation room with digital eye chart',
      isSampleImagery: true,
      availabilityNote: 'Sample Imagery — Replace with actual hospital photograph',
    },
    {
      id: 'fac-diagnostics',
      title: 'Diagnostic Equipment Suite',
      category: 'Diagnostics',
      description:
        'Dedicated clinical imaging area supporting slit-lamp examination and ocular diagnostic testing. Confirm actual installed devices before publishing.',
      imageUrl: '/src/assets/images/facility_diagnostic_suite_1796645346764.jpg',
      altText: 'Sample representative ophthalmology diagnostic suite with imaging instruments',
      isSampleImagery: true,
      availabilityNote: 'Sample Imagery — Verify installed diagnostic equipment list',
    },
    {
      id: 'fac-treatment',
      title: 'Treatment Rooms & Procedure Care',
      category: 'Clinical Care',
      description:
        'Clean outpatient treatment room configured for minor ophthalmic procedures and post-examination care.',
      imageUrl: '/src/assets/images/hero_eye_examination_1796645348566.jpg',
      altText: 'Sample representative slit-lamp eye examination and treatment setting',
      isSampleImagery: true,
      availabilityNote: 'Sample Imagery — Replace with actual treatment room photograph',
    },
    {
      id: 'fac-ot',
      title: 'Operation Theatre (If Available)',
      category: 'Surgical Suite',
      description:
        'Placeholder slot for sterile ophthalmic operation theatre and microsurgical suite. Confirm onsite surgical facility availability before publishing.',
      imageUrl: '/src/assets/images/facility_treatment_theatre_1796645347602.jpg',
      altText: 'Sample representative ophthalmic surgical theatre with microscope',
      isSampleImagery: true,
      availabilityNote: 'Availability Pending Confirmation — Replace with actual photo if available',
    },
  ],
  testimonials: [
    {
      id: 'test-demo-1',
      patientLabel: 'Sample Patient A (Demonstration Placeholder)',
      serviceCategory: 'Routine Eye Check-up',
      quote:
        'Sample placeholder text: The reception staff explained the check-in process clearly, and the doctor took time to explain my examination findings without rushing.',
      visitLabel: 'Demo Placeholder Entry — Not a Published Review',
      isPlaceholderDemo: true,
    },
    {
      id: 'test-demo-2',
      patientLabel: 'Sample Patient B (Demonstration Placeholder)',
      serviceCategory: 'Cataract Consultation',
      quote:
        'Sample placeholder text: Clean waiting area, organized diagnostic checks, and clear written instructions on what to expect at my follow-up appointment.',
      visitLabel: 'Demo Placeholder Entry — Not a Published Review',
      isPlaceholderDemo: true,
    },
    {
      id: 'test-demo-3',
      patientLabel: 'Sample Patient C (Demonstration Placeholder)',
      serviceCategory: 'Pediatric Vision Screening',
      quote:
        'Sample placeholder text: A calm and reassuring environment for our child’s first vision check, with helpful guidance for parents.',
      visitLabel: 'Demo Placeholder Entry — Not a Published Review',
      isPlaceholderDemo: true,
    },
  ],
  whyChooseUs: [
    {
      id: 'why-1',
      number: '01',
      title: 'Professional Medical Team',
      description:
        'Consultations led by qualified eye-care clinicians focused on attentive evaluation and clear clinical communication.',
    },
    {
      id: 'why-2',
      number: '02',
      title: 'Patient-Centred Care',
      description:
        'Every visit is organized around patient comfort, respectful listening, and easy-to-understand explanations.',
    },
    {
      id: 'why-3',
      number: '03',
      title: 'Modern Diagnostic Facilities',
      description:
        'Structured examination workflows designed to support thorough ocular assessment and accurate clinical documentation.',
    },
    {
      id: 'why-4',
      number: '04',
      title: 'Comprehensive Eye Care',
      description:
        'Coordinated ophthalmology services spanning routine vision check-ups, medical eye care, and specialized consultations.',
    },
    {
      id: 'why-5',
      number: '05',
      title: 'Comfortable Environment',
      description:
        'Clean, well-lit reception and waiting spaces tailored to keep patients and accompanying family members at ease.',
    },
    {
      id: 'why-6',
      number: '06',
      title: 'Personalized Treatment Guidance',
      description:
        'Individualized care discussions outlining observations, preventive habits, and follow-up options without pressure.',
    },
  ],
};
