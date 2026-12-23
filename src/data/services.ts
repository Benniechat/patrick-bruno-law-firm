export interface ServiceItem {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  detail: string;
  inquiryCategory: string;
  iconName: 'Scale' | 'Landmark' | 'ShieldCheck' | 'Users' | 'FileText' | 'Gavel';
  highlights: string[];
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'inheritance-claims',
    title: 'Inheritance Claims',
    shortTitle: 'Inheritance Claims Assistance',
    summary:
      'Assistance for individuals seeking to establish and pursue their rights to inherit properties and assets left behind by deceased owners.',
    detail:
      'When a property owner passes away, rightful heirs may face procedural hurdles, unclear records, or delays in asserting their claim. We help prospective clients understand how inheritance claims are evaluated and what documentation may be relevant under applicable law.',
    inquiryCategory: 'Inheritance Claim',
    iconName: 'Scale',
    highlights: [
      'Clarifying potential heirship status and family lineage considerations',
      'Reviewing available property, asset, and estate background information',
      'Guiding next steps subject to eligibility, jurisdiction, and assessment',
    ],
  },
  {
    id: 'estate-property-claims',
    title: 'Estate and Property Claims',
    shortTitle: 'Estate and Property Claims',
    summary:
      'Guidance concerning the process of claiming property and other estate assets through applicable inheritance procedures.',
    detail:
      'Real estate, land, bank accounts, and other estate holdings left behind by a deceased owner often require structured legal procedures before title or possession can be transferred. We assist individuals in understanding those procedural requirements.',
    inquiryCategory: 'Estate or Property Claim',
    iconName: 'Landmark',
    highlights: [
      'Understanding asset and real property transfer considerations',
      'Identifying relevant records such as deeds, titles, and estate filings',
      'Navigating administrative or probate-related inquiries where applicable',
    ],
  },
  {
    id: 'beneficiary-rights',
    title: 'Beneficiary Rights',
    shortTitle: 'Beneficiary Rights Guidance',
    summary:
      'Helping beneficiaries understand their legal position and the rights associated with an inheritance.',
    detail:
      'Named beneficiaries and statutory heirs often have questions about communication, accounting, timelines, and their standing in an estate matter. We provide structured guidance to help you understand your position.',
    inquiryCategory: 'Beneficiary Rights',
    iconName: 'ShieldCheck',
    highlights: [
      'Explaining general beneficiary rights and estate transparency principles',
      'Reviewing notices, correspondence, and estate communications',
      'Helping you prepare organized questions and supporting records',
    ],
  },
  {
    id: 'will-based-inheritance',
    title: 'Will-Based Inheritance Matters',
    shortTitle: 'Will-Based Inheritance Matters',
    summary:
      'Assistance concerning inheritances distributed or claimed under the terms of a deceased person’s will, subject to applicable law.',
    detail:
      'When a deceased individual leaves a will, questions may still arise regarding interpretation, execution, locating the document, or delays in distribution. We help beneficiaries understand how will-based matters are addressed within the relevant legal framework.',
    inquiryCategory: 'Will-Related Matter',
    iconName: 'FileText',
    highlights: [
      'Reviewing the general implications of provisions in a will',
      'Addressing concerns about delayed or unclear estate distribution',
      'Understanding jurisdictional rules governing validity and probate',
    ],
  },
  {
    id: 'family-inheritance-matters',
    title: 'Family Inheritance Matters',
    shortTitle: 'Legal Assistance for Heirs and Families',
    summary:
      'Guidance for families dealing with inheritance-related uncertainties and disagreements.',
    detail:
      'Estate matters can place strain on families, particularly when communication breaks down or multiple relatives have competing expectations. We approach family inheritance matters with discretion, clarity, and respect for everyone involved.',
    inquiryCategory: 'Family Inheritance Dispute',
    iconName: 'Users',
    highlights: [
      'Structured review of family inheritance questions and uncertainties',
      'Discreet guidance for heirs navigating multi-party estate situations',
      'Clarifying potential options before disputes escalate unnecessarily',
    ],
  },
  {
    id: 'legal-guidance-for-heirs',
    title: 'Legal Guidance for Heirs',
    shortTitle: 'Inheritance Dispute Guidance',
    summary:
      'Helping potential heirs understand the documentation, procedures, and legal considerations involved in pursuing an inheritance.',
    detail:
      'Whether an estate involves contested expectations, missing information, or cross-border logistical challenges, early legal guidance helps heirs make informed decisions about how to proceed responsibly.',
    inquiryCategory: 'Inheritance Claim',
    iconName: 'Gavel',
    highlights: [
      'Organizing essential records and family relationship documentation',
      'Evaluating jurisdictional and procedural factors affecting an estate',
      'Providing clear communication on potential pathways forward',
    ],
  },
];
