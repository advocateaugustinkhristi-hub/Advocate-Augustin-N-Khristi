/* Guide content for the website assistant: services -> topic -> scheme card.
   General information only. Each card: what it is, benefits, legal basis, link to the full note.
   Fields: [label, what, benefits[], law[], postId, optional heading for benefits] */
window.AK_GUIDE = [
  { id: "customs", label: "Customs and foreign trade", groups: [
    { t: "Customs duty schemes", items: [
      ["MOOWR", "Manufacture or do other work in a bonded warehouse, without paying customs duty on the imported goods at the time of import.",
        ["Duty is paid later, only when goods are cleared for sale in India", "No import duty on imported goods used in goods that are exported", "Cash stays in the business instead of being locked in duty"],
        ["Customs Act, 1962: section 65", "MOOWR (No. 2) Regulations, 2019 (Notification 69/2019-Customs (N.T.)), amended by Notification 105/2026", "Licence under the Customs Warehouse Licensing Regulations, 2026 (from 1 January 2027) and a bond under section 59"], "moowr-simple-guide-c3"],
      ["EMI (pay duty monthly)", "An approved manufacturer-importer clears goods first and pays the customs duty for the whole month together.",
        ["No duty payment at every clearance", "Total duty is paid by the 1st of the next month", "Helps cash flow for regular importers"],
        ["Deferred Payment of Import Duty Rules, 2016", "CBIC Circular No. 08/2026-Customs (28 February 2026)", "Available from 1 April 2026 until 31 March 2028"], "emi-scheme-simple-guide"],
      ["IGCR (end-use concession)", "A lower rate of duty on goods that are used for a stated purpose, such as making a specific product.",
        ["Lower customs duty on eligible goods", "A clear process for registration and records"],
        ["Customs (Import of Goods at Concessional Rate of Duty or for Specified End Use) Rules, 2022 (earlier IGCR Rules, 2017)", "The concession itself comes from the relevant customs notification"], "igcr-simple-guide"],
      ["Bonded warehouse", "Store imported goods in a licensed warehouse and pay duty only when the goods leave.",
        ["Duty is not paid while goods are stored", "Duty is paid when goods are cleared for home use", "Goods can be exported without import duty"],
        ["Customs Act, 1962: Chapter IX; section 57 (public warehouse), 58 (private warehouse), 59 (bond)", "Section 68 (clearance for home consumption) and section 69 (clearance for export)", "New Customs Warehouse Regulations, 2026 start on 1 January 2027"], "bonded-warehouse-customs"],
      ["Duty drawback", "Getting customs duty back, after export, on imported inputs used in the exported goods.",
        ["Refund of duty on inputs", "A fixed All Industry Rate by tariff code, or a Brand Rate worked out from your own inputs", "Paid into the bank account registered on ICEGATE"],
        ["Customs Act, 1962: sections 74 and 75", "Customs and Central Excise Duties Drawback Rules, 2017"], "duty-drawback-simple-guide"],
      ["Advance ruling", "Asking customs in advance how a rule will apply to your import, before you import.",
        ["Certainty before the shipment arrives", "The ruling binds you and customs for that matter"],
        ["Customs Act, 1962: Chapter VB (sections 28E to 28M)", "Handled by the Authority for Advance Rulings"], "customs-advance-ruling"],
      ["AEO (trusted trader)", "Recognition for traders with a good compliance record.",
        ["Smoother customs clearance", "Fewer checks for trusted operators"],
        ["CBIC's Authorised Economic Operator programme (circulars)"], "aeo-programme"]
    ]},
    { t: "Export schemes (DGFT)", items: [
      ["Advance Authorisation", "Import inputs without customs duty, to make goods that are exported.",
        ["Basic customs duty and other duties on the inputs are exempted, along with IGST and compensation cess", "Export obligation period of 18 months, with at least 15% value addition"],
        ["Foreign Trade Policy 2023, Chapter 4", "Foreign Trade (Development and Regulation) Act, 1992", "Customs Notification 18/2015-Customs"], "advance-authorisation-simple-guide"],
      ["EPCG (capital goods)", "Import capital goods at zero customs duty, and promise to export a set value of goods.",
        ["Zero customs duty on machinery", "Export obligation is generally 6 times the duty saved, within 6 years"],
        ["Foreign Trade Policy 2023, Chapter 5", "Customs Notification 16/2015-Customs", "Closed by the Export Obligation Discharge Certificate (EODC)"], "epcg-scheme-simple-guide"],
      ["100% EOU", "A unit that exports its production and imports what it needs without duty.",
        ["Duty-free import of goods needed for production", "Focus on exports"],
        ["Foreign Trade Policy 2023, Chapter 6", "Customs Notification 52/2003-Customs"], "eou-scheme"],
      ["RoDTEP", "Refund of hidden central, state and local taxes that exporters pay.",
        ["The refund is a percentage of export value", "Given as an electronic scrip in the ICEGATE account, usable to pay basic customs duty"],
        ["Foreign Trade Policy 2023", "Rates are listed item by item in a schedule", "Runs for a notified period, so check the shipment date"], "rodtep-simple-guide"],
      ["RoSCTL (garments)", "Refund of State and Central taxes and levies on garment and made-up exports.",
        ["A percentage rebate on export value", "Claimed on the shipping bill"],
        ["Rates notified by the Ministry of Textiles", "Runs for a fixed period, so check the shipment date"], "rosctl-simple-guide"],
      ["SEZ", "A special zone for manufacturing and services for export.",
        ["Duty-free import and procurement for authorised operations", "A simpler single-window set-up"],
        ["Special Economic Zones Act, 2005: section 26", "SEZ Rules, 2006"], "sez-simple-guide"],
      ["Export obligation and EODC", "Proving that the promise made under a scheme has been kept.",
        ["Closing the authorisation", "Avoids repaying duty with interest"],
        ["Foreign Trade Policy and Handbook of Procedures"], "export-obligation-eodc", "Why it matters"]
    ]},
    { t: "Basics and disputes", items: [
      ["IEC (import-export code)", "The 10-digit number every importer and exporter needs.",
        ["Allows you to import and export", "One-time registration with DGFT"],
        ["Foreign Trade (Development and Regulation) Act, 1992: section 7"], "iec-simple-guide"],
      ["SCOMET (export licence)", "A list of sensitive goods and technology for which an export needs a licence.",
        ["Tells you early whether a licence is needed"],
        ["Appendix 3 to Schedule 2 of the ITC (HS) Classification", "Foreign Trade (Development and Regulation) Act, 1992"], "scomet-simple-guide", "Why it matters"],
      ["Customs valuation", "On what value duty is charged.",
        ["Transaction value is the starting point", "A fixed order of other methods if it is rejected"],
        ["Customs Act, 1962: section 14", "Customs Valuation (Determination of Value of Imported Goods) Rules, 2007"], "customs-valuation", "Why it matters"],
      ["Anti-dumping and safeguard duty", "Extra duties that protect Indian industry from unfair or sudden imports.",
        ["Helps you check the real duty on a product before ordering"],
        ["Customs Tariff Act, 1975: section 9A (anti-dumping), section 9 (countervailing), section 8B (safeguard)"], "anti-dumping-duty-cvd-safeguard", "Why it matters"],
      ["Show cause notice", "A notice from customs asking why duty, penalty or confiscation should not follow.",
        ["Gives you a chance to reply and be heard"],
        ["Customs Act, 1962: section 28 (demand of duty); sections 111, 112 and 114 (confiscation and penalty)"], "customs-show-cause-notice-simple-guide", "Why it matters"],
      ["Appeals", "Where to go if you disagree with a customs order.",
        ["A defined path with time limits"],
        ["Customs Act, 1962: Chapter XV"], "customs-appeals", "Why it matters"],
      ["Customs refund", "Getting back duty paid by mistake or in excess.",
        ["A claim route with a time limit"],
        ["Customs Act, 1962: section 27"], "customs-refund", "Why it matters"]
    ]}
  ]},
  { id: "fta", label: "Free Trade Agreements", groups: [
    { t: "FTA notes", items: [
      ["All agreements at a glance", "A list of India's trade agreements and their status.", ["See which partner countries give lower duty"], ["Each agreement's own text", "Customs notifications for preferential rates"], "india-fta-overview", "Why it matters"],
      ["How to claim FTA benefit", "The proof of origin and the risks.", ["Lower or nil duty on goods that meet the origin rules"], ["Customs Act, 1962: section 28DA", "CAROTAR: Customs (Administration of Rules of Origin under Trade Agreements) Rules, 2020"], "fta-how-to-claim"],
      ["Rules of origin", "The conditions that make goods eligible.", ["Shows when a product can claim the benefit"], ["CAROTAR, 2020", "Origin rules in each agreement"], "rules-of-origin-fta", "Why it matters"],
      ["Asia", "ASEAN, Japan, Korea, Singapore, Malaysia and Thailand.", ["Preferential duty on eligible goods"], ["Each agreement and its customs notification"], "fta-asia-agreements"],
      ["South Asia and developing world", "SAFTA, Sri Lanka, Nepal, Bhutan and others.", ["Preferential duty on eligible goods"], ["Each agreement and its customs notification"], "fta-south-asia-agreements"],
      ["Gulf, Africa and Oceania", "UAE, Oman, Mauritius, Australia and New Zealand.", ["Preferential duty on eligible goods"], ["Each agreement and its customs notification"], "fta-gulf-africa-oceania"],
      ["UK, EFTA and EU", "India's agreements with Europe.", ["Preferential duty on eligible goods"], ["Each agreement and its customs notification"], "fta-europe-agreements"],
      ["Americas and talks", "Chile, MERCOSUR and agreements under negotiation.", ["Shows what may come next"], ["Agreement texts when concluded"], "fta-americas-negotiations", "Why it matters"]
    ]}
  ]},
  { id: "company", label: "Company law", groups: [
    { t: "Starting and running a company", items: [
      ["Private limited company", "A company owned by its shareholders, with limited liability.",
        ["A separate legal entity", "Members' liability is limited", "The company continues even if members change"],
        ["Companies Act, 2013: sections 2(68), 3 and 7 (incorporation), 4 (memorandum) and 5 (articles)"], "private-limited-company-simple-guide"],
      ["One Person Company", "A company with a single owner.",
        ["Limited liability for one owner", "Simple structure"],
        ["Companies Act, 2013: sections 2(62) and 3(1)(c)", "Companies (Incorporation) Rules, 2014"], "one-person-company"],
      ["LLP or company?", "Comparing a Limited Liability Partnership with a private company.",
        ["Helps you choose the right structure"],
        ["Limited Liability Partnership Act, 2008", "Companies Act, 2013"], "llp-vs-company", "Why it matters"],
      ["Section 8 company", "A company for charitable or similar objects, with no profit distribution.",
        ["Suits non-profit work"],
        ["Companies Act, 2013: section 8"], "section-8-company"],
      ["Directors and DIN", "Who directors are, and their duties.",
        ["Clear responsibilities"],
        ["Companies Act, 2013: sections 149, 153 to 159 (DIN) and 166 (duties)"], "directors-duties-din", "Why it matters"],
      ["Annual compliance", "The yearly filings and meetings of a company.",
        ["Avoids late fees and penalties"],
        ["Companies Act, 2013: sections 92 (annual return), 96 (AGM), 137 (financial statements), 139 (auditor), 403 (additional fee)"], "company-annual-compliance", "Why it matters"],
      ["Share allotment and transfer", "How shares are issued and moved.",
        ["Clear ownership records"],
        ["Companies Act, 2013: sections 39 (allotment) and 56 (transfer)"], "share-allotment-transfer", "Why it matters"],
      ["Striking off a company", "Closing a company that is no longer working.",
        ["A simpler way to close"],
        ["Companies Act, 2013: section 248"], "strike-off-company"],
      ["FEMA and foreign investment", "Rules for foreign money coming into or going out of a business.",
        ["Helps stay within the exchange control rules"],
        ["Foreign Exchange Management Act, 1999", "FEMA (Non-debt Instruments) Rules, 2019"], "fema-foreign-investment", "Why it matters"]
    ]}
  ]},
  { id: "ip", label: "Intellectual property", groups: [
    { t: "Protecting your work", items: [
      ["Trademark", "Protecting a brand name or logo.",
        ["Exclusive right to use the mark for your goods or services", "Right to take action against infringement", "Renewable every 10 years"],
        ["Trade Marks Act, 1999: section 18 (application), 23 (registration), 25 (renewal) and 29 (infringement)"], "trademark-registration-simple-guide"],
      ["Trademark opposition and renewal", "Objecting to another mark, and renewing your own.",
        ["Keeps your mark protected"], ["Trade Marks Act, 1999: sections 21 (opposition) and 25 (renewal)"], "trademark-opposition-renewal", "Why it matters"],
      ["Copyright", "Protecting books, music, art, films and software.",
        ["Protection arises when the work is created", "Registration helps as evidence", "Lasts for the author's life and 60 years after"],
        ["Copyright Act, 1957: sections 13 (works), 17 (first owner) and 22 (term)"], "copyright-simple-guide"],
      ["Patent", "Protecting a new invention.",
        ["Exclusive right to make, use and sell the invention", "Lasts 20 years"],
        ["Patents Act, 1970: sections 3 (not inventions), 6 (who may apply) and 53 (term)"], "patent-simple-guide"],
      ["Design", "Protecting the look of a product.",
        ["Exclusive right to the registered design", "10 years, extendable by 5"],
        ["Designs Act, 2000: sections 5 (registration) and 11 (term)"], "design-registration-simple"],
      ["Geographical Indications", "Protecting names linked to a place, such as a regional product.",
        ["Protects the name for the producers of that place", "Valid for 10 years, renewable"],
        ["Geographical Indications of Goods (Registration and Protection) Act, 1999"], "geographical-indications"],
      ["IP licence and assignment", "Letting others use your IP, or selling it.",
        ["Earn from your IP without losing control"],
        ["Copyright Act, 1957: sections 18 and 19", "Trade Marks Act, 1999 (assignment and licensing provisions)"], "ip-licence-assignment", "Why it matters"],
      ["Who owns the IP?", "Employees and contractors.",
        ["Avoids disputes about ownership"],
        ["Copyright Act, 1957: section 17"], "ip-ownership-employees-contractors", "Why it matters"]
    ]}
  ]},
  { id: "industrial", label: "Industrial and labour laws", groups: [
    { t: "The four Labour Codes and others", items: [
      ["Code on Wages, 2019", "Minimum wages, timely payment of wages, bonus and equal pay.",
        ["Brings four older wage laws into one", "Protects wages and gives employers one set of rules"],
        ["Code on Wages, 2019 (Act 29 of 2019)"], null, "What it gives"],
      ["Industrial Relations Code, 2020", "Trade unions, standing orders, disputes, layoff and retrenchment.",
        ["Brings three older laws into one", "A clear path for settling disputes"],
        ["Industrial Relations Code, 2020 (Act 35 of 2020)"], null, "What it gives"],
      ["Code on Social Security, 2020", "Provident fund, ESI, gratuity, maternity benefit and similar benefits.",
        ["Brings several older laws into one", "Social security benefits for workers"],
        ["Code on Social Security, 2020 (Act 36 of 2020)"], null, "What it gives"],
      ["OSH Code, 2020", "Safety, health and working conditions, including factories.",
        ["Brings many older laws, including the Factories Act, into one", "Safer workplaces"],
        ["Occupational Safety, Health and Working Conditions Code, 2020 (Act 37 of 2020)"], null, "What it gives"],
      ["Factories Act, 1948", "Safety and welfare in factories.",
        ["Basic safety and working-hour rules"],
        ["Factories Act, 1948"], null, "What it gives"],
      ["POSH Act, 2013", "Prevention of sexual harassment at the workplace.",
        ["A safe workplace", "A complaints committee in each workplace"],
        ["Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013: section 4 (Internal Committee)"], null, "What it gives"],
      ["Water Act, 1974", "Controlling water pollution from industry.",
        ["Clear consent rules for industry"],
        ["Water (Prevention and Control of Pollution) Act, 1974: section 25 (consent)"], null, "What it gives"]
    ]}
  ]},
  { id: "other", label: "Other topics", groups: [
    { t: "Registrations and incentives", items: [
      ["Udyam (MSME) registration", "Free online registration for micro, small and medium enterprises, giving access to MSME benefits.", ["Priority-sector loan access", "Preference in government tenders", "Eligibility for MSME subsidies and schemes"], ["MSMED Act, 2006", "Notification on Udyam registration"], null],
      ["Startup India (DPIIT recognition)", "Official recognition of an innovative new business by DPIIT, which opens access to startup benefits.", ["Eligibility for tax exemption for eligible startups (separate approval)", "Easier compliance and self-certification", "Access to startup funding schemes"], ["DPIIT notification on startup recognition", "Income-tax Act: section 80-IAC (for approved startups)"], null],
      ["GST on exports (LUT / refund)", "Exports are zero-rated under GST: export without paying tax under a Letter of Undertaking, or pay IGST and claim a refund.", ["No IGST cash locked in exports (under LUT)", "Refund of unutilised input tax credit", "Clear zero-rating of exports"], ["IGST Act, 2017: section 16 (zero-rated supply)", "CGST Rules, 2017: rules 89 and 96A"], null]
    ]},
    { t: "Everyday legal topics", items: [
      ["Legal notice", "A written notice sent before taking a matter further.", ["A formal first step"], ["Code of Civil Procedure, 1908: section 80 (suits against the government)"], "legal-notice-simple", "Why it matters"],
      ["Business agreements", "What a good agreement contains.", ["Fewer disputes later"], ["Indian Contract Act, 1872"], "agreement-drafting-basics", "Why it matters"],
      ["Cheque dishonour", "When a cheque is returned unpaid.", ["A legal route for recovery"], ["Negotiable Instruments Act, 1881: section 138"], "cheque-bounce-section-138", "Why it matters"],
      ["Arbitration", "Settling a dispute outside court.", ["Often faster than a suit"], ["Arbitration and Conciliation Act, 1996"], "arbitration-basics", "Why it matters"],
      ["Consumer protection", "Rights of consumers.", ["A low-cost forum for complaints"], ["Consumer Protection Act, 2019"], "consumer-protection-basics", "Why it matters"],
      ["Limitation periods", "How long you have to go to court.", ["Avoids losing a right by delay"], ["Limitation Act, 1963"], "limitation-periods-overview", "Why it matters"]
    ]}
  ]}
];

