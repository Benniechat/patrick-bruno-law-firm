export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS_DATA: FaqItem[] = [
  {
    id: 'what-is-inheritance-claim',
    question: 'What is an inheritance claim?',
    answer:
      'An inheritance claim is a formal or informal effort by a potential heir, beneficiary, or family member to establish their legal entitlement to property, financial assets, or estate holdings left behind by a deceased person. The exact process depends on whether a valid will exists, the nature of the assets, and the laws of the applicable jurisdiction.',
  },
  {
    id: 'who-qualifies-as-heir',
    question: 'Who qualifies as a rightful heir or beneficiary?',
    answer:
      'A beneficiary is generally someone named in a will, trust, or beneficiary designation to receive specific assets. An heir is typically a surviving spouse, child, or relative who may be entitled to inherit under statutory intestacy laws when no will exists. Eligibility varies significantly depending on family relationship and the governing jurisdiction’s inheritance statutes.',
  },
  {
    id: 'claim-without-will',
    question: 'Can I claim an inheritance if there is no will?',
    answer:
      'Yes, in many jurisdictions, when a person passes away without leaving a will (known as dying intestate), applicable statutory laws determine how their property and assets are distributed among surviving family members, such as spouses, children, or other close relatives. A careful review of the family tree, assets, and local probate rules is usually required.',
  },
  {
    id: 'deceased-leaves-property',
    question: 'What happens when a deceased person leaves behind property?',
    answer:
      'When a deceased owner leaves behind real estate, land, or other titled assets, ownership generally does not transfer automatically unless specific legal arrangements (such as joint ownership with survivorship or a transfer-on-death designation) were already in place. In many cases, an estate administration or probate procedure is needed to verify heirs or beneficiaries and transfer legal title.',
  },
  {
    id: 'required-documents',
    question: 'What documents may be required for an inheritance claim?',
    answer:
      'While requirements vary by jurisdiction and estate type, commonly helpful documents include a copy of the death certificate, any known will or trust documents, government-issued identification, birth or marriage certificates establishing family relationship, property deeds or asset statements, and any correspondence received regarding the estate.',
  },
  {
    id: 'children-claim-parents-property',
    question: 'Can children claim property left behind by deceased parents?',
    answer:
      'In many legal systems, surviving children are among the primary heirs recognized under intestacy laws when there is no will, and they may also have rights under a will or applicable family protection statutes. However, the extent of a child’s rights depends on factors such as whether a valid will exists, whether there is a surviving spouse, how the property was titled, and the laws of the governing jurisdiction.',
  },
  {
    id: 'family-members-disagree',
    question: 'What happens when family members disagree over an inheritance?',
    answer:
      'Disagreements among family members can arise over the interpretation of a will, the management of estate property, or differing understandings of who is entitled to inherit. Addressing these concerns early through clear documentation review and structured legal guidance can help clarify each party’s legal position and identify appropriate next steps under applicable law.',
  },
  {
    id: 'outside-country-assistance',
    question: 'Can I seek assistance if I live outside the country where the property is located?',
    answer:
      'Yes, you may contact our office to discuss your situation even if you live in another state or country. Inheritance matters involving cross-border heirs often involve additional procedural, documentation, and jurisdictional considerations, which are assessed on a case-by-case basis subject to applicable law and licensing rules.',
  },
  {
    id: 'how-to-get-started',
    question: 'How do I get started with an inheritance claim?',
    answer:
      'You can begin by contacting Patrick Bruno Law Firm through our online inquiry form, by phone, or by email. Sharing a brief overview of your relationship to the deceased, the location and nature of any known property or assets, and any documents you currently have allows us to conduct a preliminary review and explain potential next steps.',
  },
  {
    id: 'how-to-contact',
    question: 'How can I contact Patrick Bruno Law Firm?',
    answer:
      'You can reach Patrick Bruno Law Firm by phone at +1 (971) 482-6718, by email at Info@patrickbrunolawfirm.com, or by submitting an inquiry through our Contact page. Our office is located at 923 Lyn Rd, Bowling Green, OH 43402, United States.',
  },
];