window.AK_PAGES = [["12A and 80G registration for charitable organisations: the basics", "/guides/12a-and-80g-registration-basics.html"], ["ADT-1, DPT-3 and MSME-1: lesser known company filings", "/guides/adt-1-dpt-3-msme-1-explained.html"], ["Advance Authorisation application process and SION norms", "/guides/advance-authorisation-application-and-sion.html"], ["Advance Authorisation: common mistakes to avoid", "/guides/advance-authorisation-common-mistakes.html"], ["Advance Authorisation eligibility: who can apply", "/guides/advance-authorisation-eligibility.html"], ["Advance Authorisation explained: duty-free inputs for exporters", "/guides/advance-authorisation-explained.html"], ["Advance Authorisation export obligation and EODC", "/guides/advance-authorisation-export-obligation-and-eodc.html"], ["AEO (Authorised Economic Operator) explained", "/guides/aeo-authorised-economic-operator-explained.html"], ["AEO: how to apply and keep the status", "/guides/aeo-how-to-apply-and-keep-status.html"], ["Annual compliance checklist for a private limited company", "/guides/annual-compliance-private-limited-company.html"], ["Arbitration clause and process basics under the Arbitration and Conciliation Act, 1996", "/guides/arbitration-clause-and-process-basics.html"], ["Bill of entry and shipping bill explained", "/guides/bill-of-entry-and-shipping-bill-explained.html"], ["Board meeting rules: notice, quorum and minutes", "/guides/board-meeting-rules-notice-quorum-minutes.html"], ["Customs bonded warehouse: how to get a licence", "/guides/bonded-warehouse-how-to-get-a-licence.html"], ["Bonded warehouse vs MOOWR: what is the difference", "/guides/bonded-warehouse-vs-moowr.html"], ["Brand Rate drawback: when the All Industry Rate is not enough", "/guides/brand-rate-drawback.html"], ["Business agreement drafting checklist", "/guides/business-agreement-drafting-checklist.html"], ["CAROTAR, 2020: what an importer must do", "/guides/carotar-2020-importer-obligations.html"], ["Certificate of origin for exporters: how to apply on the DGFT platform", "/guides/certificate-of-origin-for-exporters-dgft.html"], ["Cheque bounce (Section 138): the timeline you must follow", "/guides/cheque-bounce-section-138-timeline.html"], ["Code on Social Security: maternity, gig workers and fixed-term employees", "/guides/code-on-social-security-maternity-gig-fixed-term.html"], ["Code on Wages: minimum wages, payment of wages and bonus", "/guides/code-on-wages-minimum-wage-payment-bonus.html"], ["Consumer complaint process under the Consumer Protection Act, 2019", "/guides/consumer-complaint-process-india.html"], ["Contract labour: registration of principal employers and licences for contractors", "/guides/contract-labour-registration-and-licence.html"], ["Who owns copyright: employer, contractor or creator", "/guides/copyright-ownership-employer-contractor.html"], ["Copyright registration in India: steps and what to expect", "/guides/copyright-registration-steps-india.html"], ["Copyright vs design: when does a product design lose copyright", "/guides/copyright-vs-design-overlap.html"], ["Customs appeals: how to file and what time limits apply", "/guides/customs-appeals-how-to-file.html"], ["Customs refund under section 27: how to claim", "/guides/customs-refund-section-27-how-to-claim.html"], ["Customs show cause notice: how to reply step by step", "/guides/customs-show-cause-notice-how-to-reply.html"], ["Customs valuation and classification: why disputes arise", "/guides/customs-valuation-and-classification-disputes.html"], ["Design registration in India: what qualifies and how to apply", "/guides/design-registration-steps-india.html"], ["DIN and DIR-3 KYC explained", "/guides/din-and-dir-3-kyc-explained.html"], ["Duties of a director under section 166 of the Companies Act", "/guides/directors-duties-section-166.html"], ["Documents required to register a company in India", "/guides/documents-required-company-registration-india.html"], ["Dormant company status explained", "/guides/dormant-company-status-explained.html"], ["Duty drawback explained: getting back duty paid on inputs", "/guides/duty-drawback-explained.html"], ["100% Export Oriented Unit (EOU) explained", "/guides/eou-100-percent-export-oriented-unit-explained.html"], ["EOU application process and conditions", "/guides/eou-application-process-and-conditions.html"], ["EOU or SEZ: which to choose", "/guides/eou-vs-sez-which-to-choose.html"], ["EPCG application process on the DGFT portal", "/guides/epcg-application-process-dgft.html"], ["EPCG eligibility: who can apply for the scheme", "/guides/epcg-eligibility-who-can-apply.html"], ["EPCG export obligation and EODC: how the scheme is closed", "/guides/epcg-export-obligation-and-eodc.html"], ["EPCG scheme explained: import machinery at zero duty", "/guides/epcg-scheme-explained.html"], ["EPCG vs Advance Authorisation: which one fits", "/guides/epcg-vs-advance-authorisation.html"], ["ESI (Employees' State Insurance): who is covered", "/guides/esi-who-is-covered-and-contribution.html"], ["Factory registration and licence in Gujarat: basics", "/guides/factory-registration-and-licence-gujarat-basics.html"], ["Form FC-GPR: reporting a share issue to a foreign investor", "/guides/fc-gpr-filing-step-by-step.html"], ["Form FC-TRS: transferring shares between residents and non-residents", "/guides/fc-trs-share-transfer-pricing-and-reporting.html"], ["FDI entry routes: automatic route and government route", "/guides/fdi-entry-routes-automatic-and-government.html"], ["FLA return and overseas investment (ODI): the basics", "/guides/fla-return-and-overseas-investment-basics.html"], ["Foreign investment in an Indian company: basic FEMA rules", "/guides/foreign-investment-in-indian-company-fema.html"], ["The four Labour Codes in simple words", "/guides/four-labour-codes-in-simple-words.html"], ["Direct consignment and transhipment under trade agreements", "/guides/fta-direct-consignment-and-transhipment.html"], ["Claiming FTA duty benefit as an importer: step by step", "/guides/fta-importer-claim-preferential-duty-step-by-step.html"], ["Geographical Indication (GI) registration: steps and eligibility", "/guides/geographical-indication-registration-steps.html"], ["Gratuity: who gets it and how it is calculated", "/guides/gratuity-eligibility-and-calculation.html"], ["How customs duty is calculated on imports in India", "/guides/how-customs-duty-is-calculated-on-imports.html"], ["How the Registrar strikes off defaulting companies, and how to revive one", "/guides/how-registrar-strikes-off-defaulting-companies.html"], ["How to check whether an Indian trade agreement is in force and covers your product", "/guides/how-to-check-if-india-fta-is-in-force.html"], ["How to claim duty drawback on exports", "/guides/how-to-claim-duty-drawback.html"], ["How to close or strike off a company in India", "/guides/how-to-close-or-strike-off-a-company.html"], ["How to register a trademark in India: step by step", "/guides/how-to-register-a-trademark-in-india.html"], ["How to register an LLP in India using FiLLiP", "/guides/how-to-register-llp-fillip.html"], ["How to reply to a legal notice", "/guides/how-to-reply-to-a-legal-notice.html"], ["IEC documents required, and how to update your details", "/guides/iec-documents-and-updating.html"], ["How to get an Importer-Exporter Code (IEC) in India", "/guides/iec-how-to-get-importer-exporter-code.html"], ["Industrial Relations Code: standing orders, layoff and retrenchment", "/guides/industrial-relations-code-standing-orders-layoff-retrenchment.html"], ["Limitation periods for common claims in India", "/guides/limitation-periods-common-claims-india.html"], ["LLP agreement: key clauses to include", "/guides/llp-agreement-key-clauses.html"], ["LLP annual compliance: Form 11 and Form 8", "/guides/llp-annual-compliance-form-11-form-8.html"], ["Madrid Protocol: protecting your trademark abroad from India", "/guides/madrid-protocol-international-trademark.html"], ["MOOWR common questions and mistakes", "/guides/moowr-common-questions-and-mistakes.html"], ["MOOWR documents required: checklist", "/guides/moowr-documents-required.html"], ["MOOWR eligibility: who can apply for the scheme", "/guides/moowr-eligibility-who-can-apply.html"], ["MOOWR licence: application process step by step", "/guides/moowr-licence-application-process.html"], ["MOOWR and the new Customs Warehouse Regulations, 2026", "/guides/moowr-new-customs-warehouse-regulations-2026.html"], ["MOOWR scheme explained: what it is and how it works", "/guides/moowr-scheme-explained.html"], ["MOOWR vs EOU vs SEZ: which fits whom", "/guides/moowr-vs-eou-vs-sez.html"], ["One Person Company (OPC): rules and eligibility", "/guides/one-person-company-rules-and-eligibility.html"], ["Partnership firm in India: basics", "/guides/partnership-firm-in-india-basics.html"], ["Patent fees in India: who pays less and how to qualify", "/guides/patent-fees-startup-small-entity.html"], ["Patent process in India: an overview", "/guides/patent-process-in-india-overview.html"], ["Patent specification and claims explained", "/guides/patent-specification-and-claims-explained.html"], ["POSH Act compliance checklist for employers", "/guides/posh-compliance-checklist-for-employers.html"], ["Private limited company, LLP or proprietorship: which one to choose", "/guides/private-limited-vs-llp-vs-proprietorship.html"], ["Provident Fund (EPF): who must register and how much is paid", "/guides/provident-fund-who-must-register.html"], ["Provisional patent application in India: what it is and when to use it", "/guides/provisional-patent-application-india.html"], ["RCMC and Export Promotion Councils: the basics", "/guides/rcmc-export-promotion-councils-basics.html"], ["How to register a private limited company in India", "/guides/register-private-limited-company-india.html"], ["ROC late fees and defaults: what happens if you file late", "/guides/roc-late-fees-and-defaults-what-happens.html"], ["RoDTEP explained: refund of taxes embedded in exports", "/guides/rodtep-explained.html"], ["RoDTEP vs duty drawback: how they differ", "/guides/rodtep-vs-duty-drawback.html"], ["Rules of origin: the three common tests explained", "/guides/rules-of-origin-three-tests-explained.html"], ["Section 8 company: licence process and conditions", "/guides/section-8-company-licence-process.html"], ["Special Economic Zone (SEZ) explained", "/guides/sez-special-economic-zone-explained.html"], ["Share allotment (PAS-3) and share transfer (SH-4) in detail", "/guides/share-allotment-pas-3-and-share-transfer-sh-4.html"], ["How to start an import-export business in India: steps", "/guides/start-import-export-business-india.html"], ["Trademark assignment and licensing: key points", "/guides/trademark-assignment-and-licensing.html"], ["Trademark classes in India: how to choose the right ones", "/guides/trademark-classes-how-to-choose.html"], ["Trademark, copyright and patent: what is the difference", "/guides/trademark-copyright-patent-difference.html"], ["Trademark examination report: how to reply to an objection", "/guides/trademark-examination-report-reply.html"], ["Someone is using my brand name: what can I do", "/guides/trademark-infringement-what-to-do.html"], ["Trademark opposition process explained: both sides", "/guides/trademark-opposition-process-explained.html"], ["Trademark renewal and restoration after expiry", "/guides/trademark-renewal-and-restoration.html"], ["100% Export Oriented Unit (EOU) scheme", "/schemes/100-eou.html"], ["Advance Authorisation explained", "/schemes/advance-authorisation.html"], ["Customs advance ruling", "/schemes/advance-ruling.html"], ["AEO (trusted trader) explained", "/schemes/aeo-trusted-trader.html"], ["India's free trade agreements at a glance", "/schemes/all-agreements-at-a-glance.html"], ["India's trade agreements and talks in the Americas", "/schemes/americas-and-talks.html"], ["Annual compliance for companies and LLPs", "/schemes/annual-compliance.html"], ["Anti-dumping and safeguard duty explained", "/schemes/anti-dumping-and-safeguard-duty.html"], ["Customs appeals: Commissioner (Appeals), CESTAT and beyond", "/schemes/appeals.html"], ["Arbitration in India", "/schemes/arbitration.html"], ["India's free trade agreements with Asian countries", "/schemes/asia.html"], ["Bonded warehouse explained", "/schemes/bonded-warehouse.html"], ["Business agreements: key points", "/schemes/business-agreements.html"], ["Cheque dishonour explained", "/schemes/cheque-dishonour.html"], ["Code on Social Security, 2020 explained", "/schemes/code-on-social-security-2020.html"], ["Code on Wages, 2019 explained", "/schemes/code-on-wages-2019.html"], ["Consumer protection explained", "/schemes/consumer-protection.html"], ["Copyright registration in India", "/schemes/copyright.html"], ["Customs refund under section 27", "/schemes/customs-refund.html"], ["Customs valuation explained", "/schemes/customs-valuation.html"], ["Design registration in India", "/schemes/design.html"], ["Directors and DIN under the Companies Act", "/schemes/directors-and-din.html"], ["Duty drawback explained", "/schemes/duty-drawback.html"], ["EMI (pay duty monthly) explained", "/schemes/emi-pay-duty-monthly.html"], ["EPCG (capital goods) explained", "/schemes/epcg-capital-goods.html"], ["Export obligation and EODC explained", "/schemes/export-obligation-and-eodc.html"], ["Factories Act, 1948 explained", "/schemes/factories-act-1948.html"], ["FEMA and foreign investment explained", "/schemes/fema-and-foreign-investment.html"], ["Geographical Indications explained", "/schemes/geographical-indications.html"], ["GST on exports (LUT / refund) explained", "/schemes/gst-on-exports-lut-refund.html"], ["India's trade agreements with the Gulf, Africa and Oceania", "/schemes/gulf-africa-and-oceania.html"], ["How to claim FTA benefit explained", "/schemes/how-to-claim-fta-benefit.html"], ["IEC (import-export code) explained", "/schemes/iec-import-export-code.html"], ["IGCR (end-use concession) explained", "/schemes/igcr-end-use-concession.html"], ["Industrial Relations Code, 2020 explained", "/schemes/industrial-relations-code-2020.html"], ["IP licence and assignment explained", "/schemes/ip-licence-and-assignment.html"], ["Legal notice in India", "/schemes/legal-notice.html"], ["Limitation periods explained", "/schemes/limitation-periods.html"], ["LLP or private limited company: which to choose", "/schemes/llp-or-company.html"], ["MOOWR explained", "/schemes/moowr.html"], ["One Person Company explained", "/schemes/one-person-company.html"], ["OSH Code, 2020 explained", "/schemes/osh-code-2020.html"], ["Patent registration in India", "/schemes/patent.html"], ["POSH Act, 2013 explained", "/schemes/posh-act-2013.html"], ["Private limited company explained", "/schemes/private-limited-company.html"], ["RoDTEP explained", "/schemes/rodtep.html"], ["RoSCTL (garments) explained", "/schemes/rosctl-garments.html"], ["Rules of origin explained", "/schemes/rules-of-origin.html"], ["SCOMET (export licence) explained", "/schemes/scomet-export-licence.html"], ["Section 8 company explained", "/schemes/section-8-company.html"], ["Special Economic Zones (SEZ) in India", "/schemes/sez.html"], ["Share allotment and transfer explained", "/schemes/share-allotment-and-transfer.html"], ["Customs show cause notice: what to do", "/schemes/show-cause-notice.html"], ["India's trade agreements with South Asia and developing countries", "/schemes/south-asia-and-developing-world.html"], ["Startup India (DPIIT recognition) explained", "/schemes/startup-india-dpiit-recognition.html"], ["Striking off a company explained", "/schemes/striking-off-a-company.html"], ["Trademark opposition and renewal explained", "/schemes/trademark-opposition-and-renewal.html"], ["Trademark registration in India", "/schemes/trademark.html"], ["Udyam (MSME) registration explained", "/schemes/udyam-msme-registration.html"], ["India's trade agreements with the UK, EFTA and the EU", "/schemes/uk-efta-and-eu.html"], ["Water Act, 1974 explained", "/schemes/water-act-1974.html"], ["Who owns the IP: employer, contractor or creator", "/schemes/who-owns-the-ip.html"]];
